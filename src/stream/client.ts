import { type Client, createClient } from 'graphql-ws/client';

import { apiDomain } from '@/clients/api/domain';
import nftFragment from '@/clients/api/graphql/fragments/StreamNftInfo.gql';
import listingsSubscription from '@/clients/api/graphql/subscriptions/activityListings.gql';
import offersSubscription from '@/clients/api/graphql/subscriptions/activityOffers.gql';
import salesSubscription from '@/clients/api/graphql/subscriptions/activitySales.gql';
import orderUpdatesSubscription from '@/clients/api/graphql/subscriptions/nativeOrderUpdates.gql';
import {
  type GondiListing,
  type GondiNativeOrderUpdate,
  type GondiOffer,
  type GondiSale,
  type NativeOrderStreamFilters,
  type StreamFilters,
  type WireListingsPayload,
  type WireOffersPayload,
  type WireOrderUpdatesPayload,
  type WireSalesPayload,
  parseListing,
  parseOffer,
  parseOrderUpdate,
  parseSale,
} from '@/stream/events';

const RETRY_BASE_DELAY_MS = 1_000;
const RETRY_MAX_DELAY_MS = 30_000;
const KEEP_ALIVE_MS = 10_000;
const PONG_TIMEOUT_MS = 5_000;
const PING_TIMEOUT_CLOSE_CODE = 4408;
const OPEN = 1;
const DEFAULT_MARKETPLACES: StreamFilters['marketplaces'] = ['NATIVE'];

/** Options of a {@link GondiStreamClient}. Every one is optional. */
export interface GondiStreamOptions {
  /** The GraphQL websocket URL. Defaults to the GONDI lending API (`GONDI_URL` overrides its origin). */
  url?: string;
  /**
   * The WebSocket class to connect with, for runtimes without a global `WebSocket` such as
   * Node.js before 22: pass the `ws` package's default export.
   */
  webSocketImpl?: unknown;
  /** Called each time the socket is acknowledged; `reconnected` is false the first time only. */
  onConnected?: (info: { reconnected: boolean }) => void;
  /** Called each time the socket closes, with its close code when it has one. */
  onClosed?: (code: number | undefined) => void;
  /** Called with errors the stream recovers from: a failed subscription, a bad payload, a throwing callback. */
  onError?: (error: unknown) => void;
}

/** Stops the subscription it was returned for. */
export type Unsubscribe = () => void;

interface ClosableSocket {
  readyState: number;
  close: (code: number, reason: string) => void;
}

/**
 * Streams GONDI activity over a websocket: one callback per new listing, offer or sale, and per
 * change to a native order, with reconnects handled. Events that happen while the socket is down
 * are not replayed.
 *
 * IMPLEMENTATION NOTE: it subscribes to the lending API's `activityUpdates` and
 * `nativeOrderUpdates` subscriptions over the `graphql-transport-ws` protocol through
 * `graphql-ws`'s client
 * (https://the-guild.dev/graphql/ws/docs/client). The client connects lazily on the first
 * subscription, sends a ping every `keepAlive` ms and reports it through `on.ping(false)`, and
 * retries a dropped socket while `shouldRetry` allows and `retryAttempts` lasts, waiting for
 * `retryWait`. A few close codes are fatal whatever `shouldRetry` says, and end every
 * subscription with an error (https://the-guild.dev/graphql/ws/docs/client/interfaces/ClientOptions#retryattempts);
 * those subscriptions are started again here. The client does not notice a socket that stops
 * answering pings, so one with no pong within {@link PONG_TIMEOUT_MS} is closed to trigger a retry.
 */
export class GondiStreamClient {
  private readonly client: Client;
  private readonly onError: (error: unknown) => void;
  private readonly subscriptions = new Set<Unsubscribe>();
  private activeSocket: ClosableSocket | null = null;
  private pongTimeout: ReturnType<typeof setTimeout> | null = null;
  private connectedBefore = false;

  constructor({ url, webSocketImpl, onConnected, onClosed, onError }: GondiStreamOptions = {}) {
    this.onError = onError ?? ((error) => console.error('[gondi/stream]', error));
    this.client = createClient({
      url: url ?? defaultUrl(),
      webSocketImpl,
      keepAlive: KEEP_ALIVE_MS,
      retryAttempts: Infinity,
      shouldRetry: () => true,
      retryWait: (retries) =>
        new Promise((resolve) =>
          setTimeout(resolve, Math.min(RETRY_BASE_DELAY_MS * 2 ** retries, RETRY_MAX_DELAY_MS)),
        ),
      on: {
        connected: (socket) => {
          this.activeSocket = socket as ClosableSocket;
          onConnected?.({ reconnected: this.connectedBefore });
          this.connectedBefore = true;
        },
        ping: (received) => {
          if (!received) this.expectPong();
        },
        pong: (received) => {
          if (received) this.clearPongTimeout();
        },
        closed: (event) => {
          this.clearPongTimeout();
          this.activeSocket = null;
          onClosed?.(closeCode(event));
        },
      },
    });
  }

  /**
   * Calls `callback` with every new public listing matching `filters`: by default those on GONDI's
   * own marketplace.
   */
  onListing(
    filters: StreamFilters,
    callback: (listing: GondiListing) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribe<WireListingsPayload, GondiListing>(
      `${listingsSubscription}\n${nftFragment}`,
      { ...filters, marketplaces: filters.marketplaces ?? DEFAULT_MARKETPLACES },
      parseListing,
      callback,
    );
  }

