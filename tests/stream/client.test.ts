import { afterEach, describe, expect, it } from 'bun:test';
import type { Server } from 'bun';
import { readFileSync } from 'fs';
import { buildSchema } from 'graphql';
import { handleProtocols, makeHandler } from 'graphql-ws/use/bun';

import { GondiStreamClient } from '@/stream';
import type { GondiListing, GondiNativeOrderUpdate, GondiOffer, GondiSale } from '@/stream';

const schema = buildSchema(
  readFileSync(
    new URL('../../src/generated/graphql/lending-schema.graphql', import.meta.url),
    'utf8',
  ),
);

const NFT = {
  tokenId: '7334',
  collection: {
    slug: 'chromie-squiggle-by-snowfro',
    contractData: {
      contractAddress: '0x059edd72cd353df5106d2b9cc5ab83a52287ac3a',
      blockchain: 'ethereum',
    },
  },
};

const listingEvent = (id: string) => ({
  __typename: 'SingleNFTOrder',
  id,
  expiration: '2027-01-01T00:00:00Z',
  createdDate: '2026-12-11T14:13:44.912812+00:00',
  price: '2130000000000000000',
  currency: { address: '0x0000000000000000000000000000000000000000', symbol: 'ETH', decimals: 18 },
  maker: '0x8bc91eb8bd53fe5dc540ae943774908cd6e928b1',
  marketPlace: 'MarketPlace.Native',
  nft: NFT,
});

const SALE_EVENT = {
  __typename: 'Sale',
  id: '121802469',
  timestamp: '2026-11-27T14:23:11+00:00',
  txHash: '0x6ab42027507edb9e925a3fbd8fb25c4353d404aa6e057d52292d316ca60de988',
  price: '1749000000000000000',
  currencyAddress: '0x0000000000000000000000000000000000000000',
  usdcPriceAtTimestamp: 1721.6,
  sender: '0x67d59b24bf944e0481a4258361a82d08e5e647a8',
  receiver: '0xc59292b1caf144f2877a88b120b4e71e48385569',
  marketPlace: 'MarketPlace.Native',
  nft: NFT,
};

const ORDER_VALUES = {
  orderId: '17778914990',
  originalId: '0xf37e427f6ef8c66de947db9360835193ac7e0b00e7b4334677893df5c1513a22',
  orderType: 'single_nft_order',
  isAsk: true,
  collectionId: 2487,
  blockchain: 'ethereum',
  contractAddress: '0x059edd72cd353df5106d2b9cc5ab83a52287ac3a',
  currencyAddress: '0x0000000000000000000000000000000000000000',
  maker: '0x8bc91eb8bd53fe5dc540ae943774908cd6e928b1',
  executions: 0,
  maxExecutions: 1,
  marketPlaceAddress: '0x0000000000000068f116a894984e2db1123eb395',
  signature: '0x1234',
  evmOrder: {
    salt: '24446860302761739304752683030156737591518664810215442929805094493721949474572',
  },
} as const;

const WIRE_ORDER_UPDATE = {
  ...ORDER_VALUES,
  slug: 'chromie-squiggle-by-snowfro',
  tokenId: '7334',
  price: '2130000000000000000',
  endPrice: null,
  netAmount: '2119350000000000000',
  fees: '10650000000000000',
  startTime: '2026-12-22T13:05:18+00:00',
  expiration: '2027-01-01T00:00:00+00:00',
};

const ORDER_UPDATE = {
  ...ORDER_VALUES,
  collectionSlug: 'chromie-squiggle-by-snowfro',
  tokenId: 7334n,
  price: 2130000000000000000n,
  endPrice: null,
  netAmount: 2119350000000000000n,
  fees: 10650000000000000n,
  startTime: new Date('2026-12-22T13:05:18Z'),
  expiration: new Date('2027-01-01T00:00:00Z'),
};

/** A queue the test pushes events into and the subscription resolver drains. */
class EventQueue {
  private events: object[] = [];
  private waiting: ((event: object) => void) | null = null;

  push(event: object) {
    if (this.waiting) {
      this.waiting(event);
      this.waiting = null;
    } else this.events.push(event);
  }

