import type { Address, Hash } from 'viem';

import type {
  ActivityListingsSubscription,
  ActivitySalesSubscription,
  BlockchainEnum,
  MarketPlaceType,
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
