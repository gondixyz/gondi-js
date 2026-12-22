import type { Address, Hash, Hex } from 'viem';

import type {
  ActivityListingsSubscription,
  ActivityOffersSubscription,
  ActivitySalesSubscription,
  BlockchainEnum,
  MarketPlaceType,
  NativeOrderChange,
  NativeOrderUpdatesSubscription,
  StreamNftInfoFragment,
} from '@/generated/graphql';

const GONDI_COLLECTIONS_URL = 'https://www.gondi.xyz/collections/';

/**
 * Narrows the events a stream delivers. Every filter is optional; an empty one matches everything.
 */
export interface StreamFilters {
  /** Marketplaces the event happened on. Defaults to `['NATIVE']`, GONDI's own marketplace. */
  marketplaces?: `${MarketPlaceType}`[];
  /** GONDI collection ids, as `getCollectionBySlug` returns them. */
  collections?: number[];
  /**
   * Collection slugs, as in `gondi.xyz/collections/<slug>`: alongside or instead of `collections`,
   * and a collection named either way matches. An unknown slug fails each attempt: the client
   * reports it to `onError` and tries again every 30 seconds until you unsubscribe.
   */
  slugs?: string[];
  /** Chains the NFT lives on. */
  blockchains?: `${BlockchainEnum}`[];
  /** GONDI artist ids: work linked to the artist directly or through its collection. */
  artists?: number[];
}

/** The NFT an event is about. */
export interface StreamNft {
  contractAddress: Address;
  /** Chain name in lower case, such as `ethereum`. */
  blockchain: string;
  tokenId: bigint;
  collectionSlug: string;
  /** The NFT's page on gondi.xyz. */
  url: string;
}

/** A new public listing (an ask) of one NFT. */
export interface GondiListing {
  id: string;
  createdDate: Date;
  /** When the listing expires. */
  expiration: Date;
  /** Asking price in the currency's smallest unit. */
  price: bigint;
  currency: { address: Address; symbol: string; decimals: number };
  maker: Address;
  /** Marketplace as GONDI names it, such as `MarketPlace.Native`. */
  marketplace: string;
  /** Whether the NFT is collateral of a loan the sale repays (a sell-and-repay listing). */
  inLoan: boolean;
  nft: StreamNft;
}

/** Collection filters for streams limited to GONDI's own marketplace. */
export type NativeOrderStreamFilters = Pick<StreamFilters, 'collections' | 'slugs'>;

/** What happened to a public native listing or offer, with the order's own values. */
export interface GondiNativeOrderUpdate {
  /** The order's GONDI id: the `id` of the listing or offer `onListing` and `onOffer` deliver. */
  orderId: string;
  /** The order's hash, the same in every update of one order. */
  originalId: Hash;
  /** What the order is on, such as `single_nft_order`, `collection_order` or `trait_order`. */
  orderType: string;
  /** True for a listing, false for an offer. */
  isAsk: boolean;
  change: `${NativeOrderChange}`;
  collectionId: number;
  collectionSlug: string;
  /** Chain name in lower case, such as `ethereum`. */
  blockchain: string;
  /** The contract the order trades on: a wrapped collection's wrapper. */
  contractAddress: Address;
  /** Null for a collection, trait or set offer. */
  tokenId: bigint | null;
  /** Price in the currency's smallest unit. */
  price: bigint;
  /** What a descending listing asks at `expiration`; null for a fixed price. */
  endPrice: bigint | null;
  /** The price without the fees. */
  netAmount: bigint;
  fees: bigint;
  currencyAddress: Address;
  maker: Address;
  startTime: Date;
  /** When the order expires. No update announces it. */
  expiration: Date;
  /** How many times the order has been filled, out of `maxExecutions`. */
  executions: number;
  maxExecutions: number;
  /** The Seaport contract that fills the order. */
  marketPlaceAddress: Address;
  /** The maker's signature; `0x` once a cancel has dropped it. */
  signature: Hex;
  /** The signed Seaport parameters, integers as strings; null once a cancel has dropped them. */
  evmOrder: object | null;
}

/** A new public native offer and the NFT, collection or traits it targets. */
export interface GondiOffer {
  id: string;
  maker: Address;
  /** Offer price in the currency's smallest unit. */
  price: bigint;
  currencyAddress: Address;
  expiration: Date;
  maxExecutions: number;
  /** What the offer is on, by GONDI ids. */
  target:
    | { kind: 'NFT'; nftId: number }
    | { kind: 'COLLECTION'; collectionId: number }
    | { kind: 'TRAITS'; collectionId: number; traitIds: string[] };
}

/** A completed sale of one NFT. */
export interface GondiSale {
  id: string;
  timestamp: Date;
  txHash: Hash;
  /** Sale price in the smallest unit of `currencyAddress`. */
  price: bigint;
  currencyAddress: Address;
  /** USD value of one unit of the currency at the sale, when known. */
  usdcPriceAtTimestamp: number | null;
  seller: Address;
  buyer: Address;
  /** Marketplace as GONDI names it, such as `MarketPlace.Native`. */
  marketplace: string;
  nft: StreamNft;
}