  async *iterate() {
    while (true) {
      const queued = this.events.shift();
      yield queued ?? (await new Promise<object>((resolve) => (this.waiting = resolve)));
    }
  }
}

type ActivityUpdatesResolver = (args: Record<string, unknown>) => AsyncGenerator<object>;

/**
 * Starts a graphql-ws server on a random port whose `activityUpdates` yields what the test pushes,
 * and records the arguments each subscription asked for. A test that needs the subscription to
 * behave differently passes its own `activityUpdates` resolver instead.
 */
const startServer = ({
  port = 0,
  queue = new EventQueue(),
  subscriptionArguments = [] as Record<string, unknown>[],
  activityUpdates = async function* (args: Record<string, unknown>) {
    subscriptionArguments.push(args);
    for await (const event of queue.iterate())
      yield { activityUpdates: { changedAt: new Date().toISOString(), event } };
  } as ActivityUpdatesResolver,
  nativeOrderUpdates = async function* (args: Record<string, unknown>) {
    subscriptionArguments.push(args);
    yield {
      nativeOrderUpdates: {
        ...WIRE_ORDER_UPDATE,
        change: args.change,
      },
    };
  } as ActivityUpdatesResolver,
} = {}) => {
  const server = Bun.serve({
    port,
    fetch(request, bunServer) {
      if (!handleProtocols(request.headers.get('sec-websocket-protocol') || ''))
        return new Response('Bad Request', { status: 400 });
      bunServer.upgrade(request);
      return new Response();
    },
    websocket: makeHandler({
      schema,
      roots: { subscription: { activityUpdates, nativeOrderUpdates } },
    }),
  });
  return { server, queue, subscriptionArguments, url: `ws://localhost:${server.port}/graphql` };
};

/** Resolves with the next `count` values a callback receives. */
const collect = <T>(count: number) => {
  const received: T[] = [];
  let done: (values: T[]) => void;
  const all = new Promise<T[]>((resolve) => (done = resolve));
  const callback = (value: T) => {
    received.push(value);
    if (received.length === count) done(received);
  };
  return { callback, all };
};

const waitFor = async (condition: () => boolean, timeoutMs = 5_000) => {
  const start = Date.now();
  while (!condition()) {
    if (Date.now() - start > timeoutMs) throw new Error('Timed out');
    await Bun.sleep(20);
  }
};