  /** Calls `callback` with every new sale matching `filters`: by default those on GONDI's own marketplace. */
  onSale(filters: StreamFilters, callback: (sale: GondiSale) => void | Promise<void>): Unsubscribe {
    return this.subscribe<WireSalesPayload, GondiSale>(
      `${salesSubscription}\n${nftFragment}`,
      { ...filters, marketplaces: filters.marketplaces ?? DEFAULT_MARKETPLACES },
      parseSale,
      callback,
    );
  }

  /** Delivers new public native NFT, collection and trait offers. */
  onOffer(
    filters: NativeOrderStreamFilters,
    callback: (offer: GondiOffer) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribe<WireOffersPayload, GondiOffer>(
      offersSubscription,
      filters,
      parseOffer,
      callback,
    );
  }

  /** Delivers new public native listings and offers. */
  onOrderCreated(
    filters: NativeOrderStreamFilters,
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribeOrderChange(filters, 'CREATED', callback);
  }

  /** Delivers public native offers and listings that become unavailable, including hides. */
  onOrderInvalidate(
    filters: NativeOrderStreamFilters,
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribeOrderChange(filters, 'INVALIDATED', callback);
  }

  /** Delivers public native offers and listings that become available again. */
  onOrderRevalidate(
    filters: NativeOrderStreamFilters,
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribeOrderChange(filters, 'REVALIDATED', callback);
  }

  /** Delivers public native offer and listing cancellations. */
  onOrderCancelled(
    filters: NativeOrderStreamFilters,
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribeOrderChange(filters, 'CANCELLED', callback);
  }

  /** Delivers public native offers and listings filled as many times as they allow. */
  onOrderExecuted(
    filters: NativeOrderStreamFilters,
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribeOrderChange(filters, 'EXECUTED', callback);
  }

  private subscribeOrderChange(
    filters: NativeOrderStreamFilters,
    change: GondiNativeOrderUpdate['change'],
    callback: (order: GondiNativeOrderUpdate) => void | Promise<void>,
  ): Unsubscribe {
    return this.subscribe<WireOrderUpdatesPayload, GondiNativeOrderUpdate>(
      orderUpdatesSubscription,
      { ...filters, change },
      parseOrderUpdate,
      callback,
    );
  }

  /**
   * Stops every subscription and closes the socket.
   *
   * IMPLEMENTATION NOTE: `graphql-ws`'s `dispose()` waits for a pending connection attempt, which
   * rejects with "All Subscriptions Gone" once its retry wait ends with nothing subscribed
   * (`connect()` in graphql-ws's `src/client.ts`, https://github.com/enisdenjo/graphql-ws). The
   * socket is being given up either way, so that rejection is dropped rather than left unhandled.
   */
  disconnect() {
    this.subscriptions.forEach((unsubscribe) => unsubscribe());
    this.clearPongTimeout();
    Promise.resolve(this.client.dispose()).catch(() => undefined);
  }

  private subscribe<Payload, Event>(
    query: string,
    variables: Record<string, unknown>,
    parse: (payload: Payload) => Event | null,
    callback: (event: Event) => void | Promise<void>,
  ): Unsubscribe {
    let stopped = false;
    let stopCurrent: Unsubscribe = () => undefined;
    let restartTimeout: ReturnType<typeof setTimeout> | null = null;

    const deliver = async (payload: Payload) => {
      const event = parse(payload);
      if (event) await callback(event);
    };
    const restart = () => {
      if (stopped || restartTimeout) return;
      restartTimeout = setTimeout(() => {
        restartTimeout = null;
        start();
      }, RETRY_MAX_DELAY_MS);
    };
    const start = () => {
      if (stopped) return;
      stopCurrent = this.client.subscribe<Payload>(
        { query, variables },
        {
          next: ({ data, errors }) => {
            if (errors?.length) this.onError(new Error(JSON.stringify(errors)));
            if (data) deliver(data).catch(this.onError);
          },
          error: (error) => {
            this.onError(error);
            restart();
          },
          complete: restart,
        },
      );
    };
    const unsubscribe = () => {
      stopped = true;
      if (restartTimeout) clearTimeout(restartTimeout);
      stopCurrent();
      this.subscriptions.delete(unsubscribe);
    };

    this.subscriptions.add(unsubscribe);
    start();
    return unsubscribe;
  }

  private expectPong() {
    const socket = this.activeSocket;
    if (!socket || socket.readyState !== OPEN || this.pongTimeout) return;
    this.pongTimeout = setTimeout(() => {
      this.pongTimeout = null;
      if (socket === this.activeSocket && socket.readyState === OPEN)
        socket.close(PING_TIMEOUT_CLOSE_CODE, 'Ping timeout');
    }, PONG_TIMEOUT_MS);
  }

  private clearPongTimeout() {
    if (this.pongTimeout) clearTimeout(this.pongTimeout);
    this.pongTimeout = null;
  }
}

const defaultUrl = () => `${apiDomain().replace(/^http/, 'ws')}/lending/graphql`;

const closeCode = (event: unknown) =>
  typeof event === 'object' && event !== null && 'code' in event && typeof event.code === 'number'
    ? event.code
    : undefined;