/**
 * A payload as it arrives over the socket: the API's BigInt and DateTime scalars are JSON strings
 * there, since no scalar link parses them on this path.
 */
type Wire<T> = T extends bigint | Date
  ? string
  : T extends (infer Item)[]
    ? Wire<Item>[]
    : T extends object
      ? { [Key in keyof T]: Wire<T[Key]> }
      : T;

type ListingEvent = ActivityListingsSubscription['activityUpdates']['event'];
type SaleEvent = ActivitySalesSubscription['activityUpdates']['event'];

export type WireListingsPayload = Wire<ActivityListingsSubscription>;
export type WireSalesPayload = Wire<ActivitySalesSubscription>;
export type WireOffersPayload = Wire<ActivityOffersSubscription>;
export type WireOrderUpdatesPayload = Wire<NativeOrderUpdatesSubscription>;

/** Parses an order update's amounts and dates. */
export const parseOrderUpdate = ({
  nativeOrderUpdates: { slug, tokenId, endPrice, evmOrder, ...update },
}: WireOrderUpdatesPayload): GondiNativeOrderUpdate => ({
  ...update,
  collectionSlug: slug,
  tokenId: tokenId == null ? null : BigInt(tokenId),
  price: BigInt(update.price),
  endPrice: endPrice == null ? null : BigInt(endPrice),
  netAmount: BigInt(update.netAmount),
  fees: BigInt(update.fees),
  startTime: new Date(update.startTime),
  expiration: new Date(update.expiration),
  evmOrder: evmOrder ?? null,
});

/** Parse a native bid and preserve the scope of its offer. */
export const parseOffer = ({ activityUpdates }: WireOffersPayload): GondiOffer | null => {
  const event = activityUpdates.event;
  let target: GondiOffer['target'];
  switch (event.__typename) {
    case 'SingleNFTOrder':
      target = { kind: 'NFT', nftId: event.nftId };
      break;
    case 'CollectionOrder':
      target = { kind: 'COLLECTION', collectionId: event.collectionId };
      break;
    case 'TraitOrder':
      target = {
        kind: 'TRAITS',
        collectionId: event.collectionId,
        traitIds: [String(event.traitId)],
      };
      break;
    case 'MultipleTraitOrder':
      target = {
        kind: 'TRAITS',
        collectionId: event.collectionId,
        traitIds: event.traits.map((trait) => trait.id),
      };
      break;
    default:
      return null;
  }
  return {
    id: event.id,
    maker: event.maker,
    price: BigInt(event.price),
    currencyAddress: event.currencyAddress,
    expiration: new Date(event.expiration),
    maxExecutions: event.maxExecutions,
    target,
  };
};

/**
 * Parses a listings payload, or returns null for an event that is not a one-NFT ask.
 *
 * @throws Error when the NFT's collection or contract is missing.
 */
export const parseListing = ({ activityUpdates }: WireListingsPayload): GondiListing | null => {
  const event: Wire<ListingEvent> = activityUpdates.event;
  if (event.__typename !== 'SingleNFTOrder' && event.__typename !== 'SellAndRepayOrder')
    return null;
  return {
    id: event.id,
    createdDate: new Date(event.createdDate),
    expiration: new Date(event.expiration),
    price: BigInt(event.price),
    currency: {
      address: event.currency.address,
      symbol: event.currency.symbol,
      decimals: event.currency.decimals,
    },
    maker: event.maker,
    marketplace: event.marketPlace,
    inLoan: event.__typename === 'SellAndRepayOrder',
    nft: parseNft(event.nft),
  };
};

/**
 * Parses a sales payload, or returns null for an event that is not a sale.
 *
 * @throws Error when the NFT's collection or contract is missing.
 */
export const parseSale = ({ activityUpdates }: WireSalesPayload): GondiSale | null => {
  const event: Wire<SaleEvent> = activityUpdates.event;
  if (event.__typename !== 'Sale') return null;
  return {
    id: event.id,
    timestamp: new Date(event.timestamp),
    txHash: event.txHash,
    price: BigInt(event.price),
    currencyAddress: event.currencyAddress,
    usdcPriceAtTimestamp: event.usdcPriceAtTimestamp ?? null,
    seller: event.sender,
    buyer: event.receiver,
    marketplace: event.marketPlace,
    nft: parseNft(event.nft),
  };
};

const parseNft = (nft: Wire<StreamNftInfoFragment>): StreamNft => {
  if (!nft.collection) throw new Error(`NFT ${nft.tokenId} has no collection`);
  const tokenId = BigInt(nft.tokenId);
  return {
    contractAddress: nft.collection.contractData.contractAddress,
    blockchain: nft.collection.contractData.blockchain,
    tokenId,
    collectionSlug: nft.collection.slug,
    url: `${GONDI_COLLECTIONS_URL}${nft.collection.slug}/${tokenId}`,
  };
};