describe('GondiStreamClient', () => {
  let client: GondiStreamClient;
  let server: Server<unknown>;

  afterEach(() => {
    client?.disconnect();
    server?.stop(true);
  });

  it('subscribes separately to native order creation and availability changes', async () => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    const filters = { slugs: ['chromie-squiggle-by-snowfro'] };
    const created = collect<GondiNativeOrderUpdate>(1);
    const invalidated = collect<GondiNativeOrderUpdate>(1);
    const revalidated = collect<GondiNativeOrderUpdate>(1);
    const cancelled = collect<GondiNativeOrderUpdate>(1);
    const executed = collect<GondiNativeOrderUpdate>(1);
    const stopCreated = client.onOrderCreated(filters, created.callback);
    const stopInvalidated = client.onOrderInvalidate(filters, invalidated.callback);
    const stopRevalidated = client.onOrderRevalidate(filters, revalidated.callback);
    const stopCancelled = client.onOrderCancelled(filters, cancelled.callback);
    const stopExecuted = client.onOrderExecuted(filters, executed.callback);

    for (const [result, change] of [
      [created, 'CREATED'],
      [invalidated, 'INVALIDATED'],
      [revalidated, 'REVALIDATED'],
      [cancelled, 'CANCELLED'],
      [executed, 'EXECUTED'],
    ] as const) {
      expect(await result.all).toEqual([{ ...ORDER_UPDATE, change }]);
      expect(started.subscriptionArguments).toContainEqual({
        ...filters,
        collections: null,
        change,
      });
    }
    stopCreated();
    stopInvalidated();
    stopRevalidated();
    stopCancelled();
    stopExecuted();
  });

  it('streams a new native collection offer with its price and expiration', async () => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    const offers = collect<GondiOffer>(1);
    client.onOffer({ collections: [2487] }, offers.callback);
    await waitFor(() => started.subscriptionArguments.length === 1);
    started.queue.push({
      ...listingEvent('17778914990'),
      __typename: 'CollectionOrder',
      collectionId: 2487,
      currencyAddress: '0x0000000000000000000000000000000000000000',
      maxExecutions: 4,
    });
    expect(await offers.all).toMatchObject([
      {
        id: '17778914990',
        price: 2130000000000000000n,
        expiration: new Date('2027-01-01T00:00:00Z'),
        maxExecutions: 4,
        target: { kind: 'COLLECTION', collectionId: 2487 },
      },
    ]);
    expect(started.subscriptionArguments[0]).toMatchObject({
      marketplaces: ['NATIVE'],
      eventTypes: ['BUY_OFFER', 'COLLECTION_BUY_OFFER'],
      collections: [2487],
    });
  });

  it('delivers parsed listings, asking for GONDI-native ones by default', async () => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    const { callback, all } = collect<GondiListing>(1);
    client.onListing({ collections: [2487] }, callback);
    await waitFor(() => started.subscriptionArguments.length === 1);

    started.queue.push(listingEvent('17778914990'));

    expect(await all).toEqual([
      {
        id: '17778914990',
        expiration: new Date('2027-01-01T00:00:00Z'),
        createdDate: new Date('2026-12-11T14:13:44.912812+00:00'),
        price: 2130000000000000000n,
        currency: {
          address: '0x0000000000000000000000000000000000000000',
          symbol: 'ETH',
          decimals: 18,
        },
        maker: '0x8bc91eb8bd53fe5dc540ae943774908cd6e928b1',
        marketplace: 'MarketPlace.Native',
        inLoan: false,
        nft: {
          contractAddress: '0x059edd72cd353df5106d2b9cc5ab83a52287ac3a',
          blockchain: 'ethereum',
          tokenId: 7334n,
          collectionSlug: 'chromie-squiggle-by-snowfro',
          url: 'https://www.gondi.xyz/collections/chromie-squiggle-by-snowfro/7334',
        },
      },
    ]);
    expect(started.subscriptionArguments[0]).toMatchObject({
      eventTypes: ['SALE_LISTING'],
      marketplaces: ['NATIVE'],
      collections: [2487],
    });
  });

  it.each([
    [
      'listings',
      (stream: GondiStreamClient) => stream.onListing({ slugs: ['argonauts'] }, () => undefined),
    ],
    [
      'sales',
      (stream: GondiStreamClient) => stream.onSale({ slugs: ['argonauts'] }, () => undefined),
    ],
  ])('passes collection slugs to the %s subscription', async (_name, subscribe) => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    subscribe(client);
    await waitFor(() => started.subscriptionArguments.length === 1);

    expect(started.subscriptionArguments[0]).toMatchObject({ slugs: ['argonauts'] });
  });

  it('reports a slug the server rejects to onError', async () => {
    const rejecting = startServer({
      activityUpdates: async function* () {
        yield {
          activityUpdates: () => {
            throw new Error('Unknown collection slug: argonuts');
          },
        };
      },
    });
    server = rejecting.server;
    const errors: unknown[] = [];
    client = new GondiStreamClient({
      url: rejecting.url,
      onError: (error) => errors.push(error),
    });
    client.onSale({ slugs: ['argonuts'] }, () => undefined);

    await waitFor(() => errors.length > 0);
    expect(String(errors[0])).toContain('Unknown collection slug');
  });

  it('delivers parsed sales', async () => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    const { callback, all } = collect<GondiSale>(1);
    client.onSale({ marketplaces: ['OPEN_SEA'] }, callback);
    await waitFor(() => started.subscriptionArguments.length === 1);

    started.queue.push(SALE_EVENT);

    const [sale] = await all;
    expect(sale).toMatchObject({
      price: 1749000000000000000n,
      seller: '0x67d59b24bf944e0481a4258361a82d08e5e647a8',
      buyer: '0xc59292b1caf144f2877a88b120b4e71e48385569',
      usdcPriceAtTimestamp: 1721.6,
      timestamp: new Date('2026-11-27T14:23:11+00:00'),
    });
    expect(started.subscriptionArguments[0]).toMatchObject({
      eventTypes: ['SALE'],
      marketplaces: ['OPEN_SEA'],
    });
  });

  it('keeps streaming after a callback throws, reporting the error', async () => {
    const started = startServer();
    server = started.server;
    const errors: unknown[] = [];
    client = new GondiStreamClient({ url: started.url, onError: (error) => errors.push(error) });
    const received: string[] = [];
    client.onListing({}, (listing) => {
      received.push(listing.id);
      if (listing.id === 'first') throw new Error('callback failed');
    });
    await waitFor(() => started.subscriptionArguments.length === 1);

    started.queue.push(listingEvent('first'));
    started.queue.push(listingEvent('second'));

    await waitFor(() => received.length === 2);
    expect(received).toEqual(['first', 'second']);
    expect(errors).toEqual([new Error('callback failed')]);
  });

  it('stops delivering once unsubscribed', async () => {
    const started = startServer();
    server = started.server;
    client = new GondiStreamClient({ url: started.url });
    const received: string[] = [];
    const unsubscribe = client.onListing({}, (listing) => {
      received.push(listing.id);
    });
    await waitFor(() => started.subscriptionArguments.length === 1);
    started.queue.push(listingEvent('before'));
    await waitFor(() => received.length === 1);

    unsubscribe();
    started.queue.push(listingEvent('after'));
    await Bun.sleep(200);

    expect(received).toEqual(['before']);
  });

  it('reconnects and resubscribes after the server drops the socket', async () => {
    const started = startServer();
    server = started.server;
    const connections: boolean[] = [];
    client = new GondiStreamClient({
      url: started.url,
      onConnected: ({ reconnected }) => connections.push(reconnected),
    });
    const received: string[] = [];
    client.onListing({}, (listing) => {
      received.push(listing.id);
    });
    await waitFor(() => started.subscriptionArguments.length === 1);

    const port = started.server.port;
    server.stop(true);
    server = startServer({
      port,
      queue: started.queue,
      subscriptionArguments: started.subscriptionArguments,
    }).server;
    await waitFor(() => started.subscriptionArguments.length === 2, 10_000);
    started.queue.push(listingEvent('after-reconnect'));

    await waitFor(() => received.length === 1);
    expect(received).toEqual(['after-reconnect']);
    expect(connections).toEqual([false, true]);
  }, 15_000);

  it('disconnects cleanly while waiting to reconnect', async () => {
    const unhandled: unknown[] = [];
    const onUnhandled = (reason: unknown) => unhandled.push(reason);
    process.on('unhandledRejection', onUnhandled);
    const closes: (number | undefined)[] = [];
    client = new GondiStreamClient({
      url: 'ws://localhost:9/graphql',
      onClosed: (code) => closes.push(code),
      onError: () => undefined,
    });
    client.onListing({}, () => undefined);
    await waitFor(() => closes.length > 0);

    client.disconnect();
    await Bun.sleep(1_500);
    process.off('unhandledRejection', onUnhandled);

    expect(unhandled).toEqual([]);
  });

  it('closes a socket that stops answering pings', async () => {
    const silentServer = Bun.serve({
      port: 0,
      fetch(request, bunServer) {
        bunServer.upgrade(request, {
          headers: { 'sec-websocket-protocol': 'graphql-transport-ws' },
        });
        return new Response();
      },
      websocket: {
        message(socket, message) {
          if (JSON.parse(String(message)).type === 'connection_init')
            socket.send(JSON.stringify({ type: 'connection_ack' }));
        },
      },
    });
    server = silentServer;
    const closes: (number | undefined)[] = [];
    client = new GondiStreamClient({
      url: `ws://localhost:${silentServer.port}/graphql`,
      onClosed: (code) => closes.push(code),
      onError: () => undefined,
    });
    client.onListing({}, () => undefined);

    await waitFor(() => closes.length > 0, 20_000);
    expect(closes[0]).toBe(4408);
  }, 25_000);
});
