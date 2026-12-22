/* eslint-disable */
//@ts-nocheck
import { Address, Hash, Hex } from 'viem';
import { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  Address: Address;
  BigInt: bigint;
  /** Date (isoformat) */
  Date: any;
  /** Date with time (isoformat) */
  DateTime: Date;
  Hash: Hash;
  Hex: Hex;
  /** 64-bit integer as a JSON number. */
  Int64: any;
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](https://ecma-international.org/wp-content/uploads/ECMA-404_2nd_edition_december_2017.pdf). */
  JSON: object;
  Signature: Hex;
  /** Represents a file upload. */
  Upload: any;
  /** Represents NULL values */
  Void: any;
};

export type ActiveOfferNotification = Node &
  Notification & {
    __typename?: 'ActiveOfferNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    offer: Offer;
    offerId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type Activity = {
  id: Scalars['String'];
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
};

/** A live activity-feed update: the re-fetched event row plus the time it was emitted. Scoping happens server-side from the subscription's filter arguments, so every delivered payload already matches what the subscriber asked for. */
export type ActivityUpdate = {
  __typename?: 'ActivityUpdate';
  changedAt: Scalars['DateTime'];
  event: Event;
  /** Whether the event left the feed rather than joined it: a public loan offer its lender cancelled or hid. Only streams opened with `offerCancellations` receive these. */
  removed: Scalars['Boolean'];
};

export type AddressProfile = {
  __typename?: 'AddressProfile';
  name?: Maybe<Scalars['String']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
};

/** On-chain account type of a wallet address. */
export enum AddressType {
  Contract = 'CONTRACT',
  ContractWallet = 'CONTRACT_WALLET',
  DelegatedEoa = 'DELEGATED_EOA',
  Eoa = 'EOA',
}

/** How many days of the market `marketAnalytics` returns, ending yesterday. */
export enum AnalyticsPeriod {
  Days_7 = 'DAYS_7',
  Days_30 = 'DAYS_30',
  Days_90 = 'DAYS_90',
  Year_1 = 'YEAR_1',
}

export type ApprovalExposure = {
  __typename?: 'ApprovalExposure';
  contractAddress: Scalars['Address'];
  /** Held NFTs valued at their collection floor in USD. */
  exposedValueUsd?: Maybe<Scalars['Float']>;
  /** Indexed NFTs the owner holds in the contract; null when GONDI does not index the contract. */
  heldCount?: Maybe<Scalars['Int']>;
  /** Whether the operator is a GONDI contract, Seaport or the OpenSea conduit, rather than a third party that could move the NFTs. */
  isStandard: Scalars['Boolean'];
  /** The 20 most valuable held NFTs, highest floor first. */
  nfts: Array<ExposedNft>;
  operator: Scalars['Address'];
  /** What the operator is; null when the explorer lookup fails. */
  operatorKind?: Maybe<OperatorKind>;
  /** The operator's verified contract name; null for wallets, unverified contracts and when the explorer lookup fails. */
  operatorName?: Maybe<Scalars['String']>;
  owner: Scalars['Address'];
};

export type ApprovalExposures = {
  __typename?: 'ApprovalExposures';
  /** The 200 most exposed grants, highest exposed value first. */
  exposures: Array<ApprovalExposure>;
  /** Wallets with more approval events than one request reads: their oldest grants and the most recent block window are checked, grants made in between may be missing. */
  incompleteOwners: Array<Scalars['Address']>;
};

/** An artist or creator linked to NFTs or collections. */
export type Artist = Node & {
  __typename?: 'Artist';
  artistType: Scalars['String'];
  artworksCount: Scalars['Int'];
  bio?: Maybe<Scalars['String']>;
  collectionsCount: Scalars['Int'];
  /** Traded volume in ETH over each of the last seven 24-hour windows, oldest first. */
  dailyVolume7d: Array<Scalars['Float']>;
  ethMintAddresses: Array<Scalars['String']>;
  /** The cheapest current floor among the artist's collections, in ETH; null when none of them has an ask. */
  floorPrice?: Maybe<Scalars['Float']>;
  /** Number of wallets following this artist. */
  followersCount: Scalars['Int'];
  id: Scalars['String'];
  image?: Maybe<Asset>;
  /** Whether any wallet of the authenticated user's account follows this artist. False when anonymous. */
  isFollowed: Scalars['Boolean'];
  lastMint?: Maybe<Nft>;
  /** The artist's latest released work, whichever its kind: the catalog entry with the newest first mint date. Null when none of the artist's works has a known mint date, or while the `artist_latest_work` flag is off. */
  latestWork?: Maybe<ArtistLatestWork>;
  /** The summed floor times NFT count of the artist's collections, in ETH, as the collections table computes market cap; shared contracts are left out. Null when none of them has a floor. */
  marketCap?: Maybe<Scalars['Float']>;
  marketStats: ArtistMarketStats;
  name: Scalars['String'];
  /** NFTs of the artist the wallets hold, reached through the NFT's own artist link or its collection's, with the custody rules of listArtistHolders. For ERC1155 this counts tokens held, not units. */
  numberOfNftsOwned: Scalars['Int'];
  /** NFTs of the artist with an ask visible to the requesting wallet. */
  numberOfPricedNfts: Scalars['Int'];
  /** Sales of the artist's NFTs over the period, through its collections and the NFTs linked to it. Null for ALL, which would read every sale the artist ever had. */
  sales?: Maybe<Scalars['Int']>;
  sales1d: Scalars['Int'];
  slug: Scalars['String'];
  socials: Array<Scalars['String']>;
  /** Up to 3 of the collections collectionsCount counts, best first: the artist's own collections before those that only hold some of its NFTs, each by the collection's latest total volume in ETH. */
  topCollections: Array<Collection>;
  /** Up to three of the artist's eligible collectors (the population uniqueCollectors counts), most units of the artist's works held first. Stored with uniqueCollectors by the same scheduled job, so it lags holdings by hours, and is empty for an artist the job has not reached yet. */
  topCollectors: Array<MarketOverviewWallet>;
  /** Up to 3 of the artist's works with the highest single sale, highest first, each valued in ETH at its sale currency's current rate. Empty when none of the artist's works has a priced sale, or while the `artist_top_works` flag is off. */
  topWorks: Array<Nft>;
  totalVolume: Scalars['Float'];
  /** Eligible collectors: wallets holding the artist's artworks, counted as the Collectors tab lists them by default (listArtistHolderPopulation with includeCustodians false, hideArtistAndBurnWallets true and addressTypes EOA, DELEGATED_EOA and CONTRACT_WALLET). Excludes the artist's registered mint wallets and burn addresses, custodial platforms, contract addresses that are not wallets, and addresses not classified yet. */
  uniqueCollectors: Scalars['Int'];
  /** Whether the authenticated wallet may act for this artist, set by GONDI staff. Wallets linked to it are not counted. False when anonymous. */
  viewerCanManage: Scalars['Boolean'];
  /** Traded volume of the artist's NFTs over the period, in ETH. */
  volume: Scalars['Float'];
  volume1d: Scalars['Float'];
  /** Change of the period's volume against the window of the same length before it, in percent. Null for ALL, which has no window before it, and when that window had no volume. */
  volumeChange?: Maybe<Scalars['Float']>;
  websites: Array<Scalars['String']>;
};

/** An artist or creator linked to NFTs or collections. */
export type ArtistNumberOfNftsOwnedArgs = {
  walletAddresses: Array<Scalars['Address']>;
};

/** An artist or creator linked to NFTs or collections. */
export type ArtistNumberOfPricedNftsArgs = {
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
};

/** An artist or creator linked to NFTs or collections. */
export type ArtistSalesArgs = {
  period: ArtistStatsPeriod;
};

/** An artist or creator linked to NFTs or collections. */
export type ArtistVolumeArgs = {
  period: ArtistStatsPeriod;
};

/** An artist or creator linked to NFTs or collections. */
export type ArtistVolumeChangeArgs = {
  period: ArtistStatsPeriod;
};

/** One artist work, an edition's copies when grouping editions, or the remaining works in a collection. */
export type ArtistCatalogEntry = {
  __typename?: 'ArtistCatalogEntry';
  /** Earliest indexed mint among the entry's works, or, for a collection entry, when the collection's art was first minted on its original chain if that is earlier; the value the FIRST_MINT_DATE sort orders by. Null when neither is known. */
  firstMintDate?: Maybe<Scalars['DateTime']>;
  id: Scalars['ID'];
  item: ArtistCatalogItem;
  /** How many NFTs the entry stands for: one for a work of its own, the copies of an edition, or the collection's grouped works. */
  itemsCount: Scalars['Int'];
  /** The latest sale among the NFTs the entry stands for: the work itself, or the edition's or collection's grouped works under the same item-type filter. */
  lastSale?: Maybe<Sale>;
  /** How many eligible owners topOwners ranks, its faces included; 0 for a collection entry. */
  ownersCount: Scalars['Int'];
  /** Up to twelve of the NFTs a collection entry groups, or four of an edition entry's copies, lowest id first; empty for a work of its own. */
  previewNfts: Array<Nft>;
  price?: Maybe<CurrencyAmount>;
  sales1d: Scalars['Int'];
  /** The highest sampled bid among the NFTs the entry stands for, gross of fees, in its own currency: the value the TOP_OFFER sort orders by. */
  topOffer?: Maybe<CurrencyAmount>;
  /** Up to 3 owners of a work of its own or of an edition's copies, most copies held first, ties on the lower address. Holdings follow Collection.artistTopCollectors (ERC1155 balances, the borrower of an NFT in an active loan), but owners are ranked by copies held, a wallet's ERC1155 balance or one per ERC721, where artistTopCollectors ranks by NFTs held. Only eligible collectors show: no burn or mint wallet of the artist, custodial platform or plain contract. Empty for a collection entry, whose Collection.artistTopCollectors answers. */
  topOwners: Array<MarketOverviewWallet>;
  volume1d: Scalars['Float'];
};

export type ArtistCatalogEntryConnection = {
  __typename?: 'ArtistCatalogEntryConnection';
  edges: Array<ArtistCatalogEntryEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ArtistCatalogEntryEdge = {
  __typename?: 'ArtistCatalogEntryEdge';
  cursor: Scalars['String'];
  node: ArtistCatalogEntry;
};

/** The work an artist catalog entry stands for. */
export type ArtistCatalogItem = Collection | Edition | Nft;

export enum ArtistCatalogSortField {
  FirstMintDate = 'FIRST_MINT_DATE',
  Price = 'PRICE',
  Sales_1D = 'SALES_1D',
  TopOffer = 'TOP_OFFER',
  Volume_1D = 'VOLUME_1D',
}

export type ArtistCatalogSortInput = {
  field: ArtistCatalogSortField;
  order: Ordering;
};

export type ArtistCollectionInput = {
  collectionIds: Array<Scalars['Int']>;
  source?: InputMaybe<ArtistCollectionSourceType>;
};

export enum ArtistCollectionSourceType {
  CollectionArtists = 'COLLECTION_ARTISTS',
  NftArtists = 'NFT_ARTISTS',
}

export type ArtistConnection = {
  __typename?: 'ArtistConnection';
  edges: Array<ArtistEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

/** An artist you follow has a drop. ANNOUNCED: it was announced and its page is open. MINTING_OPEN: its first stage started. Sent once per drop and kind to an account. */
export type ArtistDropNotification = Node &
  Notification & {
    __typename?: 'ArtistDropNotification';
    announcementKind: DropAnnouncementKind;
    createdOn: Scalars['DateTime'];
    /** The drop, or null once it is no longer public: withdrawn drops go back to being seen by their artist's managers only. */
    drop?: Maybe<Drop>;
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type ArtistEdge = {
  __typename?: 'ArtistEdge';
  cursor: Scalars['String'];
  node: Artist;
};

/** A wallet holding NFTs linked to the artist through the NFT or collection. Loan-escrowed NFTs belong to their borrower. Counts distinct tokens, including one per ERC1155 token regardless of copies. */
export type ArtistHolder = {
  __typename?: 'ArtistHolder';
  /** The holder's last 10 sales of NFTs by the artist, newest first; the holder bought when it is the receiver and sold when it is the sender. */
  activity: Array<Sale>;
  address: Scalars['Address'];
  /** Highest-ranked account type classified for this address on any chain: contract wallet, other contract, EIP-7702 delegated EOA, then EOA. Null when unclassified. */
  addressType?: Maybe<AddressType>;
  /** Held NFTs by the artist whose item type is an edition (ERC1155 counts tokens held, not units); an NFT without a classified item type is not counted. */
  editionsOwned: Scalars['Int'];
  /** When the wallet acquired the earliest NFT by the artist it still holds: the latest transfer or mint of that NFT to the wallet, which for an NFT escrowed in a loan or stash is the one before the escrow. The return from escrow when a loan is repaid or a stash unwrapped does not count. Null when no such transfer is recorded. */
  firstAcquired?: Maybe<Scalars['DateTime']>;
  id: Scalars['String'];
  /** When the wallet acquired the latest NFT by the artist it still holds, by the same rule as firstAcquired. */
  lastAcquired?: Maybe<Scalars['DateTime']>;
  name?: Maybe<Scalars['String']>;
  /** Held NFTs by the artist whose item type is a 1/1; an NFT without a classified item type is not counted. */
  oneOfOnesOwned: Scalars['Int'];
  /** Distinct NFTs by the artist the wallet holds (for ERC1155 this counts tokens held, not total units). */
  ownedAmount: Scalars['Int'];
  /** Held NFTs by the artist whose item type is PFP; an NFT without a classified item type is not counted. */
  pfpsOwned: Scalars['Int'];
  /** Up to 24 of the NFTs by the artist the wallet holds. */
  previewItems: Array<Nft>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** Held NFTs by the artist whose item type is a series piece; an NFT without a classified item type is not counted. */
  seriesOwned: Scalars['Int'];
};

export type ArtistHolderConnection = {
  __typename?: 'ArtistHolderConnection';
  edges: Array<ArtistHolderEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ArtistHolderEdge = {
  __typename?: 'ArtistHolderEdge';
  cursor: Scalars['String'];
  node: ArtistHolder;
};

/** Quantity metrics over eligible holders before wallet search. */
export type ArtistHolderInsights = {
  __typename?: 'ArtistHolderInsights';
  /** Distinct artworks the holders hold, each counted once however many copies or holders it has, where items counts every copy. */
  artworks: Scalars['BigInt'];
  buckets: Array<ArtistHolderSizeBucket>;
  editions: Scalars['BigInt'];
  /** Holders of every classified type present in the population; null when fewer than two classified types are present. */
  everyTypeHolders?: Maybe<Scalars['Int']>;
  holders: Scalars['Int'];
  items: Scalars['BigInt'];
  largestHolderAddress?: Maybe<Scalars['Address']>;
  largestHolderItems: Scalars['BigInt'];
  /** Fewest wallets holding strictly more than half the items, ordered by quantity. This is not a value-based concentration measure. */
  majorityHolders: Scalars['Int'];
  multiCollectionHolders: Scalars['Int'];
  oneOfOnes: Scalars['BigInt'];
  pfps: Scalars['BigInt'];
  series: Scalars['BigInt'];
  singletonHolders: Scalars['Int'];
  topTenItems: Scalars['BigInt'];
  unclassified: Scalars['BigInt'];
};

export type ArtistHolderPopulationConnection = {
  __typename?: 'ArtistHolderPopulationConnection';
  edges: Array<ArtistRankedHolderEdge>;
  insights: ArtistHolderInsights;
  pageInfo: PageInfo;
  /** Eligible holder count before wallet text search. */
  populationCount: Scalars['Int'];
  totalCount: Scalars['Int'];
  /** A wallet's eligible holdings and rank, even outside the loaded page or wallet search. Null if excluded or not a holder. */
  wallet?: Maybe<ArtistRankedHolder>;
};

export type ArtistHolderPopulationConnectionWalletArgs = {
  address: Scalars['Address'];
};

/** Union of collection, edition, NFT and item-type selections, intersected with the artist. Empty selections mean all artist artworks. */
export type ArtistHolderScopeInput = {
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  editionIds?: InputMaybe<Array<Scalars['Int']>>;
  /** Restrict every selection to these artwork types (OR). */
  filterItemTypes?: InputMaybe<Array<ItemType>>;
  itemTypes?: InputMaybe<Array<ItemType>>;
  matchAll?: Scalars['Boolean'];
  nftIds?: InputMaybe<Array<Scalars['Int']>>;
};

export type ArtistHolderSizeBucket = {
  __typename?: 'ArtistHolderSizeBucket';
  holders: Scalars['Int'];
  items: Scalars['BigInt'];
  maximum?: Maybe<Scalars['Int']>;
  minimum: Scalars['Int'];
};

export enum ArtistHolderSortField {
  EditionsOwned = 'EDITIONS_OWNED',
  FirstAcquired = 'FIRST_ACQUIRED',
  LastAcquired = 'LAST_ACQUIRED',
  OneOfOnesOwned = 'ONE_OF_ONES_OWNED',
  OwnedAmount = 'OWNED_AMOUNT',
  PfpsOwned = 'PFPS_OWNED',
  SeriesOwned = 'SERIES_OWNED',
  /** Stored valuation in ETH of the held items, times the copies held where copies are counted; holders with nothing valued sort last. */
  Value = 'VALUE',
}

export type ArtistHolderSortInput = {
  field: ArtistHolderSortField;
  order: Ordering;
};

/** A wallet holding NFTs linked to the artist through the NFT or collection. Loan-escrowed NFTs belong to their borrower. Counts ERC1155 copies, including units attributed through held or borrowed vaults. */
export type ArtistHolderV2 = {
  __typename?: 'ArtistHolderV2';
  /** The holder's last 10 sales of NFTs by the artist, newest first; the holder bought when it is the receiver and sold when it is the sender. */
  activity: Array<Sale>;
  address: Scalars['Address'];
  /** Highest-ranked account type classified for this address on any chain: contract wallet, other contract, EIP-7702 delegated EOA, then EOA. Null when unclassified. */
  addressType?: Maybe<AddressType>;
  /** Held Edition items by the artist, counting ERC1155 copies. */
  editionsOwned: Scalars['BigInt'];
  /** When the wallet acquired the earliest NFT by the artist it still holds: the latest transfer or mint of that NFT to the wallet, which for an NFT escrowed in a loan or stash is the one before the escrow. The return from escrow when a loan is repaid or a stash unwrapped does not count. Null when no such transfer is recorded. */
  firstAcquired?: Maybe<Scalars['DateTime']>;
  id: Scalars['String'];
  /** When the wallet acquired the latest NFT by the artist it still holds, by the same rule as firstAcquired. */
  lastAcquired?: Maybe<Scalars['DateTime']>;
  name?: Maybe<Scalars['String']>;
  /** Held 1/1 items by the artist, counting ERC1155 copies. */
  oneOfOnesOwned: Scalars['BigInt'];
  /** Held items by the artist, counting ERC1155 copies, including unclassified items. */
  ownedAmount: Scalars['BigInt'];
  /** Held PFP items by the artist, counting ERC1155 copies. */
  pfpsOwned: Scalars['BigInt'];
  /** Up to 24 distinct held artworks, with copies grouped by NFT. */
  previewItems: Array<ArtistHolding>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** Held Series items by the artist, counting ERC1155 copies. */
  seriesOwned: Scalars['BigInt'];
  /** Held units with no classification; included in ownedAmount. */
  unclassifiedOwned: Scalars['BigInt'];
};

/** A wallet holding NFTs linked to the artist through the NFT or collection. Loan-escrowed NFTs belong to their borrower. Counts ERC1155 copies, including units attributed through held or borrowed vaults. */
export type ArtistHolderV2PreviewItemsArgs = {
  first?: Scalars['Int'];
};

export type ArtistHolderV2Connection = {
  __typename?: 'ArtistHolderV2Connection';
  edges: Array<ArtistHolderV2Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ArtistHolderV2Edge = {
  __typename?: 'ArtistHolderV2Edge';
  cursor: Scalars['String'];
  node: ArtistHolderV2;
};

/** One held artwork with its copy quantity and canonical classification. */
export type ArtistHolding = {
  __typename?: 'ArtistHolding';
  itemType?: Maybe<ItemType>;
  nft: Nft;
  quantity: Scalars['BigInt'];
};

export type ArtistHoldingConnection = {
  __typename?: 'ArtistHoldingConnection';
  edges: Array<ArtistHoldingEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ArtistHoldingEdge = {
  __typename?: 'ArtistHoldingEdge';
  cursor: Scalars['String'];
  node: ArtistHolding;
};

/** An artist's latest released work, grouped as the artist catalog groups works with groupEditions: a collection, an edition's copies, or a work of its own. */
export type ArtistLatestWork = {
  __typename?: 'ArtistLatestWork';
  item: ArtistCatalogItem;
  /** SERIES for a collection of series, COLLECTION for any other collection, EDITION for an edition's copies or an edition token of its own, and ONE_OF_ONE for a 1/1. */
  kind: ArtistWorkKind;
  /** The work's catalog first mint date: its earliest indexed mint, or a collection's original mint date when that is earlier. */
  releasedAt: Scalars['DateTime'];
};

/** An artist's sales over trailing windows and the debt of the active loans on their NFTs: principal plus the interest accrued up to now. Sales volume converts each sale to USD at the time of the sale; outstanding debt converts at current rates. */
export type ArtistMarketStats = {
  __typename?: 'ArtistMarketStats';
  activeLoansCount: Scalars['Int'];
  outstandingDebtUsd: Scalars['Float'];
  salesCount7d: Scalars['Int'];
  salesCount30d: Scalars['Int'];
  salesCount365d: Scalars['Int'];
  salesVolumeUsd7d: Scalars['Float'];
  salesVolumeUsd30d: Scalars['Float'];
  salesVolumeUsd365d: Scalars['Float'];
};

export type ArtistRankedHolder = {
  __typename?: 'ArtistRankedHolder';
  /** The holder's last 10 sales of NFTs by the artist, newest first; the holder bought when it is the receiver and sold when it is the sender. */
  activity: Array<Sale>;
  address: Scalars['Address'];
  /** Highest-ranked account type classified for this address on any chain: contract wallet, other contract, EIP-7702 delegated EOA, then EOA. Null when unclassified. */
  addressType?: Maybe<AddressType>;
  /** Held Edition items by the artist, counting ERC1155 copies. */
  editionsOwned: Scalars['BigInt'];
  /** When the wallet acquired the earliest NFT by the artist it still holds: the latest transfer or mint of that NFT to the wallet, which for an NFT escrowed in a loan or stash is the one before the escrow. The return from escrow when a loan is repaid or a stash unwrapped does not count. Null when no such transfer is recorded. */
  firstAcquired?: Maybe<Scalars['DateTime']>;
  id: Scalars['String'];
  /** When the wallet acquired the latest NFT by the artist it still holds, by the same rule as firstAcquired. */
  lastAcquired?: Maybe<Scalars['DateTime']>;
  name?: Maybe<Scalars['String']>;
  /** Held 1/1 items by the artist, counting ERC1155 copies. */
  oneOfOnesOwned: Scalars['BigInt'];
  /** Held items by the artist, counting ERC1155 copies, including unclassified items. */
  ownedAmount: Scalars['BigInt'];
  /** Cursor preceding the 50-row population page containing this holder. Clear wallet text search before using it. */
  pageAfter?: Maybe<Scalars['String']>;
  /** Held PFP items by the artist, counting ERC1155 copies. */
  pfpsOwned: Scalars['BigInt'];
  /** One-based position in the eligible population under the selected sort, before wallet text search. Wallet address breaks remaining ties. */
  populationRank: Scalars['Int'];
  /** Up to 24 distinct held artworks, with copies grouped by NFT. */
  previewItems: Array<ArtistHolding>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** Held Series items by the artist, counting ERC1155 copies. */
  seriesOwned: Scalars['BigInt'];
  /** Held units with no classification; included in ownedAmount. */
  unclassifiedOwned: Scalars['BigInt'];
  /** Estimated value in ETH of the eligible holdings: each item's stored valuation times the copies held. Refreshed every few hours, so it may lag NFT.valuation; null when none of the holdings is valued. */
  value?: Maybe<Scalars['Float']>;
};

export type ArtistRankedHolderPreviewItemsArgs = {
  first?: Scalars['Int'];
};

export type ArtistRankedHolderEdge = {
  __typename?: 'ArtistRankedHolderEdge';
  cursor: Scalars['String'];
  node: ArtistRankedHolder;
};

export enum ArtistSortField {
  ArtworksCount = 'ARTWORKS_COUNT',
  CollectionsCount = 'COLLECTIONS_COUNT',
  /** By Artist.floorPrice; artists without a floor sort last. */
  FloorPrice = 'FLOOR_PRICE',
  /** By Artist.marketCap; artists without one sort last. */
  MarketCap = 'MARKET_CAP',
  Name = 'NAME',
  OwnersTotalValue = 'OWNERS_TOTAL_VALUE',
  /** With `withAsks`, by the summed top offers, in ETH, on the artist's NFTs listed on its marketplaces, then by how many are listed. Without `withAsks` every artist ties. */
  PricedNftsTotalValue = 'PRICED_NFTS_TOTAL_VALUE',
  Sales_1D = 'SALES_1D',
  Sales_7D = 'SALES_7D',
  Sales_30D = 'SALES_30D',
  TotalVolume = 'TOTAL_VOLUME',
  /** By Artist.uniqueCollectors, as the scheduled count stores it; artists not counted yet sort last. */
  UniqueCollectors = 'UNIQUE_COLLECTORS',
  Volume_1D = 'VOLUME_1D',
  Volume_7D = 'VOLUME_7D',
  Volume_30D = 'VOLUME_30D',
  /** By Artist.volumeChange(ONE_DAY); artists without one sort last. */
  VolumeChange_1D = 'VOLUME_CHANGE_1D',
  /** By Artist.volumeChange(SEVEN_DAYS); artists without one sort last. */
  VolumeChange_7D = 'VOLUME_CHANGE_7D',
  /** By Artist.volumeChange(THIRTY_DAYS); artists without one sort last. */
  VolumeChange_30D = 'VOLUME_CHANGE_30D',
}

export type ArtistSortInput = {
  field: ArtistSortField;
  order: Ordering;
  owners?: InputMaybe<Array<Scalars['Address']>>;
};

/** The periods the artists ranking counts sales and volume over. */
export enum ArtistStatsPeriod {
  All = 'ALL',
  OneDay = 'ONE_DAY',
  SevenDays = 'SEVEN_DAYS',
  ThirtyDays = 'THIRTY_DAYS',
}

export enum ArtistType {
  Artist = 'ARTIST',
  Creator = 'CREATOR',
}

/** What kind of work an artist released. */
export enum ArtistWorkKind {
  Collection = 'COLLECTION',
  Edition = 'EDITION',
  OneOfOne = 'ONE_OF_ONE',
  Series = 'SERIES',
}

/** The artists market over one period: every sale of any artist's NFTs, through its collections and the NFTs linked to it, counted once even when two artists share it. */
export type ArtistsMarketSummary = {
  __typename?: 'ArtistsMarketSummary';
  /** The artist with the most of those sales, for ALL, where `listArtists` has no sales sort to find it; null for a window, whose sales sort ranks it, and when the period had no sale. */
  mostSoldArtist?: Maybe<Artist>;
  /** How many sales `mostSoldArtist` had over the period; null outside ALL. */
  mostSoldSales?: Maybe<Scalars['Int']>;
  /** How many sales the period had. */
  sales: Scalars['Int'];
  /** The priciest of those sales, in ETH at its currency's current rate; null when the period had none. */
  topSale?: Maybe<Sale>;
  /** Their summed price, each in ETH at its currency's current rate. */
  volume: Scalars['Float'];
};

export type AskCancelledNotification = Node &
  Notification & {
    __typename?: 'AskCancelledNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    order: Order;
    orderId: Scalars['Int'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type AskCreatedNotification = Node &
  Notification & {
    __typename?: 'AskCreatedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    order: Order;
    orderId: Scalars['Int'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type Asset = Node & {
  __typename?: 'Asset';
  accessTypeName: Scalars['String'];
  cacheUrl?: Maybe<Scalars['String']>;
  contentTypeMime: Scalars['String'];
  data: Scalars['String'];
  id: Scalars['String'];
};

export type AssetDataArgs = {
  preferCached?: Scalars['Boolean'];
};

export type Auction = Node & {
  __typename?: 'Auction';
  duration?: Maybe<Scalars['BigInt']>;
  endTime?: Maybe<Scalars['DateTime']>;
  highestBid?: Maybe<Bid>;
  id: Scalars['String'];
  loan: MultiSourceLoan;
  minBid: Scalars['BigInt'];
  originator?: Maybe<Scalars['Address']>;
  settler?: Maybe<Scalars['Address']>;
  startTime?: Maybe<Scalars['DateTime']>;
  status: Scalars['String'];
  triggerFee?: Maybe<Scalars['BigInt']>;
};

export type AuctionBidConfirmationNotification = Node &
  Notification & {
    __typename?: 'AuctionBidConfirmationNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    bid: Bid;
    bidId: Scalars['Int'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type AuctionConnection = {
  __typename?: 'AuctionConnection';
  edges: Array<AuctionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type AuctionEdge = {
  __typename?: 'AuctionEdge';
  cursor: Scalars['String'];
  node: Auction;
};

export type AuctionEndedNotification = Node &
  Notification & {
    __typename?: 'AuctionEndedNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export enum AuctionSortField {
  EndTime = 'END_TIME',
}

export type AuctionSortInput = {
  field: AuctionSortField;
  order: Ordering;
};

export type AuctionStartedNotification = Node &
  Notification & {
    __typename?: 'AuctionStartedNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export enum AuctionStatus {
  Ended = 'ENDED',
  Live = 'LIVE',
  Past = 'PAST',
  Upcoming = 'UPCOMING',
}

/** A liquidation auction the viewer won that nobody has settled yet: settling it hands the viewer the NFT. */
export type AuctionToSettle = NeedsActionItem & {
  __typename?: 'AuctionToSettle';
  auction: Auction;
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
  winningBid: Bid;
};

export type AuctionWonNotification = Node &
  Notification & {
    __typename?: 'AuctionWonNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export enum AutoBidMode {
  Margin = 'MARGIN',
  Outbid = 'OUTBID',
}

export enum AutoBidParkedReason {
  BelowMin = 'BELOW_MIN',
  UnknownFloor = 'UNKNOWN_FLOOR',
}

export type AutoBidRule = Node & {
  __typename?: 'AutoBidRule';
  /** The rung the market calls for now; null when parked. */
  activeRung?: Maybe<AutoBidRung>;
  capacity: Scalars['Int'];
  collection: Collection;
  collectionId: Scalars['Int'];
  createdDate: Scalars['DateTime'];
  currencyAddress: Scalars['Address'];
  expiration: Scalars['DateTime'];
  /** NFTs the rule has bought so far. */
  fills: Scalars['Int'];
  floorCap?: Maybe<Scalars['BigInt']>;
  id: Scalars['String'];
  maker: Scalars['Address'];
  marginBps?: Maybe<Scalars['Int']>;
  maxPrice: Scalars['BigInt'];
  minPrice: Scalars['BigInt'];
  mode: AutoBidMode;
  /** The best competing bid is at or over maxPrice, so the rule sits at its top rung and cannot outbid it. */
  outbidBeyondMax: Scalars['Boolean'];
  outbidIncrement?: Maybe<Scalars['BigInt']>;
  /** Why an ACTIVE rule has no visible bid; null while one is visible. */
  parkedReason?: Maybe<AutoBidParkedReason>;
  /** The ladder, lowest rung first. */
  rungs: Array<AutoBidRung>;
  /** What those fills cost in total, fees included. */
  spent: Scalars['BigInt'];
  status: AutoBidRuleStatus;
  stoppedReason?: Maybe<AutoBidStopReason>;
  updatedDate: Scalars['DateTime'];
};

export type AutoBidRuleConnection = {
  __typename?: 'AutoBidRuleConnection';
  edges: Array<AutoBidRuleEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type AutoBidRuleEdge = {
  __typename?: 'AutoBidRuleEdge';
  cursor: Scalars['String'];
  node: AutoBidRule;
};

export type AutoBidRuleInput = {
  /** How many NFTs the rule may buy in total. */
  capacity: Scalars['Int'];
  collectionId: Scalars['Int'];
  currencyAddress: Scalars['Address'];
  expirationTime: Scalars['BigInt'];
  /** Stops the rule, hiding its bids, once the floor falls under it. */
  floorCap?: InputMaybe<Scalars['BigInt']>;
  /** MARGIN: the discount on the floor, in basis points. */
  marginBps?: InputMaybe<Scalars['Int']>;
  maxPrice: Scalars['BigInt'];
  minPrice: Scalars['BigInt'];
  mode: AutoBidMode;
  /** OUTBID: how much over the best competing bid to go. */
  outbidIncrement?: InputMaybe<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
};

export type AutoBidRuleSignatureRequest = AutoBidRule | SignatureRequest;

export enum AutoBidRuleStatus {
  Active = 'ACTIVE',
  Cancelled = 'CANCELLED',
  Completed = 'COMPLETED',
  Expired = 'EXPIRED',
  Paused = 'PAUSED',
  Stopped = 'STOPPED',
}

export type AutoBidRung = {
  __typename?: 'AutoBidRung';
  order: Order;
  position: Scalars['Int'];
  price: Scalars['BigInt'];
};

export enum AutoBidStopReason {
  FloorCap = 'FLOOR_CAP',
}

export type BnplOrderInput = {
  amounts: Array<Scalars['BigInt']>;
  contractAddress: Scalars['Address'];
  creditPurchaseExecution?: InputMaybe<CreditPurchaseExecutionInput>;
  /** When the borrower's signed loan execution data expires, at most the server's configured lifetime ahead (five minutes by default). Required unless creditPurchaseExecution sets the deadline. */
  emitExpirationTime?: InputMaybe<Scalars['BigInt']>;
  emitSignature?: InputMaybe<Scalars['Signature']>;
  extraSeaportData?: InputMaybe<Scalars['Hex']>;
  loanDuration: Scalars['BigInt'];
  offerIds: Array<Scalars['String']>;
  signature?: InputMaybe<Scalars['Signature']>;
  tokenId: Scalars['BigInt'];
};

/** NFTs a long-time owner is selling after a time off the market. Every ask of the NFT counts, whatever its marketplace, except private and stealth ones. */
export type BackOnTheMarketInput = {
  /** The maker of the best ask has held the NFT for at least this long, counted from the date `NFT.acquiredAt` gives. */
  heldForSeconds: Scalars['Int'];
  /** The listing began at or after this date. It begins with the first ask after `unlistedForSeconds` without any, so a reprice does not move it. */
  listingBeganSince: Scalars['DateTime'];
  /** No ask was live for this long before the listing began. */
  unlistedForSeconds: Scalars['Int'];
};

/** An open offer the best-offer policy picks for one duration (pixel_backend/lending/lib/best_offer.py): offers are grouped by duration and scored by net principal discounted by the cost of a configured horizon at their effective APR, so a slightly smaller offer at a much lower APR outranks a bigger one. The candidates are the open, unexpired offers of the item's wrap family, each target ranking at most its largest best_offer_candidate_limit offers of each kind. With the policy flag off the score is the net principal and the headline is the largest net principal among them, which is the offer maxNetPrincipalOffer returns except where that field keeps an expired offer or misses a twin's. */
export type BestOffer = {
  __typename?: 'BestOffer';
  duration: Scalars['BigInt'];
  /** Full-term effective APR with the fee prorated, floored. */
  eaprBps: Scalars['BigInt'];
  netPrincipal: Scalars['BigInt'];
  offer: Offer;
  roles: Array<BestOfferRole>;
  /** Net principal discounted by the horizon's cost, floored; in ETH base units when no currency was asked, else in the offer's. */
  score: Scalars['BigInt'];
};

/** The best collection offer on a collection your account holds rose. `netAmount` is what a seller receives from the new best offer and `previousNetAmount` the highest best offer of the day before it, both in `currency`. */
export type BestOfferImprovedNotification = Node &
  Notification & {
    __typename?: 'BestOfferImprovedNotification';
    /** The collection the offer was placed on. */
    collection: Collection;
    createdOn: Scalars['DateTime'];
    /** Never null; nullable as `WatchedNftNotification.currency` is, so one query can select both. */
    currency?: Maybe<Currency>;
    id: Scalars['String'];
    netAmount: Scalars['BigInt'];
    notificationType: Scalars['String'];
    previousNetAmount: Scalars['BigInt'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

/** BEST is the headline pick; MOST_FUNDING and LOWEST_COST mark a pick that also leads its duration on net principal or on effective APR; LONGEST_DURATION marks the pick of the longest duration on offer. */
export enum BestOfferRole {
  Best = 'BEST',
  LongestDuration = 'LONGEST_DURATION',
  LowestCost = 'LOWEST_COST',
  MostFunding = 'MOST_FUNDING',
}

export type Bid = Node & {
  __typename?: 'Bid';
  amount: Scalars['BigInt'];
  auction: Auction;
  auctionId: Scalars['String'];
  bidder: Scalars['Address'];
  bidderName?: Maybe<Scalars['String']>;
  bidderProfilePictureUrl?: Maybe<Scalars['String']>;
  id: Scalars['String'];
  indexInBlock: Scalars['Int'];
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
};

export type BidBudget = {
  __typename?: 'BidBudget';
  cancelled: Scalars['Boolean'];
  currencyAddress: Scalars['Address'];
  id: Scalars['Int64'];
  maker: Scalars['Address'];
  /** Most NFTs the budget's bids may buy; null when uncapped. */
  maxQuantity?: Maybe<Scalars['BigInt']>;
  /** Most the budget's bids may pay in total, fees included; null when uncapped. */
  maxSpend?: Maybe<Scalars['BigInt']>;
  /** The `zoneHash` every bid in the budget is signed with. */
  zoneHash: Scalars['Hash'];
};

export type BidBudgetInput = {
  /** ERC20 every bid in the budget pays in. */
  currencyAddress: Scalars['Address'];
  /** Most NFTs the budget's bids may buy in total. */
  maxQuantity?: InputMaybe<Scalars['BigInt']>;
  /** Most the budget's bids may pay in total, fees included. */
  maxSpend?: InputMaybe<Scalars['BigInt']>;
};

export type BidConnection = {
  __typename?: 'BidConnection';
  edges: Array<BidEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type BidEdge = {
  __typename?: 'BidEdge';
  cursor: Scalars['String'];
  node: Bid;
};

export type BidFulfillInput = {
  nftId: Scalars['Int'];
  orderId: Scalars['Int64'];
};

export type BidHistory = {
  __typename?: 'BidHistory';
  price: Scalars['Float'];
  timestamp: Scalars['DateTime'];
  value: Scalars['Float'];
};

export type BidNearListingNotification = Node &
  Notification & {
    __typename?: 'BidNearListingNotification';
    bidCurrency: Currency;
    bidNetAmount: Scalars['BigInt'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    nft: Nft;
    nftId: Scalars['Int'];
    notificationType: Scalars['String'];
    order: Order;
    orderId: Scalars['Int'];
    readOn?: Maybe<Scalars['DateTime']>;
    threshold: Scalars['Float'];
    user: User;
  };

export enum BidSortField {
  Bid = 'BID',
  HighestBid = 'HIGHEST_BID',
}

export type BidSortInput = {
  field: BidSortField;
  order: Ordering;
};

/** The bids that changed since the last update, or `resync` (with no bids) when the client should reload its bids instead: too many changed, a bid it cannot show turned active, or the stream missed some. */
export type BidUpdates = {
  __typename?: 'BidUpdates';
  bids: Array<LiveBid>;
  resync: Scalars['Boolean'];
};

/** The two transactions that accept a bid with loan, in order: `validateCalldata` to `seaportAddress`, then the purchase bundler's `buy` with `emitCalldata` at `purchaseBundlerAddress`. */
export type BidWithLoanFill = {
  __typename?: 'BidWithLoanFill';
  emitCalldata: Scalars['Hex'];
  purchaseBundlerAddress: Scalars['Address'];
  seaportAddress: Scalars['Address'];
  validateCalldata: Scalars['Hex'];
};

/** A bid on one NFT that a loan pays for when its owner accepts: the bidder brings `downPayment` and borrows the rest of the price. */
export type BidWithLoanOrder = Event &
  Node &
  Order & {
    __typename?: 'BidWithLoanOrder';
    /** Always true: `cancelTradeOrders` cancels a bid with loan without a transaction, whatever its age. */
    cancelsOffChain: Scalars['Boolean'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    /** What the bidder pays from their wallet when the bid is filled. */
    downPayment: Scalars['BigInt'];
    /** Always empty. A bid with loan's signed execution leaves the backend only through `getBidWithLoanFill`, for the owner accepting it. */
    emitCalldata: Scalars['Hex'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    /** Whether the owner has already fetched the signed execution. Once true, cancelling the bid no longer stops them: revoke the purchase bundler's allowance as well. */
    fillServed: Scalars['Boolean'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    /** How long the loan lasts, in seconds. */
    loanDuration: Scalars['BigInt'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nft: Nft;
    nftId: Scalars['Int'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

/** A bid on one NFT that a loan pays for when its owner accepts: the bidder brings `downPayment` and borrows the rest of the price. */
export type BidWithLoanOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

/** A bid on one NFT that a loan pays for when its owner accepts: the bidder brings `downPayment` and borrows the rest of the price. */
export type BidWithLoanOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type BidWithLoanOrderInput = {
  amounts: Array<Scalars['BigInt']>;
  contractAddress: Scalars['Address'];
  currencyAddress: Scalars['Address'];
  emitSignature?: InputMaybe<Scalars['Signature']>;
  /** When the bid and the borrower's signed loan execution expire, at most the server's configured lifetime ahead (seven days by default). */
  expirationTime: Scalars['BigInt'];
  loanDuration: Scalars['BigInt'];
  offerIds: Array<Scalars['String']>;
  /** What the NFT's owner is asked to list it for, fees and royalties included, as in a listing. */
  price: Scalars['BigInt'];
  /** When the bid starts, which the ask it dictates is built with. Send the same value in both calls: it is part of what the borrower signs. At most a few minutes old. */
  startTime: Scalars['BigInt'];
  tokenId: Scalars['BigInt'];
};

export type BidWithLoanOrderSignatureRequest = BidWithLoanOrder | SignatureRequest;

export type BigIntCurrencyAmount = {
  __typename?: 'BigIntCurrencyAmount';
  amount: Scalars['BigInt'];
  currency: Currency;
};

export type BigIntInterval = {
  max?: InputMaybe<Scalars['BigInt']>;
  min?: InputMaybe<Scalars['BigInt']>;
};

/** An open loan on Blur's Blend as the Blend backfill last replayed it: the fields Blend hashes into liens(lienId). Rows lag the chain since the last backfill, so check one against the contract before acting on it. */
export type BlendLien = {
  __typename?: 'BlendLien';
  amount: Scalars['BigInt'];
  auctionDuration: Scalars['BigInt'];
  auctionStartBlock: Scalars['BigInt'];
  borrower: Scalars['Address'];
  collection: Scalars['Address'];
  /** The block of the last event the backfill applied to the lien. */
  lastEventBlock: Scalars['BigInt'];
  lender: Scalars['Address'];
  lienId: Scalars['BigInt'];
  rate: Scalars['BigInt'];
  startTime: Scalars['BigInt'];
  tokenId: Scalars['BigInt'];
};

export enum BlockchainEnum {
  Ethereum = 'ETHEREUM',
  Hyperliquid = 'HYPERLIQUID',
  Robinhood = 'ROBINHOOD',
}

/** A borrower's request to renegotiate or top up a loan the viewer lends, which the viewer has not answered with a renegotiation offer since it was made. Exactly one of renegotiationRequest and topUpRequest is set. */
export type BorrowerRequest = NeedsActionItem & {
  __typename?: 'BorrowerRequest';
  /** When the request expires. */
  deadline: Scalars['DateTime'];
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  loan: MultiSourceLoan;
  /** The terms the borrower asks for, on a renegotiation request. */
  renegotiationRequest?: Maybe<RenegotiationRequest>;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
  /** The amount and rate the borrower asks for, on a top-up request. */
  topUpRequest?: Maybe<TopUpRequest>;
};

export type BulkNftOrdersInput = {
  /** The maker's Seaport counter, which every order is built with. Optional: GONDI looks it up when it is missing. A signed order whose counter is not the maker's current one is rejected. */
  counter?: InputMaybe<Scalars['BigInt']>;
  /** Also lists each ask on OpenSea at the same price, or at its `openSeaPrice`, signed with the same signature; public asks on Ethereum only. With public WETH bids on ERC-721 items on Ethereum instead, also bids on OpenSea for each, at its `openSeaPrice` on OpenSea's 0.01 WETH steps; each bid's cancel is signed on a further call (`openSeaCancelSignature` for one bid, `openSeaCancelSignatures` for several), and GONDI sends it once the NFT reaches the bidder or the GONDI bid is cancelled. */
  listOnOpenSea?: Scalars['Boolean'];
  /** Lists each ask on OpenSea only: the typedData holds the OpenSea listings alone, no GONDI order is stored and `orders` comes back empty, and each listing is reported PENDING with its `id`, by which listOpenSeaListingResults and relistOpenSeaListings name it. Needs listOnOpenSea; public asks on Ethereum only, so a batch holding a bid, a private ask or another chain is refused. */
  onlyOnOpenSea?: Scalars['Boolean'];
  /** The maker's signature of the cancel of the OpenSea bid that twins the batch's item bid, asked for by the SignatureRequest with key `openSeaCancelSignature` that follows the bulk signature. Needs listOnOpenSea. */
  openSeaCancelSignature?: InputMaybe<Scalars['Signature']>;
  /** With several item bids, the maker's signatures of the cancels of the OpenSea bids that twin them, in the order of the bids. Each SignatureRequest with key `openSeaCancelSignatures` that follows the bulk signature asks for the next one: append its signature and call again. Needs listOnOpenSea. */
  openSeaCancelSignatures?: InputMaybe<Array<Scalars['Signature']>>;
  orders: Array<SingleNftOrderInput>;
  signature?: InputMaybe<Scalars['Signature']>;
};

export type BulkNftOrdersResult = {
  __typename?: 'BulkNFTOrdersResult';
  /** One entry per ask when listOnOpenSea was set, else none. */
  openSeaListings: Array<OpenSeaListingResult>;
  orders: Array<SingleNftOrder>;
};

export type BulkNftOrdersResultSignatureRequest = BulkNftOrdersResult | SignatureRequest;

export type BuyNowPayLaterOrder = Event &
  Node &
  Order & {
    __typename?: 'BuyNowPayLaterOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    emitCalldata: Scalars['Hex'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nft: Nft;
    nftId: Scalars['Int'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type BuyNowPayLaterOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type BuyNowPayLaterOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type BuyNowPayLaterOrderSignatureRequestExtraSeaportData =
  | BuyNowPayLaterOrder
  | ExtraSeaportData
  | SignatureRequest;

export enum BuyOfferStanding {
  Outbid = 'OUTBID',
  Top = 'TOP',
}

export type CancelAllOrdersCalldata = {
  __typename?: 'CancelAllOrdersCalldata';
  calldata: Scalars['Hex'];
  marketPlaceAddress: Scalars['Address'];
};

export type CancelTradeOrdersResult = {
  __typename?: 'CancelTradeOrdersResult';
  /** The on-chain cancel of `onChainOrderIds`, one transaction per marketplace, as `getCancelOrdersCalldata` returns it. */
  cancelOrdersCalldata: Array<CancelAllOrdersCalldata>;
  /** Orders cancelled without a transaction. */
  cancelledOrders: Array<Order>;
  /** Orders that still need Seaport's on-chain cancel. */
  onChainOrderIds: Array<Scalars['Int64']>;
};

/** An NFT collection. */
export type Collection = Node & {
  __typename?: 'Collection';
  actionsEnabled: Scalars['Boolean'];
  artistArtworksCount: Scalars['Int'];
  artistFloorPrice?: Maybe<CurrencyAmount>;
  artistNumberOfSales1d: Scalars['Int'];
  /** Up to three holders of the artist's NFTs in the collection, the same NFTs artistUniqueCollectorsCount counts owners of, most NFTs held first. Holdings follow the artist's Collectors tab (ERC1155 balances, the borrower of an NFT in an active loan), and only eligible collectors show: no burn or mint wallet of the artist, custodial platform or plain contract. */
  artistTopCollectors: Array<MarketOverviewWallet>;
  /** Up to 5 of the artist's works in the collection with the highest single sale, highest first, valued as Artist.topWorks values them. The works are the NFTs artistTopCollectors ranks holders of. Empty when none of them has a priced sale. */
  artistTopWorks: Array<Nft>;
  artistTotalVolume1d: Scalars['Float'];
  artistUniqueCollectorsCount: Scalars['Int'];
  artists: Array<Artist>;
  authorizerZone?: Maybe<Scalars['Address']>;
  bannerImage?: Maybe<Asset>;
  /** The best-offer policy's headline pick over this collection's collection offers, what any holder can take. The viewer is advisory: their accepted loans choose the default duration. */
  bestOffer?: Maybe<BestOffer>;
  /** The best-offer policy's pick for each duration on offer, shortest first. */
  bestOffersByDuration: Array<BestOffer>;
  /** Whether a collection bid can be published on the collection. False when its actions are disabled, and for a collection spanning a whole contract Gondi indexes only part of, where the bid would reach tokens it does not list. Trait, set and single-NFT bids do not depend on it. */
  collectionBidsEnabled: Scalars['Boolean'];
  collectionUrl?: Maybe<Scalars['String']>;
  contractData: ContractData;
  description?: Maybe<Scalars['String']>;
  discordUrl?: Maybe<Scalars['String']>;
  editionIds: Array<Scalars['Int']>;
  /** Units of the collection's ERC1155 NFTs summed over the holder balances the indexer tracks. The tracked holder set can be partial, so this may undercount. Null for other token standards and when no holder balance is tracked. */
  erc1155Supply?: Maybe<Scalars['BigInt']>;
  externalUrl?: Maybe<Scalars['String']>;
  /** Number of users following this collection. */
  followersCount: Scalars['Int'];
  /** The collection's genre, from the category OpenSea files it under; Art Blocks and Braindrops releases are generative art. Null when OpenSea gives it no category with a genre. Items on a contract that mints many artists' works carry their own genre. */
  genre?: Maybe<Genre>;
  hasTransferValidator: Scalars['Boolean'];
  holderStatistics?: Maybe<CollectionHolderStatistics>;
  id: Scalars['String'];
  image?: Maybe<Asset>;
  imageId?: Maybe<Scalars['String']>;
  /** Whether the collection is one of the liquidity program's. */
  inLiquidityProgram: Scalars['Boolean'];
  /** Whether the authenticated user follows this collection. */
  isFollowed: Scalars['Boolean'];
  itemType?: Maybe<ItemType>;
  loansEnabled: Scalars['Boolean'];
  maxNetPrincipalOffer?: Maybe<CollectionOffer>;
  name?: Maybe<Scalars['String']>;
  nftsCount?: Maybe<Scalars['Int']>;
  platformFees: Array<PlatformFee>;
  /** The platforms that published the collection, as the search words that find it: artblocks, ab500 (the Art Blocks 500), braindrops and fellowship. Empty for any other collection. */
  platformTags: Array<Scalars['String']>;
  /** Up to 10 preview NFTs for the collection, optionally filtered by artist. When an artist_id is provided, only NFTs associated with that artist are returned; otherwise any NFTs from the collection, ordered by token_id. */
  previewNfts: Array<Nft>;
  rarityEnabled: Scalars['Boolean'];
  royalties: Array<Royalty>;
  seaportConduitKey: Scalars['Hash'];
  slug: Scalars['String'];
  statistics: CollectionStatistics;
  supply?: Maybe<Scalars['BigInt']>;
  /** The curated tags on the whole collection, which each of its items carries too. */
  tags: Array<Tag>;
  /** The collection's five items the valuation model values highest, highest first, as of its collection's last valuation refresh. Items it has not priced are left out, so it can hold fewer or none. */
  topNfts: Array<Nft>;
  traitOffersEnabled: Scalars['Boolean'];
  twitterUsername?: Maybe<Scalars['String']>;
  uniqueCollectors: Scalars['Int'];
  verified: Scalars['Boolean'];
  whitelistedSupply: Scalars['Int'];
  wrappedCollection?: Maybe<Collection>;
  wrappedCollectionId?: Maybe<Scalars['Int']>;
  wrapperCollections: Array<Collection>;
};

/** An NFT collection. */
export type CollectionArtistArtworksCountArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistFloorPriceArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistNumberOfSales1dArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistTopCollectorsArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistTopWorksArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistTotalVolume1dArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionArtistUniqueCollectorsCountArgs = {
  artistId: Scalars['Int'];
};

/** An NFT collection. */
export type CollectionBestOfferArgs = {
  currencyAddress: Scalars['Address'];
  viewerAddress?: InputMaybe<Scalars['Address']>;
};

/** An NFT collection. */
export type CollectionBestOffersByDurationArgs = {
  currencyAddress: Scalars['Address'];
  viewerAddress?: InputMaybe<Scalars['Address']>;
};

/** An NFT collection. */
export type CollectionMaxNetPrincipalOfferArgs = {
  currencyAddress: Scalars['Address'];
};

/** An NFT collection. */
export type CollectionPlatformFeesArgs = {
  marketplace?: InputMaybe<MarketPlaceType>;
  operation: PlatformFeeOperationType;
};

/** An NFT collection. */
export type CollectionPreviewNftsArgs = {
  artistId?: InputMaybe<Scalars['Int']>;
};

export type CollectionConnection = {
  __typename?: 'CollectionConnection';
  edges: Array<CollectionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type CollectionEdge = {
  __typename?: 'CollectionEdge';
  cursor: Scalars['String'];
  node: Collection;
};

export type CollectionEventsCountByDayAndCurrency = {
  __typename?: 'CollectionEventsCountByDayAndCurrency';
  auctions: Scalars['BigInt'];
  buyouts: Scalars['BigInt'];
  defaults: Scalars['BigInt'];
  foreclosings: Scalars['BigInt'];
  originations: Scalars['BigInt'];
  refinancings: Scalars['BigInt'];
  renegotiations: Scalars['BigInt'];
  repayments: Scalars['BigInt'];
  topUps: Scalars['BigInt'];
};

/** A collection whose floor moved over a snapshot's period. */
export type CollectionFloorChange = {
  __typename?: 'CollectionFloorChange';
  /** The floor's change over the period, in percent. */
  change: Scalars['Float'];
  collection: Collection;
};

/** The orders listCollectionFollows takes. */
export enum CollectionFollowSortField {
  /** The floor price in ETH terms; collections without one go last. */
  FloorPrice = 'FLOOR_PRICE',
  /** The floor price now over the floor a day ago; collections without both go last. */
  FloorPrice_1DChange = 'FLOOR_PRICE_1D_CHANGE',
  /** The floor price now over the floor 7 days ago; collections without both go last. */
  FloorPrice_7DChange = 'FLOOR_PRICE_7D_CHANGE',
  /** The floor price now over the floor 30 days ago; collections without both go last. */
  FloorPrice_30DChange = 'FLOOR_PRICE_30D_CHANGE',
  /** When the wallet followed the collection. */
  FollowedAt = 'FOLLOWED_AT',
  /** The floor price in ETH terms times the supply; shared contracts and collections without either go last. */
  MarketCap = 'MARKET_CAP',
  Name = 'NAME',
  /** The principal of the open loans across the wrap family, in USD (TVL); collections without any go last. */
  TotalOutstandingPrincipal = 'TOTAL_OUTSTANDING_PRINCIPAL',
  TotalVolume_1D = 'TOTAL_VOLUME_1D',
  TotalVolume_7D = 'TOTAL_VOLUME_7D',
  TotalVolume_30D = 'TOTAL_VOLUME_30D',
}

export type CollectionFollowSortInput = {
  field: CollectionFollowSortField;
  order: Ordering;
};

export enum CollectionHolderSortField {
  OwnedAmount = 'OWNED_AMOUNT',
  /** ETH the holder bought plus sold in the collection since the list's since, the same sum as Holder.acquired plus Holder.sold; holders with equal volume follow by owned amount. */
  Volume = 'VOLUME',
}

export type CollectionHolderSortInput = {
  field: CollectionHolderSortField;
  order: Ordering;
};

/** Daily snapshot of a collection's holder-distribution statistics. */
export type CollectionHolderStatistics = Node & {
  __typename?: 'CollectionHolderStatistics';
  collectionId: Scalars['Int'];
  /** Wallet counts per size bucket (1, 2-5, 6-20, 21-100, over 100). */
  holders: Array<Scalars['Int']>;
  id: Scalars['String'];
  /** NFT counts held per size bucket, parallel to `holders`. */
  items: Array<Scalars['Int']>;
  nakamotoCoefficient: Scalars['Int'];
  netBuyers30Days: Scalars['Int'];
  netSellers30Days: Scalars['Int'];
  newHolders30Days: Scalars['Int'];
  supply: Scalars['Int'];
  timestamp: Scalars['DateTime'];
  top10Count: Scalars['Int'];
  top10NetFlow30Days: Scalars['Int'];
  topHolderAddress?: Maybe<Scalars['Address']>;
  topHolderCount: Scalars['Int'];
  topHolders: TopHoldersInfo;
  topMoverAddress?: Maybe<Scalars['Address']>;
  topMoverNetFlow30Days?: Maybe<Scalars['Int']>;
  uniqueHolders: Scalars['Int'];
};

export type CollectionLoansData = {
  __typename?: 'CollectionLoansData';
  maxAprBps: Scalars['Float'];
  maxPrincipalAmount: Scalars['BigInt'];
  maxRemainingTime: Scalars['BigInt'];
  minAprBps: Scalars['Float'];
  minPrincipalAmount: Scalars['BigInt'];
  minRemainingTime: Scalars['BigInt'];
};

export type CollectionMarketDepth = {
  __typename?: 'CollectionMarketDepth';
  asOf: Scalars['DateTime'];
  asks: Array<MarketDepthLevel>;
  bids: Array<MarketDepthLevel>;
  nativeCurrencyAddress: Scalars['Address'];
  omittedCount: Scalars['Int'];
};

export type CollectionOffer = Event &
  Node &
  Offer & {
    __typename?: 'CollectionOffer';
    aprBps: Scalars['BigInt'];
    availablePrincipalAmount: Scalars['BigInt'];
    borrowerAddress?: Maybe<Scalars['Address']>;
    borrowerName?: Maybe<Scalars['String']>;
    borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
    capacity: Scalars['BigInt'];
    collateralAddress?: Maybe<Scalars['Address']>;
    collection: Collection;
    collectionId?: Maybe<Scalars['Int']>;
    consumedCapacity: Scalars['BigInt'];
    contractAddress: Scalars['Address'];
    createdDate?: Maybe<Scalars['DateTime']>;
    currency: Currency;
    duration: Scalars['BigInt'];
    expirationTime: Scalars['BigInt'];
    fee: Scalars['BigInt'];
    hidden?: Maybe<Scalars['Boolean']>;
    id: Scalars['String'];
    lenderAddress?: Maybe<Scalars['Address']>;
    lenderAllowance?: Maybe<Scalars['BigInt']>;
    lenderAvailableBalance?: Maybe<Scalars['BigInt']>;
    lenderName?: Maybe<Scalars['String']>;
    lenderProfilePictureUrl?: Maybe<Scalars['String']>;
    lenderRefinanceDisabled: Scalars['Boolean'];
    maxPrincipal: Scalars['BigInt'];
    maxSeniorRepayment: Scalars['BigInt'];
    /**
     * Deprecated field: use maxSeniorRepayment instead.
     * @deprecated Use maxSeniorRepayment instead.
     */
    maxTrancheFloor: Scalars['BigInt'];
    netPrincipal: Scalars['BigInt'];
    nftId?: Maybe<Scalars['Int']>;
    offerHash?: Maybe<Scalars['Hash']>;
    offerId: Scalars['BigInt'];
    principalAddress: Scalars['Address'];
    principalAmount: Scalars['BigInt'];
    repayment: Scalars['BigInt'];
    requiresLiquidation?: Maybe<Scalars['Boolean']>;
    signature?: Maybe<Scalars['Signature']>;
    signerAddress?: Maybe<Scalars['Address']>;
    statistics: CollectionOfferStatistics;
    status: Scalars['String'];
    timestamp: Scalars['DateTime'];
    validators: Array<OfferValidator>;
  };

export type CollectionOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  collectionId: Scalars['Int'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signerAddress?: InputMaybe<Scalars['Address']>;
};

export type CollectionOfferStatistics = {
  __typename?: 'CollectionOfferStatistics';
  acceptedLoans: Scalars['Int'];
  consumedCapacity: Scalars['BigInt'];
};

export type CollectionOrder = Event &
  Node &
  Order & {
    __typename?: 'CollectionOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    collection: Collection;
    collectionId: Scalars['Int'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type CollectionOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type CollectionOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type CollectionOrderInput = {
  amount?: InputMaybe<Scalars['BigInt']>;
  /** A `BidBudget` of the caller to add this bid to. The bid is restricted to the budget zone, which stops its fills once the budget is used up. */
  budgetId?: InputMaybe<Scalars['Int64']>;
  collectionId: Scalars['Int'];
  /** The maker's Seaport counter, which the order is built with. Optional: GONDI looks it up when it is missing. A signed order whose counter is not the maker's current one is rejected. */
  counter?: InputMaybe<Scalars['BigInt']>;
  currencyAddress: Scalars['Address'];
  expirationTime: Scalars['BigInt'];
  fees?: InputMaybe<Array<OrderFee>>;
  isAsk?: InputMaybe<Scalars['Boolean']>;
  maxExecutions?: InputMaybe<Scalars['BigInt']>;
  price?: InputMaybe<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
};

export type CollectionOrderSignatureRequest = CollectionOrder | SignatureRequest;

export enum CollectionOrderType {
  Collection = 'COLLECTION',
  MultipleTrait = 'MULTIPLE_TRAIT',
  SetBid = 'SET_BID',
  SingleNft = 'SINGLE_NFT',
  Trait = 'TRAIT',
}

export type CollectionSignedOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  collectionId: Scalars['Int'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  offerHash: Scalars['Hash'];
  offerId: Scalars['BigInt'];
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signature: Scalars['Signature'];
  signerAddress?: InputMaybe<Scalars['Address']>;
};

export enum CollectionSortField {
  ArtistFirstMintDate = 'ARTIST_FIRST_MINT_DATE',
  ArtistFloorPrice = 'ARTIST_FLOOR_PRICE',
  ArtistNumberOfSales_1D = 'ARTIST_NUMBER_OF_SALES_1D',
  ArtistTotalVolume_1D = 'ARTIST_TOTAL_VOLUME_1D',
  ContractCreatedDate = 'CONTRACT_CREATED_DATE',
  DateAdded = 'DATE_ADDED',
  FloorPrice = 'FLOOR_PRICE',
  FloorPrice_1DChange = 'FLOOR_PRICE_1D_CHANGE',
  FloorPrice_7DChange = 'FLOOR_PRICE_7D_CHANGE',
  FloorPrice_30DChange = 'FLOOR_PRICE_30D_CHANGE',
  HighestBid = 'HIGHEST_BID',
  LendersOutstandingPrincipal = 'LENDERS_OUTSTANDING_PRINCIPAL',
  ListingCount = 'LISTING_COUNT',
  LoanCount = 'LOAN_COUNT',
  MarketCap = 'MARKET_CAP',
  Name = 'NAME',
  NumberOfSales_1D = 'NUMBER_OF_SALES_1D',
  NumberOfSales_7D = 'NUMBER_OF_SALES_7D',
  NumberOfSales_30D = 'NUMBER_OF_SALES_30D',
  OfferCount = 'OFFER_COUNT',
  OutstandingPrincipal = 'OUTSTANDING_PRINCIPAL',
  OwnersTotalValue = 'OWNERS_TOTAL_VALUE',
  SaleListingCount = 'SALE_LISTING_COUNT',
  /** The listings SALE_LISTING_COUNT counts, as a share of the collection's supply (Collection.nftsCount); collections without a sampled supply go last. */
  SaleListingShare = 'SALE_LISTING_SHARE',
  /** By the summed top offers, in ETH, on the NFTs anyone can buy on the sort's marketplaces (the listings SALE_LISTING_COUNT counts), then by that count. */
  SaleListingValue = 'SALE_LISTING_VALUE',
  Supply = 'SUPPLY',
  TotalLoanVolume = 'TOTAL_LOAN_VOLUME',
  TotalOutstandingPrincipal = 'TOTAL_OUTSTANDING_PRINCIPAL',
  TotalVolume = 'TOTAL_VOLUME',
  TotalVolume_1D = 'TOTAL_VOLUME_1D',
  TotalVolume_7D = 'TOTAL_VOLUME_7D',
  TotalVolume_30D = 'TOTAL_VOLUME_30D',
  TrendingVolume = 'TRENDING_VOLUME',
}

export type CollectionSortInput = {
  artistId?: InputMaybe<Scalars['Int']>;
  field: CollectionSortField;
  lenders?: InputMaybe<Array<Scalars['Address']>>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  minNumberOfSales?: InputMaybe<Scalars['BigInt']>;
  order: Ordering;
  owners?: InputMaybe<Array<Scalars['Address']>>;
  principalAddress?: InputMaybe<Scalars['Address']>;
};

export type CollectionStatistics = {
  __typename?: 'CollectionStatistics';
  /** @deprecated Use highest_bid instead. */
  bestOffer?: Maybe<CurrencyAmount>;
  /** Items whose current owner is a burn address: the zero address, a known burn wallet, or the collection's own contract. They count towards nfts_count. Null until the collection has been sampled. */
  burnedNftsCount?: Maybe<Scalars['Int']>;
  floorPrice?: Maybe<CurrencyAmount>;
  floorPrice1d?: Maybe<Scalars['Float']>;
  floorPrice7d?: Maybe<Scalars['Float']>;
  floorPrice30d?: Maybe<Scalars['Float']>;
  /** Last recorded floor at or before timestamp, normalized to ETH. Uses the lowest available floor across the collection's wrap family. Null when no normalized sample is available. */
  floorPriceAt?: Maybe<Scalars['Float']>;
  floorPriceHistory: Array<FloatStatHistory>;
  /** Highest active bid applicable to any item in this collection, including item, trait, set and collection bids. */
  highestApplicableBid?: Maybe<Order>;
  highestBid?: Maybe<Order>;
  /** Loan originations (timestamp, value, currency, loanId) for this collection between two dates. Best effort: may skip some loans. When traits is given, only loans against NFTs carrying at least one of the listed trait ids are returned. */
  loanInsights: Array<LoanHistoryItem>;
  maxAskPrice?: Maybe<BigIntCurrencyAmount>;
  medianLoanValue?: Maybe<Scalars['Float']>;
  minAskPrice?: Maybe<BigIntCurrencyAmount>;
  nftsCount?: Maybe<Scalars['Float']>;
  numberOfListings: Scalars['Int'];
  numberOfNftsOwned: Scalars['Int'];
  /**
   * Deprecated field. Use number_of_offers_for_currencies instead.
   * @deprecated Use number_of_offers_for_currencies instead.
   */
  numberOfOffers: Scalars['Float'];
  numberOfOffersForCurrencies: Scalars['Int'];
  numberOfPricedNfts: Scalars['Int'];
  numberOfSales1d: Scalars['Int'];
  numberOfSales7d: Scalars['Int'];
  numberOfSales30d: Scalars['Int'];
  /** Units the wallets hold: one per held NFT, except that an ERC1155 token counts every unit of their balances, where numberOfNftsOwned counts it once. Multiply the floor by this to value holdings. */
  numberOfUnitsOwned: Scalars['BigInt'];
  outstandingLoanCount: Scalars['Int'];
  outstandingNftsCount: Scalars['BigInt'];
  outstandingPrincipal: Scalars['BigInt'];
  percentageInOutstandingLoans: Scalars['Float'];
  repaymentRate: Scalars['Float'];
  /** Sales (timestamp, value, currency, nftId) for this collection between two dates. Best effort: the series is downsampled and may skip some sales. When traits is given, only sales of NFTs carrying at least one of the listed trait ids are returned. */
  saleInsights: Array<SaleHistoryItem>;
  topBidHistory: Array<BidHistory>;
  totalLoanVolume: Scalars['BigInt'];
  totalLoanVolume1d: Scalars['BigInt'];
  totalLoanVolume1m: Scalars['BigInt'];
  totalLoanVolume1w: Scalars['BigInt'];
  totalLoanVolume1y: Scalars['BigInt'];
  totalLoanVolume2m: Scalars['BigInt'];
  totalLoanVolume3m: Scalars['BigInt'];
  totalLoanVolume4m: Scalars['BigInt'];
  totalOutstandingPrincipal: Scalars['BigInt'];
  totalVolume?: Maybe<Scalars['Float']>;
  totalVolume1d?: Maybe<Scalars['Float']>;
  totalVolume1m?: Maybe<Scalars['Float']>;
  totalVolume1w?: Maybe<Scalars['Float']>;
  /** @deprecated Field deprecated */
  totalVolume1y?: Maybe<Scalars['Float']>;
  /** @deprecated Field deprecated */
  totalVolume3m?: Maybe<Scalars['Float']>;
};

export type CollectionStatisticsFloorPriceAtArgs = {
  timestamp: Scalars['DateTime'];
};

export type CollectionStatisticsFloorPriceHistoryArgs = {
  fromDate: Scalars['DateTime'];
  toDate: Scalars['DateTime'];
};

export type CollectionStatisticsLoanInsightsArgs = {
  fromDate: Scalars['DateTime'];
  toDate: Scalars['DateTime'];
  traits?: InputMaybe<Array<Scalars['Int']>>;
};

export type CollectionStatisticsMaxAskPriceArgs = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type CollectionStatisticsMinAskPriceArgs = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type CollectionStatisticsNumberOfNftsOwnedArgs = {
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type CollectionStatisticsNumberOfOffersArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsNumberOfOffersForCurrenciesArgs = {
  currencyAddresses: Array<Scalars['Address']>;
};

export type CollectionStatisticsNumberOfPricedNftsArgs = {
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
};

export type CollectionStatisticsNumberOfUnitsOwnedArgs = {
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type CollectionStatisticsOutstandingPrincipalArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsSaleInsightsArgs = {
  fromDate: Scalars['DateTime'];
  toDate: Scalars['DateTime'];
  traits?: InputMaybe<Array<Scalars['Int']>>;
};

export type CollectionStatisticsTopBidHistoryArgs = {
  fromDate: Scalars['DateTime'];
  toDate: Scalars['DateTime'];
};

export type CollectionStatisticsTotalLoanVolumeArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume1dArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume1mArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume1wArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume1yArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume2mArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume3mArgs = {
  currencyAddress: Scalars['Address'];
};

export type CollectionStatisticsTotalLoanVolume4mArgs = {
  currencyAddress: Scalars['Address'];
};

/** The valued items of one wrap family the wallets hold. */
export type CollectionValuation = {
  __typename?: 'CollectionValuation';
  collection: Collection;
  unvaluedNfts: Scalars['Int'];
  /** Sum of the valued items' estimates, in ETH. */
  value: Scalars['Float'];
  valuedNfts: Scalars['Int'];
};

/** Keeps the collections whose traded volume over a period, in ETH terms, falls inside an interval. A collection without a sample counts as 0. */
export type CollectionVolumeFilterInput = {
  interval: Interval;
  period: CollectionVolumePeriod;
};

/** The periods a collection's traded volume is sampled over. */
export enum CollectionVolumePeriod {
  OneDay = 'ONE_DAY',
  SevenDays = 'SEVEN_DAYS',
  ThirtyDays = 'THIRTY_DAYS',
}

/** A set of collections added up over a period, every amount in USD at current rates: what the collections page's snapshot cards show. */
export type CollectionsSnapshot = {
  __typename?: 'CollectionsSnapshot';
  /** How many collections were added up. */
  collectionsCount: Scalars['Int'];
  /** The market cap's change over the period in percent, over the collections with a floor at both ends; null when none has. */
  marketCapChange?: Maybe<Scalars['Float']>;
  /** The market cap at the end of each step over the period, oldest first: each UTC hour of the last 24 for ONE_DAY, each UTC day otherwise. */
  marketCapHistory: Array<FloatStatHistory>;
  /** The summed market cap, each floor in ETH terms times the supply; shared contracts have none. */
  marketCapUsd: Scalars['Float'];
  /** The collection whose floor rose most; null when none rose. */
  topGainer?: Maybe<CollectionFloorChange>;
  /** The collection whose floor fell most; null when none fell. */
  topLoser?: Maybe<CollectionFloorChange>;
  /** Each step's traded volume, oldest first, over the same steps as the market cap history. */
  volumeHistory: Array<FloatStatHistory>;
  /** The summed traded volume of the period. */
  volumeUsd: Scalars['Float'];
};

export type ContractData = Node & {
  __typename?: 'ContractData';
  blockchain: Scalars['String'];
  contractAddress: Scalars['Address'];
  createdDate: Scalars['DateTime'];
  creatorAddress?: Maybe<Scalars['Address']>;
  id: Scalars['String'];
  standard: Scalars['String'];
};

/** A new sale auction. `withRoyalties` adds every active royalty of the collection to the listing; enforced royalties are added regardless. `startTime` is the listing's start, in seconds: optional when asking for the listing to sign, required with `signature`, where it echoes the `startTime` of the typed data that was signed. */
export type CreateSaleAuctionInput = {
  contractAddress: Scalars['Address'];
  signature?: InputMaybe<Scalars['Signature']>;
  startTime?: InputMaybe<Scalars['BigInt']>;
  startingPrice: Scalars['BigInt'];
  tokenId: Scalars['BigInt'];
  withRoyalties: Scalars['Boolean'];
};

export type CreditPurchaseExecutionInput = {
  expirationTime: Scalars['BigInt'];
  initialPayment: Scalars['BigInt'];
  loanSwapData: Scalars['Hex'];
  orderId: Scalars['Int64'];
  price: Scalars['BigInt'];
  repaymentSwapData: Scalars['Hex'];
  totalPrice?: InputMaybe<Scalars['BigInt']>;
};

export type Currency = Node & {
  __typename?: 'Currency';
  address: Scalars['Address'];
  currentEthRate?: Maybe<Scalars['Float']>;
  currentUsdcPrice?: Maybe<Scalars['Float']>;
  decimals: Scalars['Int'];
  id: Scalars['String'];
  rateAtTimes: Array<Maybe<Scalars['Float']>>;
  symbol: Scalars['String'];
  usdcPriceAtTimes: Array<Maybe<Scalars['Float']>>;
};

export type CurrencyRateAtTimesArgs = {
  timestamps: Array<Scalars['DateTime']>;
};

export type CurrencyUsdcPriceAtTimesArgs = {
  timestamps: Array<Scalars['DateTime']>;
};

export type CurrencyAmount = {
  __typename?: 'CurrencyAmount';
  amount: Scalars['Float'];
  currency: Currency;
};

export type CurrencyConnection = {
  __typename?: 'CurrencyConnection';
  edges: Array<CurrencyEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type CurrencyEdge = {
  __typename?: 'CurrencyEdge';
  cursor: Scalars['String'];
  node: Currency;
};

/** A message the GONDI team wrote for you: a title, a body and an optional link to open. */
export type CustomMessageNotification = Node &
  Notification & {
    __typename?: 'CustomMessageNotification';
    /** The message, as plain text. */
    body: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    /** The https URL the notification opens, if any. */
    link?: Maybe<Scalars['String']>;
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    /** One line that says what it is about. */
    title: Scalars['String'];
    user: User;
  };

export type Deal = Event &
  Node & {
    __typename?: 'Deal';
    blockchain: Scalars['String'];
    counterOfferForId?: Maybe<Scalars['Int']>;
    counterOffered: Scalars['Boolean'];
    createdDate: Scalars['DateTime'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executedTxHash?: Maybe<Scalars['Hash']>;
    expiration: Scalars['DateTime'];
    id: Scalars['String'];
    maker: Scalars['Address'];
    makerErc20s: Array<Scalars['Address']>;
    makerErc20sAmounts: Array<Scalars['BigInt']>;
    makerName?: Maybe<Scalars['String']>;
    makerNfts: Array<Nft>;
    makerNftsAmounts: Array<Scalars['BigInt']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    /** The marketplace the trade is on: always `MarketPlace.Native`, Gondi's own, in the format of `Sale.marketPlace`. A deal's Seaport order is only ever published and matched through Gondi, which keeps its order hash, so its fill indexes as a Gondi trade. */
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    nonce: Scalars['BigInt'];
    signature?: Maybe<Scalars['Signature']>;
    status: Scalars['String'];
    taker: Scalars['Address'];
    takerErc20s: Array<Scalars['Address']>;
    takerErc20sAmounts: Array<Scalars['BigInt']>;
    takerName?: Maybe<Scalars['String']>;
    takerNfts: Array<Nft>;
    takerNftsAmounts: Array<Scalars['BigInt']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type DealConnection = {
  __typename?: 'DealConnection';
  edges: Array<DealEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type DealEdge = {
  __typename?: 'DealEdge';
  cursor: Scalars['String'];
  node: Deal;
};

export enum DealEventType {
  Accepted = 'ACCEPTED',
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Invalid = 'INVALID',
  Received = 'RECEIVED',
  ReceivedCounterOffer = 'RECEIVED_COUNTER_OFFER',
  Sent = 'SENT',
  SentCounterOffer = 'SENT_COUNTER_OFFER',
}

export type DealExpirationReminderNotification = Node &
  Notification & {
    __typename?: 'DealExpirationReminderNotification';
    createdOn: Scalars['DateTime'];
    deal: Deal;
    dealId: Scalars['Int'];
    expiresInSeconds: Scalars['Int'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type DealInput = {
  blockchain: BlockchainEnum;
  counterOfferForId?: InputMaybe<Scalars['Int']>;
  expiration: Scalars['BigInt'];
  makerErc20s: Array<Scalars['Address']>;
  makerErc20sAmounts: Array<Scalars['BigInt']>;
  makerNfts: Array<Scalars['Int']>;
  makerNftsAmounts: Array<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  taker: Scalars['Address'];
  takerErc20s: Array<Scalars['Address']>;
  takerErc20sAmounts: Array<Scalars['BigInt']>;
  takerNfts: Array<Scalars['Int']>;
  takerNftsAmounts: Array<Scalars['BigInt']>;
};

export type DealNotification = Node &
  Notification & {
    __typename?: 'DealNotification';
    createdOn: Scalars['DateTime'];
    deal: Deal;
    dealId: Scalars['Int'];
    eventType: DealEventType;
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type DealReadinessBlocker = {
  __typename?: 'DealReadinessBlocker';
  code: DealReadinessBlockerCode;
  currencyAddress?: Maybe<Scalars['Address']>;
  currentAmount?: Maybe<Scalars['BigInt']>;
  message: Scalars['String'];
  nftId?: Maybe<Scalars['Int']>;
  requiredAmount?: Maybe<Scalars['BigInt']>;
  walletAddress?: Maybe<Scalars['Address']>;
};

export enum DealReadinessBlockerCode {
  Funding = 'FUNDING',
  Lifecycle = 'LIFECYCLE',
  MakerPermission = 'MAKER_PERMISSION',
  NegotiationSettled = 'NEGOTIATION_SETTLED',
  NftUnavailable = 'NFT_UNAVAILABLE',
  TakerPermission = 'TAKER_PERMISSION',
  Unknown = 'UNKNOWN',
}

export type DealReadinessResult = {
  __typename?: 'DealReadinessResult';
  blockNumber?: Maybe<Scalars['BigInt']>;
  blockers: Array<DealReadinessBlocker>;
  canExecute: Scalars['Boolean'];
  canStartAcceptance: Scalars['Boolean'];
};

export type DealSignatureRequest = Deal | SignatureRequest;

export enum DealSortField {
  CreatedDate = 'CREATED_DATE',
  Expiration = 'EXPIRATION',
  Status = 'STATUS',
}

export type DealSortInput = {
  field: DealSortField;
  order: Ordering;
};

/** A loan the viewer lends that defaulted and nobody has liquidated yet. Liquidating it either hands the NFT to its only lender (Claim) or starts an auction among its lenders. */
export type DefaultedLoan = NeedsActionItem & {
  __typename?: 'DefaultedLoan';
  /** Whether liquidating hands the viewer the NFT: the loan has one tranche, the viewer's. With more, even all of them the viewer's, liquidating starts an auction. */
  canClaim: Scalars['Boolean'];
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  loan: MultiSourceLoan;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type Delegation = Node & {
  __typename?: 'Delegation';
  contractAddress: Scalars['String'];
  delegateTo: Scalars['Address'];
  id: Scalars['String'];
  nft: Nft;
  /** The delegate.xyz rights values enabled for this delegate: the zero hash is the full delegation; a Shadow delegation ends in its expiry. */
  rights: Array<Scalars['Hash']>;
  timestamp: Scalars['DateTime'];
};

export type DelegationConnection = {
  __typename?: 'DelegationConnection';
  edges: Array<DelegationEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type DelegationEdge = {
  __typename?: 'DelegationEdge';
  cursor: Scalars['String'];
  node: Delegation;
};

/** The operating system of the phone a native app registers from. */
export enum DevicePlatform {
  Android = 'ANDROID',
  Ios = 'IOS',
}

/** An artist's primary sale of a new collection. It is a draft only the artist's managers see until GONDI approves it. */
export type Drop = Node & {
  __typename?: 'Drop';
  /** GONDI's share of each mint, in basis points. */
  agreedFeeBps: Scalars['Int'];
  /** The Merkle root of every wallet on the drop's allowlists, to set on the collection. Sealed when GONDI approves the drop; empty for a draft and for a drop without allowlist wallets. */
  allowlistMerkleRoot?: Maybe<Scalars['Hash']>;
  /** When GONDI approved the drop; empty while it is a draft. */
  approvedAt?: Maybe<Scalars['DateTime']>;
  artist: Artist;
  /** The folder of the token metadata, set in the draft for a drop that mints revealed and by the reveal otherwise. */
  baseUri?: Maybe<Scalars['String']>;
  /** The collection the drop mints into; empty until its artist registers the transaction that created it. */
  collection?: Maybe<Collection>;
  /** The drop's collection contract; empty until its artist registers the transaction that created it. */
  contractAddress?: Maybe<Scalars['Address']>;
  /** The drop's card image; empty until its artist uploads one. */
  coverUrl?: Maybe<Scalars['String']>;
  createdAt: Scalars['DateTime'];
  /** The transaction that created the drop's collection. */
  creationTransactionHash?: Maybe<Scalars['Hash']>;
  description: Scalars['String'];
  /** The one address the drop's collection may allow as fee recipient, and the one each mint names: where GONDI's share goes. */
  feeRecipient: Scalars['Address'];
  /** The wide image at the top of the drop's page; empty until its artist uploads one. */
  heroUrl?: Maybe<Scalars['String']>;
  id: Scalars['String'];
  /** The contracts the drop's collection allows as payers for its mint to be offered with a loan: one per loan contract offers are made on. Empty where GONDI has none. */
  loanPayers: Array<Scalars['Address']>;
  maxSupply: Scalars['Int'];
  /** Whether the collection allows one of `loanPayers`: its artist's choice to offer the mint with a loan, off until they make it. */
  mintWithLoanEnabled: Scalars['Boolean'];
  /** How many of the drop's tokens were minted so far. */
  mintedSupply: Scalars['Int'];
  name: Scalars['String'];
  /** Who receives the artist's share of each mint. */
  payoutAddress?: Maybe<Scalars['Address']>;
  /** The one metadata file every token shows until the reveal; empty for a drop that mints revealed. */
  preRevealUri?: Maybe<Scalars['String']>;
  /** The artist's commitment to the final artwork and its order. */
  provenanceHash?: Maybe<Scalars['Hash']>;
  /** When the artist marked the draft ready for GONDI's review; empty until then, and again once GONDI reopens an approved drop. */
  reviewRequestedAt?: Maybe<Scalars['DateTime']>;
  royaltyBps: Scalars['Int'];
  royaltyReceiver?: Maybe<Scalars['Address']>;
  slug: Scalars['String'];
  /** The drop's stages in order, the public one first. */
  stages: Array<DropStage>;
  /** Where the drop stands right now. */
  status: DropStatus;
  symbol: Scalars['String'];
  /** Since when the collection's settings no longer match the approved terms, which takes the drop's mint off GONDI; empty otherwise. */
  termsMismatchAt?: Maybe<Scalars['DateTime']>;
  /** How the collection's settings differ from the approved terms; empty when the drop can be minted on GONDI. A collection not set up yet has each problem its terms call for. */
  termsProblems: Array<DropTermsProblem>;
  updatedAt: Scalars['DateTime'];
  /** Whether the authenticated wallet may edit this drop, as a manager of its artist. False when anonymous. */
  viewerCanManage: Scalars['Boolean'];
};

/** An allowlist stage of a drop: open to the wallets on its list, with a supply of its own. */
export type DropAllowlistStageInput = {
  endTime: Scalars['DateTime'];
  /** How many tokens one wallet may mint in this stage. */
  maxPerWallet: Scalars['Int'];
  /** How many tokens this stage may sell in all. */
  maxStageSupply: Scalars['Int'];
  /** What collectors see, unique in a drop. */
  name: Scalars['String'];
  /** The price of one token, in wei. */
  price: Scalars['BigInt'];
  /** The `DropStage.id` of the stage this rewrites, which keeps its allowlist wherever it now stands in the list; empty for a new stage. A stage of the drop that no entry names is removed with its allowlist. */
  stageId?: InputMaybe<Scalars['Int']>;
  startTime: Scalars['DateTime'];
};

export enum DropAnnouncementKind {
  Announced = 'ANNOUNCED',
  MintingOpen = 'MINTING_OPEN',
}

export type DropConnection = {
  __typename?: 'DropConnection';
  edges: Array<DropEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type DropEdge = {
  __typename?: 'DropEdge';
  cursor: Scalars['String'];
  node: Drop;
};

/** What an artist writes into a drop draft: the collection it will create, its royalty and where the mint proceeds go. */
export type DropInput = {
  /** For a drop that mints revealed: the ipfs:// or ar:// folder of the token metadata, ending with a slash; token 1's file is named `1`. Leave empty with a pre-reveal address: the reveal sets it. */
  baseUri?: InputMaybe<Scalars['String']>;
  description?: Scalars['String'];
  /** How many tokens the collection can ever have. */
  maxSupply: Scalars['Int'];
  name: Scalars['String'];
  /** Who receives the artist's share of each mint. May stay empty until the collection is deployed. */
  payoutAddress?: InputMaybe<Scalars['Address']>;
  /** For a drop that mints unrevealed: the ipfs:// or ar:// address of the one metadata file every token shows until the reveal. No trailing slash. */
  preRevealUri?: InputMaybe<Scalars['String']>;
  /** A 32-byte commitment to the final artwork and its order, published before the first mint. */
  provenanceHash?: InputMaybe<Scalars['Hash']>;
  /** The secondary-sale royalty in basis points, at most 1000. */
  royaltyBps?: Scalars['Int'];
  /** Who receives the royalty. Required with a royalty. */
  royaltyReceiver?: InputMaybe<Scalars['Address']>;
  /** The collection's token symbol: letters and digits only. */
  symbol: Scalars['String'];
};

/** Which of a drop's images. COVER: its card wherever drops are listed. HERO: the wide image at the top of its page. */
export enum DropMediaKind {
  Cover = 'COVER',
  Hero = 'HERO',
}

/** One mint of a drop: `quantity` tokens minted to `minter` in one transaction. */
export type DropMint = Node & {
  __typename?: 'DropMint';
  id: Scalars['String'];
  /** The wallet the tokens went to. */
  minter: Scalars['Address'];
  /** The wallet that paid; the minter unless someone paid for it. */
  payer: Scalars['Address'];
  quantity: Scalars['Int'];
  /** The stage it was minted in: 0 for the public stage. */
  stageIndex: Scalars['Int'];
  /** When its block was mined. */
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
  /** What each token was paid, in wei. */
  unitPrice: Scalars['BigInt'];
};

export type DropMintConnection = {
  __typename?: 'DropMintConnection';
  edges: Array<DropMintEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type DropMintEdge = {
  __typename?: 'DropMintEdge';
  cursor: Scalars['String'];
  node: DropMint;
};

/** One stage of a drop a wallet may mint in. */
export type DropMintEligibility = {
  __typename?: 'DropMintEligibility';
  /** How many tokens the wallet may mint in this stage in all, tokens it already minted included. */
  maxQuantity: Scalars['Int'];
  /** The wallet's allowlist terms; empty for the public stage. */
  mintParams?: Maybe<DropMintParams>;
  /** The Merkle proof of the wallet's allowlist leaf; empty for the public stage. */
  proof: Array<Scalars['Hash']>;
  /** How many more tokens the wallet can mint in this stage now, by its own limit, the drop's supply and the stage's supply. It does not say whether the stage is open. */
  remainingQuantity: Scalars['Int'];
  stage: DropStage;
};

/** The terms one wallet mints on in one allowlist stage: SeaDrop's `MintParams`, to pass to `mintAllowList` unchanged. Times are unix seconds. */
export type DropMintParams = {
  __typename?: 'DropMintParams';
  dropStageIndex: Scalars['BigInt'];
  endTime: Scalars['BigInt'];
  feeBps: Scalars['BigInt'];
  maxTokenSupplyForStage: Scalars['BigInt'];
  maxTotalMintableByWallet: Scalars['BigInt'];
  mintPrice: Scalars['BigInt'];
  restrictFeeRecipients: Scalars['Boolean'];
  startTime: Scalars['BigInt'];
};

/** The transaction that mints one token of a drop with a loan on it: the purchase bundler's `buy([emitCalldata])`, sent with `value`. The wallet must first have approved `loanContractAddress` for the drop's collection, which takes the token as collateral. */
export type DropMintWithLoanFill = {
  __typename?: 'DropMintWithLoanFill';
  emitCalldata: Scalars['Hex'];
  loanContractAddress: Scalars['Address'];
  purchaseBundlerAddress: Scalars['Address'];
  /** The token the loan is on. The transaction reverts when another mint took it first. */
  tokenId: Scalars['BigInt'];
  /** The down payment, in wei: the price less what the loan lends. */
  value: Scalars['BigInt'];
};

export type DropMintWithLoanFillSignatureRequest = DropMintWithLoanFill | SignatureRequest;

/** One token of a drop minted with a loan on it. Send it twice: first without `emitSignature`, then again unchanged with the signature of the typed data the first call returned and with `tokenId` set to the `tokenId` of that typed data's message. */
export type DropMintWithLoanInput = {
  /** What to borrow from each offer, in wei, in the same order. */
  amounts: Array<Scalars['BigInt']>;
  dropId: Scalars['Int'];
  /** When the signed loan execution expires, in unix seconds: only minutes ahead, since the signature can be used until then. */
  emitExpirationTime: Scalars['BigInt'];
  emitSignature?: InputMaybe<Scalars['Signature']>;
  /** In seconds. */
  loanDuration: Scalars['BigInt'];
  /** The collection loan offers to borrow from, in the order the loan draws them. They lend WETH on one loan contract. */
  offerIds: Array<Scalars['String']>;
  /** The `DropStage.id` to mint in, one `getDropMintEligibility` returned for the wallet. */
  stageId: Scalars['Int'];
  /** The token the mint will create. Empty in the first call, which reads it from the collection and returns it in the typed data. */
  tokenId?: InputMaybe<Scalars['BigInt']>;
};

/** What changed in a drop's mints since the last update of its stream. */
export type DropMintsUpdate = {
  __typename?: 'DropMintsUpdate';
  /** The drop as it stands after them, for its minted supply and status. */
  drop: Drop;
  /** The mints indexed since the last update, oldest first. */
  mints: Array<DropMint>;
  /** The mints a chain reorganisation took back since the last update, to drop from the feed. */
  removedMintIds: Array<Scalars['String']>;
};

/** The public stage of a drop: open to every wallet and capped by the drop's own supply. */
export type DropPublicStageInput = {
  endTime: Scalars['DateTime'];
  /** How many tokens one wallet may mint in this stage. */
  maxPerWallet: Scalars['Int'];
  /** The price of one token, in wei. */
  price: Scalars['BigInt'];
  startTime: Scalars['DateTime'];
};

/** One sale window of a drop: who may mint, when and at what price. The public stage is open to every wallet; an allowlist stage to the wallets on its list. */
export type DropStage = Node & {
  __typename?: 'DropStage';
  /** How many wallets are on this stage's allowlist; 0 for the public stage, which has none. */
  allowlistSize: Scalars['Int'];
  endTime: Scalars['DateTime'];
  id: Scalars['String'];
  isPublic: Scalars['Boolean'];
  /** How many tokens one wallet may mint in this stage. */
  maxPerWallet: Scalars['Int'];
  /** How many tokens this stage may sell in all; empty for the public stage, which the drop's own supply caps. */
  maxStageSupply?: Maybe<Scalars['Int']>;
  name: Scalars['String'];
  /** The price of one token, in wei. */
  price: Scalars['BigInt'];
  /** 0 for the public stage, 1 and up for allowlist stages. */
  stageIndex: Scalars['Int'];
  startTime: Scalars['DateTime'];
};

/** Where a drop stands. DRAFT: not approved yet, seen by its artist's managers only. SETTING_UP: approved, but its collection is not deployed or never was set to the approved terms; still seen by its managers only. UNAVAILABLE: its collection's settings stopped matching the approved terms, so it cannot be minted on GONDI. SOLD_OUT: every token is minted. UPCOMING: mintable, with no stage open now. LIVE: a stage is open. ENDED: every stage is over. */
export enum DropStatus {
  Draft = 'DRAFT',
  Ended = 'ENDED',
  Live = 'LIVE',
  SettingUp = 'SETTING_UP',
  SoldOut = 'SOLD_OUT',
  Unavailable = 'UNAVAILABLE',
  Upcoming = 'UPCOMING',
}

/** One way a collection's SeaDrop settings differ from its drop's approved terms. PUBLIC_STAGE: the public stage's price, dates or per-wallet limit. FEE: the public stage's fee is under the agreed one, or fee recipients are not restricted. FEE_RECIPIENTS: the allowed fee recipients are not GONDI's alone. ALLOWLIST_ROOT: the allowlist root is not the one the approval sealed. PAYOUT_ADDRESS: no payout address is set. OTHER_MINT_PATHS: the collection has a token-gated stage or a signed-mint signer, which nobody approved. MAX_SUPPLY: the collection's maximum supply is not the drop's. */
export enum DropTermsProblem {
  AllowlistRoot = 'ALLOWLIST_ROOT',
  Fee = 'FEE',
  FeeRecipients = 'FEE_RECIPIENTS',
  MaxSupply = 'MAX_SUPPLY',
  OtherMintPaths = 'OTHER_MINT_PATHS',
  PayoutAddress = 'PAYOUT_ADDRESS',
  PublicStage = 'PUBLIC_STAGE',
}

/** A loan the viewer borrowed, due within 48 hours: repaid by then, or it defaults. */
export type DueLoan = NeedsActionItem & {
  __typename?: 'DueLoan';
  /** When the loan is due. */
  deadline: Scalars['DateTime'];
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  loan: MultiSourceLoan;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type EditUserInput = {
  about?: InputMaybe<Scalars['String']>;
  mail?: InputMaybe<Scalars['String']>;
  /** @deprecated Ignored: an X handle is set by signing in to X. */
  twitterHandle?: InputMaybe<Scalars['String']>;
  url?: InputMaybe<Scalars['String']>;
  userId: Scalars['Int'];
  username?: InputMaybe<Scalars['String']>;
};

/** An edition within a collection. */
export type Edition = Node & {
  __typename?: 'Edition';
  collection: Collection;
  collectionId: Scalars['Int'];
  id: Scalars['String'];
  image?: Maybe<Asset>;
  /** Whether any wallet of the authenticated user's account follows this edition. False when anonymous. */
  isFollowed: Scalars['Boolean'];
  name: Scalars['String'];
  offersEnabled: Scalars['Boolean'];
  sampleNft?: Maybe<Nft>;
  slug: Scalars['String'];
  statistics: EditionStatistics;
  /** Hidden synthetic trait that backs edition bids. Returns null until the edition has been processed by the edition-traits backfill CLI. */
  trait?: Maybe<Trait>;
  traitId?: Maybe<Scalars['Int']>;
};

export enum EditionBidTier {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM',
}

export type EditionConnection = {
  __typename?: 'EditionConnection';
  edges: Array<EditionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type EditionEdge = {
  __typename?: 'EditionEdge';
  cursor: Scalars['String'];
  node: Edition;
};

/** GONDI took your loan offers on an edition off its tables: the edition's copies changed, it was removed, or its offers were disabled. The offers stay signed until you cancel them. */
export type EditionLoanOffersHiddenNotification = Node &
  Notification & {
    __typename?: 'EditionLoanOffersHiddenNotification';
    createdOn: Scalars['DateTime'];
    /** The edition the offers were on. */
    editionName: Scalars['String'];
    /** How many of your loan offers on it were hidden. */
    hiddenOffersCount: Scalars['Int'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type EditionNft = Edition | Nft;

export type EditionNftConnection = {
  __typename?: 'EditionNFTConnection';
  edges: Array<EditionNftEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type EditionNftEdge = {
  __typename?: 'EditionNFTEdge';
  cursor: Scalars['String'];
  node: EditionNft;
};

export enum EditionSortField {
  FloorPrice = 'FLOOR_PRICE',
  HighestBid = 'HIGHEST_BID',
  LastSale = 'LAST_SALE',
  Name = 'NAME',
  RecentlyListed = 'RECENTLY_LISTED',
}

export type EditionSortInput = {
  field: EditionSortField;
  order: Ordering;
};

export type EditionStatistics = {
  __typename?: 'EditionStatistics';
  floorPrice?: Maybe<BigIntCurrencyAmount>;
  highestBid?: Maybe<Order>;
  lastSale?: Maybe<Sale>;
  numberOfNftsOwned: Scalars['Int'];
  supply: Scalars['Int'];
  uniqueOwners: Scalars['Int'];
};

export type EditionStatisticsNumberOfNftsOwnedArgs = {
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type Event = {
  id: Scalars['String'];
  timestamp: Scalars['DateTime'];
};

export type EventConnection = {
  __typename?: 'EventConnection';
  edges: Array<EventEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type EventEdge = {
  __typename?: 'EventEdge';
  cursor: Scalars['String'];
  node: Event;
};

/** A sale or a loan event as one flat row, with what a chart needs to plot it and link to its item. `listEvents` has the full event. */
export type EventPoint = {
  __typename?: 'EventPoint';
  /** The sale's price, or the principal the loan event recorded, in `currencyAddress`'s units. */
  amount: Scalars['BigInt'];
  collectionSlug: Scalars['String'];
  currencyAddress: Scalars['Address'];
  /** The id `listEvents` gives the event. */
  id: Scalars['String'];
  kind: EventPointKind;
  nftId: Scalars['Int'];
  nftName?: Maybe<Scalars['String']>;
  timestamp: Scalars['DateTime'];
  tokenId: Scalars['BigInt'];
};

export type EventPointConnection = {
  __typename?: 'EventPointConnection';
  edges: Array<EventPointEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type EventPointEdge = {
  __typename?: 'EventPointEdge';
  cursor: Scalars['String'];
  node: EventPoint;
};

/** What an event point plots: a sale or a loan event. */
export enum EventPointKind {
  Loan = 'LOAN',
  Sale = 'SALE',
}

/** Which party of an event `users` must be, as the activity feed shows it: FROM is the party that gives (a seller, a lender funding a loan, a repaying borrower, a maker), TO the one that receives (a buyer, a funded borrower, a repaid lender, a taker). ANY is either. */
export enum EventSide {
  Any = 'ANY',
  From = 'FROM',
  To = 'TO',
}

export enum EventType {
  BuyOffer = 'BUY_OFFER',
  Claim = 'CLAIM',
  CollectionBuyOffer = 'COLLECTION_BUY_OFFER',
  LoanAuctioned = 'LOAN_AUCTIONED',
  LoanBoughtOut = 'LOAN_BOUGHT_OUT',
  LoanCollectionOffer = 'LOAN_COLLECTION_OFFER',
  LoanDefaulted = 'LOAN_DEFAULTED',
  LoanExtended = 'LOAN_EXTENDED',
  LoanForeclosed = 'LOAN_FORECLOSED',
  LoanInitiated = 'LOAN_INITIATED',
  LoanListing = 'LOAN_LISTING',
  LoanNftOffer = 'LOAN_NFT_OFFER',
  LoanPartialRefinanced = 'LOAN_PARTIAL_REFINANCED',
  LoanPartialRefinancedTransfer = 'LOAN_PARTIAL_REFINANCED_TRANSFER',
  LoanRefinanced = 'LOAN_REFINANCED',
  LoanRefinancedTransfer = 'LOAN_REFINANCED_TRANSFER',
  LoanRenegotiated = 'LOAN_RENEGOTIATED',
  LoanRenegotiatedPayment = 'LOAN_RENEGOTIATED_PAYMENT',
  LoanRenegotiationOffer = 'LOAN_RENEGOTIATION_OFFER',
  LoanRepaid = 'LOAN_REPAID',
  LoanSentToAuction = 'LOAN_SENT_TO_AUCTION',
  LoanSetOffer = 'LOAN_SET_OFFER',
  LoanTopedUp = 'LOAN_TOPED_UP',
  LoanTopUpOffer = 'LOAN_TOP_UP_OFFER',
  LoanTraitOffer = 'LOAN_TRAIT_OFFER',
  LoanTrancheRefinanced = 'LOAN_TRANCHE_REFINANCED',
  LoanTrancheRefinancedTransfer = 'LOAN_TRANCHE_REFINANCED_TRANSFER',
  Mint = 'MINT',
  OffChainSale = 'OFF_CHAIN_SALE',
  Sale = 'SALE',
  SaleListing = 'SALE_LISTING',
  TradeExecuted = 'TRADE_EXECUTED',
  Transfer = 'TRANSFER',
}

export enum ExclusiveListingType {
  FloorPrice = 'FLOOR_PRICE',
  InLoan = 'IN_LOAN',
  LoanDeal = 'LOAN_DEAL',
  LowPrice = 'LOW_PRICE',
  Stealth = 'STEALTH',
}

export type ExposedNft = {
  __typename?: 'ExposedNft';
  nft: Nft;
  priceUsd?: Maybe<Scalars['Float']>;
};

export type ExtraSeaportData = {
  __typename?: 'ExtraSeaportData';
  criteriaProof?: Maybe<Array<Scalars['Hex']>>;
  extraData: Scalars['Hex'];
};

/** A fee-free ticket a wallet earned. */
export type FeeFreeTicket = {
  __typename?: 'FeeFreeTicket';
  /** When the ticket stops being usable: 30 days after it was granted. */
  expiresAt: Scalars['DateTime'];
  grantedAt: Scalars['DateTime'];
  id: Scalars['Int64'];
  /** The GONDI fee it waived, in base units of `savedCurrency`; null while unused. */
  savedAmount?: Maybe<Scalars['BigInt']>;
  savedBlockchain?: Maybe<BlockchainEnum>;
  savedCurrency?: Maybe<Scalars['Address']>;
  source: FeeFreeTicketSource;
  /** When the sale it was spent on was indexed; null while unused. */
  usedAt?: Maybe<Scalars['DateTime']>;
  /** The NFT bought or sold with it; null while unused. */
  usedOnNft?: Maybe<Nft>;
  /** The NFT bought or sold with it; null while unused. */
  usedOnNftId?: Maybe<Scalars['Int']>;
};

/** An activation step; finishing all three earns one ticket. */
export enum FeeFreeTicketActivationStep {
  Email = 'EMAIL',
  Follows = 'FOLLOWS',
  Import = 'IMPORT',
  Name = 'NAME',
  ProfileImage = 'PROFILE_IMAGE',
}

/** Whether the wallet finished one activation step. */
export type FeeFreeTicketActivationStepStatus = {
  __typename?: 'FeeFreeTicketActivationStepStatus';
  done: Scalars['Boolean'];
  step: FeeFreeTicketActivationStep;
};

/** One way to earn a fee-free ticket. `done` is true once it gives the account no more: it earned `tickets` from it, or referrals, Liquidity Program rewards and first loans earned two together. */
export type FeeFreeTicketEarnAction = {
  __typename?: 'FeeFreeTicketEarnAction';
  done: Scalars['Boolean'];
  /** How many tickets the account earned from it. */
  earned: Scalars['Int'];
  source: FeeFreeTicketSource;
  /** ACTIVATION's steps in order; empty for the other sources. */
  steps: Array<FeeFreeTicketActivationStepStatus>;
  /** The most tickets it gives an account. */
  tickets: Scalars['Int'];
};

/** You earned a fee-free ticket. Sent once per ticket, to the bell alone. */
export type FeeFreeTicketEarnedNotification = Node &
  Notification & {
    __typename?: 'FeeFreeTicketEarnedNotification';
    /** Most tickets an account earns in all. */
    capacity: Scalars['Int'];
    createdOn: Scalars['DateTime'];
    /** When the ticket stops being usable. */
    expiresAt: Scalars['DateTime'];
    id: Scalars['String'];
    /** How many live tickets the wallet held with this one. */
    liveCount: Scalars['Int'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    /** What earned the ticket. */
    source: FeeFreeTicketSource;
    user: User;
  };

/** Whether a fee-free ticket of the authenticated wallet waives the GONDI fee when it takes an order: buying a listing or selling into a bid. Amounts are in base units of `currency`. */
export type FeeFreeTicketEligibility = {
  __typename?: 'FeeFreeTicketEligibility';
  blockchain: BlockchainEnum;
  currency: Scalars['Address'];
  /** The GONDI fee the ticket waives; 0 when it does not apply. */
  discount: Scalars['BigInt'];
  eligible: Scalars['Boolean'];
  /** The listing's or the bid's price. */
  price: Scalars['BigInt'];
  /** What the buyer pays with the ticket: price minus discount on a BUY. On a SELL the bidder pays the price either way, and the seller receives all of it instead of price minus discount. */
  priceWithTicket: Scalars['BigInt'];
  /** Null when the ticket applies. */
  reason?: Maybe<FeeFreeTicketIneligibleReason>;
  side: FeeFreeTicketSide;
};

/** A fee-free ticket of yours expires in four days or less. Sent once per ticket, to the bell alone. */
export type FeeFreeTicketExpiringNotification = Node &
  Notification & {
    __typename?: 'FeeFreeTicketExpiringNotification';
    createdOn: Scalars['DateTime'];
    /** When the ticket stops being usable. */
    expiresAt: Scalars['DateTime'];
    id: Scalars['String'];
    /** How many live tickets the wallet held when reminded. */
    liveCount: Scalars['Int'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

/** Why a fee-free ticket waives no fee on an order. */
export enum FeeFreeTicketIneligibleReason {
  LiquidityProgram = 'LIQUIDITY_PROGRAM',
  NotEthereum = 'NOT_ETHEREUM',
  NoFee = 'NO_FEE',
  NoTicket = 'NO_TICKET',
  OwnOrder = 'OWN_ORDER',
  PrivateSale = 'PRIVATE_SALE',
  ReferredPurchase = 'REFERRED_PURCHASE',
}

/** BUY: the taker accepts a listing and pays the price minus the fee. SELL: the taker accepts a bid and receives the whole bid. */
export enum FeeFreeTicketSide {
  Buy = 'BUY',
  Sell = 'SELL',
}

/** What earned a fee-free ticket. NAME, EMAIL and IMPORT are retired and never granted: activation earns one ACTIVATION ticket. */
export enum FeeFreeTicketSource {
  Activation = 'ACTIVATION',
  BuyWithLoan = 'BUY_WITH_LOAN',
  Email = 'EMAIL',
  FirstLoanGiven = 'FIRST_LOAN_GIVEN',
  FirstLoanTaken = 'FIRST_LOAN_TAKEN',
  Import = 'IMPORT',
  LiquidityReward = 'LIQUIDITY_REWARD',
  Name = 'NAME',
  Referral = 'REFERRAL',
}

/** The authenticated wallet's fee-free tickets. */
export type FeeFreeTicketWallet = {
  __typename?: 'FeeFreeTicketWallet';
  /** The most tickets an account earns in all, used and expired too. */
  capacity: Scalars['Int'];
  /** Every way to earn a ticket; empty from 2027, when earning ends. */
  earnActions: Array<FeeFreeTicketEarnAction>;
  /** The 10 most recently expired unused tickets, latest first. */
  expired: Array<FeeFreeTicket>;
  /** Unused, unexpired tickets no checkout holds, soonest expiry first. */
  live: Array<FeeFreeTicket>;
  /** The 10 most recently used tickets, latest first. */
  used: Array<FeeFreeTicket>;
};

export type FloatStatHistory = {
  __typename?: 'FloatStatHistory';
  timestamp: Scalars['DateTime'];
  value: Scalars['Float'];
};

export type ForWalletsInput = {
  borrowersWallets?: InputMaybe<Array<Scalars['Address']>>;
  buyOfferMakersWallets?: InputMaybe<Array<Scalars['Address']>>;
  lendersWallets?: InputMaybe<Array<Scalars['Address']>>;
  liveBuyOfferMakersWallets?: InputMaybe<Array<Scalars['Address']>>;
  loanOfferLendersWallets?: InputMaybe<Array<Scalars['Address']>>;
  ownersWallets?: InputMaybe<Array<Scalars['Address']>>;
};

export type FulfillManyBidOrdersCalldata = {
  __typename?: 'FulfillManyBidOrdersCalldata';
  calldata: Scalars['Hex'];
  marketPlaceAddress: Scalars['Address'];
  nftIds: Array<Scalars['Int']>;
};

export type FulfillManyOrdersCalldata = {
  __typename?: 'FulfillManyOrdersCalldata';
  calldata: Scalars['Hex'];
  marketPlaceAddress: Scalars['Address'];
};

/** A collector's gallery of works, their own or anyone's; each work says whether the account holds it. */
export type Gallery = Node & {
  __typename?: 'Gallery';
  /** Empty when the gallery keeps its style's own colour mode. */
  colorMode?: Maybe<GalleryColorMode>;
  /** The first work, for the gallery's card. */
  coverNft?: Maybe<Nft>;
  createdAt: Scalars['DateTime'];
  description: Scalars['String'];
  id: Scalars['String'];
  isPublished: Scalars['Boolean'];
  name: Scalars['String'];
  /** The layout a visitor first sees. */
  openingView: GalleryView;
  owner: Scalars['Address'];
  /** Empty when the gallery keeps its style's own palette. */
  palette?: Maybe<GalleryPalette>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  slug: Scalars['String'];
  style: GalleryStyle;
  updatedAt: Scalars['DateTime'];
  /** How many times visitors outside the gallery's account opened it. Only that account reads it; anyone else gets null. */
  visitCount?: Maybe<Scalars['Int']>;
  /** Whether visitors get a switch between light and dark. */
  visitorModeSwitch: Scalars['Boolean'];
  workCount: Scalars['Int'];
  /** The works in the collector's order; at most 200, or the first `first` of them, for a card that only shows a few. */
  works: Array<GalleryWork>;
};

/** A collector's gallery of works, their own or anyone's; each work says whether the account holds it. */
export type GalleryWorksArgs = {
  first?: InputMaybe<Scalars['Int']>;
};

/** Whether a gallery's palette is shown light or dark. */
export enum GalleryColorMode {
  Dark = 'DARK',
  Light = 'LIGHT',
}

export type GalleryConnection = {
  __typename?: 'GalleryConnection';
  edges: Array<GalleryEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type GalleryEdge = {
  __typename?: 'GalleryEdge';
  cursor: Scalars['String'];
  node: Gallery;
};

/** Everything a collector writes into a gallery. The works are in the order they are shown, and may be anyone's indexed NFTs. */
export type GalleryInput = {
  /** Empty to keep the style's own colour mode. */
  colorMode?: InputMaybe<GalleryColorMode>;
  description?: Scalars['String'];
  name: Scalars['String'];
  /** The layout a visitor first sees. */
  openingView?: GalleryView;
  /** Empty to keep the style's own palette. */
  palette?: InputMaybe<GalleryPalette>;
  style: GalleryStyle;
  /** Whether visitors get a switch between light and dark. */
  visitorModeSwitch?: Scalars['Boolean'];
  works: Array<GalleryWorkInput>;
};

/** The colours a gallery is shown in, each with a light and a dark version. */
export enum GalleryPalette {
  Candy = 'CANDY',
  Ink = 'INK',
  Paper = 'PAPER',
  Phosphor = 'PHOSPHOR',
  Slate = 'SLATE',
}

/** What the galleries directory orders by: when a gallery was published, when it was last edited, how many works it shows, its name, or how many visits its page had over the last 30 days, counted as `mostViewedGalleries` counts them. */
export enum GallerySortField {
  Name = 'NAME',
  PublishedAt = 'PUBLISHED_AT',
  UpdatedAt = 'UPDATED_AT',
  Visits = 'VISITS',
  WorkCount = 'WORK_COUNT',
}

export type GallerySortInput = {
  field: GallerySortField;
  order: Ordering;
};

/** The typography and colour preset a gallery is shown in. */
export enum GalleryStyle {
  Elegant = 'ELEGANT',
  Gondi = 'GONDI',
  Pop = 'POP',
  Terminal = 'TERMINAL',
  WhiteCube = 'WHITE_CUBE',
}

/** How a gallery's works are laid out: one at a time, or all in a grid. */
export enum GalleryView {
  Grid = 'GRID',
  Slider = 'SLIDER',
}

/** One work in a gallery, in the collector's order. */
export type GalleryWork = {
  __typename?: 'GalleryWork';
  /** The title of a chapter that opens at this work and runs until the next work that opens one; empty when the work continues the chapter before it. */
  chapter: Scalars['String'];
  /** Whether the gallery's account holds the work now: from any of its wallets, as an ERC1155 balance, or as the borrower of an active loan on it. A gallery can show anyone's works, so this only marks them. */
  heldByOwner: Scalars['Boolean'];
  nft: Nft;
  note: Scalars['String'];
  position: Scalars['Int'];
};

/** One work in a gallery, with the collector's note. */
export type GalleryWorkInput = {
  /** The title of a chapter that opens at this work and runs until the next work that opens one; empty when the work continues the chapter before it. */
  chapter?: Scalars['String'];
  nftId: Scalars['Int'];
  note?: Scalars['String'];
};

/** What kind of work a collection or an item is, derived from the category OpenSea files the collection under and, for an item on a contract that mints many artists' works, from the item's own metadata. */
export enum Genre {
  AiArt = 'AI_ART',
  DigitalArt = 'DIGITAL_ART',
  DomainNames = 'DOMAIN_NAMES',
  Gaming = 'GAMING',
  GenerativeArt = 'GENERATIVE_ART',
  Memberships = 'MEMBERSHIPS',
  Music = 'MUSIC',
  Pfp = 'PFP',
  Photography = 'PHOTOGRAPHY',
  VirtualWorlds = 'VIRTUAL_WORLDS',
}

export type GeoAccess = {
  __typename?: 'GeoAccess';
  blocked: Scalars['Boolean'];
  city?: Maybe<Scalars['String']>;
  country?: Maybe<Scalars['String']>;
  region?: Maybe<Scalars['String']>;
  tradeBlocked: Scalars['Boolean'];
};

export type GlobalSearchResult = {
  id: Scalars['String'];
};

export type GlobalSearchResultAccount = GlobalSearchResult & {
  __typename?: 'GlobalSearchResultAccount';
  id: Scalars['String'];
  user: User;
};

export type GlobalSearchResultArtist = GlobalSearchResult & {
  __typename?: 'GlobalSearchResultArtist';
  artist: Artist;
  id: Scalars['String'];
};

export type GlobalSearchResultCollection = GlobalSearchResult & {
  __typename?: 'GlobalSearchResultCollection';
  collection: Collection;
  id: Scalars['String'];
};

export type GlobalSearchResultNft = GlobalSearchResult & {
  __typename?: 'GlobalSearchResultNFT';
  id: Scalars['String'];
  nft: Nft;
};

export type GlobalSearchV2ResultAccount = {
  __typename?: 'GlobalSearchV2ResultAccount';
  activeBorrowedLoansCount: Scalars['Int'];
  activeLentSourcesCount: Scalars['Int'];
  ensName: Scalars['String'];
  heldNftsCount: Scalars['Int'];
  id: Scalars['Int'];
  openseaName: Scalars['String'];
  username: Scalars['String'];
  walletAddress: Scalars['String'];
};

export type GlobalSearchV2ResultArtist = {
  __typename?: 'GlobalSearchV2ResultArtist';
  artistType?: Maybe<Scalars['String']>;
  artworksCount: Scalars['Int'];
  id: Scalars['Int'];
  imageCacheUrl?: Maybe<Scalars['String']>;
  imageContentType?: Maybe<Scalars['String']>;
  imageData?: Maybe<Scalars['String']>;
  name: Scalars['String'];
  slug: Scalars['String'];
  volume1d: Scalars['Float'];
};

export type GlobalSearchV2ResultCollection = {
  __typename?: 'GlobalSearchV2ResultCollection';
  blockchain: Scalars['String'];
  contractAddress: Scalars['String'];
  floorPriceAmount?: Maybe<Scalars['Float']>;
  floorPriceCurrencyAddress?: Maybe<Scalars['String']>;
  floorPriceCurrencyDecimals?: Maybe<Scalars['Int']>;
  floorPriceCurrencySymbol?: Maybe<Scalars['String']>;
  id: Scalars['Int'];
  imageCacheUrl?: Maybe<Scalars['String']>;
  imageContentType?: Maybe<Scalars['String']>;
  imageData?: Maybe<Scalars['String']>;
  name?: Maybe<Scalars['String']>;
  slug: Scalars['String'];
};

export type GlobalSearchV2ResultEdition = {
  __typename?: 'GlobalSearchV2ResultEdition';
  blockchain: Scalars['String'];
  collectionImageCacheUrl?: Maybe<Scalars['String']>;
  collectionImageData?: Maybe<Scalars['String']>;
  collectionName?: Maybe<Scalars['String']>;
  collectionSlug: Scalars['String'];
  id: Scalars['Int'];
  imageCacheUrl?: Maybe<Scalars['String']>;
  imageContentType?: Maybe<Scalars['String']>;
  imageData?: Maybe<Scalars['String']>;
  name: Scalars['String'];
  slug: Scalars['String'];
};

export type GlobalSearchV2ResultNft = {
  __typename?: 'GlobalSearchV2ResultNFT';
  blockchain: Scalars['String'];
  collectionId: Scalars['Int'];
  collectionImageCacheUrl?: Maybe<Scalars['String']>;
  collectionImageData?: Maybe<Scalars['String']>;
  collectionName?: Maybe<Scalars['String']>;
  collectionSlug: Scalars['String'];
  contractAddress: Scalars['String'];
  erc20Balances: Array<SearchErc20Balance>;
  id: Scalars['Int'];
  imageCacheUrl?: Maybe<Scalars['String']>;
  imageContentType?: Maybe<Scalars['String']>;
  imageData?: Maybe<Scalars['String']>;
  isVault: Scalars['Boolean'];
  name?: Maybe<Scalars['String']>;
  nftId: Scalars['String'];
  owner?: Maybe<Scalars['String']>;
  priceCurrencyAddress?: Maybe<Scalars['String']>;
  priceCurrencyDecimals?: Maybe<Scalars['Int']>;
  priceCurrencySymbol?: Maybe<Scalars['String']>;
  priceValue?: Maybe<Scalars['BigInt']>;
  tokenId: Scalars['String'];
  wrappedCounts: Array<Scalars['Int']>;
  wrappedImageCacheUrls: Array<Scalars['String']>;
  wrappedImageContentTypes: Array<Scalars['String']>;
  wrappedImageData: Array<Scalars['String']>;
};

export type GlobalSearchV2ResultNftGlobalSearchV2ResultCollectionGlobalSearchV2ResultArtistGlobalSearchV2ResultAccount =

    | GlobalSearchV2ResultAccount
    | GlobalSearchV2ResultArtist
    | GlobalSearchV2ResultCollection
    | GlobalSearchV2ResultNft;

/** A tag the search named, alone or with an artist: "genesis" finds the Genesis tag, "xcopy genesis" finds it for XCOPY. Its items are `listNfts(tags: [slug], artists: [artistId])`. */
export type GlobalSearchV2ResultTag = {
  __typename?: 'GlobalSearchV2ResultTag';
  artistId?: Maybe<Scalars['Int']>;
  artistName?: Maybe<Scalars['String']>;
  artistSlug?: Maybe<Scalars['String']>;
  label: Scalars['String'];
  slug: Scalars['String'];
};

export type GlobalSearchV2Results = {
  __typename?: 'GlobalSearchV2Results';
  accounts: Array<GlobalSearchV2ResultAccount>;
  artists: Array<GlobalSearchV2ResultArtist>;
  collections: Array<GlobalSearchV2ResultCollection>;
  editions: Array<GlobalSearchV2ResultEdition>;
  nfts: Array<GlobalSearchV2ResultNft>;
  tags: Array<GlobalSearchV2ResultTag>;
};

/** GONDI's live public listings against OpenSea's, in ETH and WETH only: what the All GONDI listings page's top cards show. Shared across visitors for a few minutes. */
export type GondiListingsComparison = {
  __typename?: 'GondiListingsComparison';
  /** Over those NFTs alone, the mean of how much lower the GONDI price is, as a percentage of the OpenSea price. Null when none is cheaper on GONDI. */
  averageSavingPercent?: Maybe<Scalars['Float']>;
  /** The NFTs with a live public GONDI ask and no live public OpenSea ask in any currency. */
  exclusiveListings: Scalars['Int'];
  /** Up to 3 of the exclusive listings' NFTs, the priciest first. */
  exclusiveSampleNfts: Array<Nft>;
  /** The collections with a live GONDI listing whose cheapest live ask is on GONDI, a tie included. */
  gondiFloorCollections: Scalars['Int'];
  /** The GONDI-listed NFTs at the floor of those collections whose cheapest live ask is on GONDI: their cheapest GONDI ask is the collection's, ties included. */
  gondiFloorItems: Scalars['Int'];
  /** Up to 3 NFTs at a GONDI floor, one per collection, the priciest floors first. */
  gondiFloorSampleNfts: Array<Nft>;
  /** The NFTs with a live public GONDI ask, the ones compared. */
  gondiListings: Scalars['Int'];
  /** The NFTs whose live public GONDI ask is cheaper than their cheapest live public OpenSea ask. */
  itemsCheaperOnGondi: Scalars['Int'];
  /** The NFTs with a live public ask on both GONDI and OpenSea at different prices; an ask listed on OpenSea at its GONDI price does not count. */
  itemsListedOnBoth: Scalars['Int'];
  /** Over those NFTs, the median of how much lower the GONDI price is, as a percentage of the OpenSea price; negative when GONDI asks more. Null when no NFT is listed on both at different prices. */
  medianDiscountPercent?: Maybe<Scalars['Float']>;
  /** The collections with a live GONDI listing whose cheapest live ask is on OpenSea. */
  openseaFloorCollections: Scalars['Int'];
  /** Over those NFTs, OpenSea's prices minus GONDI's, in ETH. */
  totalDifferenceEth: Scalars['Float'];
  /** Over those NFTs alone, OpenSea's prices minus GONDI's, in ETH. */
  totalSavingEth: Scalars['Float'];
};

/** The deals among GONDI's live public listings, in ETH and WETH only: each NFT's cheapest GONDI ask against its estimated value, its top offer and the loan offers that finance it. Shared across visitors for a few minutes. */
export type GondiListingsDeals = {
  __typename?: 'GondiListingsDeals';
  /** The listings priced at or under the item's top offer. */
  atOrUnderTopOffer: Scalars['Int'];
  /** The listings priced under the item's estimated value, the value the VALUATION sort ranks by. */
  belowValuation: Scalars['Int'];
  /** The listings a live loan offer finances for any buyer: those the Buy with loan column (LOAN_OUT_OF_POCKET) has a value for. */
  buyableWithLoan: Scalars['Int'];
  /** The deepest of those discounts, as a percentage of the estimated value. Null when no listing is under it. */
  largestValuationDiscountPercent?: Maybe<Scalars['Float']>;
  /** The least a buyer pays upfront for one of them with the loan, in ETH. Null when no listing is financed. */
  lowestUpfrontEth?: Maybe<Scalars['Float']>;
  /** The listings priced at most 5% above the item's top offer, the value the HIGHEST_BID sort ranks by. */
  nearTopOffer: Scalars['Int'];
};

/** GONDI's live public listings posted in the last 24 hours, in ETH and WETH only. A listing whose seller had a public ask on the same NFT live in the 30 days before, on any marketplace, is a relist: a price drop when it is cheaper than the lowest of their GONDI asks in its currency, otherwise neither new nor a drop. An ask elsewhere posted less than 10 minutes before the GONDI one is the same listing on both and does not count. Only the NFT's 10 latest asks of any marketplace are searched, so an older ask is not seen. Shared across visitors for a few minutes. */
export type GondiListingsLastDay = {
  __typename?: 'GondiListingsLastDay';
  /** The deepest of those cuts, as a percentage of the earlier lowest ask. Null when there is no price drop. */
  largestPriceDropPercent?: Maybe<Scalars['Float']>;
  /** How many collections those listings are in. */
  newListingCollections: Scalars['Int'];
  /** Up to 3 of the new listings' NFTs, the priciest first. */
  newListingSampleNfts: Array<Nft>;
  /** The listings that are not relists: the seller had no earlier ask on the NFT, on GONDI or elsewhere. */
  newListings: Scalars['Int'];
  /** Those listings' prices added up, in ETH. */
  newListingsValueEth: Scalars['Float'];
  /** Up to 3 of the price drops' NFTs, the deepest cut first. */
  priceDropSampleNfts: Array<Nft>;
  /** The relists cheaper than their seller's lowest earlier ask. */
  priceDrops: Scalars['Int'];
};

export type Holder = {
  __typename?: 'Holder';
  /** ETH spent buying items of this collection since the given timestamp, defaulting to the last 90 days. */
  acquired: Scalars['Float'];
  /** The holder's last 10 sales in this collection since the given timestamp (defaulting to its whole history), newest first; the holder bought when it is the receiver and sold when it is the sender. */
  activity: Array<Sale>;
  address: Scalars['Address'];
  /** On-chain account type of the holder address (EOA, EIP-7702 delegated EOA, contract wallet, or other contract), null while not yet classified. */
  addressType?: Maybe<AddressType>;
  id: Scalars['String'];
  name?: Maybe<Scalars['String']>;
  /** Collection-scoped behavior types of the holder, recomputed daily. */
  nftOwnerBehaviorTypes: Array<NftOwnerBehaviorType>;
  ownedAmount: Scalars['Int'];
  previewItems: Array<Nft>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** ETH received selling items of this collection since the given timestamp, defaulting to the last 90 days. */
  sold: Scalars['Float'];
};

export type HolderAcquiredArgs = {
  since?: InputMaybe<Scalars['DateTime']>;
};

export type HolderActivityArgs = {
  since?: InputMaybe<Scalars['DateTime']>;
};

export type HolderSoldArgs = {
  since?: InputMaybe<Scalars['DateTime']>;
};

export type HolderConnection = {
  __typename?: 'HolderConnection';
  edges: Array<HolderEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type HolderEdge = {
  __typename?: 'HolderEdge';
  cursor: Scalars['String'];
  node: Holder;
};

/** A listing on the home hero, with why it is there and its numbers. */
export type HomeOpportunity = {
  __typename?: 'HomeOpportunity';
  /** Read by bids: the item's top bid over the collection bid, in basis points; null when read by rarity rank. */
  bidPremiumBps?: Maybe<Scalars['Int']>;
  /** Rarity floors only: the cheapest other listing at least as rare whose price a valuation or bid backs, in ETH; null otherwise. */
  nextPrice?: Maybe<CurrencyAmount>;
  /** The listing's best buy-with-loan offer, as the item page shows it; null when none. */
  offer?: Maybe<Offer>;
  /** The listing. */
  order: Order;
  /** Read by rarity rank: the share of the collection at least this rare, in basis points; null when read by bids. */
  rarityTopBps?: Maybe<Scalars['Int']>;
  /** Why the listing is on the hero. */
  reason: HomeOpportunityReason;
};

/** Why a listing is on the home hero. */
export enum HomeOpportunityReason {
  /** A rare, expensive listing a GONDI loan mostly pays for. */
  Financed = 'FINANCED',
  /** The CryptoPunk bidders value most among those listed near the floor. */
  Punk = 'PUNK',
  /** The cheapest way to own at least this much rarity in its collection. */
  RarityFloor = 'RARITY_FLOOR',
}

/** What a short import link opens: a page of a wallet, its import page or its profile's items, with the tags that attribute the visit to the message that carried the link. */
export type ImportShortLink = {
  __typename?: 'ImportShortLink';
  destination: ImportShortLinkDestination;
  utmCampaign: Scalars['String'];
  utmContent: Scalars['String'];
  utmMedium: Scalars['String'];
  utmSource: Scalars['String'];
  walletAddress: Scalars['Address'];
};

/** The page of the wallet a short import link opens: IMPORT, its import page; PROFILE_ITEMS, its profile on the items tab. */
export enum ImportShortLinkDestination {
  Import = 'IMPORT',
  ProfileItems = 'PROFILE_ITEMS',
}

/** A gallery curated on another site, as a new gallery here can take it: the works GONDI indexes, in the source's order. Nothing is saved. */
export type ImportableGallery = {
  __typename?: 'ImportableGallery';
  description: Scalars['String'];
  name: Scalars['String'];
  /** How many works the source lists, before the ones GONDI does not index are left out. */
  sourceWorkCount: Scalars['Int'];
  works: Array<ImportableGalleryWork>;
};

/** One work of a gallery read from another site. */
export type ImportableGalleryWork = {
  __typename?: 'ImportableGalleryWork';
  /** The title of a chapter that opens at this work, from the source's sections; empty when the work continues the chapter before it. */
  chapter: Scalars['String'];
  nft: Nft;
};

export type Interval = {
  max?: InputMaybe<Scalars['Float']>;
  min?: InputMaybe<Scalars['Float']>;
};

export type ItemLoanOfferBook = {
  __typename?: 'ItemLoanOfferBook';
  complete: Scalars['Boolean'];
  currency?: Maybe<Currency>;
  durationCounts: Array<LoanBookDurationCount>;
  evaluatedAt: Scalars['DateTime'];
  options: ItemLoanOptionConnection;
  reason?: Maybe<Scalars['String']>;
  sourceCount: Scalars['Int'];
};

export type ItemLoanOption = {
  __typename?: 'ItemLoanOption';
  additionalCount: Scalars['Int'];
  allocations: Array<LoanOptionAllocation>;
  duration: Scalars['BigInt'];
  eaprDenominator: Scalars['BigInt'];
  eaprNumerator: Scalars['BigInt'];
  grossPrincipal: Scalars['BigInt'];
  group: Scalars['String'];
  id: Scalars['String'];
  netPrincipal: Scalars['BigInt'];
  roles: Array<Scalars['String']>;
  upfrontFee: Scalars['BigInt'];
};

export type ItemLoanOptionConnection = {
  __typename?: 'ItemLoanOptionConnection';
  edges: Array<ItemLoanOptionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ItemLoanOptionEdge = {
  __typename?: 'ItemLoanOptionEdge';
  cursor: Scalars['String'];
  node: ItemLoanOption;
};

export type ItemReferralReward = Node & {
  __typename?: 'ItemReferralReward';
  createdAt: Scalars['DateTime'];
  currencyAddress: Scalars['Address'];
  feeAmount: Scalars['BigInt'];
  id: Scalars['String'];
  paidAt?: Maybe<Scalars['DateTime']>;
  paidTxHash?: Maybe<Scalars['String']>;
  sale: Sale;
};

export type ItemReferralRewardConnection = {
  __typename?: 'ItemReferralRewardConnection';
  edges: Array<ItemReferralRewardEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ItemReferralRewardEdge = {
  __typename?: 'ItemReferralRewardEdge';
  cursor: Scalars['String'];
  node: ItemReferralReward;
};

export type ItemReferralTotal = {
  __typename?: 'ItemReferralTotal';
  currencyAddress: Scalars['Address'];
  earned: Scalars['BigInt'];
  paid: Scalars['BigInt'];
  saleCount: Scalars['Int'];
};

export enum ItemType {
  Edition = 'EDITION',
  OneOfOne = 'ONE_OF_ONE',
  Pfp = 'PFP',
  Series = 'SERIES',
}

export enum ItemVisitType {
  Account = 'ACCOUNT',
  Artist = 'ARTIST',
  Collection = 'COLLECTION',
  Gallery = 'GALLERY',
  Nft = 'NFT',
}

/** A language the web app is written in: EN, ZH_CN, ZH_TW, ES, FR, RU, VI, DE, PT, IT or TR. */
export enum Language {
  De = 'DE',
  En = 'EN',
  Es = 'ES',
  Fr = 'FR',
  It = 'IT',
  Pt = 'PT',
  Ru = 'RU',
  Tr = 'TR',
  Vi = 'VI',
  ZhCn = 'ZH_CN',
  ZhTw = 'ZH_TW',
}

/** How far back the portfolio leaderboard compares ranks; ALL compares with its first day. */
export enum LeaderboardPeriod {
  All = 'ALL',
  Days_7 = 'DAYS_7',
  Days_30 = 'DAYS_30',
  Months_3 = 'MONTHS_3',
  Months_6 = 'MONTHS_6',
  Year_1 = 'YEAR_1',
}

export enum LenderRankingMetric {
  Earnings = 'EARNINGS',
  LowestDefaultRate = 'LOWEST_DEFAULT_RATE',
  NetEapr = 'NET_EAPR',
  OutstandingPrincipal = 'OUTSTANDING_PRINCIPAL',
}

export enum LenderRankingPeriod {
  CalendarYear = 'CALENDAR_YEAR',
  Last_30Days = 'LAST_30_DAYS',
  Last_90Days = 'LAST_90_DAYS',
  Last_180Days = 'LAST_180_DAYS',
}

export type LendingMarketCurrencyAmount = {
  __typename?: 'LendingMarketCurrencyAmount';
  /** Outstanding principal in the currency's smallest native units. */
  amount: Scalars['BigInt'];
  /** Principal currency address. */
  currencyAddress: Scalars['Address'];
  /** Principal currency decimals. */
  decimals: Scalars['Int'];
  /** Principal currency symbol. */
  symbol: Scalars['String'];
  /** USD value in micro-USD; null when the currency rate is unavailable. */
  usdAmount?: Maybe<Scalars['BigInt']>;
};

/** The loans initiated over one UTC day. */
export type LendingMarketDailyOrigination = {
  __typename?: 'LendingMarketDailyOrigination';
  /** Midnight UTC of the day. */
  day: Scalars['DateTime'];
  /** Initiated principal at current rates, in micro-USD, counted like a period's `originatedUsd`. Null when a loan's initiation snapshot or a currency rate is missing. */
  originatedUsd?: Maybe<Scalars['BigInt']>;
};

export enum LendingMarketPeriod {
  Days_7 = 'DAYS_7',
  Days_30 = 'DAYS_30',
  Hours_24 = 'HOURS_24',
}

export type LendingMarketPeriodStatistics = {
  __typename?: 'LendingMarketPeriodStatistics';
  /** Percent change from the matching prior window; null if either total is unavailable or the prior total is zero. */
  accruedDeltaPct?: Maybe<Scalars['Float']>;
  /**
   * Always null: it served the TODAY period, which is gone.
   * @deprecated Always null since the TODAY period was removed; HOURS_24, DAYS_7 and DAYS_30 refresh with the poll.
   */
  accruedRateUsdPerSecond?: Maybe<Scalars['BigInt']>;
  /** Lender interest accrued in the window, in micro-USD; null if conversion is unavailable. */
  accruedUsd?: Maybe<Scalars['BigInt']>;
  /** 25th percentile effective APR at loan initiation, in basis points; null when no loan has an available APR. */
  eaprP25Bps?: Maybe<Scalars['Int']>;
  /** 75th percentile effective APR at loan initiation, in basis points; null when no loan has an available APR. */
  eaprP75Bps?: Maybe<Scalars['Int']>;
  /** Median effective APR at loan initiation, in basis points; null when no loan has an available APR. */
  medianEaprBps?: Maybe<Scalars['Int']>;
  /** Median effective APR minus the matching prior window median, in basis points; null if either median is unavailable. */
  medianEaprDeltaBps?: Maybe<Scalars['Int']>;
  /** Distinct loans initiated in the window; refinances are excluded. */
  originatedCount: Scalars['Int'];
  /** Percent change in originatedCount from the matching prior window; null when the prior window had no loan. */
  originatedCountDeltaPct?: Maybe<Scalars['Float']>;
  /** Percent change in originated USD from the matching prior window; null if either total is unavailable or the prior total is zero. */
  originatedDeltaPct?: Maybe<Scalars['Float']>;
  /** Principal of loans initiated in the window at current USD rates, in micro-USD; null if conversion is unavailable. */
  originatedUsd?: Maybe<Scalars['BigInt']>;
  /** Rolling 24 hours, 7 days, or 30 days. */
  period: LendingMarketPeriod;
  /** Sales recorded in the window, priced or not. */
  salesCount: Scalars['Int'];
  /** Percent change in sales value from the matching prior window; null if either total is unavailable or the prior total is zero. */
  salesVolumeDeltaPct?: Maybe<Scalars['Float']>;
  /** Value of the sales in the window at current USD rates, in micro-USD. A sale in a currency with no current rate is left out of the value but counted in salesCount; null if USD conversion is unavailable. */
  salesVolumeUsd?: Maybe<Scalars['BigInt']>;
};

export type LendingMarketPulse = {
  __typename?: 'LendingMarketPulse';
  /** Projected net lender interest for the next 24 hours at current terms, capped at loan expiry, in micro-USD. This is not realised interest. Null if any current currency rate is unavailable. */
  accrualPerDayUsd?: Maybe<Scalars['BigInt']>;
  /** Net lender interest since UTC midnight, capped at loan expiry, in micro-USD. Null if any current currency rate is unavailable. */
  accruedTodayUsd?: Maybe<Scalars['BigInt']>;
  /** UTC snapshot time. */
  asOf: Scalars['DateTime'];
  /** Distinct loans originated during the rolling 24 hours. */
  newLoans24h: Scalars['Int'];
  /** Each UTC day's initiated loan principal, oldest first, over the last 30 days and today so far. */
  originatedByDay: Array<LendingMarketDailyOrigination>;
  /** Outstanding principal from latest collection samples, in micro-USD. Null if any current currency rate is unavailable. */
  outstandingPrincipalUsd?: Maybe<Scalars['BigInt']>;
  /** Net lender interest paid in the rolling 30 days, valued at payment-time rates, in micro-USD. Null if any rate is unavailable. */
  paidInterest30dUsd?: Maybe<Scalars['BigInt']>;
  /** Rolling 24H/7D/30D activity at the same snapshot time. */
  periods: Array<LendingMarketPeriodStatistics>;
  /** Outstanding principal by currency from latest collection samples. */
  principalByCurrency: Array<LendingMarketCurrencyAmount>;
};

/** Active loans in a set of currencies, all measured at `asOf`. Amounts are raw units of those currencies, so the set shares one decimals value. `accruedInterest` includes interest carried over from refinances and stops at each loan's expiry. `interestAccrualPerYear` is the rate it grows at, over the loans still inside their term, which lets a client extrapolate `accruedInterest` past `asOf`. */
export type LendingMarketStatistics = {
  __typename?: 'LendingMarketStatistics';
  accruedInterest: Scalars['BigInt'];
  activeLoanCount: Scalars['Int'];
  asOf: Scalars['DateTime'];
  avgDurationSeconds: Scalars['Int'];
  interestAccrualPerYear: Scalars['BigInt'];
  outstandingPrincipal: Scalars['BigInt'];
  wavgAprBps: Scalars['Int'];
};

export type LinkWalletAcceptedNotification = Node &
  Notification & {
    __typename?: 'LinkWalletAcceptedNotification';
    counterpartyWalletAddress: Scalars['Address'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LinkWalletRequestedNotification = Node &
  Notification & {
    __typename?: 'LinkWalletRequestedNotification';
    counterpartyWalletAddress: Scalars['Address'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LinkedWallets = Node & {
  __typename?: 'LinkedWallets';
  id: Scalars['String'];
  pending: Scalars['Boolean'];
  shouldAccept: Scalars['Boolean'];
  walletAddress: Scalars['String'];
};

/** A liquidity program collection with its recent sales volume. */
export type LiquidityProgramCollection = {
  __typename?: 'LiquidityProgramCollection';
  collection: Collection;
  /** Sales on GONDI and OpenSea over the last 30 days, wrapped versions included, in ETH; a Seaport sale of an order GONDI does not know counts as OpenSea. Null when a sale's currency has no ETH rate. */
  volume1m?: Maybe<Scalars['Float']>;
};

/** The liquidity program paid one of your wallets its reward: an ETH transfer out of the GONDI fees wallet. */
export type LiquidityRewardNotification = Node &
  Notification & {
    __typename?: 'LiquidityRewardNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    /** The ETH received, in wei. */
    rewardAmount: Scalars['BigInt'];
    /** The transaction that paid it. */
    txHash: Scalars['Hash'];
    user: User;
    /** The wallet paid. */
    walletAddress: Scalars['Address'];
  };

/** The viewer's cheapest live OpenSea listing of an NFT that no live GONDI listing of theirs matches: the NFT is not listed on GONDI, or its GONDI listing pays them at least 0.05 ETH more than this OpenSea listing. */
export type ListOnGondi = NeedsActionItem & {
  __typename?: 'ListOnGondi';
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** The viewer's cheapest live GONDI listing of the NFT, paying them at least 0.05 ETH more than the OpenSea listing; null when the NFT is not listed on GONDI. */
  gondiOrder?: Maybe<Order>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The OpenSea listing. */
  order: Order;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type Listing = Node & {
  __typename?: 'Listing';
  createdDate: Scalars['DateTime'];
  desiredDuration?: Maybe<Scalars['Int']>;
  desiredPrincipalAddress?: Maybe<Scalars['Address']>;
  expirationDate: Scalars['DateTime'];
  id: Scalars['String'];
  marketplaceName: MarketplaceEnum;
  nft: Nft;
  user: User;
};

/** How a listing posted in the last day compares with its seller's earlier asks on the same NFT, as the All GONDI listings cards count it. */
export enum ListingChange {
  /** The seller had no earlier ask on the NFT, live in the last 30 days, in the same currency. */
  New = 'NEW',
  /** Cheaper than the lowest of the seller's earlier asks. */
  PriceDrop = 'PRICE_DROP',
}

export type ListingConnection = {
  __typename?: 'ListingConnection';
  edges: Array<ListingEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type ListingEdge = {
  __typename?: 'ListingEdge';
  cursor: Scalars['String'];
  node: Listing;
};

/** A GONDI listing of the viewer's that expired unsold in the past 7 days, of an NFT the viewer still holds and has not listed again. */
export type ListingEnded = NeedsActionItem & {
  __typename?: 'ListingEnded';
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The listing that expired. */
  order: Order;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

/** A GONDI listing of the viewer's that expires within 24 hours, the last one the viewer made of its NFT. */
export type ListingEnding = NeedsActionItem & {
  __typename?: 'ListingEnding';
  /** When the listing expires. */
  deadline: Scalars['DateTime'];
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  order: Order;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

/** Which of the All GONDI listings cards' rules a listing meets, for the tags on its row. Only ETH and WETH asks compare. */
export type ListingTags = {
  __typename?: 'ListingTags';
  /** A GONDI ask under the NFT's estimated value: the discount, as a percentage of that value. Null otherwise. */
  belowValuationPercent?: Maybe<Scalars['Float']>;
  /** A GONDI ask under the NFT's cheapest live OpenSea ask: the saving, as a percentage of the OpenSea price. Null otherwise. */
  cheaperThanOpenSeaPercent?: Maybe<Scalars['Float']>;
  /** A live public GONDI ask posted in the last day whose seller had no earlier ask on the NFT, on GONDI or elsewhere. */
  isNew: Scalars['Boolean'];
  /** A live public GONDI ask posted in the last day that is cheaper than its seller's lowest earlier ask: the cut, as a percentage of that earlier ask. Null otherwise. */
  priceDropPercent?: Maybe<Scalars['Float']>;
};

/** A changed OpenSea bid, as `bidUpdates` streams it. A bid saved whole carries every field; a status change (a cancel, a sale or an invalidation) carries only `id`, `status`, `nftId` and `traitId`, and a row whose status is no longer `Active` leaves the table. A bid with neither `nftId` nor `traitId` is a collection bid. No `evmOrder` or `signature`: load the order by `id` to fill it. */
export type LiveBid = {
  __typename?: 'LiveBid';
  collectionId: Scalars['Int'];
  currencyAddress?: Maybe<Scalars['Address']>;
  expiration?: Maybe<Scalars['DateTime']>;
  /** The order's id, as `Order.id` gives it. */
  id: Scalars['String'];
  maker?: Maybe<Scalars['Address']>;
  makerName?: Maybe<Scalars['String']>;
  makerProfilePictureUrl?: Maybe<Scalars['String']>;
  marketPlace?: Maybe<MarketPlaceType>;
  maxExecutions?: Maybe<Scalars['Int']>;
  netAmount?: Maybe<Scalars['BigInt']>;
  nftId?: Maybe<Scalars['Int']>;
  price?: Maybe<Scalars['BigInt']>;
  startTime?: Maybe<Scalars['DateTime']>;
  status: OrderStatusType;
  traitId?: Maybe<Scalars['Int']>;
};

export type Loan = {
  activities: Array<LoanActivity>;
  address: Scalars['Address'];
  borrowerAddress: Scalars['Address'];
  borrowerName?: Maybe<Scalars['String']>;
  borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
  contractStartTime: Scalars['DateTime'];
  currency: Currency;
  duration: Scalars['BigInt'];
  id: Scalars['String'];
  indexInBlock: Scalars['Int'];
  loanId: Scalars['Int'];
  /**
   * Deprecated field. Use offerIds to return loan offer ids instead.
   * @deprecated Use offerIds to return loan offer ids instead.
   */
  offer: Offer;
  offerIds: Array<Scalars['String']>;
  previousLoan?: Maybe<Loan>;
  principalAddress: Scalars['Address'];
  protocolFee: Scalars['BigInt'];
  repaidActivity?: Maybe<LoanRepaid>;
  repaymentTime?: Maybe<Scalars['DateTime']>;
  replacementLoan?: Maybe<Loan>;
  startTime: Scalars['DateTime'];
  status: Scalars['String'];
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
};

export type LoanActivitiesStatisticsByMonth = {
  __typename?: 'LoanActivitiesStatisticsByMonth';
  count: Array<Scalars['Int']>;
  outstanding: Array<Scalars['BigInt']>;
};

export type LoanActivity = {
  activityType: Scalars['String'];
  eventType: Scalars['String'];
  id: Scalars['String'];
  indexInBlock: Scalars['Int'];
  loan: Loan;
  loanId: Scalars['String'];
  multiSourceLoanHistory: MultiSourceLoanHistory;
  nextActivity?: Maybe<LoanActivity>;
  prevActivity?: Maybe<LoanActivity>;
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
  /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
  usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
};

export type LoanActivityConnection = {
  __typename?: 'LoanActivityConnection';
  edges: Array<LoanActivityEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type LoanActivityEdge = {
  __typename?: 'LoanActivityEdge';
  cursor: Scalars['String'];
  node: LoanActivity;
};

export enum LoanActivitySortField {
  Timestamp = 'TIMESTAMP',
}

export type LoanActivitySortInput = {
  field: LoanActivitySortField;
  order: Ordering;
};

export enum LoanActivityType {
  LoanAuctioned = 'LOAN_AUCTIONED',
  LoanExtended = 'LOAN_EXTENDED',
  LoanForeclosed = 'LOAN_FORECLOSED',
  LoanInitiated = 'LOAN_INITIATED',
  LoanRefinanced = 'LOAN_REFINANCED',
  LoanRefinancedFromOffers = 'LOAN_REFINANCED_FROM_OFFERS',
  LoanRepaid = 'LOAN_REPAID',
  LoanSentToAuction = 'LOAN_SENT_TO_AUCTION',
}

export type LoanAuctioned = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanAuctioned';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    loanPayments: Array<LoanPayment>;
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    totalAuctioned: Scalars['BigInt'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
    withBuyout: Scalars['Boolean'];
  };

export type LoanAuctionedNotification = Node &
  Notification & {
    __typename?: 'LoanAuctionedNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LoanBookDurationCount = {
  __typename?: 'LoanBookDurationCount';
  count: Scalars['Int'];
  duration: Scalars['BigInt'];
};

/** A listing a GONDI loan can buy, with the offer that finances it. */
export type LoanDeal = {
  __typename?: 'LoanDeal';
  /** The offer's net principal capped at the price, in USD. */
  loanUsd: Scalars['Float'];
  /** The loan as a share of the price, in basis points. */
  ltvBps: Scalars['Int'];
  /** The open item or collection offer that finances it. */
  offer: Offer;
  order: Order;
};

/** Whether loan deals are grouped by contract or wrap family. */
export enum LoanDealGrouping {
  Collection = 'COLLECTION',
  WrapFamily = 'WRAP_FAMILY',
}

/** How the loan deals feed ranks the listings it returns. */
export enum LoanDealRanking {
  HighestLtv = 'HIGHEST_LTV',
  LargestLoan = 'LARGEST_LOAN',
}

export type LoanDefaultReminderNotification = Node &
  Notification & {
    __typename?: 'LoanDefaultReminderNotification';
    createdOn: Scalars['DateTime'];
    defaultsInHours: Scalars['Int'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LoanDefaulted = Event &
  LoanEvent &
  Node & {
    __typename?: 'LoanDefaulted';
    eventType: Scalars['String'];
    id: Scalars['String'];
    loan: Loan;
    loanId: Scalars['String'];
    timestamp: Scalars['DateTime'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanDefaultedNotification = Node &
  Notification & {
    __typename?: 'LoanDefaultedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LoanEvent = {
  eventType: Scalars['String'];
  id: Scalars['String'];
  loan: Loan;
  loanId: Scalars['String'];
  timestamp: Scalars['DateTime'];
  /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
  usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
};

export type LoanEventConnection = {
  __typename?: 'LoanEventConnection';
  edges: Array<LoanEventEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type LoanEventEdge = {
  __typename?: 'LoanEventEdge';
  cursor: Scalars['String'];
  node: LoanEvent;
};

export enum LoanEventSortField {
  PrincipalAmount = 'PRINCIPAL_AMOUNT',
  Timestamp = 'TIMESTAMP',
}

export type LoanEventSortInput = {
  field: LoanEventSortField;
  order: Ordering;
};

export enum LoanEventType {
  LoanAuctioned = 'LOAN_AUCTIONED',
  LoanBoughtOut = 'LOAN_BOUGHT_OUT',
  LoanDefaulted = 'LOAN_DEFAULTED',
  LoanExtended = 'LOAN_EXTENDED',
  LoanForeclosed = 'LOAN_FORECLOSED',
  LoanInitiated = 'LOAN_INITIATED',
  LoanRefinanced = 'LOAN_REFINANCED',
  LoanRenegotiated = 'LOAN_RENEGOTIATED',
  LoanRepaid = 'LOAN_REPAID',
  LoanSentToAuction = 'LOAN_SENT_TO_AUCTION',
  LoanTopedUp = 'LOAN_TOPED_UP',
}

export type LoanExtended = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanExtended';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanExtendedNotification = Node &
  Notification & {
    __typename?: 'LoanExtendedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    newHistory: MultiSourceLoanHistory;
    newHistoryId: Scalars['String'];
    notificationType: Scalars['String'];
    previousHistory: MultiSourceLoanHistory;
    previousHistoryId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LoanForeclosed = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanForeclosed';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

/** A single loan origination used to build a collection loans history. */
export type LoanHistoryItem = {
  __typename?: 'LoanHistoryItem';
  /** Currency the loan principal is denominated in. */
  currency: Currency;
  loanId: Scalars['String'];
  timestamp: Scalars['DateTime'];
  /** Raw principal amount in the loan's own currency. */
  value: Scalars['BigInt'];
};

export type LoanInitiated = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanInitiated';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanInitiatedNotification = Node &
  Notification & {
    __typename?: 'LoanInitiatedNotification';
    aprBps: Scalars['BigInt'];
    createdOn: Scalars['DateTime'];
    duration: Scalars['BigInt'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    principalAmount: Scalars['BigInt'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

/** Loan listing created event */
export type LoanListingEvent = Event &
  Node & {
    __typename?: 'LoanListingEvent';
    createdDate: Scalars['DateTime'];
    desiredDuration?: Maybe<Scalars['Int']>;
    desiredPrincipalAddress?: Maybe<Scalars['Address']>;
    expirationDate: Scalars['DateTime'];
    id: Scalars['String'];
    marketplaceName: MarketplaceEnum;
    nft: Nft;
    timestamp: Scalars['DateTime'];
    user: User;
  };

export type LoanOfferCompetitionPreview = {
  __typename?: 'LoanOfferCompetitionPreview';
  complete: Scalars['Boolean'];
  qualifies: Scalars['Boolean'];
  reason?: Maybe<Scalars['String']>;
  references: Array<LoanOfferCompetitionReference>;
  replacementIds: Array<Scalars['String']>;
};

export type LoanOfferCompetitionReference = {
  __typename?: 'LoanOfferCompetitionReference';
  maximumEaprDenominator: Scalars['BigInt'];
  maximumEaprNumerator: Scalars['BigInt'];
  optionId: Scalars['String'];
  requiredNetPrincipal: Scalars['BigInt'];
  sourceIds: Array<Scalars['String']>;
};

export type LoanOfferPublicationInput = {
  replacementIds?: Array<Scalars['String']>;
};

export type LoanOptionAllocation = {
  __typename?: 'LoanOptionAllocation';
  amount: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  interest: Scalars['BigInt'];
  offer?: Maybe<SingleNftOfferCollectionOffer>;
  renegotiation?: Maybe<Renegotiation>;
};

export type LoanPayment = Node & {
  __typename?: 'LoanPayment';
  accruedInterest: Scalars['BigInt'];
  activityId: Scalars['String'];
  destination: Scalars['Address'];
  id: Scalars['String'];
  pendingInterest: Scalars['BigInt'];
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  protocolFee: Scalars['BigInt'];
  source: Scalars['Address'];
};

export type LoanRefinanced = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanRefinanced';
    activityType: Scalars['String'];
    addedNewTranche: Scalars['Boolean'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    isRenegotiation: Scalars['Boolean'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanRefinancedFromOffers = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanRefinancedFromOffers';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    flashRefinance: Scalars['Boolean'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanRefinancedNotification = Node &
  Notification & {
    __typename?: 'LoanRefinancedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    newHistory: MultiSourceLoanHistory;
    newHistoryId: Scalars['String'];
    notificationType: Scalars['String'];
    previousHistory: MultiSourceLoanHistory;
    previousHistoryId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type LoanRepaid = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanRepaid';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    totalInterest: Scalars['BigInt'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export type LoanRepaidNotification = Node &
  Notification & {
    __typename?: 'LoanRepaidNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export enum LoanRequestType {
  NftListedForSale = 'NFT_LISTED_FOR_SALE',
  RenegotiationRequest = 'RENEGOTIATION_REQUEST',
  TopUpRequest = 'TOP_UP_REQUEST',
}

export enum LoanRequestsSortField {
  CreatedDate = 'CREATED_DATE',
  HighestBid = 'HIGHEST_BID',
}

export type LoanRequestsSortInput = {
  field: LoanRequestsSortField;
  order: Ordering;
};

export type LoanSentToAuction = Event &
  LoanActivity &
  LoanEvent &
  Node & {
    __typename?: 'LoanSentToAuction';
    activityType: Scalars['String'];
    eventType: Scalars['String'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    liquidatorAddress: Scalars['String'];
    loan: Loan;
    loanId: Scalars['String'];
    multiSourceLoanHistory: MultiSourceLoanHistory;
    nextActivity?: Maybe<LoanActivity>;
    prevActivity?: Maybe<LoanActivity>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the loan's principal currency at the event's timestamp: a principal or repayment amount times it is its USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
  };

export enum LoanSortField {
  AprBps = 'APR_BPS',
  Duration = 'DURATION',
  EffectiveAprBps = 'EFFECTIVE_APR_BPS',
  EndDate = 'END_DATE',
  ExpectedInterest = 'EXPECTED_INTEREST',
  ExpirationDate = 'EXPIRATION_DATE',
  OriginationFee = 'ORIGINATION_FEE',
  PaidInterest = 'PAID_INTEREST',
  PrincipalAmount = 'PRINCIPAL_AMOUNT',
  RenegotiationRequested = 'RENEGOTIATION_REQUESTED',
  Repayment = 'REPAYMENT',
  StartTime = 'START_TIME',
  TotalInterest = 'TOTAL_INTEREST',
}

export type LoanSortInput = {
  field: LoanSortField;
  order: Ordering;
};

export enum LoanStatusType {
  LoanAuctioned = 'LOAN_AUCTIONED',
  LoanAuctionedWithBuyout = 'LOAN_AUCTIONED_WITH_BUYOUT',
  LoanDefaulted = 'LOAN_DEFAULTED',
  LoanForeclosed = 'LOAN_FORECLOSED',
  LoanInitiated = 'LOAN_INITIATED',
  LoanRepaid = 'LOAN_REPAID',
  LoanSentToAuction = 'LOAN_SENT_TO_AUCTION',
}

export type LoansData = {
  __typename?: 'LoansData';
  maxAprBps: Scalars['Float'];
  maxPrincipalAmount: Scalars['BigInt'];
  maxRemainingTime: Scalars['BigInt'];
  minAprBps: Scalars['Float'];
  minPrincipalAmount: Scalars['BigInt'];
  minRemainingTime: Scalars['BigInt'];
};

/** This is the definition of a lost source. Lost sources are the lender/s that have lost a loan because of renegotiation or refinance.  */
export type LostSource = Node & {
  __typename?: 'LostSource';
  accruedInterest: Scalars['BigInt'];
  activity: LoanActivity;
  activityId: Scalars['String'];
  aprBps: Scalars['BigInt'];
  duration: Scalars['BigInt'];
  earnedInterest: Scalars['BigInt'];
  endDate: Scalars['DateTime'];
  expectedInterestLeft: Scalars['BigInt'];
  id: Scalars['String'];
  lenderAddress: Scalars['String'];
  lenderEaprBps: Scalars['BigInt'];
  lenderName?: Maybe<Scalars['String']>;
  lenderProfilePictureUrl?: Maybe<Scalars['String']>;
  loan: MultiSourceLoan;
  netAccruedInterest: Scalars['BigInt'];
  netAprBps: Scalars['BigInt'];
  netEarnedInterest: Scalars['BigInt'];
  netExpectedInterestLeft: Scalars['BigInt'];
  netLenderEaprBps: Scalars['BigInt'];
  netOriginationFee: Scalars['BigInt'];
  netProfit: Scalars['BigInt'];
  netRepaidInterest: Scalars['BigInt'];
  originationFee: Scalars['BigInt'];
  principalAmount: Scalars['BigInt'];
  profit: Scalars['BigInt'];
  repaidInterest: Scalars['BigInt'];
  startTime: Scalars['DateTime'];
};

export type LostSourceNotification = Node &
  Notification & {
    __typename?: 'LostSourceNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    lostSource: LostSource;
    lostSourceId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

/** A wrap family's or the whole NFT market's days, for the Analytics page. */
export type MarketAnalytics = {
  __typename?: 'MarketAnalytics';
  /** The family's naked collection; null for the whole market. */
  collectionId?: Maybe<Scalars['Int']>;
  /** The period's days, oldest first, through yesterday. */
  days: Array<MarketAnalyticsDay>;
  /** The family whose `marketCapShare` the days carry: the asked one, or CryptoPunks for the whole market. */
  marketCapShareCollectionId?: Maybe<Scalars['Int']>;
  /** The days of the period before, to compare with. */
  previousDays: Array<MarketAnalyticsDay>;
};

/** One UTC day of the NFT market, or of one collection's wrap family. */
export type MarketAnalyticsDay = {
  __typename?: 'MarketAnalyticsDay';
  /** Wallets that bought or sold that day. */
  activeWallets: Scalars['Int'];
  /** Sales that filled a listing. A sale of unknown origin is neither a buy nor a sell. */
  buySalesCount: Scalars['Int'];
  buyVolumeEth: Scalars['Float'];
  buyVolumeUsd: Scalars['Float'];
  /** `costBucketsValue` with the day's floor as every item's worth; null on a day without a floor too. */
  costBucketsFloor?: Maybe<Array<Scalars['Int']>>;
  /** How many items fall in each bucket of what their holder paid over their Est. value at the day's end, split at 0.5, 0.8, 1, 1.2, 1.5 and 2: seven counts, below 0.5 first. Null for the market and on a day not valued. */
  costBucketsValue?: Maybe<Array<Scalars['Int']>>;
  /**
   * Whether `estimatedValueEth` was back-calculated from a later one rather than recorded on the day. Always false.
   * @deprecated Every Est. value is the sum of the items' Est. value as of the day's end, so none is back-calculated; this is always false.
   */
  estimatedValueBackCalculated: Scalars['Boolean'];
  /** What the items are worth on GONDI at the day's end, their Est. values summed; for the market, over its collections with a floor that day. */
  estimatedValueEth?: Maybe<Scalars['Float']>;
  /** The share, from 0 to 1, of the market's Est. value held by `MarketAnalytics.marketCapShareCollectionId`. */
  estimatedValueShare?: Maybe<Scalars['Float']>;
  /** USD per ETH at the day's end, to convert its ETH figures. */
  ethUsd?: Maybe<Scalars['Float']>;
  /** The family's lowest listing at the day's end; null for the market. */
  floorEth?: Maybe<Scalars['Float']>;
  /** The family's items that existed at the day's end with an Est. value then, which the holder figures count; null for the market and on a day not valued. */
  holderItems?: Maybe<Scalars['Int']>;
  /** What the holders of those items had paid by the day's end: each item's last sale before it, its wrapped twins' included, or without one what its mint paid an item, in ETH at its time, and 0 for an item neither sold nor minted at a known price. Free transfers, sales to oneself, round trips, a wrapper's mints and prices thousands of times the item's Est. value that day do not count. Null for the market and on a day not valued. */
  holdersCostEth?: Maybe<Scalars['Float']>;
  /** Items whose holder paid less than the day's floor; null for the market, on a day not valued and on a day without a floor. */
  itemsInProfitFloor?: Maybe<Scalars['Int']>;
  /** Items whose Est. value at the day's end is above what their holder paid; null for the market and on a day not valued. */
  itemsInProfitValue?: Maybe<Scalars['Int']>;
  /** Floor times supply at the day's end, summed over the Collections page's collections for the market. */
  marketCapEth?: Maybe<Scalars['Float']>;
  /** The share, from 0 to 1, of the market's market cap held by `MarketAnalytics.marketCapShareCollectionId`. */
  marketCapShare?: Maybe<Scalars['Float']>;
  /** Sales that day, leaving out free transfers and sales to oneself. */
  salesCount: Scalars['Int'];
  /** Sales that filled an offer. */
  sellSalesCount: Scalars['Int'];
  sellVolumeEth: Scalars['Float'];
  sellVolumeUsd: Scalars['Float'];
  /** The day's start, in UTC. */
  timestamp: Scalars['DateTime'];
  /** The family's best collection offer at the day's end, fees included; null for the market or without one. */
  topOfferEth?: Maybe<Scalars['Float']>;
  /** Wallets the day's purchases settled in. */
  uniqueBuyers: Scalars['Int'];
  uniqueSellers: Scalars['Int'];
  /** What the day's sales fetched, each in ETH at its time. */
  volumeEth: Scalars['Float'];
  /** What the day's sales fetched, each in USD at its time. */
  volumeUsd: Scalars['Float'];
};

export type MarketDepthLevel = {
  __typename?: 'MarketDepthLevel';
  priceNative: Scalars['Float'];
  quantity: Scalars['Int'];
};

export type MarketOverview = {
  __typename?: 'MarketOverview';
  movers: Array<MarketOverviewCollection>;
  top: Array<MarketOverviewCollection>;
  topBuyers: Array<MarketOverviewBuyer>;
  volume: Array<MarketOverviewCollection>;
};

export type MarketOverviewBuyer = {
  __typename?: 'MarketOverviewBuyer';
  address: Scalars['Address'];
  /** ETH value of the wallet's purchases in the period. */
  buyingVolumeEth: Scalars['Float'];
  name?: Maybe<Scalars['String']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
};

export type MarketOverviewCollection = {
  __typename?: 'MarketOverviewCollection';
  collection: Collection;
  currencyAddress: Scalars['Address'];
  /** Floor change over the period, in percent (12.5 is +12.5%). */
  floorChangePercent?: Maybe<Scalars['Float']>;
  /** Loan events in the period: initiations, extensions, refinances from offers and borrower renegotiations, top-ups included. */
  loansCount: Scalars['Int'];
  /** The period's most recent distinct buyers, newest first. */
  recentBuyers: Array<MarketOverviewWallet>;
  /** Sales in the period, wrapper collections included. */
  salesCount: Scalars['Int'];
  /** Sales value in the period, in the collection's native currency. */
  salesVolume?: Maybe<Scalars['Float']>;
  /** Distinct buyers, sellers, borrowers and lenders in the period. */
  usersCount: Scalars['Int'];
};

export enum MarketOverviewTimeframe {
  Day = 'DAY',
  Month = 'MONTH',
  Week = 'WEEK',
}

export type MarketOverviewWallet = {
  __typename?: 'MarketOverviewWallet';
  address: Scalars['Address'];
  name?: Maybe<Scalars['String']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
};

export enum MarketPlaceType {
  Blur = 'BLUR',
  Cryptopunks = 'CRYPTOPUNKS',
  CryptopunksStash = 'CRYPTOPUNKS_STASH',
  Foundation = 'FOUNDATION',
  LarvaLabs = 'LARVA_LABS',
  LooksRare = 'LOOKS_RARE',
  Native = 'NATIVE',
  Nftx = 'NFTX',
  NftStrategy = 'NFT_STRATEGY',
  OpenSea = 'OPEN_SEA',
  Oswiki = 'OSWIKI',
  SuperRare = 'SUPER_RARE',
  X2Y2 = 'X2Y2',
}

export enum MarketplaceEnum {
  Gondi = 'GONDI',
  Nftfi = 'NFTFI',
}

/** A token minted to `receiver`: an ERC-721 token, or one token of an ERC-1155 mint with the `amount` minted. */
export type Mint = Activity &
  Event &
  Node & {
    __typename?: 'Mint';
    amount: Scalars['BigInt'];
    id: Scalars['String'];
    nft: Nft;
    receiver: Scalars['Address'];
    receiverName?: Maybe<Scalars['String']>;
    receiverProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
  };

/** This is the definition of a loan. In sources you can find the tranches of the loan.Take into account that the loan fields can change if renegotiation or refinance happens.You can use listLoanEvents to get the history of the loan. */
export type MultiSourceLoan = Loan &
  Node & {
    __typename?: 'MultiSourceLoan';
    activities: Array<LoanActivity>;
    address: Scalars['Address'];
    auction?: Maybe<Auction>;
    blendedAprBps: Scalars['Float'];
    borrowerAddress: Scalars['Address'];
    borrowerName?: Maybe<Scalars['String']>;
    borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
    contractStartTime: Scalars['DateTime'];
    currency: Currency;
    duration: Scalars['BigInt'];
    durationFromRenegotiationOrStart: Scalars['BigInt'];
    endDate: Scalars['DateTime'];
    id: Scalars['String'];
    indexInBlock: Scalars['Int'];
    isEndLockedUp: Scalars['Boolean'];
    lastOriginationFee: Scalars['BigInt'];
    lastRenegotiationDate?: Maybe<Scalars['DateTime']>;
    lenderRefinanceDisabled: Scalars['Boolean'];
    loanId: Scalars['Int'];
    nft: Nft;
    /**
     * Deprecated field. Use offerIds to return loan offer ids instead.
     * @deprecated Use offerIds to return loan offer ids instead.
     */
    offer: Offer;
    offerIds: Array<Scalars['String']>;
    previousLoan?: Maybe<Loan>;
    principalAddress: Scalars['Address'];
    principalAmount: Scalars['BigInt'];
    protocolFee: Scalars['BigInt'];
    renegotiationCount: Scalars['Int'];
    renegotiationRequest?: Maybe<RenegotiationRequest>;
    repaidActivity?: Maybe<LoanRepaid>;
    repayment: Scalars['BigInt'];
    repaymentTime?: Maybe<Scalars['DateTime']>;
    replacementLoan?: Maybe<Loan>;
    sources: Array<Source>;
    startLockDueDate?: Maybe<Scalars['DateTime']>;
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    timestamp: Scalars['DateTime'];
    topUpRequest?: Maybe<TopUpRequest>;
    totalOriginationFee: Scalars['BigInt'];
    txHash: Scalars['Hash'];
  };

export type MultiSourceLoanConnection = {
  __typename?: 'MultiSourceLoanConnection';
  edges: Array<MultiSourceLoanEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type MultiSourceLoanEdge = {
  __typename?: 'MultiSourceLoanEdge';
  cursor: Scalars['String'];
  node: MultiSourceLoan;
};

/** A snapshot in time of a loan. */
export type MultiSourceLoanHistory = Node & {
  __typename?: 'MultiSourceLoanHistory';
  activity: LoanActivity;
  activityId: Scalars['String'];
  borrowerAddress: Scalars['String'];
  borrowerName?: Maybe<Scalars['String']>;
  borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
  currency: Currency;
  duration: Scalars['BigInt'];
  durationFromRenegotiationOrStart: Scalars['BigInt'];
  id: Scalars['String'];
  lastRenegotiationDate?: Maybe<Scalars['DateTime']>;
  loanId: Scalars['Int'];
  nft: Nft;
  offerIds: Array<Scalars['String']>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  sources: Array<SourceHistory>;
  startTime: Scalars['DateTime'];
};

export type MultipleTraitOrder = Event &
  Node &
  Order & {
    __typename?: 'MultipleTraitOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    collection: Collection;
    collectionId: Scalars['Int'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    traits: Array<Trait>;
    updatedDate: Scalars['DateTime'];
  };

export type MultipleTraitOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type MultipleTraitOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type Mutation = {
  __typename?: 'Mutation';
  acceptLinkedWallets: LinkedWallets;
  /** Lists all NFTs from a user to start receiving loan offers. Can be filtered to only match certain criteria. */
  addListingsOfNftsFromUser?: Maybe<Scalars['Void']>;
  /** Adds or updates a loan listing to start receiving loan offers. */
  addOrUpdateListing: Listing;
  /** Adds or updates a loan renegotiation request.A renegotiation request is only a suggestion for potential lenders to show your intentions and the terms you want. */
  addOrUpdateRenegotiationRequest: RenegotiationRequest;
  /** Adds or updates a loan top-up request.A top-up request is only a suggestion for potential lenders to show your intentions and the terms you want. */
  addOrUpdateTopUpRequest: TopUpRequest;
  /** Record that the wallet you are signed in with sent to this wallet: it moves to the top of your account's list and keeps any name it has. Each wallet keeps its 100 most recent recipients, forgetting unnamed ones before named ones. Returns the wallet as your account lists it. */
  addRecipientWallet: RecipientWallet;
  /** Withdraws the viewer's auction while it has no bids. */
  cancelSaleAuction: SaleAuction;
  /** Cancels the signed-in maker's open trade-in without a transaction: GONDI's zone no longer signs a fill of it. */
  cancelTradeIn: Scalars['Boolean'];
  /** Cancels the caller's trade orders that have `cancelsOffChain` without a transaction, and returns the ids of the rest with the calldata of their Seaport on-chain cancel. */
  cancelTradeOrders: CancelTradeOrdersResult;
  /** Finishes proving the caller's X account with the `code` and `state` X sent back. Errors TWITTER_VERIFICATION_EXPIRED when the sign-in is unknown or older than ten minutes, TWITTER_VERIFICATION_FAILED when X refuses it. */
  completeTwitterVerification: User;
  /** Creates an auto-bid rule from a ladder of collection bids the caller signs once. Called without a signature it returns a SignatureRequest whose typedData is Seaport's BulkOrder over every rung: sign it and call again with the same input plus the signature. The rule starts ACTIVE with the rung the market calls for visible. */
  createAutoBidRule: AutoBidRuleSignatureRequest;
  /** Creates a budget the caller's next bids can join through `budgetId`, capping what they may buy in total. No transaction: the limits reach the chain inside each bid's signed `zoneHash`. */
  createBidBudget: BidBudget;
  /** Draft up to three galleries from what a profile wallet you sign for holds: its most valuable works, then the two artists, collections or item types whose top works are worth the most. One the profile already covers, with more than half of its works in a single gallery of its own, is left out, so the result is empty when all three are. Nothing is published. */
  createDefaultGalleries: Array<Gallery>;
  /** Create a drop draft for an artist your wallet manages. Its slug comes from the name. */
  createDrop: Drop;
  /** Create a draft gallery under a profile wallet you sign for, directly or through a confirmed link. Its slug comes from the name. */
  createGallery: Gallery;
  /** Lists the viewer's NFT for a sale auction at a starting price. Called without a signature it returns a SignatureRequest: sign its typedData and call again with the signature and the typedData's startTime set to get the auction. */
  createSaleAuction: SaleAuctionSignatureRequest;
  /** A link that opens the account bot in Telegram and, once started, links that chat to your account, replacing the chat it had. It works once, for ten minutes. */
  createTelegramLink: Scalars['String'];
  /** Delete a gallery for good. */
  deleteGallery?: Maybe<Scalars['Void']>;
  deleteProfilePicture: User;
  /** Stop sending your account's notifications to its Telegram chat. Returns whether a chat was linked. */
  disconnectTelegram: Scalars['Boolean'];
  /** Removes the caller's proven X account from their profile. */
  disconnectTwitter: User;
  /** Hide a needsAction item from the viewer's wallets for good, on every device: the item's kind and subjectId name it. It hides the card and nothing else, so a dismissed wallet link request stays pending. Dismissing it again does nothing. Without walletAddresses, for the signed-in wallet. */
  dismissNeedsAction?: Maybe<Scalars['Void']>;
  editUser: User;
  /** Follow an artist from the wallet you are signed in with. Every wallet linked to yours then reads it as followed. Following it again is a no-op, and an unknown artist id fails with NOT_FOUND. */
  followArtist?: Maybe<Scalars['Void']>;
  /** Follow several artists at once, on the rules of `followArtist`: an unknown artist id fails with NOT_FOUND, and then none is followed. At most 100. */
  followArtists?: Maybe<Scalars['Void']>;
  /** Follow a collection for user feed. */
  followCollection?: Maybe<Scalars['Void']>;
  /** Follow multiple collections for user feed. */
  followCollections?: Maybe<Scalars['Void']>;
  /** Follow an edition from the wallet you are signed in with. Every wallet linked to yours then reads it as followed. Following it again is a no-op, and an unknown edition id fails with NOT_FOUND. */
  followEdition?: Maybe<Scalars['Void']>;
  /** Follow an NFT from the wallet you are signed in with. Every wallet linked to yours then reads it as followed. Following it again is a no-op, and an unknown NFT id fails with NOT_FOUND. */
  followNft?: Maybe<Scalars['Void']>;
  /** Follow a wallet from the wallet you are signed in with. Every wallet linked to yours then reads it as followed. A wallet of your own account cannot be followed. */
  followWallet?: Maybe<Scalars['Void']>;
  /** This is the first step of the collection loan offer flow. This step populates some fields of the offer. You then have to sign the offer and save it using the method save_signed_collection_offer. `duration` must be a positive whole number of seconds that represents either a multiple of 30 days or one of the special values of 5, 15 or 45 days, and at most 3650 days; otherwise the call fails with INVALID_OFFER_DURATION_ERROR. Refer to gondi-js examples for more details. */
  generateCollectionOfferToBeSigned: CollectionOffer;
  /** This is the first step of the renegotiation loan offer flow. This step populates some fields of the offer. You then have to sign the offer and save it using the method save_renegotiation_signed_offer. `duration` must be a positive whole number of seconds that represents either a multiple of 30 days or one of the special values of 5, 15 or 45 days, and at most 3650 days; otherwise the call fails with INVALID_OFFER_DURATION_ERROR. Refer to gondi-js examples for more details. */
  generateRenegotiationOfferToBeSigned: Renegotiation;
  generateSignInNonce: Scalars['String'];
  /** This is the first step of the single NFT loan offer flow. This step populates some fields of the offer. You then have to sign the offer and save it using the method save_signed_single_nft_offer. `duration` must be a positive whole number of seconds that represents either a multiple of 30 days or one of the special values of 5, 15 or 45 days, and at most 3650 days; otherwise the call fails with INVALID_OFFER_DURATION_ERROR. Refer to gondi-js examples for more details. */
  generateSingleNftOfferToBeSigned: SingleNftOffer;
  /** This is the first step of the trait loan offer flow: an offer any NFT carrying every one of the traits can borrow against. This step populates some fields of the offer, among them the validator holding the token ids that carry them now. `duration` must be a positive whole number of seconds that represents either a multiple of 30 days or one of the special values of 5, 15 or 45 days, and at most 3650 days; otherwise the call fails with INVALID_OFFER_DURATION_ERROR. Refer to gondi-js examples for more details. */
  generateTraitOfferToBeSigned: TraitOffer;
  /** Hides all loan offers from a user for a given contract address.  */
  hideAllOffers: Array<Offer>;
  /** Hides a loan offer. */
  hideOffer: Offer;
  /** Hides multiple loan offers. */
  hideOffers: Array<Offer>;
  /** Hides a trade bid. Listings can no longer be hidden: cancelling them on-chain is the only supported way to take one down, so an ask is rejected. */
  hideOrder: Order;
  /** Hides a loan renegotiation offer.  */
  hideRenegotiation: Renegotiation;
  linkWalletAddress: LinkedWallets;
  markNotificationIdsAsRead?: Maybe<Scalars['Void']>;
  markNotificationsAsRead?: Maybe<Scalars['Void']>;
  /** Name a wallet in your account's list, or rename it; a wallet not in the list yet is added at the top. Naming does not move a listed wallet. The name is trimmed and takes 1 to 32 characters; it is never shown to anyone else and never resolves as a recipient. Returns the wallet as your account lists it. */
  nameRecipientWallet: RecipientWallet;
  /** Bids the viewer's silent maximum on a sale auction. Called without a signature it returns a SignatureRequest: sign its typedData and call again with the signature and the typedData's startTime set. The result carries the auction as it stands and the ledger rows the bid added. */
  placeSaleAuctionBid: SaleAuctionBidResultSignatureRequest;
  /** Prepares the mint of one token of a drop with a loan on it, for the signed-in wallet. Returns a SignatureRequest for `emitSignature` first: sign its `typedData`, then call again with the same input, the signature, and `tokenId` set to the typed data's `tokenId`, to receive the DropMintWithLoanFill to send. Nothing is stored. Refused when the artist has not allowed the offers' purchase bundler as a payer of the drop (`Drop.mintWithLoanEnabled`, `Drop.loanPayers`). */
  prepareDropMintWithLoan: DropMintWithLoanFillSignatureRequest;
  /** Publishes a bid on one NFT that a loan pays for when its owner accepts. Returns a SignatureRequest for `emitSignature` first: sign its `typedData`, then call again with the same input and the signature to receive the BidWithLoanOrder. */
  publishBidWithLoanOrder: BidWithLoanOrderSignatureRequest;
  /** Creates multiple NFT trade orders with a single signature. First call (no signature in bulk_input) returns a SignatureRequest. Sign the typedData and call again with signature set. Returns BulkNFTOrdersResult on success. */
  publishBulkOrdersForNfts: BulkNftOrdersResultSignatureRequest;
  /** Creates a buy now pay later order. Buy now pay later orders are orders which use a loan offer principal to buy and NFT and start a loan making the borrower the creator of the order. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You will have to do this process two times since multiple signatures are required. You should receive an BuyNowPayLaterOrder if everything went well. Refer to gondi-js examples for more details Platform fees are calculated automatically.on how to sign it and pay the order. */
  publishBuyNowPayLaterOrder: BuyNowPayLaterOrderSignatureRequestExtraSeaportData;
  /** Creates a deal order. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You should receive a Deal if everything went well. */
  publishDealOrder: DealSignatureRequest;
  /** Make a gallery public. Publishing again changes nothing. */
  publishGallery: Gallery;
  /** Creates a collection trade order. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You should receive an CollectionOrder if everything went well. An order can only be a BID. Platform fees are added to the fees array if not present.Refer to gondi-js examples for more details. */
  publishOrderForCollection: CollectionOrderSignatureRequest;
  /** Creates a single NFT trade order. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You should receive an SingleNFTOrder if everything went well. An order can be an ASK or a BID. Platform fees are added to the fees array if not present.Refer to gondi-js examples for more details. */
  publishOrderForNft: SingleNftOrderSignatureRequest;
  /** Creates a bid that fills with any of a handpicked set of NFTs of one collection, up to maxExecutions of them. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You should receive a SetBidOrder if everything went well. An order can only be a BID. Platform fees are added to the fees array if not present. Refer to gondi-js examples for more details. */
  publishOrderForNftSet: NftSetOrderSignatureRequest;
  /** Creates a trait bid order. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You should receive a TraitOrder if everything went well. An order can only be a BID. Platform fees are added to the fees array if not present. Refer to gondi-js examples for more details. */
  publishOrderForTrait: TraitOrderSignatureRequest;
  /** Creates a sell and repay loan order. Sell and repay orders are orders to sell an NFT and use that money to repay a loan leaving the rest for the borrower. This method could return a SignatureRequest in __typename in which case you have to use this method again with the same input but you have to sign the 'typedData' response attribute and store it in the 'key' response attribute. You will have to do this process two times since multiple signatures are required. You should receive an SellAndRepayOrder if everything went well. Refer to gondi-js examples for more details Platform fees are added to the fees array if not present.on how to sign it and pay the order. */
  publishSellAndRepayOrder: SellAndRepayOrderSignatureRequestExtraSeaportData;
  /** Sends a trade-in request: the maker's NFTs plus an amount for any one NFT of a wanted set. Like publishDealOrder, it may return a SignatureRequest: sign its typedData and call again with the same input, the signature in `signature` and the fee the signed order carries in `fee`. */
  publishTradeInRequest: TradeInRequestSignatureRequest;
  /** Count one open of a published gallery. Opens by the gallery's own account and of drafts are not counted; returns whether it counted. */
  recordGalleryVisit: Scalars['Boolean'];
  /** Count an open of a short import link (gondi.xyz/i/<code>), reported by the page it lands on once it has rendered in a browser, so a link preview's fetch is never counted. A reload within a minute counts once; returns whether this open counted. */
  recordImportShortLinkOpen: Scalars['Boolean'];
  /** Record that the signed-in user opened an item through another user's item referral link. A buy of the item on GONDI within the program's window then earns that user GONDI's sale fee. Opening one's own link, or a liquidity program item, records nothing. */
  recordItemReferral?: Maybe<Scalars['Void']>;
  recordItemVisit: Scalars['Boolean'];
  refreshAccessToken: Scalars['String'];
  /** Refreshes NFT metadata and image */
  refreshNftMetadata: Nft;
  /** Register a native app's push registration token (FCM's on Android) under the wallet you are signed in with, so your account's alerts can be pushed to that phone. Call it on every app start: a token registered before moves to the wallet that registers it last, and a wallet keeps the 10 it registered or refreshed last. Only ANDROID tokens are pushed for now: an IOS token is stored but sent nothing until the iOS push transport is decided. Returns true once it is stored. */
  registerDevicePushToken: Scalars['Boolean'];
  /** Add the collection an approved drop mints into, from the transaction that created it. The transaction must be a `createClone` sent to SeaDrop's clone factory by a wallet that manages the drop's artist, and be confirmed. */
  registerDropDeployment: Drop;
  /** Register a browser's push subscription under the wallet you are signed in with, so your account's alerts can be pushed to it. A subscription registered before moves to the wallet that registers it last, and a wallet keeps the 10 it registered last. Returns true once it is stored. */
  registerPushSubscription: Scalars['Boolean'];
  /** Signs again the caller's OpenSea listings that failed (listOpenSeaListingResults: FAILED), named by their asks in orderIds or by their own ids, on OpenSea's current terms and at the OpenSea price they were first signed at; the GONDI asks are not touched. First call (no signature) returns a SignatureRequest for one Seaport bulk order holding only those listings. Sign the typedData and call again with the signature: it returns RelistOpenSeaListingsResult, each listing PENDING until listOpenSeaListingResults says what became of it. A listing that cannot be signed again (it or its ask ended, or OpenSea no longer lists the collection) is left out of the typedData and reported as FAILED; when none can be, the first call returns the result at once. Refused as a whole for an order that is not the caller's or has no failed listing, and for a signature that does not match the typedData, which changes with OpenSea's terms: ask for it again. */
  relistOpenSeaListings: RelistOpenSeaListingsResultSignatureRequest;
  removeLinkedWallets?: Maybe<Scalars['Void']>;
  /** Removes a loan listing from a user. */
  removeListing: Listing;
  /** Removes all the loan listings from a user. Can be filtered. */
  removeListingsOfNftsFromUser?: Maybe<Scalars['Void']>;
  /** Forget a wallet your account sent to, and its name, whichever wallet of your account sent to it. Returns whether your account had it listed. */
  removeRecipientWallet: Scalars['Boolean'];
  /** Removes a loan renegotiation request. */
  removeRenegotiationRequest: RenegotiationRequest;
  /** Removes a loan top-up request. */
  removeTopUpRequest: TopUpRequest;
  /** Mark a drop draft ready for GONDI's review, which alerts GONDI's staff. Asking again keeps the first request; GONDI reopening an approved drop clears it. Refused once GONDI approved the drop. */
  requestDropReview: Drop;
  resendVerificationEmail?: Maybe<Scalars['Void']>;
  /** Save a compact item browse list under its key, the first 16 URL-safe base64 characters of the list's SHA-256. Saving the same list again does nothing; a key that is not the list's is refused. */
  saveItemBrowseList?: Maybe<Scalars['Void']>;
  /** This is the second step of the renegotiation loan offer flow after generate_renegotiation_offer_to_be_signed. It saves the signed offer. `duration` is re-validated against the allowed values (multiples of 30 days, or 5, 15 or 45 days, and at most 3650 days) and the call fails with INVALID_OFFER_DURATION_ERROR otherwise. A lender may have at most 2 active single-NFT offers and renegotiations for the same (NFT, loan contract version, duration, principal currency) bucket; saving another one fails with ActiveOffersLimitReachedError. The optional `fallback_offer_input` is subject to the same checks. Refer to gondi-js examples for more details. */
  saveRenegotiationSignedOffer: Renegotiation;
  /** This is the second step of the collection loan offer flow after generate_collection_offer_to_be_signed. It saves the signed offer. `duration` is re-validated against the allowed values (multiples of 30 days, or 5, 15 or 45 days, and at most 3650 days) and the call fails with INVALID_OFFER_DURATION_ERROR otherwise. A lender may have at most 2 active collection offers for the same (collection, loan contract version, duration, principal currency) bucket; saving another one fails with ActiveCollectionOffersLimitReachedError. Refer to gondi-js examples for more details. */
  saveSignedCollectionOffer: CollectionOffer;
  /** This is the second step of the single NFT loan offer flow after generate_single_nft_offer_to_be_signed. It saves the signed offer. `duration` is re-validated against the allowed values (multiples of 30 days, or 5, 15 or 45 days, and at most 3650 days) and the call fails with INVALID_OFFER_DURATION_ERROR otherwise. A lender may have at most 2 active single-NFT offers and renegotiations for the same (NFT, loan contract version, duration, principal currency) bucket; saving another one fails with ActiveOffersLimitReachedError. Refer to gondi-js examples for more details. */
  saveSignedSingleNftOffer: SingleNftOffer;
  /** This is the second step of the trait loan offer flow after generate_trait_offer_to_be_signed. It saves the signed offer, as long as its validator is still the one the traits produce: if the NFTs carrying them changed since the first step, it fails with INVALID_OFFER_VALIDATORS_ERROR and the offer has to be generated again. `duration` is re-validated against the allowed values (multiples of 30 days, or 5, 15 or 45 days, and at most 3650 days) and the call fails with INVALID_OFFER_DURATION_ERROR otherwise. A lender may have at most 2 active offers for the same (traits, loan contract version, duration, principal currency) bucket; saving another one fails with ActiveTraitOffersLimitReachedError. Refer to gondi-js examples for more details. */
  saveSignedTraitOffer: TraitOffer;
  /** Replace an allowlist stage's wallets with an uploaded CSV of `address` or `address,quantity` rows, at most 2 MB and 20,000 wallets across the drop's stages. Refused once GONDI approved the drop. */
  setDropStageAllowlist: DropStage;
  /** Replace a drop draft's stages: one public stage and up to five allowlist stages. Refused once GONDI approved the drop. */
  setDropStages: Drop;
  /** Set the minimum offer amount, in US dollars, from the wallet you are signed in with; null or zero clears it. Every wallet linked to yours then reads the same amount. Returns the amount now in force. */
  setMinimumOfferAmount?: Maybe<Scalars['Float']>;
  /** Override the watch-notification switch for one NFT your account watches, or pass null to clear the override so the NFT follows the switch again. An NFT it does not watch fails with NOT_FOUND; unwatching drops the override. */
  setNftWatchNotifications?: Maybe<Scalars['Void']>;
  /** Write the account's notifications in this language from now on, on every wallet linked to it: the language the web app shows. Returns the language now in force. */
  setNotificationLanguage: Language;
  /** Turn notification events on or off per channel, from the wallet you are signed in with. Every wallet linked to yours then reads the same choices. Returns the preferences now in force. */
  setNotificationPreferences: Array<NotificationPreference>;
  setReferral?: Maybe<Scalars['Void']>;
  /** Renames the viewer's paddle on an auction they bid on. */
  setSaleAuctionPaddleName: SaleAuctionPaddle;
  /** Turn notifications about every watched NFT on or off, for every wallet of your account. An NFT's own override still wins. */
  setWatchNotifications?: Maybe<Scalars['Void']>;
  /** Record how far the viewer's account got in the first-connect welcome, on every wallet linked to it. It only moves forward: OPENED never undoes DONE. Returns the welcome now in force. */
  setWelcomeStatus: Welcome;
  /** Unhides a loan offer. */
  showOffer: Offer;
  /** Unhides a trade bid. Listings can no longer be hidden, so an ask is rejected: one hidden before that change stays hidden and is cancelled on-chain rather than brought back. */
  showOrder: Order;
  /** Unhides a loan renegotiation offer.  */
  showRenegotiation: Renegotiation;
  signInWithEthereum: Scalars['String'];
  /** Starts proving the caller's X account: returns the x.com page to send them to. X sends them back to the configured redirect URI with `code` and `state` for completeTwitterVerification. */
  startTwitterVerification: Scalars['String'];
  /** Unfollow an artist from every wallet of your account, including follows made before those wallets were linked. */
  unfollowArtist?: Maybe<Scalars['Void']>;
  /** Unfollow a collection for user feed. */
  unfollowCollection?: Maybe<Scalars['Void']>;
  /** Unfollow an edition from every wallet of your account, including follows made before those wallets were linked. */
  unfollowEdition?: Maybe<Scalars['Void']>;
  /** Unfollow an NFT from every wallet of your account, including follows made before those wallets were linked. */
  unfollowNft?: Maybe<Scalars['Void']>;
  /** Unfollow a wallet from every wallet of your account, including follows made before those wallets were linked. */
  unfollowWallet?: Maybe<Scalars['Void']>;
  /** Take a gallery back to a draft only its account can see. */
  unpublishGallery: Gallery;
  /** Stop pushing your account's alerts to a phone, by the push registration token its native app registered. Returns whether your account had it registered. */
  unregisterDevicePushToken: Scalars['Boolean'];
  /** Stop pushing your account's alerts to a browser, by the endpoint of its push subscription. Returns whether your account had it registered. */
  unregisterPushSubscription: Scalars['Boolean'];
  /** Replace a drop draft's content; its slug follows its new name. Refused once GONDI approved the drop. */
  updateDrop: Drop;
  /** Replace a gallery's name, description, style and works. A draft's slug follows its new name; a published gallery keeps its slug. The publication state stays as it is. */
  updateGallery: Gallery;
  /** Replace a drop draft's cover or hero image with an uploaded PNG, JPEG, GIF, WebP, AVIF or SVG of at most 10 MB. Refused once GONDI approved the drop. */
  uploadDropMedia: Drop;
  uploadProfilePicture: User;
  verifyMailValidationCode: User;
};

export type MutationAcceptLinkedWalletsArgs = {
  linkedWalletsId: Scalars['String'];
};

export type MutationAddListingsOfNftsFromUserArgs = {
  desiredDuration?: InputMaybe<Scalars['Int']>;
  desiredPrincipalAddress?: InputMaybe<Scalars['Address']>;
  excludeCollections?: InputMaybe<Array<Scalars['String']>>;
  onlyCollections?: InputMaybe<Array<Scalars['String']>>;
  searchTerm?: InputMaybe<Scalars['String']>;
};

export type MutationAddOrUpdateListingArgs = {
  desiredDuration?: InputMaybe<Scalars['Int']>;
  desiredPrincipalAddress?: InputMaybe<Scalars['Address']>;
  nftId: Scalars['Int'];
};

export type MutationAddOrUpdateRenegotiationRequestArgs = {
  desiredAprBps?: InputMaybe<Scalars['BigInt']>;
  desiredDuration?: InputMaybe<Scalars['BigInt']>;
  desiredPrincipalAmount?: InputMaybe<Scalars['BigInt']>;
  loanId: Scalars['String'];
};

export type MutationAddOrUpdateTopUpRequestArgs = {
  desiredAprBps?: InputMaybe<Scalars['BigInt']>;
  desiredTopUp?: InputMaybe<Scalars['BigInt']>;
  loanId: Scalars['String'];
};

export type MutationAddRecipientWalletArgs = {
  walletAddress: Scalars['Address'];
};

export type MutationCancelSaleAuctionArgs = {
  auctionId: Scalars['Int'];
};

export type MutationCancelTradeInArgs = {
  id: Scalars['String'];
};

export type MutationCancelTradeOrdersArgs = {
  orderIds: Array<Scalars['Int64']>;
};

export type MutationCompleteTwitterVerificationArgs = {
  code: Scalars['String'];
  state: Scalars['String'];
};

export type MutationCreateAutoBidRuleArgs = {
  rule: AutoBidRuleInput;
};

export type MutationCreateBidBudgetArgs = {
  budget: BidBudgetInput;
};

export type MutationCreateDefaultGalleriesArgs = {
  address: Scalars['Address'];
};

export type MutationCreateDropArgs = {
  artistId: Scalars['Int'];
  drop: DropInput;
};

export type MutationCreateGalleryArgs = {
  address: Scalars['Address'];
  gallery: GalleryInput;
};

export type MutationCreateSaleAuctionArgs = {
  auctionInput: CreateSaleAuctionInput;
};

export type MutationDeleteGalleryArgs = {
  galleryId: Scalars['Int'];
};

export type MutationDeleteProfilePictureArgs = {
  userId: Scalars['Int'];
};

export type MutationDismissNeedsActionArgs = {
  kind: NeedsActionKind;
  subjectId: Scalars['String'];
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type MutationEditUserArgs = {
  user: EditUserInput;
};

export type MutationFollowArtistArgs = {
  artistId: Scalars['Int'];
};

export type MutationFollowArtistsArgs = {
  artistIds: Array<Scalars['Int']>;
};

export type MutationFollowCollectionArgs = {
  collectionId: Scalars['Int'];
};

export type MutationFollowCollectionsArgs = {
  collectionIds: Array<Scalars['Int']>;
};

export type MutationFollowEditionArgs = {
  editionId: Scalars['Int'];
};

export type MutationFollowNftArgs = {
  nftId: Scalars['Int'];
};

export type MutationFollowWalletArgs = {
  walletAddress: Scalars['Address'];
};

export type MutationGenerateCollectionOfferToBeSignedArgs = {
  offerInput: CollectionOfferInput;
};

export type MutationGenerateRenegotiationOfferToBeSignedArgs = {
  renegotiationInput: RenegotiationOfferInput;
};

export type MutationGenerateSignInNonceArgs = {
  nonceInput: NonceInput;
};

export type MutationGenerateSingleNftOfferToBeSignedArgs = {
  offerInput: SingleNftOfferInput;
};

export type MutationGenerateTraitOfferToBeSignedArgs = {
  offerInput: TraitOfferInput;
};

export type MutationHideAllOffersArgs = {
  contractAddress: Scalars['Address'];
  minOfferId: Scalars['String'];
};

export type MutationHideOfferArgs = {
  contractAddress: Scalars['Address'];
  offerId: Scalars['String'];
};

export type MutationHideOffersArgs = {
  contractAddress: Scalars['Address'];
  offerIds: Array<Scalars['String']>;
};

export type MutationHideOrderArgs = {
  orderIdInt64?: InputMaybe<Scalars['Int64']>;
};

export type MutationHideRenegotiationArgs = {
  contractAddress?: InputMaybe<Scalars['Address']>;
  renegotiationId: Scalars['String'];
};

export type MutationLinkWalletAddressArgs = {
  walletAddress: Scalars['Address'];
};

export type MutationMarkNotificationIdsAsReadArgs = {
  ids?: InputMaybe<Array<Scalars['Int']>>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type MutationMarkNotificationsAsReadArgs = {
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type MutationNameRecipientWalletArgs = {
  name: Scalars['String'];
  walletAddress: Scalars['Address'];
};

export type MutationPlaceSaleAuctionBidArgs = {
  bidInput: PlaceSaleAuctionBidInput;
};

export type MutationPrepareDropMintWithLoanArgs = {
  mintInput: DropMintWithLoanInput;
};

export type MutationPublishBidWithLoanOrderArgs = {
  orderInput: BidWithLoanOrderInput;
};

export type MutationPublishBulkOrdersForNftsArgs = {
  bulkInput: BulkNftOrdersInput;
};

export type MutationPublishBuyNowPayLaterOrderArgs = {
  orderInput: BnplOrderInput;
};

export type MutationPublishDealOrderArgs = {
  dealInput: DealInput;
};

export type MutationPublishGalleryArgs = {
  galleryId: Scalars['Int'];
};

export type MutationPublishOrderForCollectionArgs = {
  orderInput: CollectionOrderInput;
};

export type MutationPublishOrderForNftArgs = {
  orderInput: SingleNftOrderInput;
};

export type MutationPublishOrderForNftSetArgs = {
  orderInput: NftSetOrderInput;
};

export type MutationPublishOrderForTraitArgs = {
  orderInput: TraitOrderInput;
};

export type MutationPublishSellAndRepayOrderArgs = {
  orderInput: NftOrderInput;
};

export type MutationPublishTradeInRequestArgs = {
  input: TradeInRequestInput;
};

export type MutationRecordGalleryVisitArgs = {
  galleryId: Scalars['Int'];
  turnstileToken: Scalars['String'];
};

export type MutationRecordImportShortLinkOpenArgs = {
  code: Scalars['String'];
};

export type MutationRecordItemReferralArgs = {
  nftId: Scalars['Int'];
  sharerId: Scalars['Int'];
};

export type MutationRecordItemVisitArgs = {
  itemId: Scalars['String'];
  itemType: ItemVisitType;
  turnstileToken: Scalars['String'];
};

export type MutationRefreshNftMetadataArgs = {
  nftId: Scalars['Int'];
};

export type MutationRegisterDevicePushTokenArgs = {
  platform: DevicePlatform;
  token: Scalars['String'];
};

export type MutationRegisterDropDeploymentArgs = {
  dropId: Scalars['Int'];
  transactionHash: Scalars['Hash'];
};

export type MutationRegisterPushSubscriptionArgs = {
  subscription: PushSubscriptionInput;
};

export type MutationRelistOpenSeaListingsArgs = {
  relistInput: RelistOpenSeaListingsInput;
};

export type MutationRemoveLinkedWalletsArgs = {
  linkedWalletsId: Scalars['String'];
};

export type MutationRemoveListingArgs = {
  nftId: Scalars['Int'];
};

export type MutationRemoveListingsOfNftsFromUserArgs = {
  excludeCollections?: InputMaybe<Array<Scalars['String']>>;
  onlyCollections?: InputMaybe<Array<Scalars['String']>>;
  searchTerm?: InputMaybe<Scalars['String']>;
};

export type MutationRemoveRecipientWalletArgs = {
  walletAddress: Scalars['Address'];
};

export type MutationRemoveRenegotiationRequestArgs = {
  loanId: Scalars['String'];
};

export type MutationRemoveTopUpRequestArgs = {
  loanId: Scalars['String'];
};

export type MutationRequestDropReviewArgs = {
  dropId: Scalars['Int'];
};

export type MutationResendVerificationEmailArgs = {
  userId: Scalars['Int'];
};

export type MutationSaveItemBrowseListArgs = {
  encodedList: Scalars['String'];
  key: Scalars['String'];
};

export type MutationSaveRenegotiationSignedOfferArgs = {
  fallbackOfferInput?: InputMaybe<SingleNftSignedOfferInput>;
  publication?: InputMaybe<LoanOfferPublicationInput>;
  signedRenegotiationInput: SignedRenegotiationOfferInput;
};

export type MutationSaveSignedCollectionOfferArgs = {
  publication?: InputMaybe<LoanOfferPublicationInput>;
  signedOfferInput: CollectionSignedOfferInput;
};

export type MutationSaveSignedSingleNftOfferArgs = {
  publication?: InputMaybe<LoanOfferPublicationInput>;
  signedOfferInput: SingleNftSignedOfferInput;
};

export type MutationSaveSignedTraitOfferArgs = {
  signedOfferInput: TraitSignedOfferInput;
};

export type MutationSetDropStageAllowlistArgs = {
  file: Scalars['Upload'];
  stageId: Scalars['Int'];
};

export type MutationSetDropStagesArgs = {
  allowlistStages: Array<DropAllowlistStageInput>;
  dropId: Scalars['Int'];
  publicStage: DropPublicStageInput;
};

export type MutationSetMinimumOfferAmountArgs = {
  amount?: InputMaybe<Scalars['Float']>;
};

export type MutationSetNftWatchNotificationsArgs = {
  enabled?: InputMaybe<Scalars['Boolean']>;
  nftId: Scalars['Int'];
};

export type MutationSetNotificationLanguageArgs = {
  language: Language;
};

export type MutationSetNotificationPreferencesArgs = {
  preferences: Array<NotificationPreferenceInput>;
};

export type MutationSetReferralArgs = {
  referrerId: Scalars['Int'];
};

export type MutationSetSaleAuctionPaddleNameArgs = {
  auctionId: Scalars['Int'];
  name: Scalars['String'];
};

export type MutationSetWatchNotificationsArgs = {
  enabled: Scalars['Boolean'];
};

export type MutationSetWelcomeStatusArgs = {
  status: WelcomeStatus;
};

export type MutationShowOfferArgs = {
  contractAddress: Scalars['Address'];
  offerId: Scalars['String'];
};

export type MutationShowOrderArgs = {
  orderIdInt64?: InputMaybe<Scalars['Int64']>;
};

export type MutationShowRenegotiationArgs = {
  contractAddress?: InputMaybe<Scalars['Address']>;
  renegotiationId: Scalars['String'];
};

export type MutationSignInWithEthereumArgs = {
  siweInput: SiweInput;
};

export type MutationUnfollowArtistArgs = {
  artistId: Scalars['Int'];
};

export type MutationUnfollowCollectionArgs = {
  collectionId: Scalars['Int'];
};

export type MutationUnfollowEditionArgs = {
  editionId: Scalars['Int'];
};

export type MutationUnfollowNftArgs = {
  nftId: Scalars['Int'];
};

export type MutationUnfollowWalletArgs = {
  walletAddress: Scalars['Address'];
};

export type MutationUnpublishGalleryArgs = {
  galleryId: Scalars['Int'];
};

export type MutationUnregisterDevicePushTokenArgs = {
  token: Scalars['String'];
};

export type MutationUnregisterPushSubscriptionArgs = {
  endpoint: Scalars['String'];
};

export type MutationUpdateDropArgs = {
  drop: DropInput;
  dropId: Scalars['Int'];
};

export type MutationUpdateGalleryArgs = {
  gallery: GalleryInput;
  galleryId: Scalars['Int'];
};

export type MutationUploadDropMediaArgs = {
  dropId: Scalars['Int'];
  file: Scalars['Upload'];
  kind: DropMediaKind;
};

export type MutationUploadProfilePictureArgs = {
  profilePicture: Scalars['Upload'];
  userId: Scalars['String'];
};

export type MutationVerifyMailValidationCodeArgs = {
  email: Scalars['String'];
  userId: Scalars['Int'];
  validationCode: Scalars['String'];
};

export type Nft = Node & {
  __typename?: 'NFT';
  /** When the NFT came to one of the given wallets: the latest transfer or mint of it to a wallet that still holds it, which for an NFT escrowed in a loan or stash is the one before the escrow. The return from escrow when a loan is repaid or a stash unwrapped does not count. The earliest such date when several of the wallets hold it; null when none of them holds it, no arrival is recorded, or no wallet is given. */
  acquiredAt?: Maybe<Scalars['DateTime']>;
  /** The purchase that brought the NFT to the wallet acquiredAt dates: the latest sale of it within an hour before that arrival that settled in the wallet, directly or forwarded from the buyer (see Sale.forwardTransfers). Null when the NFT arrived otherwise, such as by mint or a plain transfer, or when acquiredAt is null. */
  acquisitionSale?: Maybe<Sale>;
  /** Active loan of the NFT, which can be of status INITIATED, SENT_TO_AUCTION or DEFAULTED. */
  activeLoan?: Maybe<Loan>;
  animation?: Maybe<Asset>;
  artists: Array<Artist>;
  /** The best-offer policy's headline pick over the item and collection offers of this item's wrap family; across every currency, in ETH terms, when no currency is given. The viewer is advisory: their accepted loans choose the default duration, nothing more. */
  bestOffer?: Maybe<BestOffer>;
  /** The best-offer policy's pick for each duration on offer, shortest first. */
  bestOffersByDuration: Array<BestOffer>;
  collection?: Maybe<Collection>;
  collectionId?: Maybe<Scalars['Int']>;
  createdDate: Scalars['DateTime'];
  description?: Maybe<Scalars['String']>;
  edition?: Maybe<Edition>;
  editionId?: Maybe<Scalars['Int']>;
  erc20Balances: Array<BigIntCurrencyAmount>;
  erc1155Balance: Scalars['BigInt'];
  /** Units of an ERC1155 NFT summed over the holder balances the indexer tracks. The tracked holder set can be partial, so this may undercount. Null when no holder balance is tracked, including for other token standards. */
  erc1155Supply?: Maybe<Scalars['BigInt']>;
  /** The sum of erc1155Balance over addresses: the copies they hold together, 0 when none of them holds the token. */
  erc1155TotalBalance: Scalars['BigInt'];
  /** When the ENS name this NFT stands for expires. From then on it cannot be transferred until it is renewed, and the orders on it are taken down for good. Null for an NFT that is not an ENS name. */
  expirationDate?: Maybe<Scalars['DateTime']>;
  /** The item's genre: its own for an item on a contract that mints many artists' works (SuperRare, Foundation, KnownOrigin...), its collection's otherwise. Null when neither has one. */
  genre?: Maybe<Genre>;
  id: Scalars['String'];
  image?: Maybe<Asset>;
  isExcluded?: Maybe<Scalars['Boolean']>;
  isFlagged?: Maybe<Scalars['Boolean']>;
  /** Whether any wallet of the authenticated user's account follows this NFT. False when anonymous. */
  isFollowed: Scalars['Boolean'];
  /** Copies the token was issued with on its original chain, as its metadata's `Total Supply` trait states, to the nearest whole copy. For an Emblem Vault card it counts the copies still on Bitcoin, which erc1155Supply does not, and it does not drop when copies are burned. Null when the metadata states none, the value is not a positive number, or the token is not an ERC1155. */
  issuedSupply?: Maybe<Scalars['BigInt']>;
  itemType?: Maybe<ItemType>;
  listed?: Maybe<Listing>;
  /**
   * Deprecated.
   * @deprecated Get it from nftPriceSample
   */
  marketPlaceOfPrice?: Maybe<Scalars['String']>;
  maxNetPrincipalOffer?: Maybe<Offer>;
  /** When the token was minted: the earliest mint the indexer recorded for its token id on the unwrapped collection's contract. Null when no mint was indexed. */
  mintDate?: Maybe<Scalars['DateTime']>;
  /**
   *
   *         Naked NFT for the same token_id.
   *
   */
  nakedNft: Nft;
  name?: Maybe<Scalars['String']>;
  nftId: Scalars['String'];
  /** Collection-scoped behavior types of the effective holder, recomputed daily: the borrower while the NFT is escrowed in an active loan, otherwise the current owner. */
  nftOwnerBehaviorTypes: Array<NftOwnerBehaviorType>;
  nftPriceSample?: Maybe<NftPriceSample>;
  owner?: Maybe<Scalars['Address']>;
  ownerName?: Maybe<Scalars['String']>;
  ownerProfilePictureUrl?: Maybe<Scalars['String']>;
  /**
   * Deprecated.
   * @deprecated Get it from nftPriceSample
   */
  price?: Maybe<Scalars['BigInt']>;
  /**
   * Deprecated.
   * @deprecated Get it from nftPriceSample
   */
  priceCurrencyAddress?: Maybe<Scalars['Address']>;
  rarityRank?: Maybe<Scalars['Int']>;
  rarityScore?: Maybe<Scalars['Float']>;
  /** The royalties a sale of this NFT may pay. On a shared contract such as SuperRare's, each token's own, read from the Royalty Registry engine, and null when the engine cannot be read; otherwise its collection's active royalties. */
  royalties?: Maybe<Array<Royalty>>;
  /** The NFT's auction in progress, if any. */
  saleAuction?: Maybe<SaleAuction>;
  /** Ids of the GONDI user vaults whose only contents are copies of this NFT, no other NFT and no ERC-20 balance, newest first and burned vaults included. An ERC-1155 token is only borrowed against inside a vault, so its loans and the sales of its vaulted copies are events on these vaults. Empty when no vault holds only this NFT. */
  singleItemVaultIds: Array<Scalars['Int']>;
  statistics: NftStatistics;
  /** The curated tags the item carries: its own, its edition's and its collection's, such as Genesis on an artist's first mint. */
  tags: Array<Tag>;
  tokenId: Scalars['BigInt'];
  traits: Array<Trait>;
  url?: Maybe<Scalars['String']>;
  /** Estimated value; null when nothing in the market prices the item (no family floor or bid, no item bid, no sale). */
  valuation?: Maybe<NftValuation>;
  /** Whether changes to this NFT notify the authenticated user: the NFT's own override when set, else the account's watch-notification switch. Null when anonymous or when the account does not watch it. */
  watchNotificationsEnabled?: Maybe<Scalars['Boolean']>;
  wrappedCount: Array<Scalars['Int']>;
  /**
   *
   *         All NFT IDs for the same token_id in all related collections (including itself,
   *         naked and wrappers). Useful for finding analog NFTs across naked/wrapper
   *         collections. Unrelated to the `wrap_nfts` and `wrapped_count` fields.
   *         For an ENS name, also every other version of the name (its v1 token and
   *         each v2 token id), after the NFT itself.
   *
   */
  wrappersAndNakedNftIds: Array<Scalars['Int']>;
  /**
   *
   *         All NFTs for the same token_id in all related collections (including itself,
   *         naked and wrappers). Useful for finding analog NFTs across naked/wrapper
   *         collections. Unrelated to the `wrap_nfts` and `wrapped_count` fields.
   *         For an ENS name, also every other version of the name (its v1 token and
   *         each v2 token id), after the NFT itself.
   *
   */
  wrappersAndNakedNfts: Array<Nft>;
  wrapsNfts?: Maybe<Array<Nft>>;
  /** X posts that link to this NFT's GONDI item page, newest first. */
  xPosts: Array<XPost>;
};

export type NftAcquiredAtArgs = {
  wallets: Array<Scalars['Address']>;
};

export type NftAcquisitionSaleArgs = {
  wallets: Array<Scalars['Address']>;
};

export type NftBestOfferArgs = {
  currencyAddress?: InputMaybe<Scalars['Address']>;
  viewerAddress?: InputMaybe<Scalars['Address']>;
};

export type NftBestOffersByDurationArgs = {
  currencyAddress: Scalars['Address'];
  viewerAddress?: InputMaybe<Scalars['Address']>;
};

export type NftErc1155BalanceArgs = {
  address: Scalars['Address'];
};

export type NftErc1155TotalBalanceArgs = {
  addresses: Array<Scalars['Address']>;
};

export type NftMaxNetPrincipalOfferArgs = {
  currencyAddress?: InputMaybe<Scalars['Address']>;
};

export type NftNftPriceSampleArgs = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  includeUserPrivateListings?: InputMaybe<Scalars['Boolean']>;
};

export type NftxPostsArgs = {
  first?: InputMaybe<Scalars['Int']>;
};

export type NftConnection = {
  __typename?: 'NFTConnection';
  edges: Array<NftEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
  /** Units the ownersFilter.owners wallets hold across the filtered NFTs: a vault counts the units it wraps, an ERC-1155 the copies they hold outside vaults, another NFT inside one of their vaults none, and any other NFT one. Null without ownersFilter.owners. */
  totalUnits?: Maybe<Scalars['BigInt']>;
};

export type NftEdge = {
  __typename?: 'NFTEdge';
  cursor: Scalars['String'];
  node: Nft;
};

export type NftOrderInput = {
  amount?: InputMaybe<Scalars['BigInt']>;
  contractAddress: Scalars['Address'];
  criteriaProof?: InputMaybe<Array<Scalars['Hex']>>;
  currencyAddress: Scalars['Address'];
  expirationTime: Scalars['BigInt'];
  extraSeaportData?: InputMaybe<Scalars['Hex']>;
  fees?: InputMaybe<Array<OrderFee>>;
  isAsk: Scalars['Boolean'];
  orderToFill?: InputMaybe<Scalars['Int']>;
  orderToFillInt64?: InputMaybe<Scalars['Int64']>;
  price?: InputMaybe<Scalars['BigInt']>;
  repaymentSignature?: InputMaybe<Scalars['Signature']>;
  replaceOrderId?: InputMaybe<Scalars['Int']>;
  replaceOrderIdInt64?: InputMaybe<Scalars['Int64']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
  tokenId: Scalars['BigInt'];
};

export type NftPriceSample = Node & {
  __typename?: 'NFTPriceSample';
  bestOfferForBuyWithLoan?: Maybe<Offer>;
  currencyAddress: Scalars['Address'];
  id: Scalars['String'];
  listingTags: ListingTags;
  order: Order;
  orderId: Scalars['Int64'];
  surveyedId: Scalars['Int'];
  taker: Scalars['Address'];
  timestamp: Scalars['Int'];
  value: Scalars['BigInt'];
};

export enum NativeOrderChange {
  Cancelled = 'CANCELLED',
  Created = 'CREATED',
  Executed = 'EXECUTED',
  Invalidated = 'INVALIDATED',
  Revalidated = 'REVALIDATED',
}

export type NativeOrderUpdate = {
  __typename?: 'NativeOrderUpdate';
  blockchain: Scalars['String'];
  change: NativeOrderChange;
  collectionId: Scalars['Int'];
  /** The contract the order trades on: a wrapped collection's wrapper. */
  contractAddress: Scalars['Address'];
  currencyAddress: Scalars['Address'];
  /** What a descending listing asks at `expiration`, its price falling linearly from `price` at `startTime`; null for a fixed price. */
  endPrice?: Maybe<Scalars['BigInt']>;
  /** The order's Seaport parameters, to fill it with `signature`; integers kept as strings across JavaScript JSON parsing when requested. */
  evmOrder?: Maybe<Scalars['JSON']>;
  executions: Scalars['Int'];
  expiration: Scalars['DateTime'];
  fees: Scalars['BigInt'];
  isAsk: Scalars['Boolean'];
  maker: Scalars['Address'];
  /** The marketplace contract that fills the order. */
  marketPlaceAddress: Scalars['Address'];
  maxExecutions: Scalars['Int'];
  netAmount: Scalars['BigInt'];
  orderId: Scalars['String'];
  /** The order's kind, as `Order.orderType` names it: single_nft_order, collection_order, trait_order and so on. */
  orderType: Scalars['String'];
  /** The order's hash. */
  originalId: Scalars['Hash'];
  price: Scalars['BigInt'];
  signature: Scalars['Signature'];
  /** The order's collection slug. */
  slug: Scalars['String'];
  startTime: Scalars['DateTime'];
  taker: Scalars['Address'];
  /** The token the order names; null for a collection, trait or set bid. */
  tokenId?: Maybe<Scalars['BigInt']>;
};

export type NativeOrderUpdateEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

/** Something the viewer has to act on, pinned in the notification panel until it is done or lapses. Read from live state, not from notifications, so marking notifications read leaves it in place. */
export type NeedsActionItem = {
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

/** What a needsAction item is about: one per item type, except that a BorrowerRequest is a RENEGOTIATION_REQUEST or a TOP_UP_REQUEST after the request it carries. With the item's subjectId, what dismissNeedsAction takes. */
export enum NeedsActionKind {
  AuctionToSettle = 'AUCTION_TO_SETTLE',
  DefaultedLoan = 'DEFAULTED_LOAN',
  DueLoan = 'DUE_LOAN',
  ListingEnded = 'LISTING_ENDED',
  ListingEnding = 'LISTING_ENDING',
  ListOnGondi = 'LIST_ON_GONDI',
  Outbid = 'OUTBID',
  RenegotiationRequest = 'RENEGOTIATION_REQUEST',
  ReservedListing = 'RESERVED_LISTING',
  TopUpRequest = 'TOP_UP_REQUEST',
  TradeAwaitingAnswer = 'TRADE_AWAITING_ANSWER',
  UnderfundedOffer = 'UNDERFUNDED_OFFER',
  WalletLinkRequest = 'WALLET_LINK_REQUEST',
}

export type NewCollectionUnlistedOfferNotification = Node &
  Notification & {
    __typename?: 'NewCollectionUnlistedOfferNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type NewFollowerNotification = Node &
  Notification & {
    __typename?: 'NewFollowerNotification';
    createdOn: Scalars['DateTime'];
    followerWalletAddress: Scalars['Address'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type NewOfferNotification = Node &
  Notification & {
    __typename?: 'NewOfferNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    offer: Offer;
    offerId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type NewRenegotiationOfferNotification = Node &
  Notification & {
    __typename?: 'NewRenegotiationOfferNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    renegotiation: Renegotiation;
    renegotiationId: Scalars['String'];
    user: User;
  };

/** The orders listNftFollows takes. */
export enum NftFollowSortField {
  /** When the account followed the NFT. */
  FollowedAt = 'FOLLOWED_AT',
  /** The newest sale's price in ETH terms; NFTs never sold go last. */
  LastSalePrice = 'LAST_SALE_PRICE',
  /** The best public ask in ETH terms, in any currency; NFTs without one go last. */
  Price = 'PRICE',
  /** The valuation snapshot; NFTs without one go last. */
  Valuation = 'VALUATION',
}

export type NftFollowSortInput = {
  field: NftFollowSortField;
  order: Ordering;
};

export type NftLoansFilterInput = {
  borrowers?: InputMaybe<Array<Scalars['Address']>>;
  contracts?: InputMaybe<Array<Scalars['Address']>>;
  excludeBorrowers?: InputMaybe<Array<Scalars['Address']>>;
  excludeContracts?: InputMaybe<Array<Scalars['Address']>>;
};

/** Collection-scoped wallet behavior types, recomputed daily. */
export enum NftOwnerBehaviorType {
  Accumulator = 'ACCUMULATOR',
  Collector = 'COLLECTOR',
  MarketMaker = 'MARKET_MAKER',
  Newbie = 'NEWBIE',
  RareLover = 'RARE_LOVER',
  Whale = 'WHALE',
}

export type NftOwnersFilterInput = {
  excludeOwners?: InputMaybe<Array<Scalars['Address']>>;
  owners?: InputMaybe<Array<Scalars['Address']>>;
  withInLoan?: InputMaybe<Scalars['Boolean']>;
  withInStash?: InputMaybe<Scalars['Boolean']>;
  withInVault?: InputMaybe<Scalars['Boolean']>;
  withInWallet?: InputMaybe<Scalars['Boolean']>;
};

/** An NFT that reached one of your wallets by a transfer from a wallet outside your account. Sales, mints, loan escrow moves and unwraps are not notified. */
export type NftReceivedNotification = Node &
  Notification & {
    __typename?: 'NftReceivedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    nft: Nft;
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    /** The wallet the NFT came from; never null, typed as WatchedNftNotification.sender is so one query can select both. */
    sender?: Maybe<Scalars['Address']>;
    senderName?: Maybe<Scalars['String']>;
    /** When the transfer's block was mined. */
    transferredAt: Scalars['DateTime'];
    user: User;
  };

export enum NftSearchField {
  CollectionName = 'COLLECTION_NAME',
  Name = 'NAME',
  TokenId = 'TOKEN_ID',
}

export type NftSetConditionInput =
  /** Traits of one key in the collection: the bid fills with any NFT carrying one of them. At least 2, at most 10. */
  | {
      anyTraitIds: Array<Scalars['Int']>;
      expression?: never;
    } /** A nested condition over the collection's traits, for example {"all": [{"any": [{"trait": 1}, {"trait": 2}]}, {"any": [{"trait": 3}, {"trait": 4}]}]} for (Background: Blue or Red) and (Fur: Gold or Silver). A node is {"all": [nodes]} (every node matches), {"any": [nodes]} (at least one matches), {"not": node} (excludes what node matches; only inside an all with something to exclude from), {"trait": traitId}, {"token": nftId} or {"collection": true} (every NFT of the collection; only inside an all with a not). all and any take at least 2 nodes. The root is an all or an any; at most 4 levels, 10 traits and 1,000 NFTs. Excluding NFTs from the whole collection is {"all": [{"collection": true}, {"not": {"any": [{"token": 1}, {"token": 2}]}}]}. */
  | { anyTraitIds?: never; expression: Scalars['JSON'] };

/** What a set bid's trait condition would match if published now. */
export type NftSetConditionPreview = {
  __typename?: 'NftSetConditionPreview';
  /** How many NFTs of the collection the condition matches. */
  matchCount: Scalars['Int'];
  /** Up to 10 of them, in NFT id order. */
  previewNfts: Array<Nft>;
};

export type NftSetOrderInput = {
  amount?: InputMaybe<Scalars['BigInt']>;
  /** A `BidBudget` of the caller to add this bid to. The bid is restricted to the budget zone, which stops its fills once the budget is used up. */
  budgetId?: InputMaybe<Scalars['Int64']>;
  collectionId: Scalars['Int'];
  /** A trait condition the backend resolves into the NFTs the bid fills with, fixed when the bid is signed. Pass either nftIds or condition. */
  condition?: InputMaybe<NftSetConditionInput>;
  /** The maker's Seaport counter, which the order is built with. Optional: GONDI looks it up when it is missing. A signed order whose counter is not the maker's current one is rejected. */
  counter?: InputMaybe<Scalars['BigInt']>;
  currencyAddress: Scalars['Address'];
  expirationTime: Scalars['BigInt'];
  fees?: InputMaybe<Array<OrderFee>>;
  isAsk?: InputMaybe<Scalars['Boolean']>;
  maxExecutions?: InputMaybe<Scalars['BigInt']>;
  /** The NFTs the bid fills with, all in the collection: at least 2, at most 1000, duplicates ignored. Pass either nftIds or condition. */
  nftIds?: InputMaybe<Array<Scalars['Int']>>;
  price?: InputMaybe<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
};

export type NftSetOrderSignatureRequest = SetBidOrder | SignatureRequest;

export enum NftSortField {
  Collection = 'COLLECTION',
  LastSaleDate = 'LAST_SALE_DATE',
  LastSalePrice = 'LAST_SALE_PRICE',
  Name = 'NAME',
  OffersCount = 'OFFERS_COUNT',
  Price = 'PRICE',
  Status = 'STATUS',
}

export type NftSortInput = {
  field: NftSortField;
  order: Ordering;
  principalAddress?: InputMaybe<Scalars['Address']>;
};

export type NftStatistics = {
  __typename?: 'NftStatistics';
  highestBid?: Maybe<Order>;
  lastSale?: Maybe<Sale>;
  loansTotalVolume: Scalars['BigInt'];
  numberOfOffersForCurrencies: Scalars['Int'];
  /** @deprecated Trait floor price is not available */
  topTraitFloorPrice?: Maybe<CurrencyAmount>;
};

export type NftStatisticsHighestBidArgs = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

export type NftStatisticsLoansTotalVolumeArgs = {
  currencyAddress: Scalars['Address'];
};

export type NftStatisticsNumberOfOffersForCurrenciesArgs = {
  currencyAddresses: Array<Scalars['Address']>;
};

export type NftStrategyDeployment = Node & {
  __typename?: 'NftStrategyDeployment';
  collectionAddress: Scalars['Address'];
  contractAddress: Scalars['Address'];
  id: Scalars['String'];
};

export type NftStrategyDeploymentConnection = {
  __typename?: 'NftStrategyDeploymentConnection';
  edges: Array<NftStrategyDeploymentEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type NftStrategyDeploymentEdge = {
  __typename?: 'NftStrategyDeploymentEdge';
  cursor: Scalars['String'];
  node: NftStrategyDeployment;
};

export type NftTermsFilter = {
  price?: InputMaybe<BigIntInterval>;
};

/** Estimated value of an NFT; the model is documented in pixel_backend/statistics/lib/nft_valuation.py. */
export type NftValuation = {
  __typename?: 'NftValuation';
  /** Family anchor in ETH before the item premium; null on the no-anchor route. */
  anchor?: Maybe<Scalars['Float']>;
  basis: ValuationBasis;
  /** 0 to 1; how much market evidence backs the value. */
  confidence: Scalars['Float'];
  /** When the item's evidence row was last refreshed; null without one. */
  evidenceTimestamp?: Maybe<Scalars['DateTime']>;
  /** Collection liquidity, 0 to 1, weighting floor against bid. */
  liquidity: Scalars['Float'];
  /** Item premium over the anchor; 1 when none. */
  multiplier: Scalars['Float'];
  /** Estimated value in ETH. */
  value: Scalars['Float'];
};

/** Ranges, in ETH, on the values the listings table shows for each NFT. An absent range filters nothing; a set one drops the NFTs without that value. */
export type NftValueRangesInput = {
  /** What a buyer pays upfront for the best ask with the best loan offer, the value the LOAN_OUT_OF_POCKET sort ranks by. Requires withAsksConfig.withPrice, whose currencyAddresses and forTaker pick the ask. */
  buyWithLoanOutOfPocket?: InputMaybe<Interval>;
  /** The highest net bid (item, collection or trait) the HIGHEST_BID sort ranks by. */
  highestBid?: InputMaybe<Interval>;
  /** The valuation snapshot the VALUATION sort ranks by. */
  valuation?: InputMaybe<Interval>;
};

export type NftWithAsksConfigInput = {
  /** If true, it will only return the NFTS whose best ask is at or below their collection's floor, the cheapest ask across marketplaces as Collection.statistics.floorPrice reports it. Only asks and floors in ETH or WETH compare. */
  atCollectionFloor?: InputMaybe<Scalars['Boolean']>;
  /** If enabled, it will only return the NFTS back on the market, leaving out NFTS without asks. Requires 1 to 3 `slugs`. */
  backOnTheMarket?: InputMaybe<BackOnTheMarketInput>;
  /** If true, it will only return the NFTS whose best ask is priced under their estimated value, the valuation the VALUATION sort ranks by. Only asks in ETH or WETH compare. */
  belowValuation?: InputMaybe<Scalars['Boolean']>;
  /** If true, it will only return the NFTS whose best ask is on GONDI and cheaper than the NFT's cheapest live public OpenSea ask, the items the All GONDI listings Cheaper than OpenSea card compares. Only asks in ETH or WETH compare. */
  cheaperThanOpenSea?: InputMaybe<Scalars['Boolean']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  /** If true, it will only return the NFTS whose best ask is on GONDI and that have no live public OpenSea ask in any currency, the items the All GONDI listings Exclusive card counts. Only asks in ETH or WETH compare. */
  exclusiveToGondi?: InputMaybe<Scalars['Boolean']>;
  forTaker?: InputMaybe<Scalars['Address']>;
  listedSince?: InputMaybe<Scalars['DateTime']>;
  /** If set, it will only return the NFTS whose best ask is a GONDI ask posted in the last 24 hours that is new or a price drop, by the rule the All GONDI listings New today and Fresh price drops cards count with. A relist at or above the seller's earlier GONDI low, or an item the seller listed elsewhere before, is neither. Only asks in ETH or WETH compare. */
  listingChange?: InputMaybe<ListingChange>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  /** If true, it will only return the NFTS whose best ask is priced at most 5% above their top offer, the highest net bid the HIGHEST_BID sort ranks by. Only asks in ETH or WETH compare. */
  nearTopOffer?: InputMaybe<Scalars['Boolean']>;
  price?: InputMaybe<BigIntInterval>;
  withPrice?: InputMaybe<Scalars['Boolean']>;
};

export enum NftsSortField {
  /** When the wallets of ownersFilter.owners received the NFT, by the rule of NFT.acquiredAt; NFTs without a recorded arrival go last. Requires ownersFilter.owners. */
  AcquiredAt = 'ACQUIRED_AT',
  /** The floor of the NFT's collection in ETH, the lowest across its wrap family as Collection.statistics.floorPrice reports it; NFTs whose collection has no floor go last. */
  CollectionFloor = 'COLLECTION_FLOOR',
  HighestBid = 'HIGHEST_BID',
  LastSaleDate = 'LAST_SALE_DATE',
  LastSalePrice = 'LAST_SALE_PRICE',
  /** When the listing withAsksConfig.backOnTheMarket keeps began, which a reprice does not move. Requires withAsksConfig.backOnTheMarket. */
  ListingBegan = 'LISTING_BEGAN',
  ListingCreatedDate = 'LISTING_CREATED_DATE',
  LoanOutOfPocket = 'LOAN_OUT_OF_POCKET',
  LoanPrincipal = 'LOAN_PRINCIPAL',
  Name = 'NAME',
  OutstandingDebt = 'OUTSTANDING_DEBT',
  OutstandingLoanDueDate = 'OUTSTANDING_LOAN_DUE_DATE',
  OwnedFirst = 'OWNED_FIRST',
  Price = 'PRICE',
  Random = 'RANDOM',
  RarityRank = 'RARITY_RANK',
  Status = 'STATUS',
  TokenId = 'TOKEN_ID',
  Valuation = 'VALUATION',
}

export type NftsSortInput = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  field: NftsSortField;
  forTaker?: InputMaybe<Scalars['Address']>;
  order: Ordering;
  /** Salt for RANDOM: the same seed gives the same order, so pages never overlap. Required by RANDOM, ignored by every other field. */
  seed?: InputMaybe<Scalars['Int']>;
};

export type Node = {
  id: Scalars['String'];
};

export type NonceInput = {
  blockchain?: InputMaybe<Scalars['String']>;
  walletAddress: Scalars['Address'];
};

export type Notification = {
  createdOn: Scalars['DateTime'];
  id: Scalars['String'];
  notificationType: Scalars['String'];
  readOn?: Maybe<Scalars['DateTime']>;
  user: User;
};

/** Where a notification reaches its user. */
export enum NotificationChannel {
  Email = 'EMAIL',
  InApp = 'IN_APP',
  Push = 'PUSH',
  Telegram = 'TELEGRAM',
}

export type NotificationConnection = {
  __typename?: 'NotificationConnection';
  edges: Array<NotificationEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type NotificationEdge = {
  __typename?: 'NotificationEdge';
  cursor: Scalars['String'];
  node: Notification;
};

/** What a user switches notifications on and off by, one channel at a time. A notification that is always delivered belongs to none. */
export enum NotificationEvent {
  ArtistDrop = 'ARTIST_DROP',
  AuctionEnded = 'AUCTION_ENDED',
  AuctionSettled = 'AUCTION_SETTLED',
  AuctionStarted = 'AUCTION_STARTED',
  BestOfferImproved = 'BEST_OFFER_IMPROVED',
  BidNearListing = 'BID_NEAR_LISTING',
  BuyOffer = 'BUY_OFFER',
  CollectionOfferFilled = 'COLLECTION_OFFER_FILLED',
  LiquidityReward = 'LIQUIDITY_REWARD',
  ListingEnded = 'LISTING_ENDED',
  ListingImport = 'LISTING_IMPORT',
  LoanDefaulted = 'LOAN_DEFAULTED',
  LoanExtended = 'LOAN_EXTENDED',
  LoanOffer = 'LOAN_OFFER',
  LoanRefinanced = 'LOAN_REFINANCED',
  LoanRepaid = 'LOAN_REPAID',
  NewFollower = 'NEW_FOLLOWER',
  NftReceived = 'NFT_RECEIVED',
  OfferAccepted = 'OFFER_ACCEPTED',
  OfferFunding = 'OFFER_FUNDING',
  OfferOutbid = 'OFFER_OUTBID',
  Outbid = 'OUTBID',
  PrivateListing = 'PRIVATE_LISTING',
  RefinancedAway = 'REFINANCED_AWAY',
  RenegotiationOffer = 'RENEGOTIATION_OFFER',
  RenegotiationRequest = 'RENEGOTIATION_REQUEST',
  RepaymentReminder = 'REPAYMENT_REMINDER',
  SaleCompleted = 'SALE_COMPLETED',
  TradeExpiring = 'TRADE_EXPIRING',
  TradeUpdate = 'TRADE_UPDATE',
  TradingCampaign = 'TRADING_CAMPAIGN',
}

/** Whether one event reaches the viewer's account on one channel. Enabled unless a wallet of the account turned it off. */
export type NotificationPreference = {
  __typename?: 'NotificationPreference';
  channel: NotificationChannel;
  enabled: Scalars['Boolean'];
  event: NotificationEvent;
};

/** The signed-in user's choice for one event on one channel. */
export type NotificationPreferenceInput = {
  channel: NotificationChannel;
  enabled: Scalars['Boolean'];
  event: NotificationEvent;
};

export enum NotificationType {
  ActiveOfferNotification = 'ACTIVE_OFFER_NOTIFICATION',
  ArtistDropNotification = 'ARTIST_DROP_NOTIFICATION',
  AskCancelledNotification = 'ASK_CANCELLED_NOTIFICATION',
  AskCreatedNotification = 'ASK_CREATED_NOTIFICATION',
  AuctionBidConfirmationNotification = 'AUCTION_BID_CONFIRMATION_NOTIFICATION',
  AuctionEndedNotification = 'AUCTION_ENDED_NOTIFICATION',
  AuctionStartedNotification = 'AUCTION_STARTED_NOTIFICATION',
  AuctionWonNotification = 'AUCTION_WON_NOTIFICATION',
  BestOfferImprovedNotification = 'BEST_OFFER_IMPROVED_NOTIFICATION',
  BidNearListingNotification = 'BID_NEAR_LISTING_NOTIFICATION',
  CustomMessageNotification = 'CUSTOM_MESSAGE_NOTIFICATION',
  DealExpirationReminderNotification = 'DEAL_EXPIRATION_REMINDER_NOTIFICATION',
  DealNotification = 'DEAL_NOTIFICATION',
  EditionLoanOffersHiddenNotification = 'EDITION_LOAN_OFFERS_HIDDEN_NOTIFICATION',
  FeeFreeTicketEarnedNotification = 'FEE_FREE_TICKET_EARNED_NOTIFICATION',
  FeeFreeTicketExpiringNotification = 'FEE_FREE_TICKET_EXPIRING_NOTIFICATION',
  LinkWalletAcceptedNotification = 'LINK_WALLET_ACCEPTED_NOTIFICATION',
  LinkWalletRequestedNotification = 'LINK_WALLET_REQUESTED_NOTIFICATION',
  LiquidityRewardNotification = 'LIQUIDITY_REWARD_NOTIFICATION',
  LoanAuctionedNotification = 'LOAN_AUCTIONED_NOTIFICATION',
  LoanDefaultedNotification = 'LOAN_DEFAULTED_NOTIFICATION',
  LoanDefaultReminderNotification = 'LOAN_DEFAULT_REMINDER_NOTIFICATION',
  LoanExtendedNotification = 'LOAN_EXTENDED_NOTIFICATION',
  LoanInitiatedNotification = 'LOAN_INITIATED_NOTIFICATION',
  LoanRefinancedNotification = 'LOAN_REFINANCED_NOTIFICATION',
  LoanRepaidNotification = 'LOAN_REPAID_NOTIFICATION',
  LostSourceNotification = 'LOST_SOURCE_NOTIFICATION',
  NewCollectionUnlistedOfferNotification = 'NEW_COLLECTION_UNLISTED_OFFER_NOTIFICATION',
  NewFollowerNotification = 'NEW_FOLLOWER_NOTIFICATION',
  NewOfferNotification = 'NEW_OFFER_NOTIFICATION',
  NewRenegotiationOfferNotification = 'NEW_RENEGOTIATION_OFFER_NOTIFICATION',
  NftReceivedNotification = 'NFT_RECEIVED_NOTIFICATION',
  OfferAcceptedNotification = 'OFFER_ACCEPTED_NOTIFICATION',
  OfferOutbidNotification = 'OFFER_OUTBID_NOTIFICATION',
  OutbidNotification = 'OUTBID_NOTIFICATION',
  RenegotiationRequestedNotification = 'RENEGOTIATION_REQUESTED_NOTIFICATION',
  SaleNotification = 'SALE_NOTIFICATION',
  SetNftNotification = 'SET_NFT_NOTIFICATION',
  TopUpRequestedNotification = 'TOP_UP_REQUESTED_NOTIFICATION',
  TradeInRequestNotification = 'TRADE_IN_REQUEST_NOTIFICATION',
  UnderfundedOfferNotification = 'UNDERFUNDED_OFFER_NOTIFICATION',
  WatchedNftNotification = 'WATCHED_NFT_NOTIFICATION',
}

/** A curated sale of the NFT that never touched a marketplace contract: an auction-house lot, a custodial-marketplace sale or a private deal. priceUsd is the published figure in micro-USD; price and currencyAddress carry the native amount when the sale was denominated in a currency GONDI prices. */
export type OffChainSale = Event &
  Node & {
    __typename?: 'OffChainSale';
    currencyAddress?: Maybe<Scalars['Address']>;
    id: Scalars['String'];
    nft: Nft;
    note?: Maybe<Scalars['String']>;
    price?: Maybe<Scalars['BigInt']>;
    priceUsd: Scalars['BigInt'];
    sourceUrl: Scalars['String'];
    timestamp: Scalars['DateTime'];
    venue: OffChainSaleVenue;
  };

export enum OffChainSaleVenue {
  Bonhams = 'BONHAMS',
  Christies = 'CHRISTIES',
  NiftyGateway = 'NIFTY_GATEWAY',
  Other = 'OTHER',
  Phillips = 'PHILLIPS',
  Private = 'PRIVATE',
  Sothebys = 'SOTHEBYS',
}

export type Offer = {
  aprBps: Scalars['BigInt'];
  availablePrincipalAmount: Scalars['BigInt'];
  borrowerAddress?: Maybe<Scalars['Address']>;
  borrowerName?: Maybe<Scalars['String']>;
  borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
  capacity: Scalars['BigInt'];
  collateralAddress?: Maybe<Scalars['Address']>;
  collectionId?: Maybe<Scalars['Int']>;
  consumedCapacity: Scalars['BigInt'];
  contractAddress: Scalars['Address'];
  createdDate?: Maybe<Scalars['DateTime']>;
  currency: Currency;
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  hidden?: Maybe<Scalars['Boolean']>;
  id: Scalars['String'];
  lenderAddress?: Maybe<Scalars['Address']>;
  lenderAllowance?: Maybe<Scalars['BigInt']>;
  lenderAvailableBalance?: Maybe<Scalars['BigInt']>;
  lenderName?: Maybe<Scalars['String']>;
  lenderProfilePictureUrl?: Maybe<Scalars['String']>;
  lenderRefinanceDisabled: Scalars['Boolean'];
  maxPrincipal: Scalars['BigInt'];
  maxSeniorRepayment: Scalars['BigInt'];
  /**
   * Deprecated field: use maxSeniorRepayment instead.
   * @deprecated Use maxSeniorRepayment instead.
   */
  maxTrancheFloor: Scalars['BigInt'];
  netPrincipal: Scalars['BigInt'];
  nftId?: Maybe<Scalars['Int']>;
  offerHash?: Maybe<Scalars['Hash']>;
  offerId: Scalars['BigInt'];
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  repayment: Scalars['BigInt'];
  requiresLiquidation?: Maybe<Scalars['Boolean']>;
  signature?: Maybe<Scalars['Signature']>;
  signerAddress?: Maybe<Scalars['Address']>;
  status: Scalars['String'];
  timestamp: Scalars['DateTime'];
  validators: Array<OfferValidator>;
};

export type OfferAcceptedNotification = Node &
  Notification & {
    __typename?: 'OfferAcceptedNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    offer: Offer;
    offerId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type OfferConnection = {
  __typename?: 'OfferConnection';
  edges: Array<OfferEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type OfferEdge = {
  __typename?: 'OfferEdge';
  cursor: Scalars['String'];
  node: Offer;
};

/** A buy offer of yours that was the top offer on an item or on a collection lost the top to a higher offer. `offerPrice` is your offer in `currency`, `topOfferPrice` the offer that took the top in `topOfferCurrency`. */
export type OfferOutbidNotification = Node &
  Notification & {
    __typename?: 'OfferOutbidNotification';
    /** The collection your offer was placed on. */
    collection: Collection;
    createdOn: Scalars['DateTime'];
    /** Never null; nullable as `WatchedNftNotification.currency` is, so one query can select both. */
    currency?: Maybe<Currency>;
    id: Scalars['String'];
    notificationType: Scalars['String'];
    /** The item your offer was placed on; null for a collection offer. Named apart from the other notifications' `nft`, which is never null. */
    offerNft?: Maybe<Nft>;
    /** Your offer, fees included, in `currency`. */
    offerPrice: Scalars['BigInt'];
    readOn?: Maybe<Scalars['DateTime']>;
    topOfferCurrency: Currency;
    /** The offer that took the top, fees included, in `topOfferCurrency`. */
    topOfferPrice: Scalars['BigInt'];
    user: User;
  };

export type OfferStatistics = {
  __typename?: 'OfferStatistics';
  consumedCapacity: Scalars['BigInt'];
};

export enum OfferStatus {
  Active = 'ACTIVE',
  Cancelled = 'CANCELLED',
  Executed = 'EXECUTED',
  Expired = 'EXPIRED',
  Inactive = 'INACTIVE',
  Outperformed = 'OUTPERFORMED',
}

export type OfferSteps = Node & {
  __typename?: 'OfferSteps';
  aprBpsStep: Scalars['BigInt'];
  collectionId: Scalars['Int'];
  id: Scalars['String'];
  origFeeBpsStep: Scalars['BigInt'];
  usdcStep: Scalars['BigInt'];
  wethStep: Scalars['BigInt'];
  whypeStep: Scalars['BigInt'];
};

export type OfferValidator = Node & {
  __typename?: 'OfferValidator';
  arguments: Scalars['Hex'];
  id: Scalars['String'];
  offerId: Scalars['String'];
  validator: Scalars['Address'];
};

export type OfferValidatorInput = {
  arguments: Scalars['Hex'];
  validator: Scalars['Address'];
};

export enum OffersSortField {
  AprBps = 'APR_BPS',
  AvailablePrincipalAmount = 'AVAILABLE_PRINCIPAL_AMOUNT',
  CreatedDate = 'CREATED_DATE',
  DailyInterest = 'DAILY_INTEREST',
  Duration = 'DURATION',
  EffectiveAprBps = 'EFFECTIVE_APR_BPS',
  Expiration = 'EXPIRATION',
  Fee = 'FEE',
  MaxPrincipal = 'MAX_PRINCIPAL',
  NetInterest = 'NET_INTEREST',
  NetPrincipal = 'NET_PRINCIPAL',
  PrincipalAmount = 'PRINCIPAL_AMOUNT',
  Repayment = 'REPAYMENT',
  Status = 'STATUS',
  TotalInterest = 'TOTAL_INTEREST',
}

export type OffersSortInput = {
  durationOfInterest?: InputMaybe<Scalars['Int']>;
  field: OffersSortField;
  order: Ordering;
  principalOfInterest?: InputMaybe<Scalars['BigInt']>;
};

export enum OpenSeaListingFailureReason {
  /** OpenSea refused the listing for its fees or zone: the collection's terms changed after it was signed. listOpenSeaListingTerms answers the new ones. */
  TermsChanged = 'TERMS_CHANGED',
}

export type OpenSeaListingResult = {
  __typename?: 'OpenSeaListingResult';
  contractAddress: Scalars['Address'];
  /** When the listing was published, or signed again. Null, like settledDate, for one relistOpenSeaListings did not sign again. */
  createdDate?: Maybe<Scalars['DateTime']>;
  error?: Maybe<Scalars['String']>;
  /** Set for a failure the client can act on; error is the text to show for any failure. */
  failureReason?: Maybe<OpenSeaListingFailureReason>;
  /** The stored listing, as listOpenSeaListingResults and relistOpenSeaListings take it in ids. Null, like nft, createdDate and settledDate, for a listing the publish did not store. */
  id?: Maybe<Scalars['Int64']>;
  /** The listed item; null when GONDI has no such NFT. */
  nft?: Maybe<Nft>;
  orderHash?: Maybe<Scalars['Hash']>;
  /** The GONDI order the listing twins. Null for a listing published with onlyOnOpenSea, which twins none, and, like nft, createdDate and settledDate, for a listing the publish did not store. */
  orderId?: Maybe<Scalars['Int64']>;
  /** When the listing was posted or failed; null while PENDING. */
  settledDate?: Maybe<Scalars['DateTime']>;
  /** PENDING while the listing waits to be posted to OpenSea; listOpenSeaListingResults then says what became of it. */
  status: OpenSeaListingStatus;
  tokenId: Scalars['BigInt'];
};

export enum OpenSeaListingStatus {
  Failed = 'FAILED',
  Pending = 'PENDING',
  Posted = 'POSTED',
}

export type OpenSeaListingTerms = {
  __typename?: 'OpenSeaListingTerms';
  collectionId: Scalars['Int'];
  creatorFees: Array<PlatformFee>;
  listingCurrency: Scalars['Address'];
  marketplaceFeeBps: Scalars['BigInt'];
  optionalCreatorFees: Array<PlatformFee>;
};

/** What holds an approval, which decides how it can be used. */
export enum OperatorKind {
  /** A contract whose source code is not published. */
  UnverifiedContract = 'UNVERIFIED_CONTRACT',
  /** A contract with public source code that moves the NFTs as that code allows. */
  VerifiedContract = 'VERIFIED_CONTRACT',
  /** An account with no code: whoever holds its key can move the NFTs at any time. */
  Wallet = 'WALLET',
}

export type Order = {
  /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
  cancelsOffChain: Scalars['Boolean'];
  createdDate: Scalars['DateTime'];
  currency: Currency;
  currencyAddress: Scalars['Address'];
  evmOrder?: Maybe<Scalars['JSON']>;
  executions: Scalars['Int'];
  expiration: Scalars['DateTime'];
  feeMetadata?: Maybe<OrderFeeMetadata>;
  fees: Scalars['BigInt'];
  hidden: Scalars['Boolean'];
  id: Scalars['String'];
  isAsk: Scalars['Boolean'];
  isPrivate: Scalars['Boolean'];
  maker: Scalars['Address'];
  makerName?: Maybe<Scalars['String']>;
  makerProfilePictureUrl?: Maybe<Scalars['String']>;
  marketPlace: Scalars['String'];
  marketPlaceAddress: Scalars['Address'];
  maxExecutions: Scalars['Int'];
  netAmount: Scalars['BigInt'];
  nonce: Scalars['BigInt'];
  orderType: Scalars['String'];
  originalId: Scalars['Hash'];
  platformFees: Array<PlatformFee>;
  price: Scalars['BigInt'];
  signature: Scalars['Signature'];
  startTime: Scalars['DateTime'];
  status: Scalars['String'];
  stealth: Scalars['Boolean'];
  /**
   * A bid's net amount; null for an ask.
   * @deprecated Bids rank on their raw net amount; read netAmount instead.
   */
  steppedNetAmount?: Maybe<Scalars['BigInt']>;
  /**
   * A bid's price; null for an ask.
   * @deprecated Bids rank on their raw price; read price instead.
   */
  steppedPrice?: Maybe<Scalars['BigInt']>;
  taker: Scalars['Address'];
  takerName?: Maybe<Scalars['String']>;
  takerProfilePictureUrl?: Maybe<Scalars['String']>;
  timestamp: Scalars['DateTime'];
  updatedDate: Scalars['DateTime'];
};

export type OrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type OrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type OrderConnection = {
  __typename?: 'OrderConnection';
  edges: Array<OrderEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type OrderEdge = {
  __typename?: 'OrderEdge';
  cursor: Scalars['String'];
  node: Order;
};

export type OrderFee = {
  amount: Scalars['BigInt'];
  taker: Scalars['Address'];
};

export type OrderFeeMetadata = {
  __typename?: 'OrderFeeMetadata';
  executionFee: Scalars['BigInt'];
  executionFeeConcept: Scalars['String'];
  publicationFee: Scalars['BigInt'];
  publicationFeeConcept: Scalars['String'];
};

export type OrderForNft = {
  collectionId: Scalars['Int'];
  nftId: Scalars['Int'];
};

export enum OrderKind {
  All = 'ALL',
  Private = 'PRIVATE',
  Public = 'PUBLIC',
  Stealth = 'STEALTH',
}

/** How collectionIds and traitIds select bids. ALL: bids every item matching the filter can execute (collection bids for collectionIds, the selected trait bids for traitIds). ANY: bids at least one matching item can execute (collection, trait, multiple-trait and single-NFT bids). */
export enum OrderMatchMode {
  All = 'ALL',
  Any = 'ANY',
}

export enum OrderModel {
  Deal = 'DEAL',
  Order = 'ORDER',
  /** A trade-in request, filled by giving one NFT it wants (`nftId`): `getOrderSaleCalldata` returns Seaport `fulfillAdvancedOrder` calldata signed by GONDI's zone for the taker, who pays the amount the request asks plus GONDI's fee in WETH and approves the NFT and WETH to the operator of the NFT collection's conduit. Refused while trade-ins are off. */
  TradeIn = 'TRADE_IN',
}

export enum OrderSide {
  Ask = 'ASK',
  Bid = 'BID',
}

export enum OrderSortField {
  CreatedDate = 'CREATED_DATE',
  Expiration = 'EXPIRATION',
  Fee = 'FEE',
  FeeRatio = 'FEE_RATIO',
  LoanLtv = 'LOAN_LTV',
  LoanOutOfPocket = 'LOAN_OUT_OF_POCKET',
  LoanPrincipal = 'LOAN_PRINCIPAL',
  NetAmount = 'NET_AMOUNT',
  Price = 'PRICE',
}

export type OrderSortInput = {
  field: OrderSortField;
  order: Ordering;
};

export enum OrderStatusType {
  Active = 'Active',
  Cancelled = 'Cancelled',
  Executed = 'Executed',
  Expired = 'Expired',
  Inactive = 'Inactive',
  Outperformed = 'Outperformed',
}

export type OrderTermsFilter = {
  /** Keeps orders priced at or above this fraction of their collection's latest floor. Orders without a positive floor or a currency rate are kept. */
  minFloorRatio?: InputMaybe<Scalars['Float']>;
  netAmount?: InputMaybe<BigIntInterval>;
};

export enum Ordering {
  Asc = 'ASC',
  Desc = 'DESC',
}

/** A live liquidation auction the viewer bid on, where another wallet now bids highest. */
export type Outbid = NeedsActionItem & {
  __typename?: 'Outbid';
  auction: Auction;
  /** The viewer's highest bid. */
  bid: Bid;
  /** When the auction ends. */
  deadline: Scalars['DateTime'];
  highestBid: Bid;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type OutbidNotification = Node &
  Notification & {
    __typename?: 'OutbidNotification';
    auction: Auction;
    auctionId: Scalars['String'];
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    newBid: Bid;
    newBidId: Scalars['Int'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
    userBid: Bid;
    userBidId: Scalars['Int'];
  };

export type OutstandingLoanStatistics = {
  __typename?: 'OutstandingLoanStatistics';
  loansData: LoansData;
  outstandingLoanCount: Scalars['Int'];
  outstandingNftsCount: Scalars['BigInt'];
  outstandingPrincipal: Scalars['BigInt'];
  totalOutstandingPrincipal: Scalars['BigInt'];
};

export type OutstandingLoanStatisticsLoansDataArgs = {
  currencyAddress?: InputMaybe<Scalars['Address']>;
};

export type OutstandingLoanStatisticsOutstandingPrincipalArgs = {
  currencyAddress: Scalars['Address'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']>;
  hasNextPage: Scalars['Boolean'];
  hasPreviousPage: Scalars['Boolean'];
  startCursor?: Maybe<Scalars['String']>;
};

/** A bid on a sale auction at the bidder's silent maximum, in WETH. The auction bids for them one increment at a time up to it. `startTime` is the offer's start in seconds: optional when asking for the offer to sign, required with `signature`, where it echoes the typed data's. */
export type PlaceSaleAuctionBidInput = {
  auctionId: Scalars['Int'];
  maxAmount: Scalars['BigInt'];
  signature?: InputMaybe<Scalars['Signature']>;
  startTime?: InputMaybe<Scalars['BigInt']>;
};

export type PlatformFee = {
  __typename?: 'PlatformFee';
  beneficiary: Scalars['Address'];
  bps: Scalars['BigInt'];
};

export enum PlatformFeeOperationType {
  BuyNowPayLater = 'BUY_NOW_PAY_LATER',
  Sale = 'SALE',
  SellAndRepay = 'SELL_AND_REPAY',
  StealthAsk = 'STEALTH_ASK',
  StealthAskSellAndRepay = 'STEALTH_ASK_SELL_AND_REPAY',
  StealthBidExecution = 'STEALTH_BID_EXECUTION',
  StealthBidPublication = 'STEALTH_BID_PUBLICATION',
}

export type PointActivity = Node & {
  __typename?: 'PointActivity';
  id: Scalars['String'];
  loanActivity: LoanActivity;
  points: Scalars['BigInt'];
  reason: Scalars['String'];
  timestamp: Scalars['DateTime'];
  userId: Scalars['Int'];
};

export type PointActivityConnection = {
  __typename?: 'PointActivityConnection';
  edges: Array<PointActivityEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type PointActivityEdge = {
  __typename?: 'PointActivityEdge';
  cursor: Scalars['String'];
  node: PointActivity;
};

export type Pool = Node & {
  __typename?: 'Pool';
  activeLoanCount: Scalars['Int'];
  activeLoanWeightedAprBps: Scalars['Int'];
  address: Scalars['Address'];
  asset: Currency;
  /** Assets one whole share (10**shareDecimals) redeems for, in asset units. */
  assetsPerShare: Scalars['BigInt'];
  /** Repaid cash owed to closed batches but not yet pushed to them (claim runs queueClaimAll first when > 0). */
  availableToWithdraw: Scalars['BigInt'];
  blockchain: BlockchainEnum;
  collateralCollection: Collection;
  earnings: PoolEarnings;
  /** Daily points (last snapshot of each UTC day). days = null returns all history; otherwise 1 to 3660. */
  history: Array<PoolHistoryPoint>;
  /** `<blockchain>:<address>` */
  id: Scalars['String'];
  idleAssets: Scalars['BigInt'];
  isActive: Scalars['Boolean'];
  /** Principal lost to liquidations since inception (>= 0). */
  liquidationLosses: Scalars['BigInt'];
  loanedAssets: Scalars['BigInt'];
  netApy: PoolReturn;
  offerTermFacets: PoolOfferTermFacets;
  offerTermSummary: PoolOfferTermSummary;
  /** Latest current-floor value from the pool's oracle, in asset units. */
  oracleFloor?: Maybe<PoolOracleValue>;
  parameters: PoolParameters;
  pendingWithdrawalQueue: PoolWithdrawalQueue;
  shareDecimals: Scalars['Int'];
  shareName: Scalars['String'];
  /** e.g. punkUSDC */
  shareSymbol: Scalars['String'];
  slug: Scalars['String'];
  totalAssets: Scalars['BigInt'];
  /** Timestamp of the latest snapshot. */
  updatedAt: Scalars['DateTime'];
  /** loanedAssets / totalAssets. */
  utilization: Scalars['Float'];
};

export type PoolEarningsArgs = {
  days?: Scalars['Int'];
};

export type PoolHistoryArgs = {
  days?: InputMaybe<Scalars['Int']>;
};

export type PoolActivityEvent = {
  __typename?: 'PoolActivityEvent';
  /** Assets deposited, the request's asset value at request time, or the amount claimed. */
  assets: Scalars['BigInt'];
  /** `<type>:<row id>` */
  id: Scalars['String'];
  /** Shares minted or burned; null for claims. */
  shares?: Maybe<Scalars['BigInt']>;
  timestamp: Scalars['DateTime'];
  txHash: Scalars['Hash'];
  type: PoolActivityType;
  /** Depositor (deposit owner), share owner (withdrawal request) or claim receiver. */
  walletAddress: Scalars['Address'];
};

export type PoolActivityEventConnection = {
  __typename?: 'PoolActivityEventConnection';
  edges: Array<PoolActivityEventEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type PoolActivityEventEdge = {
  __typename?: 'PoolActivityEventEdge';
  cursor: Scalars['String'];
  node: PoolActivityEvent;
};

export enum PoolActivityType {
  Claim = 'CLAIM',
  Deposit = 'DEPOSIT',
  WithdrawalRequest = 'WITHDRAWAL_REQUEST',
}

export type PoolEarnings = {
  __typename?: 'PoolEarnings';
  /** Interest paid by borrowers on loans repaid in the window (gross, before protocol fee). */
  borrowerInterest: Scalars['BigInt'];
  days: Scalars['Int'];
  /** Liquidation proceeds minus principal for liquidations in the window (can be negative). */
  liquidationResult: Scalars['BigInt'];
  netToShareholders: Scalars['BigInt'];
  /** Estimated at the current FeeManager fees. */
  poolFee: Scalars['BigInt'];
  protocolFee: Scalars['BigInt'];
  /** Principal-weighted APR of the loans repaid in the window; null when none. */
  weightedAprBps?: Maybe<Scalars['Int']>;
};

export type PoolHistoryPoint = {
  __typename?: 'PoolHistoryPoint';
  assetsPerShare: Scalars['BigInt'];
  /** Trailing-30-day APY at that point; null with under 7 days of history before it. */
  netApy?: Maybe<Scalars['Float']>;
  timestamp: Scalars['DateTime'];
  totalAssets: Scalars['BigInt'];
  utilization: Scalars['Float'];
};

export type PoolLoan = {
  __typename?: 'PoolLoan';
  /** When the pool's part ended (repayment, liquidation, foreclosure or refinance); null while ACTIVE. */
  endedAt?: Maybe<Scalars['DateTime']>;
  /** `<source or lost source id>` */
  id: Scalars['String'];
  /** Interest the pool got when it ended, before protocol fee; null while ACTIVE. */
  interest?: Maybe<Scalars['BigInt']>;
  /** Principal / pool oracle floor at the loan's start; null when no oracle value precedes it. */
  loanToValueBps?: Maybe<Scalars['Int']>;
  /** Null for a plain active loan. */
  outcome?: Maybe<PoolLoanOutcome>;
  /** Asset paid to the pool when it ended (LoanPayment rows with destination = pool); null while ACTIVE. */
  received?: Maybe<Scalars['BigInt']>;
  source: SourceLostSource;
};

export type PoolLoanConnection = {
  __typename?: 'PoolLoanConnection';
  edges: Array<PoolLoanEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type PoolLoanEdge = {
  __typename?: 'PoolLoanEdge';
  cursor: Scalars['String'];
  node: PoolLoan;
};

export enum PoolLoanOutcome {
  Foreclosed = 'FORECLOSED',
  Liquidated = 'LIQUIDATED',
  /** Sent to auction, not settled yet (ACTIVE only). */
  Liquidating = 'LIQUIDATING',
  /** Refinanced away: the pool was paid out by the new lender. */
  Refinanced = 'REFINANCED',
  Repaid = 'REPAID',
}

export enum PoolLoanStatus {
  /** LOAN_INITIATED and LOAN_SENT_TO_AUCTION sources the pool lent. */
  Active = 'ACTIVE',
  /** Repaid, liquidated, foreclosed, or refinanced away from the pool. */
  Past = 'PAST',
}

export type PoolOfferTerm = {
  __typename?: 'PoolOfferTerm';
  aprBps: Scalars['Int'];
  collateralAddress: Scalars['Address'];
  durationSeconds: Scalars['Int'];
  /** Historical-floor factor as bps of the trailing floor. */
  historicalFloorLtvBps: Scalars['Int'];
  /** Floor factor as bps of today's floor. */
  maxLtvBps: Scalars['Int'];
  /** min(floor * floorFactor, trailingFloor * historicalFactor), capped at idleAssets; 0 unless status is LENDING. */
  maxPrincipal: Scalars['BigInt'];
  status: PoolOfferTermStatus;
  /** The traits a collateral must carry; [] = any NFT of the collection. */
  traits: Array<Trait>;
};

export type PoolOfferTermConnection = {
  __typename?: 'PoolOfferTermConnection';
  edges: Array<PoolOfferTermEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type PoolOfferTermEdge = {
  __typename?: 'PoolOfferTermEdge';
  cursor: Scalars['String'];
  node: PoolOfferTerm;
};

export type PoolOfferTermFacets = {
  __typename?: 'PoolOfferTermFacets';
  /** Every duration the pool has a term for, ascending. */
  durationsSeconds: Array<Scalars['Int']>;
  /** Every trait some term requires, by key then value. */
  traits: Array<PoolOfferTermTrait>;
};

export enum PoolOfferTermStatus {
  Lending = 'LENDING',
  NoIdleCapital = 'NO_IDLE_CAPITAL',
  Paused = 'PAUSED',
  PriceDataStale = 'PRICE_DATA_STALE',
}

export type PoolOfferTermSummary = {
  __typename?: 'PoolOfferTermSummary';
  maxAprBps?: Maybe<Scalars['Int']>;
  maxDurationSeconds?: Maybe<Scalars['Int']>;
  maxLtvBps?: Maybe<Scalars['Int']>;
  minAprBps?: Maybe<Scalars['Int']>;
  minDurationSeconds?: Maybe<Scalars['Int']>;
  termCount: Scalars['Int'];
};

export type PoolOfferTermTrait = {
  __typename?: 'PoolOfferTermTrait';
  /** Terms that require this trait. */
  termCount: Scalars['Int'];
  trait: Trait;
};

export type PoolOracleMaxAge = {
  __typename?: 'PoolOracleMaxAge';
  durationSeconds: Scalars['Int'];
  floorMaxAgeSeconds: Scalars['Int'];
  historicalFloorMaxAgeSeconds: Scalars['Int'];
};

export type PoolOracleValue = {
  __typename?: 'PoolOracleValue';
  updatedAt: Scalars['DateTime'];
  value: Scalars['BigInt'];
};

export type PoolParameters = {
  __typename?: 'PoolParameters';
  loanBufferSeconds: Scalars['Int'];
  /** FeeManager annual management fee on principal, charged when a loan ends for the time it was open (0.005 = 0.5% a year). */
  managementFee: Scalars['Float'];
  maxDurationSeconds: Scalars['Int'];
  maxWithdrawalQueues: Scalars['Int'];
  /** Floor rate (offer handler min APR). */
  minAprBps: Scalars['Int'];
  oracleMaxAges: Array<PoolOracleMaxAge>;
  /** FeeManager performance fee on interest net of protocol fee (0.1 = 10%). */
  performanceFee: Scalars['Float'];
  /** MSL protocol fee on lender interest, from the latest loan data (2000 = 20%). */
  protocolFeeBps: Scalars['Int'];
  withdrawalQueueCadenceSeconds: Scalars['Int'];
};

export type PoolPosition = {
  __typename?: 'PoolPosition';
  costBasis: Scalars['BigInt'];
  /** What the wallet's shares gained over their average cost: value - costBasis for the shares it holds, plus, for each withdrawal request it made, the assets the burned shares were valued at less their average cost. A ticket pays out as its batch's loans end, so a liquidation loss can leave it paying less than its request valued. Can be negative. */
  earned: Scalars['BigInt'];
  poolAddress: Scalars['Address'];
  shares: Scalars['BigInt'];
  /** shares valued at the current assetsPerShare. */
  value: Scalars['BigInt'];
  walletAddress: Scalars['Address'];
  /** Tickets the wallet currently owns, newest first. */
  withdrawalPositions: Array<PoolWithdrawalPosition>;
};

export type PoolReturn = {
  __typename?: 'PoolReturn';
  /** Annualised compounded return over the window; null with under 7 days of history. */
  apy?: Maybe<Scalars['Float']>;
  /** assetsPerShare(now) / assetsPerShare(window start) - 1. */
  periodReturn?: Maybe<Scalars['Float']>;
  windowDays: Scalars['Int'];
};

export type PoolWithdrawalPosition = Node & {
  __typename?: 'PoolWithdrawalPosition';
  /** Asset value of the shares at request time (Withdraw event assets). */
  assetsAtRequest: Scalars['BigInt'];
  available: Scalars['BigInt'];
  /** `<blockchain>:<queue address>:<tokenId>` */
  id: Scalars['String'];
  queue: PoolWithdrawalQueue;
  requestedAt: Scalars['DateTime'];
  shares: Scalars['BigInt'];
  status: PoolWithdrawalPositionStatus;
  tokenId: Scalars['BigInt'];
  txHash: Scalars['Hash'];
  /** Until when claims revert (WithdrawalQueue lockWithdrawals); null when the ticket was never locked. */
  unlockAt?: Maybe<Scalars['DateTime']>;
  withdrawn: Scalars['BigInt'];
};

export enum PoolWithdrawalPositionStatus {
  /** Batch closed, nothing available now, loans still repaying. */
  AwaitingRepayments = 'AWAITING_REPAYMENTS',
  /** available > 0 and the ticket is not locked. */
  Claimable = 'CLAIMABLE',
  /** Batch fully settled and everything withdrawn. */
  Claimed = 'CLAIMED',
  /** available > 0, but the ticket's holder locked it until unlockAt: a claim reverts until then. */
  Locked = 'LOCKED',
  /** Batch not closed yet. */
  Queued = 'QUEUED',
}

export type PoolWithdrawalQueue = Node & {
  __typename?: 'PoolWithdrawalQueue';
  address: Scalars['Address'];
  /** When the batch was closed; null while pending. */
  closedAt?: Maybe<Scalars['DateTime']>;
  deployedAt: Scalars['DateTime'];
  /** deployedAt + cadence: the earliest time deployWithdrawalQueue() may close this batch. */
  earliestCloseAt: Scalars['DateTime'];
  /** `<blockchain>:<queue address>` */
  id: Scalars['String'];
  /** Batch number shown to users: 1 for the queue created with the pool. */
  sequenceNumber: Scalars['Int'];
  totalShares: Scalars['BigInt'];
  /** totalShares valued at the current assetsPerShare. */
  totalSharesValue: Scalars['BigInt'];
  /** earliestCloseAt (or closedAt) + maxDuration + loanBuffer. */
  worstCaseSettlementAt: Scalars['DateTime'];
};

/** Accounts ranked by what their NFTs are worth: each account's items are valued as NFT.valuation was when its collection was last refreshed, and the ranking is refreshed daily. */
export type PortfolioLeaderboard = {
  __typename?: 'PortfolioLeaderboard';
  /** When the ranking was taken; null until its first run. */
  asOf?: Maybe<Scalars['DateTime']>;
  /** The sampled day the rank movement compares with; null without one. */
  comparedWith?: Maybe<Scalars['Date']>;
  endCursor?: Maybe<Scalars['String']>;
  hasNextPage: Scalars['Boolean'];
  rows: Array<PortfolioLeaderboardRow>;
  totalCount: Scalars['Int'];
  /** The rank of the signed-in user's account; null when signed out or unranked. */
  viewerRank?: Maybe<Scalars['Int']>;
  /** The signed-in user's own account row, wherever it ranks, with its movement; null when signed out or unranked. */
  viewerRow?: Maybe<PortfolioLeaderboardRow>;
};

/** One account on the portfolio leaderboard. */
export type PortfolioLeaderboardRow = {
  __typename?: 'PortfolioLeaderboardRow';
  /** Wrap families among the account's held items. */
  collectionCount: Scalars['Int'];
  /** The account had no rank on the compared day. */
  isNew: Scalars['Boolean'];
  name?: Maybe<Scalars['String']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  rank: Scalars['Int'];
  /** Places moved since the compared day: positive moved up. Null when the history does not reach back that far, or for a new entry. */
  rankChange?: Maybe<Scalars['Int']>;
  /** The most valuable items the row's wallet holds, highest first, by their valuation at the sample; at most five. Only that wallet's, so the row never reveals the account's other wallets. */
  topNfts: Array<Nft>;
  /** Held items nothing in the market prices; they add nothing. Always 0 under an artist or collection filter, which counts valued items only. */
  unvaluedNfts: Scalars['Int'];
  /** Sum of the account's items' valuations at the sample, in ETH. */
  value: Scalars['Float'];
  /** Value change in ETH since the compared day, under the same filter. */
  valueChange?: Maybe<Scalars['Float']>;
  valuedNfts: Scalars['Int'];
  /** The account's representative wallet; its profile is the row's. */
  walletAddress: Scalars['Address'];
  /** The account's wallets: its own and the ones confirmed-linked. */
  walletCount: Scalars['Int'];
};

/** NFT.valuation as of its collection's last daily refresh, summed over the NFTs the wallets own, hold in a stash or a vault, or have as collateral of their active loans as borrower, in ETH. */
export type PortfolioValuation = {
  __typename?: 'PortfolioValuation';
  /** One row per wrap family, highest value first. */
  collections: Array<CollectionValuation>;
  /** True when the wallets hold more items than the per-portfolio cap; the cheapest families by floor are the ones left out. */
  truncated: Scalars['Boolean'];
  /** Held items nothing in the market prices; they add nothing. */
  unvaluedNfts: Scalars['Int'];
  /** Sum of the valued items' estimates, in ETH. */
  value: Scalars['Float'];
  valuedNfts: Scalars['Int'];
};

/** What a wallet held on one day the portfolio leaderboard sampled: the items it holds itself, valued as NFT.valuation was at the sample. */
export type PortfolioValuationDay = {
  __typename?: 'PortfolioValuationDay';
  day: Scalars['Date'];
  /** Sum of the items' valuations, in ETH. */
  value: Scalars['Float'];
  /** Held items with a valuation. */
  valuedNfts: Scalars['Int'];
};

/** A browser's push subscription, as `PushSubscription.toJSON()` gives it, with the two entries of `keys` beside the endpoint. */
export type PushSubscriptionInput = {
  /** The browser's authentication secret, `keys.auth`, in base64url: 16 bytes. Anything else is refused. */
  auth: Scalars['String'];
  /** The push service URL of the subscription. Only the push services of Chrome, Safari, Firefox and Edge are accepted. */
  endpoint: Scalars['String'];
  /** The browser's public key, `keys.p256dh`, in base64url: an uncompressed P-256 point of 65 bytes. Anything else is refused. */
  p256dh: Scalars['String'];
};

/** Query for the lending module */
export type Query = {
  __typename?: 'Query';
  /** The collections `marketAnalytics` covers, in the order the Analytics page offers them. */
  analyticsCollections: Array<Collection>;
  collectionMarketDepth: CollectionMarketDepth;
  /** Adds up the collections `listCollections` returns for the same filters, or with `watchlist` those the signed-in wallet follows, over a period: market cap, volume, the top floor gainer and loser, and their daily history. */
  collectionsSnapshot: CollectionsSnapshot;
  dealReadiness: DealReadinessResult;
  /** Featured listings in curated order: the cheapest qualifying listing per approved collection. Each carries the open offer that lends the most on it among those of at least 30 days at an effective APR of at most 25%. A pick shows only while it has a public ask in ETH or WETH on a supported marketplace and such an offer. `first` is capped at 6. */
  featuredListings: Array<LoanDeal>;
  /** The galleries listed under a profile wallet, most recently edited first. Visitors get the published ones; the account that owns the wallet gets its drafts too. */
  galleries: Array<Gallery>;
  /** One gallery by the profile wallet and slug of its URL. A draft is found only by the account that owns it. */
  gallery?: Maybe<Gallery>;
  geoAccess: GeoAccess;
  getAddressByName?: Maybe<Scalars['Address']>;
  /** The wallet holding a Gondi username, for profile links; never a recipient lookup. */
  getAddressByUsername?: Maybe<Scalars['Address']>;
  /** Get an artist by ID. */
  getArtist?: Maybe<Artist>;
  /** Get an artist by slug. */
  getArtistBySlug?: Maybe<Artist>;
  /** The artists market over the period, the summary above the artists ranking. `artistType` and `ids` narrow it to the artists `listArtists` lists with the same arguments. ALL is computed once a day rather than live, so it may lag by a day, and is null for `ids` and before its first daily run. */
  getArtistsMarketSummary?: Maybe<ArtistsMarketSummary>;
  /** The two transactions that accept a bid with loan, for the owner of the NFT it is addressed to. */
  getBidWithLoanFill: BidWithLoanFill;
  /** Get the borrowing power for a list of borrowers.Borrowing power is the sum of the best offer per NFT the borrower has.The best offer is the offer with the highest net principal.Returns the normalized sum in ETH equivalent (float). */
  getBorrowingPower: Scalars['Float'];
  getCancelAllNftOrdersCalldata: Array<CancelAllOrdersCalldata>;
  getCancelOrdersCalldata: Array<CancelAllOrdersCalldata>;
  /** Get some general loan stats about the activities for a collection. */
  getCollectionActivitiesCount: CollectionEventsCountByDayAndCurrency;
  /** Get a collection by its slug. Slugs are unique identifiers for collections.  */
  getCollectionBySlug?: Maybe<Collection>;
  /** Highest active bid targeting a single collection whose trait constraint is satisfied by the supplied trait IDs. Considers single-trait bids whose trait is in the input, multi-trait bids whose trait set is contained in the input, collection-level bids, and native set bids covering every NFT that carries all the input traits. Returns null when traitIds is empty or no matching bid exists. */
  getCollectionHighestBidMatchingTraits?: Maybe<Order>;
  /** Get some general loans stats from a collection. */
  getCollectionLoansData: CollectionLoansData;
  getCollectionOfferSteps: OfferSteps;
  getCollectionsByContractAddress: Array<Collection>;
  getCurrency?: Maybe<Currency>;
  /** One artist drop by the slug of its URL. A draft is found only by a wallet that manages its artist. */
  getDrop?: Maybe<Drop>;
  /** The stages of an approved drop a wallet may mint in, in stage order: the public stage, and each allowlist stage that lists the wallet, with the terms and proof `mintAllowList` takes. */
  getDropMintEligibility: Array<DropMintEligibility>;
  /** Get an edition by its slug. */
  getEditionBySlug: Edition;
  /** Whether a fee-free ticket of the authenticated wallet waives the GONDI fee when it takes an order: buying a listing or selling into a bid. */
  getFeeFreeTicketEligibility: FeeFreeTicketEligibility;
  /** The authenticated wallet's fee-free tickets: the live ones and every way to earn one. */
  getFeeFreeTickets: FeeFreeTicketWallet;
  getFeedId: Scalars['String'];
  getFulfillManyOrdersCalldata: Array<FulfillManyOrdersCalldata>;
  getItemReferralTotals: Array<ItemReferralTotal>;
  /** Current lending principal and lender interest snapshot. */
  getLendingMarketPulse: LendingMarketPulse;
  /** The liquidity program's collections by 30-day GONDI and OpenSea sales volume, highest first. */
  getLiquidityProgramCollections: Array<LiquidityProgramCollection>;
  getListingById?: Maybe<Listing>;
  getLoanActivitiesStatisticsByMonth: LoanActivitiesStatisticsByMonth;
  /** Get a loan by the contract address and loan id used in the contract on-chain.Unless specified as in this case, loan id is the internal gondi id of the loan and not the id used inside the contract.Internal gondi id is unique between all loans.Note that contract loan id is only unique within a contract version and that Gondi has multiple versions of the MSL (MultiSourceLoan) contract. */
  getLoanById?: Maybe<Loan>;
  /** Top, Volume and Movers collection rankings for a rolling period. */
  getMarketOverview: MarketOverview;
  getNftByContractAddressAndTokenId?: Maybe<Nft>;
  getNftBySlugAndTokenId?: Maybe<Nft>;
  getOrderCancelCalldata: Scalars['Hex'];
  getOrderSaleCalldata: Scalars['Hex'];
  getOutstandingDebt: Scalars['BigInt'];
  getOutstandingLoanStatistics: OutstandingLoanStatistics;
  getPointsFromReferrals: Scalars['Int'];
  /** One pool by its URL slug, e.g. "usdc" or "weth"; null when no pool has that slug. */
  getPoolBySlug?: Maybe<Pool>;
  /** A wallet's share balance, cost basis and withdrawal tickets in one pool. */
  getPoolPosition: PoolPosition;
  /** Accounts ranked by their portfolio valuation, highest first. An account is a user with its confirmed-linked wallets. */
  getPortfolioLeaderboard: PortfolioLeaderboard;
  /** NFT.valuation as of its collection's last daily refresh, summed over the NFTs the wallets own, hold in a stash or a vault, or have as collateral of their active loans as borrower, in ETH, in total and per wrap family. ERC1155 tokens are left out. Takes 1 to 10 distinct wallets. At most max_nfts_per_portfolio items, highest family floor first; truncated says when the cap left items out. */
  getPortfolioValuation: PortfolioValuation;
  /** What the wallets held on each day the portfolio leaderboard sampled within the last `days` (1 to 366), oldest first: every day of the last month, then one per week. A wallet counts only when it is a leaderboard account's representative wallet, and only for the items it holds itself, never its linked wallets'. Takes 1 to 10 distinct wallets. */
  getPortfolioValuationHistory: Array<PortfolioValuationDay>;
  getPurchaseBundlerFromOrder: Scalars['Address'];
  /** Profit `lenders` realized per UTC day and currency: the interest and origination fee of each position, counted on the day they left it by repayment or by being refinanced or renegotiated out. Only days that realized something return a row, ordered by `day` then `currencyAddress`. The window opens at the UTC midnight `days - 1` days before today and runs to now. `days` must be from 1 to 366 and `currencyAddresses` may name at most 10 currencies. Summed over all time, the rows equal `getSourcesStatistics` `profit` and `netProfit` for `statuses: [LOAN_REPAID]`. */
  getRealizedProfitsByDay: Array<RealizedProfitDay>;
  getReferredWallets: Scalars['Int'];
  /** A sale auction by id. */
  getSaleAuction?: Maybe<SaleAuction>;
  getSaleManyOrdersCalldata: Array<FulfillManyBidOrdersCalldata>;
  getSellAndRepayOrderSwapCalldata?: Maybe<Scalars['Hex']>;
  getSourcesStatistics: SourcesStatistics;
  getSourcesStatisticsByCollection: Array<SourceStatisticsFromCollection>;
  getSwapQuote: SwapQuote;
  /** Rank lenders across all currencies or a selected currency group. */
  getTopLenders: TopLenders;
  getUserPointActivities: PointActivityConnection;
  getUserPoints: Scalars['Int'];
  /** Where the wallets' live GONDI buy offers stand: how many there are, how many lead their item, trait or collection and how many are outbid, how many expire within 24 hours, and their total per currency, with one row per offer to filter a listing by. Hidden offers are left out, and stealth offers unless the viewer made them. At most 10 wallets and 500 offers, soonest expiration first; truncated says when offers were left out. */
  getWalletBuyOffersSummary: WalletBuyOffersSummary;
  /** How many items the wallets flipped (see listWalletFlips), how many made money, the total in ETH, and the best and the worst flip. At most 10 wallets. */
  getWalletFlipSummary: WalletFlipSummary;
  /** Follow counts and viewer follow state for a wallet. */
  getWalletFollowStats: WalletFollowStats;
  getWalletHoldingsSummary: WalletHoldingsSummary;
  getWalletLendingSummary: WalletLendingSummary;
  /** What the wallets' active, visible loan offers and renegotiations add up to: how many there are, the principal offered per currency (most offers first), how many expire within 24 hours and how many their lender cannot fund right now. Each count matches listNftOffersAndRenegotiations with statuses [ACTIVE], hidden false and the matching only filter. At most 10 wallets. */
  getWalletLoanOffersSummary: WalletLoanOffersSummary;
  /** Purchases, sales, borrows and lends from fromTimestamp to toTimestamp (each open when unset), in USD at current rates, plus their daily counts: over the last year, or with toTimestamp over that period, at most 366 days back from it. Only what crosses the wallets' boundary counts: a sale between two of the wallets is neither side, a sale's buying side is its buyer and the wallet the buyer moved the item on to within the hour (see Sale.forwardTransfers), and a borrow or lend is valued at the principal lent across it. A loan counts once per side, dated and valued when principal first crossed the boundary (normally its origination, otherwise the refinance that first moved principal across it); later refinances and renegotiations add nothing. At most 10 wallets. */
  getWalletTradingSummary: WalletTradingSummary;
  globalSearch: Array<GlobalSearchResult>;
  globalSearchV2: GlobalSearchV2Results;
  /** How GONDI's live listings compare with OpenSea's: the discount on the items listed on both and who holds each collection's floor. Shared across visitors for a few minutes. */
  gondiListingsComparison: GondiListingsComparison;
  /** The deals among GONDI's live listings: the ones under their estimated value, near their top offer, and buyable with a loan. Shared across visitors for a few minutes. */
  gondiListingsDeals: GondiListingsDeals;
  /** GONDI's live listings posted in the last 24 hours: the new ones and the price drops, relists left out. Shared across visitors for a few minutes. */
  gondiListingsLastDay: GondiListingsLastDay;
  /** The home hero: the market's best listings across the largest collections. The first may be a rare listing a GONDI loan mostly pays for, one may be a CryptoPunk, and the rest are rarity floors, the cheapest way to own at least that much rarity. Ranked every few minutes; a listing shows only while it is still a live public ask. `first` is capped at 10. */
  homeOpportunities: Array<HomeOpportunity>;
  /** The wallet and tags behind the code of a short import link (gondi.xyz/i/<code>); null for a code nobody was sent. */
  importShortLink?: Maybe<ImportShortLink>;
  /** The galleries behind a link to a gallery.so profile or gallery, each ready to open as a new gallery: its name, description and the works GONDI indexes, in the source's order, with the source's sections as chapters. Nothing is saved. At most 20 galleries of 200 works. */
  importableGalleries: Array<ImportableGallery>;
  isUsernameAvailable: Scalars['Boolean'];
  /** The compact item browse list saved under `key` by `saveItemBrowseList`, or null when none is. */
  itemBrowseList?: Maybe<Scalars['String']>;
  /** Full-loan choices selected across all matching quotes before pagination. Supply group for inline additional choices. */
  itemLoanOfferBook: ItemLoanOfferBook;
  /** Live ApprovalForAll grants of the wallets on Ethereum, read from Etherscan and confirmed on-chain, highest exposed floor value first, plus the wallets whose history could not be read in full. At most 10 wallets. */
  listApprovalExposures: ApprovalExposures;
  /** Artist 1/1 works and non-1/1 collection or edition groups, sorted and paged together. */
  listArtistCatalog: ArtistCatalogEntryConnection;
  /** Artists any wallet of your account follows, most recently followed first. An artist followed from two of your wallets appears once. */
  listArtistFollows: ArtistConnection;
  /** The holder's artworks in preview order, scoped exactly as listArtistHoldersV2. totalCount counts grouped artworks; each entry carries its copy quantity. */
  listArtistHolderItems: ArtistHoldingConnection;
  /** Artist holder population with stable ranks, personal position and lazy quantity insights. Wallet search only narrows rows. */
  listArtistHolderPopulation: ArtistHolderPopulationConnection;
  /** Wallets holding NFTs by the artist, one row per wallet with its owned amount, 1/1s owned, and first and last acquisition. By default, sorted by 1/1s owned, then counts in collections ordered by the stronger of recent sales and current public top bids, then wallet address. */
  listArtistHolders: ArtistHolderConnection;
  /** Quantity-based artist holders. ERC1155 copies count individually; previews group each held artwork. Default ranking preserves 1/1 priority. */
  listArtistHoldersV2: ArtistHolderV2Connection;
  /** List artists/creators, optionally filtered by type. */
  listArtists: ArtistConnection;
  listAuctions: AuctionConnection;
  /** The viewer's auto-bid rules, across their linked wallets, newest first. */
  listAutoBidRules: AutoBidRuleConnection;
  listBids: BidConnection;
  /** The bids with loan on an NFT that concern the viewer: the ones they made, and the ones addressed to them that they can accept. Nobody else sees a bid with loan, and `listOrdersV2` never returns one. At most 50, newest first. */
  listBidsWithLoan: Array<BidWithLoanOrder>;
  /** The borrowers' open loans on Blur's Blend, from the Blend backfill. At most 20 borrowers. */
  listBlendLiens: Array<BlendLien>;
  /** List collections for feed. */
  listCollectionFollows: CollectionConnection;
  listCollectionHolders: HolderConnection;
  /** The newest listed NFTs of each collection: for each slug, the firstPerCollection NFTs whose best ask matching withAsksConfig is newest, newest listing first across all of them, so a busy collection cannot crowd out the others. withAsksConfig.withPrice must be true; at most 25 slugs and 20 NFTs per collection. */
  listCollectionListings: Array<Nft>;
  listCollectionTraitFilterOptions: TraitFilterOption;
  listCollectionTraitKeyOptions: TraitKeyOptionConnection;
  listCollectionTraitTypes: TraitTypeConnection;
  listCollectionTraitValues: TraitValueConnection;
  listCollections: CollectionConnection;
  /** List NFT collections that have at least one listing. Listing an NFT is marking the NFT as available for taking loans and this can only be done by the owner of the NFT. */
  listCollectionsWithListings: CollectionConnection;
  /** List NFT collections that have at least one loan. */
  listCollectionsWithLoans: CollectionConnection;
  listCurrencies: CurrencyConnection;
  listDeals: DealConnection;
  /** The mints of one artist drop, the last one indexed first. A drop the viewer may not open is not found. */
  listDropMints: DropMintConnection;
  /** Artist drops, newest first: every approved drop, plus the drafts of the artists the authenticated wallet manages. `statuses` and `artistId` narrow the list. */
  listDrops: DropConnection;
  /** Editions any wallet of your account follows, most recently followed first. An edition followed from two of your wallets appears once. */
  listEditionFollows: EditionConnection;
  /** List editions, filtered by collection, IDs, artists, tiers, or search term. */
  listEditions: EditionConnection;
  /** List editions, and with includeErc1155 the ERC1155 NFTs no edition groups, filtered by collection, IDs, artists, tiers, or search term. An ERC1155 token is an edition of its own: its copies are units of one NFT rather than one NFT each, so it has no edition row to be listed as. Supersedes listEditions, which cannot return them: a union node would invalidate every selection on that field. */
  listEditionsV2: EditionNftConnection;
  /** The sales and loan events of `listEvents` as flat points for a chart, newest first, with the same filters and the same cursor. `eventTypes` takes SALE, LOAN_INITIATED and LOAN_REFINANCED, and reads all three when left out. Each row is a few columns, so a page holds up to 1,000. priceUsd bounds are USD amounts converted with current rates. */
  listEventPoints: EventPointConnection;
  /** List all activities. Includes loan activities, loan offers, loan renegotiations, trade orders, nft transfers, and ERC-721 mints whose NFT is indexed when eventTypes asks for MINT, which leaving eventTypes out does not; activityUpdates does not stream mints. priceUsd bounds are USD amounts converted with current rates; events without a priced amount (transfers, mints, loan listings, executed trades) are excluded while a price filter is set. A `users` filter naming a wallet that is not the caller's own or confirmed linked wallet lists no loan offers. */
  listEvents: EventConnection;
  /** The galleries directory: every profile's published galleries that show at least one work. Most recently published first unless `sortBy` says otherwise; ties go to the most recently published. */
  listGalleries: GalleryConnection;
  /** The collections whose items earn no item referral reward: the liquidity program's collections and their wrappers. */
  listItemReferralExcludedCollectionIds: Array<Scalars['Int']>;
  listItemReferralRewards: ItemReferralRewardConnection;
  listListings: ListingConnection;
  listListingsForSale: OrderConnection;
  /**
   * Deprecated.
   * @deprecated Use list_loan_events instead.
   */
  listLoanActivities: LoanActivityConnection;
  /** List all events related to a loan. Useful to track the status changes of a loan. */
  listLoanEvents: LoanEventConnection;
  /** Lists all loans from gondi. */
  listLoans: MultiSourceLoanConnection;
  listNftDelegations: DelegationConnection;
  /** NFTs any wallet of your account follows, most recently followed first. An NFT followed from two of your wallets appears once. */
  listNftFollows: NftConnection;
  listNftOffersAndRenegotiations: SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiationConnection;
  listNftStrategyDeployments: NftStrategyDeploymentConnection;
  listNfts: NftConnection;
  /**
   * Deprecated field: use list_nfts instead.
   * @deprecated Use list_nfts instead.
   */
  listNftsFromCollections: NftConnection;
  listNotifications: NotificationConnection;
  listOffers: OfferConnection;
  /** What became of the OpenSea listing of each of the caller's orders among orderIds, as published with listOnOpenSea, and of each of the caller's listings among ids (OpenSeaListingResult.id), which also names one published with onlyOnOpenSea: PENDING until it is posted to OpenSea or fails. 1 to 50 ids in all. One with no OpenSea listing waiting or settled has no entry. */
  listOpenSeaListingResults: Array<OpenSeaListingResult>;
  listOpenSeaListingTerms: Array<OpenSeaListingTerms>;
  listOrdersV2: OrderConnection;
  listPlatformFees: Array<PlatformFee>;
  /** Deposits, withdrawal requests and claims of a pool, newest first; types = null keeps all. */
  listPoolActivity: PoolActivityEventConnection;
  /** The pool's loans: ACTIVE newest-started first, PAST most recently ended first. */
  listPoolLoans: PoolLoanConnection;
  /**
   * The pool's standing offer terms, whole-collection terms first, then by trait key/value, then duration.
   * traitIds keeps terms requiring any of those traits; durationsSeconds keeps those durations.
   */
  listPoolOfferTerms: PoolOfferTermConnection;
  /** Every configured pool on every blockchain, ordered by net APY descending. */
  listPools: Array<Pool>;
  listPopularSearches: Array<GlobalSearchV2ResultNftGlobalSearchV2ResultCollectionGlobalSearchV2ResultArtistGlobalSearchV2ResultAccount>;
  listProfiles: Array<AddressProfile>;
  /** What became of the OpenSea listings the caller published last with listOnOpenSea, newest first: those in one of statuses (any, when unset or empty) and published at or after since. A listing is kept for 7 days after it is posted or fails. first defaults to 20 and is capped at 50. */
  listRecentOpenSeaListingResults: Array<OpenSeaListingResult>;
  /** The wallets your account sent to, most recently sent first. Every wallet linked to yours reads the same list: a wallet two of them sent to is listed once, as of the latest send, under the name given to it last, if any. `first` is capped at 100, the most one wallet keeps. */
  listRecipientWallets: Array<RecipientWallet>;
  listRenegotiations: RenegotiationConnection;
  /** Sale auctions, newest first unless sorted. */
  listSaleAuctions: SaleAuctionConnection;
  listSales: SaleConnection;
  /** Collections held by the accounts that hold the given ones, closest first, without the given ones. Refreshed with the portfolio leaderboard. */
  listSimilarCollections: Array<Collection>;
  /** Accounts that hold the given collections, those sharing most first, without the signed-in account and the ones it follows. Refreshed with the portfolio leaderboard. */
  listSimilarCollectors: Array<SimilarCollector>;
  /** Accounts that hold the given collections, those sharing most first, without the given wallets. The same for every caller, signed in or not: for a page about those wallets. Takes 1 to 10 distinct wallets. Refreshed with the portfolio leaderboard. */
  listSimilarCollectorsTo: Array<SimilarCollector>;
  /** The 1/1 and edition NFTs the www sitemap lists: not flagged, excluded, burned or in a hidden collection, oldest first. Each row is two columns, so a page holds up to 2,000. */
  listSitemapNfts: SitemapNftConnection;
  /** List all sources. Sources are the lender/s of a loan. Lost sources on the other hand are the lender/s that have lost a loan because of renegotiation or refinance. When a renegotiation or refinance happens, the sources compromised turn into lost sources and new sources appear. */
  listSources: SourceLostSourceConnection;
  /** Open trade-in requests that would take an NFT these owners hold, or this NFT: one match per request and NFT, newest request first. Each NFT is one the request wants and does not exclude, that can be traded, and that its maker does not hold. Pass owners or nftId. Matches are public, as the requests and who holds what are. */
  listTradeInMatches: TradeInMatchConnection;
  /** Trade-in requests wanting an NFT of a collection, or sent by these makers, newest first. Requests are public. */
  listTradeInRequests: TradeInRequestConnection;
  listUsers: UserConnection;
  /** The wallets' flips (see listWalletFlips) totalled per collection, most flipped first. fromTimestamp and toTimestamp keep the flips sold in that period, each bound inclusive and open when unset, whenever they were bought. At most 10 wallets. */
  listWalletFlipCollections: Array<WalletFlipCollection>;
  /** Items the wallets bought and later sold, newest sale first by default. Each sale by the wallets pairs with the item's latest earlier sale not between two of them, when one of them bought it there; an item that arrived otherwise (mint, transfer, foreclosure, P2P trade) is left out. Proceeds are net of the fees of the order the sale filled when it is known, and each side is valued in ETH at its own time. collectionIds keeps the flips sold in those collections (an empty list keeps none) and fromTimestamp and toTimestamp those sold in that period, each bound inclusive and open when unset, whenever they were bought. At most 10 wallets. */
  listWalletFlips: WalletFlipConnection;
  /** Wallets following this wallet, newest follow first. The wallet's owner gets the followers of every wallet linked to it; everyone else gets this address alone, since which wallets are linked is private. `first` is capped at 100. */
  listWalletFollowers: Array<WalletFollowEntry>;
  /** Wallets this wallet follows, newest follow first. The wallet's owner gets the follows of every wallet linked to it; everyone else gets this address alone, since which wallets are linked is private. `first` is capped at 100. */
  listWalletFollowing: Array<WalletFollowEntry>;
  /** Listings a GONDI loan can buy, each with the open offer that lends the most on it, ranked by the largest loan or the highest loan-to-value. Highest LTV includes at most three per collection or wrap family, depending on grouping; Largest Loan has no collection cap. `first` is capped at 50. */
  loanDeals: Array<LoanDeal>;
  /** A tracked collection's wrap family's market, or the whole NFT market's without `collectionId`, day by day over `period` through yesterday, with the period before to compare with. Only the collections `analyticsCollections` lists are tracked. */
  marketAnalytics: MarketAnalytics;
  me?: Maybe<User>;
  /** The viewer's account's minimum offer amount, in US dollars: loan and buy offers on its items worth less notify it on no channel. Null when there is none. */
  minimumOfferAmount?: Maybe<Scalars['Float']>;
  /** The published galleries whose pages were visited most over the last 30 days, most visited first; a visitor counts once a day, and a gallery's own account not at all. At most 20. */
  mostViewedGalleries: Array<Gallery>;
  /** What the viewer's wallets have to act on, soonest deadline first: the notification panel's pinned cards. Read from live state, so an item leaves once it is done or lapses, not when notifications are marked read. Without walletAddresses, the signed-in wallet's. */
  needsAction: Array<NeedsActionItem>;
  /** The published galleries that show an NFT, most recently edited first; at most 50, since anyone's gallery can list any work. */
  nftGalleries: Array<Gallery>;
  /** Every notification event on every channel it reaches, as the viewer's account has it. The most recent choice any of its linked wallets made is the one in force. */
  notificationPreferences: Array<NotificationPreference>;
  /** The rung prices an auto-bid rule with this range would sign, lowest first: the currency's bid-step grid between minPrice and maxPrice, thinned to at most 16 rungs. */
  previewAutoBidLadder: Array<Scalars['BigInt']>;
  /** Evaluate an item quote before signing; publication rechecks under a transaction lock. */
  previewItemLoanOfferCompetition: LoanOfferCompetitionPreview;
  /** What a set bid's trait condition matches in the collection right now: the count and up to 10 of the NFTs, under the checks publishOrderForNftSet applies (an empty match counts 0 here, where publishing it fails). For a live count while a condition is built. */
  previewNftSetCondition: NftSetConditionPreview;
  previewRenegotiationCompetition: LoanOfferCompetitionPreview;
  /** The Telegram chat the viewer's account gets its notifications in, or null when no wallet of the account linked one. */
  telegramConnection?: Maybe<TelegramConnection>;
  /** The most valuable trade executed over a period, valued as `TopTrade` says; null when none was. Shared across visitors for a few minutes. */
  topTrade?: Maybe<TopTrade>;
  /** Who a trade-in request would reach before it is sent: the NFTs it wants that someone other than the signed-in maker holds, their owners, and how many of those NFTs its offer beats. */
  tradeInReach: TradeInReach;
  /** The key a browser subscribes to this server's push messages with, as the `applicationServerKey` of `PushManager.subscribe()`. Null when the server has none configured. */
  webPushPublicKey?: Maybe<Scalars['String']>;
  /** Whether the viewer's account is new and how far it got in the first-connect welcome, across its linked wallets. */
  welcome: Welcome;
};

/** Query for the lending module */
export type QueryCollectionMarketDepthArgs = {
  collectionIds: Array<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryCollectionsSnapshotArgs = {
  artists?: InputMaybe<Array<Scalars['Int']>>;
  excludeGondiUserVault?: InputMaybe<Scalars['Boolean']>;
  feedId?: InputMaybe<Scalars['String']>;
  floorPrice?: InputMaybe<Interval>;
  marketCap?: InputMaybe<Interval>;
  period: CollectionVolumePeriod;
  standards?: InputMaybe<Array<TokenStandardType>>;
  volume?: InputMaybe<CollectionVolumeFilterInput>;
  watchlist?: Scalars['Boolean'];
  wrappers?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryDealReadinessArgs = {
  dealId: Scalars['Int64'];
};

/** Query for the lending module */
export type QueryFeaturedListingsArgs = {
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGalleriesArgs = {
  address: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGalleryArgs = {
  address: Scalars['Address'];
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetAddressByNameArgs = {
  name: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetAddressByUsernameArgs = {
  username: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetArtistArgs = {
  artistId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetArtistBySlugArgs = {
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetArtistsMarketSummaryArgs = {
  artistType?: InputMaybe<ArtistType>;
  ids?: InputMaybe<Array<Scalars['Int']>>;
  period: ArtistStatsPeriod;
};

/** Query for the lending module */
export type QueryGetBidWithLoanFillArgs = {
  orderId: Scalars['Int64'];
};

/** Query for the lending module */
export type QueryGetBorrowingPowerArgs = {
  borrowers: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetCancelAllNftOrdersCalldataArgs = {
  isAsk?: InputMaybe<Scalars['Boolean']>;
  kind: OrderKind;
  nftId: Scalars['Int'];
  statuses?: InputMaybe<Array<OrderStatusType>>;
  walletAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetCancelOrdersCalldataArgs = {
  maker: Scalars['Address'];
  orderIds: Array<Scalars['Int64']>;
};

/** Query for the lending module */
export type QueryGetCollectionActivitiesCountArgs = {
  collectionId?: InputMaybe<Scalars['Int']>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  fromTimestamp: Scalars['Int'];
  slug?: InputMaybe<Scalars['String']>;
};

/** Query for the lending module */
export type QueryGetCollectionBySlugArgs = {
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetCollectionHighestBidMatchingTraitsArgs = {
  collectionId: Scalars['Int'];
  traitIds: Array<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryGetCollectionLoansDataArgs = {
  collectionId: Scalars['Int'];
  currencyAddress?: InputMaybe<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetCollectionOfferStepsArgs = {
  collectionId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetCollectionsByContractAddressArgs = {
  contractAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetCurrencyArgs = {
  address: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetDropArgs = {
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetDropMintEligibilityArgs = {
  address: Scalars['Address'];
  dropId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetEditionBySlugArgs = {
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetFeeFreeTicketEligibilityArgs = {
  orderIdInt64: Scalars['Int64'];
  referredPurchase?: Scalars['Boolean'];
};

/** Query for the lending module */
export type QueryGetFulfillManyOrdersCalldataArgs = {
  orderIds: Array<Scalars['Int64']>;
  recipient?: InputMaybe<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetListingByIdArgs = {
  listingId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetLoanActivitiesStatisticsByMonthArgs = {
  activities: Array<LoanActivityType>;
  currencyAddress: Scalars['Address'];
  lenders: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetLoanByIdArgs = {
  address: Scalars['String'];
  loanId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetMarketOverviewArgs = {
  timeframe: MarketOverviewTimeframe;
};

/** Query for the lending module */
export type QueryGetNftByContractAddressAndTokenIdArgs = {
  blockchain?: InputMaybe<BlockchainEnum>;
  contractAddress: Scalars['Address'];
  tokenId: Scalars['BigInt'];
};

/** Query for the lending module */
export type QueryGetNftBySlugAndTokenIdArgs = {
  slug: Scalars['String'];
  tokenId: Scalars['BigInt'];
};

/** Query for the lending module */
export type QueryGetOrderCancelCalldataArgs = {
  model?: InputMaybe<OrderModel>;
  orderIdInt64?: InputMaybe<Scalars['Int64']>;
};

/** Query for the lending module */
export type QueryGetOrderSaleCalldataArgs = {
  model?: InputMaybe<OrderModel>;
  nftId?: InputMaybe<Scalars['Int']>;
  orderId?: InputMaybe<Scalars['Int']>;
  orderIdInt64?: InputMaybe<Scalars['Int64']>;
  referredPurchase?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
  useFeeFreeTicket?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryGetOutstandingDebtArgs = {
  borrowers: Array<Scalars['Address']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryGetPoolBySlugArgs = {
  slug: Scalars['String'];
};

/** Query for the lending module */
export type QueryGetPoolPositionArgs = {
  poolAddress: Scalars['Address'];
  walletAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetPortfolioLeaderboardArgs = {
  after?: InputMaybe<Scalars['String']>;
  artistIds?: InputMaybe<Array<Scalars['Int']>>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  period?: LeaderboardPeriod;
};

/** Query for the lending module */
export type QueryGetPortfolioValuationArgs = {
  owners: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetPortfolioValuationHistoryArgs = {
  days?: Scalars['Int'];
  wallets: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetPurchaseBundlerFromOrderArgs = {
  loanId?: InputMaybe<Scalars['String']>;
  orderId: Scalars['Int64'];
};

/** Query for the lending module */
export type QueryGetRealizedProfitsByDayArgs = {
  currencyAddresses: Array<Scalars['Address']>;
  days?: Scalars['Int'];
  lenders: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetSaleAuctionArgs = {
  auctionId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryGetSaleManyOrdersCalldataArgs = {
  sales: Array<BidFulfillInput>;
};

/** Query for the lending module */
export type QueryGetSellAndRepayOrderSwapCalldataArgs = {
  expectedRate: Scalars['Float'];
  loanId: Scalars['String'];
  orderId: Scalars['Int64'];
  slippage: Scalars['Float'];
};

/** Query for the lending module */
export type QueryGetSourcesStatisticsArgs = {
  currencyAddress: Scalars['Address'];
  lenders: Array<Scalars['Address']>;
  statuses: Array<LoanStatusType>;
};

/** Query for the lending module */
export type QueryGetSourcesStatisticsByCollectionArgs = {
  currencyAddress: Scalars['Address'];
  lenders: Array<Scalars['Address']>;
  statuses: Array<LoanStatusType>;
};

/** Query for the lending module */
export type QueryGetSwapQuoteArgs = {
  blockchain: BlockchainEnum;
  fromCurrency: Scalars['Address'];
  toCurrency: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetTopLendersArgs = {
  after?: InputMaybe<Scalars['String']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  first?: Scalars['Int'];
  metric: LenderRankingMetric;
  order?: InputMaybe<Ordering>;
  period?: LenderRankingPeriod;
  viewerAddress?: InputMaybe<Scalars['Address']>;
  year?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryGetUserPointActivitiesArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryGetWalletBuyOffersSummaryArgs = {
  addresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetWalletFlipSummaryArgs = {
  addresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetWalletFollowStatsArgs = {
  walletAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetWalletHoldingsSummaryArgs = {
  address: Scalars['Address'];
};

/** Query for the lending module */
export type QueryGetWalletLendingSummaryArgs = {
  address: Scalars['Address'];
  role: WalletLendingRole;
};

/** Query for the lending module */
export type QueryGetWalletLoanOffersSummaryArgs = {
  addresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryGetWalletTradingSummaryArgs = {
  addresses: Array<Scalars['Address']>;
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryGlobalSearchArgs = {
  searchTerm: Scalars['String'];
};

/** Query for the lending module */
export type QueryGlobalSearchV2Args = {
  searchTerm: Scalars['String'];
};

/** Query for the lending module */
export type QueryHomeOpportunitiesArgs = {
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryImportShortLinkArgs = {
  code: Scalars['String'];
};

/** Query for the lending module */
export type QueryImportableGalleriesArgs = {
  url: Scalars['String'];
};

/** Query for the lending module */
export type QueryIsUsernameAvailableArgs = {
  username: Scalars['String'];
};

/** Query for the lending module */
export type QueryItemBrowseListArgs = {
  key: Scalars['String'];
};

/** Query for the lending module */
export type QueryItemLoanOfferBookArgs = {
  after?: InputMaybe<Scalars['String']>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']>>;
  currencyAddress: Scalars['Address'];
  duration?: InputMaybe<Scalars['BigInt']>;
  first?: Scalars['Int'];
  group?: InputMaybe<Scalars['String']>;
  lenderAddress?: InputMaybe<Scalars['Address']>;
  loanId?: InputMaybe<Scalars['String']>;
  nftId: Scalars['Int'];
  sortBy?: InputMaybe<OffersSortInput>;
  viewerAddress?: InputMaybe<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListApprovalExposuresArgs = {
  walletAddresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListArtistCatalogArgs = {
  after?: InputMaybe<Scalars['String']>;
  aroundNftId?: InputMaybe<Scalars['Int']>;
  artistId: Scalars['Int'];
  first?: Scalars['Int'];
  groupEditions?: Scalars['Boolean'];
  itemTypes?: InputMaybe<Array<ItemType>>;
  sortBy?: InputMaybe<ArtistCatalogSortInput>;
};

/** Query for the lending module */
export type QueryListArtistFollowsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListArtistHolderItemsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artistId: Scalars['Int'];
  first?: Scalars['Int'];
  scope?: InputMaybe<ArtistHolderScopeInput>;
  wallet: Scalars['Address'];
};

/** Query for the lending module */
export type QueryListArtistHolderPopulationArgs = {
  addressTypes?: InputMaybe<Array<AddressType>>;
  after?: InputMaybe<Scalars['String']>;
  artistId: Scalars['Int'];
  first?: Scalars['Int'];
  hasItemType?: InputMaybe<ItemType>;
  hideArtistAndBurnWallets?: Scalars['Boolean'];
  includeCustodians?: Scalars['Boolean'];
  ownedAmount?: InputMaybe<RangeInput>;
  scope?: InputMaybe<ArtistHolderScopeInput>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<ArtistHolderSortInput>>;
};

/** Query for the lending module */
export type QueryListArtistHoldersArgs = {
  addressTypes?: InputMaybe<Array<AddressType>>;
  after?: InputMaybe<Scalars['String']>;
  artistId: Scalars['Int'];
  first?: Scalars['Int'];
  includeCustodians?: Scalars['Boolean'];
  ownedAmount?: InputMaybe<RangeInput>;
  scope?: InputMaybe<ArtistHolderScopeInput>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<ArtistHolderSortInput>>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListArtistHoldersV2Args = {
  addressTypes?: InputMaybe<Array<AddressType>>;
  after?: InputMaybe<Scalars['String']>;
  artistId: Scalars['Int'];
  first?: Scalars['Int'];
  hasItemType?: InputMaybe<ItemType>;
  hideArtistAndBurnWallets?: Scalars['Boolean'];
  includeCustodians?: Scalars['Boolean'];
  ownedAmount?: InputMaybe<RangeInput>;
  scope?: InputMaybe<ArtistHolderScopeInput>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<ArtistHolderSortInput>>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListArtistsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artistType?: InputMaybe<ArtistType>;
  collection?: InputMaybe<ArtistCollectionInput>;
  first?: Scalars['Int'];
  ids?: InputMaybe<Array<Scalars['Int']>>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<ArtistSortInput>>;
  withAsks?: InputMaybe<WithAsksInput>;
};

/** Query for the lending module */
export type QueryListAuctionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  first?: InputMaybe<Scalars['Int']>;
  sortBy?: InputMaybe<Array<AuctionSortInput>>;
  statuses?: InputMaybe<Array<AuctionStatus>>;
};

/** Query for the lending module */
export type QueryListAutoBidRulesArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  statuses?: InputMaybe<Array<AutoBidRuleStatus>>;
};

/** Query for the lending module */
export type QueryListBidsArgs = {
  after?: InputMaybe<Scalars['String']>;
  auctionId?: InputMaybe<Scalars['String']>;
  auctionStatuses?: InputMaybe<Array<AuctionStatus>>;
  bidders?: InputMaybe<Array<Scalars['String']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  first?: InputMaybe<Scalars['Int']>;
  onlyLatest?: Scalars['Boolean'];
  sortBy?: InputMaybe<Array<BidSortInput>>;
};

/** Query for the lending module */
export type QueryListBidsWithLoanArgs = {
  nftId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListBlendLiensArgs = {
  borrowers: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListCollectionFollowsArgs = {
  after?: InputMaybe<Scalars['String']>;
  feedId?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
  floorPrice?: InputMaybe<Interval>;
  marketCap?: InputMaybe<Interval>;
  sortBy?: InputMaybe<Array<CollectionFollowSortInput>>;
  volume?: InputMaybe<CollectionVolumeFilterInput>;
};

/** Query for the lending module */
export type QueryListCollectionHoldersArgs = {
  addressTypes?: InputMaybe<Array<AddressType>>;
  after?: InputMaybe<Scalars['String']>;
  behaviorTypes?: InputMaybe<Array<NftOwnerBehaviorType>>;
  first?: Scalars['Int'];
  ownedAmount?: InputMaybe<RangeInput>;
  searchTerm?: InputMaybe<Scalars['String']>;
  since?: InputMaybe<Scalars['DateTime']>;
  slug: Scalars['String'];
  sortBy?: InputMaybe<Array<CollectionHolderSortInput>>;
  traits?: InputMaybe<Array<Scalars['Int']>>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListCollectionListingsArgs = {
  firstPerCollection?: Scalars['Int'];
  slugs: Array<Scalars['String']>;
  withAsksConfig: NftWithAsksConfigInput;
};

/** Query for the lending module */
export type QueryListCollectionTraitFilterOptionsArgs = {
  collectionId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListCollectionTraitKeyOptionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  collectionId: Scalars['Int'];
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListCollectionTraitTypesArgs = {
  after?: InputMaybe<Scalars['String']>;
  collectionId?: InputMaybe<Scalars['Int']>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  sortBy?: InputMaybe<Array<TraitTypesSortInput>>;
  valueType?: InputMaybe<TraitValueType>;
};

/** Query for the lending module */
export type QueryListCollectionTraitValuesArgs = {
  after?: InputMaybe<Scalars['String']>;
  collectionId?: InputMaybe<Scalars['Int']>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  higherTraitOffersOnly?: Scalars['Boolean'];
  key?: InputMaybe<Array<Scalars['String']>>;
  market?: InputMaybe<TraitMarketFilter>;
  nftId?: InputMaybe<Scalars['Int']>;
  onlyEnums?: InputMaybe<Scalars['Boolean']>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<TraitValueSortInput>>;
  traitIds?: InputMaybe<Array<Scalars['Int']>>;
};

/** Query for the lending module */
export type QueryListCollectionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  excludeCollections?: InputMaybe<Array<Scalars['Int']>>;
  excludeGondiUserVault?: InputMaybe<Scalars['Boolean']>;
  first?: InputMaybe<Scalars['Int']>;
  floorMatchesSales?: Scalars['Boolean'];
  floorPrice?: InputMaybe<Interval>;
  forWallets?: InputMaybe<ForWalletsInput>;
  itemTypes?: InputMaybe<Array<ItemType>>;
  marketCap?: InputMaybe<Interval>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<CollectionSortInput>>;
  standards?: InputMaybe<Array<TokenStandardType>>;
  tags?: InputMaybe<Array<Scalars['String']>>;
  volume?: InputMaybe<CollectionVolumeFilterInput>;
  withAsks?: InputMaybe<WithAsksInput>;
  withListings?: InputMaybe<Scalars['Boolean']>;
  withLoans?: InputMaybe<Scalars['Boolean']>;
  wrappers?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryListCollectionsWithListingsArgs = {
  after?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  searchTerm?: InputMaybe<Scalars['String']>;
};

/** Query for the lending module */
export type QueryListCollectionsWithLoansArgs = {
  after?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  searchTerm?: InputMaybe<Scalars['String']>;
};

/** Query for the lending module */
export type QueryListCurrenciesArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListDealsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  ids?: InputMaybe<Array<Scalars['Int']>>;
  sortBy?: InputMaybe<Array<DealSortInput>>;
  statuses?: InputMaybe<Array<OrderStatusType>>;
  walletAddresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListDropMintsArgs = {
  after?: InputMaybe<Scalars['String']>;
  dropId: Scalars['Int'];
  first?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListDropsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artistId?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  statuses?: InputMaybe<Array<DropStatus>>;
};

/** Query for the lending module */
export type QueryListEditionFollowsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListEditionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  bidTiers?: InputMaybe<Array<EditionBidTier>>;
  collectionId?: InputMaybe<Scalars['Int']>;
  editions?: InputMaybe<Array<Scalars['Int']>>;
  first?: InputMaybe<Scalars['Int']>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<EditionSortInput>>;
};

/** Query for the lending module */
export type QueryListEditionsV2Args = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  bidTiers?: InputMaybe<Array<EditionBidTier>>;
  collectionId?: InputMaybe<Scalars['Int']>;
  editions?: InputMaybe<Array<Scalars['Int']>>;
  first?: InputMaybe<Scalars['Int']>;
  includeErc1155?: Scalars['Boolean'];
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<EditionSortInput>>;
};

/** Query for the lending module */
export type QueryListEventPointsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  eventTypes?: InputMaybe<Array<EventType>>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  priceUsd?: InputMaybe<Interval>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
  traits?: InputMaybe<Array<Scalars['Int']>>;
  users?: InputMaybe<Array<Scalars['Address']>>;
  usersSide?: EventSide;
};

/** Query for the lending module */
export type QueryListEventsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  eventTypes?: InputMaybe<Array<EventType>>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  priceUsd?: InputMaybe<Interval>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
  traits?: InputMaybe<Array<Scalars['Int']>>;
  users?: InputMaybe<Array<Scalars['Address']>>;
  usersSide?: EventSide;
};

/** Query for the lending module */
export type QueryListGalleriesArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  sortBy?: InputMaybe<Array<GallerySortInput>>;
};

/** Query for the lending module */
export type QueryListItemReferralRewardsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListListingsArgs = {
  after?: InputMaybe<Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  editionIds?: InputMaybe<Array<Scalars['Int']>>;
  excludeSlugs?: InputMaybe<Array<Scalars['String']>>;
  first?: InputMaybe<Scalars['Int']>;
  includeVaultsForCollections?: InputMaybe<VaultsFilter>;
  marketplaceNames?: InputMaybe<Array<MarketplaceEnum>>;
  searchTerm?: InputMaybe<Scalars['String']>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<LoanRequestsSortInput>;
  userFilter?: InputMaybe<UserFilter>;
  withLoans?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryListListingsForSaleArgs = {
  after?: InputMaybe<Scalars['String']>;
  collectionId?: InputMaybe<Scalars['Int']>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  first?: InputMaybe<Scalars['Int']>;
  forTaker?: InputMaybe<Scalars['Address']>;
  hidden?: InputMaybe<Scalars['Boolean']>;
  maker?: InputMaybe<Scalars['Address']>;
  nftId?: InputMaybe<Scalars['Int']>;
  sortBy?: InputMaybe<Array<OrderSortInput>>;
  statuses?: InputMaybe<Array<OrderStatusType>>;
};

/** Query for the lending module */
export type QueryListLoanActivitiesArgs = {
  after?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  loanId?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<LoanActivitySortInput>>;
  types?: InputMaybe<Array<LoanActivityType>>;
};

/** Query for the lending module */
export type QueryListLoanEventsArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  loanId?: InputMaybe<Scalars['String']>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  priceUsd?: InputMaybe<Interval>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<LoanEventSortInput>>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
  types?: InputMaybe<Array<LoanEventType>>;
};

/** Query for the lending module */
export type QueryListLoansArgs = {
  after?: InputMaybe<Scalars['String']>;
  aroundNftId?: InputMaybe<Scalars['Int']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  borrowerAddress?: InputMaybe<Scalars['String']>;
  borrowers?: InputMaybe<Array<Scalars['String']>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']>>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  excludeAddresses?: InputMaybe<Array<Scalars['Address']>>;
  excludeOwn?: InputMaybe<Scalars['Boolean']>;
  excludeSlugs?: InputMaybe<Array<Scalars['String']>>;
  first?: Scalars['Int'];
  hideEndLocked?: InputMaybe<Scalars['Boolean']>;
  hideLocked?: InputMaybe<Scalars['Boolean']>;
  includeVaultsForCollections?: InputMaybe<VaultsFilter>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  orderByStatuses?: InputMaybe<Scalars['Boolean']>;
  requestStatuses?: InputMaybe<Array<LoanRequestType>>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sluggedTokens?: InputMaybe<Array<SluggedTokenInput>>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<LoanSortInput>>;
  statuses?: InputMaybe<Array<LoanStatusType>>;
  terms?: InputMaybe<TermsFilter>;
  traits?: InputMaybe<Array<Scalars['Int']>>;
};

/** Query for the lending module */
export type QueryListNftDelegationsArgs = {
  after?: InputMaybe<Scalars['String']>;
  contractAddress?: InputMaybe<Scalars['Address']>;
  first?: Scalars['Int'];
  nftId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListNftFollowsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
  listed?: InputMaybe<Scalars['Boolean']>;
  sortBy?: InputMaybe<Array<NftFollowSortInput>>;
};

/** Query for the lending module */
export type QueryListNftOffersAndRenegotiationsArgs = {
  after?: InputMaybe<Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  first?: InputMaybe<Scalars['Int']>;
  hidden?: InputMaybe<Scalars['Boolean']>;
  isAddNewTranche?: InputMaybe<Scalars['Boolean']>;
  lenders?: InputMaybe<Array<Scalars['String']>>;
  loanId?: InputMaybe<Scalars['String']>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  onlyCollectionOffers?: Scalars['Boolean'];
  onlyExpiringSoon?: Scalars['Boolean'];
  onlyInactiveOrHidden?: Scalars['Boolean'];
  onlyInvalid?: Scalars['Boolean'];
  onlyShortOfFunds?: Scalars['Boolean'];
  onlySingleNftOffers?: Scalars['Boolean'];
  sortBy?: InputMaybe<OffersSortInput>;
  statuses?: InputMaybe<Array<OfferStatus>>;
  terms?: InputMaybe<TermsFilter>;
};

/** Query for the lending module */
export type QueryListNftStrategyDeploymentsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListNftsArgs = {
  after?: InputMaybe<Scalars['String']>;
  aroundNftId?: InputMaybe<Scalars['Int']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  burned?: InputMaybe<Scalars['Boolean']>;
  editionBidTiers?: InputMaybe<Array<EditionBidTier>>;
  editionIds?: InputMaybe<Array<Scalars['Int']>>;
  excludeSlugs?: InputMaybe<Array<Scalars['String']>>;
  first?: InputMaybe<Scalars['Int']>;
  flagged?: InputMaybe<Scalars['Boolean']>;
  followed?: InputMaybe<Scalars['Boolean']>;
  inactive?: InputMaybe<Scalars['Boolean']>;
  includeVaultsForCollections?: InputMaybe<VaultsFilter>;
  itemTypes?: InputMaybe<Array<ItemType>>;
  loansFilter?: InputMaybe<NftLoansFilterInput>;
  minTokenId?: InputMaybe<Scalars['BigInt']>;
  nftIds?: InputMaybe<Array<Scalars['Int']>>;
  ownersFilter?: InputMaybe<NftOwnersFilterInput>;
  searchFields?: InputMaybe<Array<NftSearchField>>;
  searchTerm?: InputMaybe<Scalars['String']>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<NftsSortInput>>;
  standards?: InputMaybe<Array<TokenStandardType>>;
  tags?: InputMaybe<Array<Scalars['String']>>;
  traitRanges?: InputMaybe<Array<TraitRangeOptionsInput>>;
  traits?: InputMaybe<Array<TraitKeyValueOptionsInput>>;
  valueRanges?: InputMaybe<NftValueRangesInput>;
  withAsksConfig?: InputMaybe<NftWithAsksConfigInput>;
  withBids?: InputMaybe<Scalars['Boolean']>;
  withListed?: InputMaybe<Scalars['Boolean']>;
  withWraps?: InputMaybe<Scalars['Boolean']>;
  withoutEmptyWraps?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryListNftsFromCollectionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  first?: InputMaybe<Scalars['Int']>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  onlyListed?: InputMaybe<Scalars['Boolean']>;
  searchTerm?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<NftSortInput>>;
  terms?: InputMaybe<NftTermsFilter>;
  traitRanges?: InputMaybe<Array<TraitRangeOptionsInput>>;
  traits?: InputMaybe<Array<TraitKeyValueOptionsInput>>;
};

/** Query for the lending module */
export type QueryListNotificationsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  notificationTypes?: InputMaybe<Array<NotificationType>>;
  onlyRead?: Scalars['Boolean'];
  onlyUnread?: Scalars['Boolean'];
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListOffersArgs = {
  after?: InputMaybe<Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  borrowerAddress?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']>>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  editionIds?: InputMaybe<Array<Scalars['Int']>>;
  excludeLenders?: InputMaybe<Array<Scalars['Address']>>;
  first?: InputMaybe<Scalars['Int']>;
  hidden?: InputMaybe<Scalars['Boolean']>;
  lenderAddress?: InputMaybe<Scalars['String']>;
  lenders?: InputMaybe<Array<Scalars['String']>>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  onlyCollectionOffers?: InputMaybe<Scalars['Boolean']>;
  onlySingleNftOffers?: InputMaybe<Scalars['Boolean']>;
  sluggedTokens?: InputMaybe<Array<SluggedTokenInput>>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<OffersSortInput>>;
  statuses?: InputMaybe<Array<OfferStatus>>;
  terms?: InputMaybe<TermsFilter>;
  worseOffers?: InputMaybe<Scalars['Boolean']>;
};

/** Query for the lending module */
export type QueryListOpenSeaListingResultsArgs = {
  ids?: InputMaybe<Array<Scalars['Int64']>>;
  orderIds?: InputMaybe<Array<Scalars['Int64']>>;
};

/** Query for the lending module */
export type QueryListOpenSeaListingTermsArgs = {
  collectionIds: Array<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListOrdersV2Args = {
  after?: InputMaybe<Scalars['String']>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  editionIds?: InputMaybe<Array<Scalars['Int']>>;
  excludeMaker?: InputMaybe<Array<Scalars['Address']>>;
  excludeTaker?: InputMaybe<Array<Scalars['Address']>>;
  exclusiveListings?: InputMaybe<Scalars['Boolean']>;
  exclusiveListingsTypes?: InputMaybe<Array<ExclusiveListingType>>;
  first?: InputMaybe<Scalars['Int']>;
  hidden?: InputMaybe<Scalars['Boolean']>;
  ids?: InputMaybe<Array<Scalars['Int']>>;
  idsInt64?: InputMaybe<Array<Scalars['Int64']>>;
  maker?: InputMaybe<Array<Scalars['Address']>>;
  marketplaceIds?: InputMaybe<Array<Scalars['String']>>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  matchMode?: OrderMatchMode;
  nfts?: InputMaybe<Array<OrderForNft>>;
  onlyInvalid?: InputMaybe<Scalars['Boolean']>;
  orderTypes?: InputMaybe<Array<CollectionOrderType>>;
  side?: InputMaybe<OrderSide>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<OrderSortInput>>;
  statuses?: InputMaybe<Array<OrderStatusType>>;
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
  terms?: InputMaybe<OrderTermsFilter>;
  traitIds?: InputMaybe<Array<Scalars['Int']>>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListPlatformFeesArgs = {
  blockchain: BlockchainEnum;
  collectionId: Scalars['Int'];
  marketplace?: InputMaybe<MarketPlaceType>;
  operation: PlatformFeeOperationType;
};

/** Query for the lending module */
export type QueryListPoolActivityArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
  poolAddress: Scalars['Address'];
  types?: InputMaybe<Array<PoolActivityType>>;
};

/** Query for the lending module */
export type QueryListPoolLoansArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
  poolAddress: Scalars['Address'];
  status?: PoolLoanStatus;
};

/** Query for the lending module */
export type QueryListPoolOfferTermsArgs = {
  after?: InputMaybe<Scalars['String']>;
  durationsSeconds?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  poolAddress: Scalars['Address'];
  traitIds?: InputMaybe<Array<Scalars['Int']>>;
};

/** Query for the lending module */
export type QueryListPopularSearchesArgs = {
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListProfilesArgs = {
  walletAddresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListRecentOpenSeaListingResultsArgs = {
  first?: Scalars['Int'];
  since?: InputMaybe<Scalars['DateTime']>;
  statuses?: InputMaybe<Array<OpenSeaListingStatus>>;
};

/** Query for the lending module */
export type QueryListRecipientWalletsArgs = {
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListRenegotiationsArgs = {
  after?: InputMaybe<Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  first?: InputMaybe<Scalars['Int']>;
  hidden?: InputMaybe<Scalars['Boolean']>;
  isAddNewTranche?: InputMaybe<Scalars['Boolean']>;
  loanId?: InputMaybe<Scalars['String']>;
  sortBy?: InputMaybe<Array<OffersSortInput>>;
  statuses?: InputMaybe<Array<OfferStatus>>;
  terms?: InputMaybe<RefinanceTermsFilter>;
};

/** Query for the lending module */
export type QueryListSaleAuctionsArgs = {
  after?: InputMaybe<Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  first?: InputMaybe<Scalars['Int']>;
  myBids?: Scalars['Boolean'];
  seller?: InputMaybe<Scalars['Address']>;
  sortBy?: InputMaybe<SaleAuctionSortField>;
  statuses?: InputMaybe<Array<SaleAuctionStatus>>;
};

/** Query for the lending module */
export type QueryListSalesArgs = {
  after?: InputMaybe<Scalars['String']>;
  artists?: InputMaybe<Array<Scalars['Int']>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  priceUsd?: InputMaybe<Interval>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<SalesSortInput>>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
  traits?: InputMaybe<Array<Scalars['Int']>>;
  users?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListSimilarCollectionsArgs = {
  collectionIds: Array<Scalars['Int']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListSimilarCollectorsArgs = {
  collectionIds: Array<Scalars['Int']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListSimilarCollectorsToArgs = {
  collectionIds: Array<Scalars['Int']>;
  first?: Scalars['Int'];
  wallets: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListSitemapNftsArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
};

/** Query for the lending module */
export type QueryListSourcesArgs = {
  after?: InputMaybe<Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']>>;
  currencyAddress?: InputMaybe<Scalars['Address']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  excludeAddresses?: InputMaybe<Array<Scalars['Address']>>;
  excludeSlugs?: InputMaybe<Array<Scalars['String']>>;
  first?: Scalars['Int'];
  hideEndLocked?: InputMaybe<Scalars['Boolean']>;
  hideLocked?: InputMaybe<Scalars['Boolean']>;
  includeLost?: InputMaybe<Scalars['Boolean']>;
  lenderAddress?: InputMaybe<Scalars['String']>;
  lenders?: InputMaybe<Array<Scalars['String']>>;
  loanPrincipal?: InputMaybe<Interval>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  sortBy?: InputMaybe<Array<SourceSortInput>>;
  statuses?: InputMaybe<Array<LoanStatusType>>;
  terms?: InputMaybe<TermsFilter>;
};

/** Query for the lending module */
export type QueryListTradeInMatchesArgs = {
  after?: InputMaybe<Scalars['String']>;
  first: Scalars['Int'];
  nftId?: InputMaybe<Scalars['Int']>;
  owners?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryListTradeInRequestsArgs = {
  after?: InputMaybe<Scalars['String']>;
  collectionId?: InputMaybe<Scalars['Int']>;
  first: Scalars['Int'];
  makers?: InputMaybe<Array<Scalars['Address']>>;
  statuses?: InputMaybe<Array<TradeInStatus>>;
};

/** Query for the lending module */
export type QueryListUsersArgs = {
  after?: InputMaybe<Scalars['String']>;
  first?: Scalars['Int'];
  walletAddresses: Array<Scalars['Address']>;
};

/** Query for the lending module */
export type QueryListWalletFlipCollectionsArgs = {
  addresses: Array<Scalars['Address']>;
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListWalletFlipsArgs = {
  addresses: Array<Scalars['Address']>;
  after?: InputMaybe<Scalars['String']>;
  collectionIds?: InputMaybe<Array<Scalars['Int']>>;
  first?: Scalars['Int'];
  fromTimestamp?: InputMaybe<Scalars['Int']>;
  sortBy?: InputMaybe<WalletFlipSortInput>;
  toTimestamp?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryListWalletFollowersArgs = {
  first?: Scalars['Int'];
  walletAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryListWalletFollowingArgs = {
  first?: Scalars['Int'];
  walletAddress: Scalars['Address'];
};

/** Query for the lending module */
export type QueryLoanDealsArgs = {
  collectionId?: InputMaybe<Scalars['Int']>;
  first?: Scalars['Int'];
  grouping?: LoanDealGrouping;
  ranking: LoanDealRanking;
};

/** Query for the lending module */
export type QueryMarketAnalyticsArgs = {
  collectionId?: InputMaybe<Scalars['Int']>;
  period: AnalyticsPeriod;
};

/** Query for the lending module */
export type QueryMostViewedGalleriesArgs = {
  first?: InputMaybe<Scalars['Int']>;
};

/** Query for the lending module */
export type QueryNeedsActionArgs = {
  first?: InputMaybe<Scalars['Int']>;
  walletAddresses?: InputMaybe<Array<Scalars['Address']>>;
};

/** Query for the lending module */
export type QueryNftGalleriesArgs = {
  nftId: Scalars['Int'];
};

/** Query for the lending module */
export type QueryPreviewAutoBidLadderArgs = {
  collectionId: Scalars['Int'];
  currencyAddress: Scalars['Address'];
  maxPrice: Scalars['BigInt'];
  minPrice: Scalars['BigInt'];
};

/** Query for the lending module */
export type QueryPreviewItemLoanOfferCompetitionArgs = {
  loanId?: InputMaybe<Scalars['String']>;
  offerInput: SingleNftOfferInput;
  replacementIds?: InputMaybe<Array<Scalars['String']>>;
};

/** Query for the lending module */
export type QueryPreviewNftSetConditionArgs = {
  collectionId: Scalars['Int'];
  condition: NftSetConditionInput;
};

/** Query for the lending module */
export type QueryPreviewRenegotiationCompetitionArgs = {
  renegotiationInput: RenegotiationOfferInput;
  replacementIds?: InputMaybe<Array<Scalars['String']>>;
};

/** Query for the lending module */
export type QueryTopTradeArgs = {
  period: CollectionVolumePeriod;
};

/** Query for the lending module */
export type QueryTradeInReachArgs = {
  input: TradeInTargetInput;
};

export type RangeInput = {
  max: Scalars['Int'];
  min: Scalars['Int'];
};

/** Profit a lender realized in one currency on one UTC day, in raw units of that currency: the interest and origination fee of the positions it left that day. `day` is the UTC midnight that opens the day, and `netProfit` is `profit` after the protocol fee. */
export type RealizedProfitDay = {
  __typename?: 'RealizedProfitDay';
  currencyAddress: Scalars['Address'];
  day: Scalars['DateTime'];
  netProfit: Scalars['BigInt'];
  profit: Scalars['BigInt'];
};

/** A wallet your account sent to, with the private name your account gave it, if any. The name is yours alone: nobody else reads it, and it never resolves as a recipient. */
export type RecipientWallet = {
  __typename?: 'RecipientWallet';
  name?: Maybe<Scalars['String']>;
  walletAddress: Scalars['Address'];
};

export type RefinanceTermsFilter = {
  aprBps?: InputMaybe<Interval>;
  duration?: InputMaybe<Interval>;
  ethProfitLeft?: InputMaybe<Interval>;
  fee?: InputMaybe<Interval>;
  /** Loans only: the loan's original principal over its NFT's highest bid, in basis points. A loan whose NFT has no bid has no LTV and is excluded whenever a bound is set. */
  ltvBps?: InputMaybe<Interval>;
  maxPrincipal?: InputMaybe<Interval>;
  netPrincipal?: InputMaybe<Interval>;
  principal?: InputMaybe<Interval>;
  profitLeft?: InputMaybe<Interval>;
  remainingTime?: InputMaybe<Interval>;
};

export type RelistOpenSeaListingsInput = {
  /** The caller's failed OpenSea listings by their id (OpenSeaListingResult.id), which names a listing published only on OpenSea too. With orderIds, 1 to 50 in all. The same ids on both calls. */
  ids?: Array<Scalars['Int64']>;
  /** The caller's GONDI asks whose OpenSea listing failed. With ids, 1 to 50 in all. The same ids on both calls. */
  orderIds?: Array<Scalars['Int64']>;
  /** The caller's signature of the typedData the call without it returned. */
  signature?: InputMaybe<Scalars['Signature']>;
};

export type RelistOpenSeaListingsResult = {
  __typename?: 'RelistOpenSeaListingsResult';
  /** One entry per order: PENDING once its newly signed listing waits to be posted to OpenSea, FAILED with the error when it could not be signed again. */
  openSeaListings: Array<OpenSeaListingResult>;
};

export type RelistOpenSeaListingsResultSignatureRequest =
  | RelistOpenSeaListingsResult
  | SignatureRequest;

/** A renegotiation when the loan terms change and the borrower accepted. The difference with refinance is that renegotiation does not mean better terms for the borrower, because of that the borrower needs to accept the renegotiation. Also the renegotiation can be made by the same previous lender.Renegotiation can be top ups. A top up is when someone adds more principal to the loan. */
export type Renegotiation = Event &
  Node & {
    __typename?: 'Renegotiation';
    aprBps: Scalars['BigInt'];
    availablePrincipalAmount: Scalars['BigInt'];
    createdDate?: Maybe<Scalars['DateTime']>;
    duration: Scalars['BigInt'];
    expirationTime: Scalars['BigInt'];
    fallbackOfferId?: Maybe<Scalars['String']>;
    feeAmount: Scalars['BigInt'];
    hidden?: Maybe<Scalars['Boolean']>;
    id: Scalars['String'];
    /** Whether the renegotiation was a top up. */
    isAddNewTranche: Scalars['Boolean'];
    lenderAddress?: Maybe<Scalars['Address']>;
    lenderName?: Maybe<Scalars['String']>;
    lenderProfilePictureUrl?: Maybe<Scalars['String']>;
    loan: Loan;
    loanAddress: Scalars['Address'];
    loanId: Scalars['BigInt'];
    loanReferenceId: Scalars['String'];
    nft: Nft;
    offerHash?: Maybe<Scalars['Hash']>;
    principalAmount: Scalars['BigInt'];
    /** Whether only the loan's borrower and the lender see it. */
    private: Scalars['Boolean'];
    renegotiationId: Scalars['BigInt'];
    repayment: Scalars['BigInt'];
    requiresLiquidation: Scalars['Boolean'];
    signature?: Maybe<Scalars['Signature']>;
    signerAddress?: Maybe<Scalars['Address']>;
    status: Scalars['String'];
    strictImprovement: Scalars['Boolean'];
    timestamp: Scalars['DateTime'];
  };

export type RenegotiationConnection = {
  __typename?: 'RenegotiationConnection';
  edges: Array<RenegotiationEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type RenegotiationEdge = {
  __typename?: 'RenegotiationEdge';
  cursor: Scalars['String'];
  node: Renegotiation;
};

export type RenegotiationOfferInput = {
  aprBps: Scalars['BigInt'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  feeAmount: Scalars['BigInt'];
  isAddNewTranche?: InputMaybe<Scalars['Boolean']>;
  lenderAddress: Scalars['Address'];
  loanId: Scalars['String'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signerAddress?: InputMaybe<Scalars['Address']>;
  strictImprovement?: InputMaybe<Scalars['Boolean']>;
  targetPrincipal?: InputMaybe<Array<Scalars['BigInt']>>;
  trancheIndex?: InputMaybe<Array<Scalars['BigInt']>>;
};

export type RenegotiationRequest = Node & {
  __typename?: 'RenegotiationRequest';
  createdDate: Scalars['DateTime'];
  desiredAprBps?: Maybe<Scalars['BigInt']>;
  desiredDuration?: Maybe<Scalars['BigInt']>;
  desiredPrincipalAmount?: Maybe<Scalars['BigInt']>;
  expirationDate: Scalars['DateTime'];
  id: Scalars['String'];
  loanId: Scalars['String'];
};

export type RenegotiationRequestedNotification = Node &
  Notification & {
    __typename?: 'RenegotiationRequestedNotification';
    aprBps?: Maybe<Scalars['BigInt']>;
    createdOn: Scalars['DateTime'];
    duration?: Maybe<Scalars['BigInt']>;
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    principalAmount?: Maybe<Scalars['BigInt']>;
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

/** A live listing reserved for the viewer to buy. */
export type ReservedListing = NeedsActionItem & {
  __typename?: 'ReservedListing';
  /** When the listing expires. */
  deadline: Scalars['DateTime'];
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  order: Order;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type Royalty = Node & {
  __typename?: 'Royalty';
  beneficiary: Scalars['Address'];
  id: Scalars['String'];
  percentage: Scalars['Float'];
  required: Scalars['Boolean'];
};

export type Sale = Activity &
  Event &
  Node & {
    __typename?: 'Sale';
    currencyAddress: Scalars['Address'];
    /** The transfers that moved the sold item from its buyer to where it settled within an hour of the sale, in the sale's transaction or later ones, in log order. Wraps and burns are left out, and the walk stops at the item's next sale or at loan escrow. Empty when the item stayed with the buyer; the last receiver is the wallet it settled in. */
    forwardTransfers: Array<Transfer>;
    id: Scalars['String'];
    /** The marketplace the sale is attributed to, as `MarketPlace.<Name>`. Gondi and OpenSea both settle on Seaport, so a Seaport fill reads `MarketPlace.Native` when the Gondi order book holds the filled order, when it settled through a Gondi contract (sell & repay, buy now pay later) or through the Gondi matching engine, and `MarketPlace.OpenSea` otherwise. */
    marketPlace: Scalars['String'];
    marketPlaceAddress?: Maybe<Scalars['Address']>;
    nft: Nft;
    order?: Maybe<Order>;
    orderId?: Maybe<Scalars['String']>;
    originatedFromAsk?: Maybe<Scalars['Boolean']>;
    price: Scalars['BigInt'];
    receiver: Scalars['Address'];
    receiverName?: Maybe<Scalars['String']>;
    receiverProfilePictureUrl?: Maybe<Scalars['String']>;
    sender: Scalars['Address'];
    senderName?: Maybe<Scalars['String']>;
    senderProfilePictureUrl?: Maybe<Scalars['String']>;
    /** Every NFT transfer of the sold item, or of its naked or wrapper counterpart, in the sale's transaction, in log order, including the sale's own movement. On a GONDI settlement these are the escrow movements behind the sale. */
    settlementTransfers: Array<Transfer>;
    /** @deprecated Deprecated field. */
    taker?: Maybe<Scalars['Address']>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
    /** The USDC price of one unit of the sale's currency at the sale's timestamp: the price times it is the sale's USD value then. Null when no rate is recorded for either currency at that time. */
    usdcPriceAtTimestamp?: Maybe<Scalars['Float']>;
    /** Whether the fill's transaction went through the Gondi app: its Seaport calldata ends with Gondi's tag, the first 4 bytes of keccak256('gondi.xyz') (0xe8feb17d). It can be true for an OpenSea order filled from the Gondi app, which `marketPlace` names OpenSea unless the fill settled through a Gondi contract. Null for sales indexed before the tag was read and for marketplaces other than Seaport. */
    viaGondi?: Maybe<Scalars['Boolean']>;
  };

/** A self-serve English auction of one NFT. The seller's signed listing and the bids are Seaport orders the matching engine settles when the clock runs out. */
export type SaleAuction = Node & {
  __typename?: 'SaleAuction';
  bidCount: Scalars['Int'];
  /** The ledger, newest first: every amount the auction displayed, typed by a bidder or placed for them by proxy. At most 200 per page; pass the last row's id as `beforeId` for the next, older page. */
  bids: Array<SaleAuctionBid>;
  createdDate: Scalars['DateTime'];
  currency: Currency;
  currencyAddress: Scalars['Address'];
  currentAmount?: Maybe<Scalars['BigInt']>;
  durationSeconds: Scalars['Int'];
  endTime?: Maybe<Scalars['DateTime']>;
  extensionCount: Scalars['Int'];
  feeBps: Scalars['Int'];
  hammerAmount?: Maybe<Scalars['BigInt']>;
  id: Scalars['String'];
  /** Whether the viewer is the seller. */
  isSeller: Scalars['Boolean'];
  kind: SaleAuctionKind;
  /** The viewer's active maximum, if they bid. */
  myMaxBid?: Maybe<SaleAuctionMaxBid>;
  /** The viewer's paddle on this auction, if they bid. */
  myPaddle?: Maybe<SaleAuctionPaddle>;
  /** The lowest amount a bid is accepted at now. */
  nextMinimumBid: Scalars['BigInt'];
  nft: Nft;
  nftId: Scalars['Int'];
  seller: Scalars['Address'];
  settlementTxHash?: Maybe<Scalars['Hash']>;
  startTime?: Maybe<Scalars['DateTime']>;
  startingPrice: Scalars['BigInt'];
  status: SaleAuctionStatus;
  /** The winner's address, once the auction settled. */
  winner?: Maybe<Scalars['Address']>;
  /** The winning paddle, once the auction settled. */
  winnerPaddle?: Maybe<SaleAuctionPaddle>;
  withRoyalties: Scalars['Boolean'];
};

/** A self-serve English auction of one NFT. The seller's signed listing and the bids are Seaport orders the matching engine settles when the clock runs out. */
export type SaleAuctionBidsArgs = {
  beforeId?: InputMaybe<Scalars['Int']>;
  first?: Scalars['Int'];
};

/** One displayed amount on an auction's ledger. The bidder's address is revealed once the auction settles; until then the paddle stands for them. */
export type SaleAuctionBid = Node & {
  __typename?: 'SaleAuctionBid';
  amount: Scalars['BigInt'];
  auctionId: Scalars['Int'];
  /** Null until the auction settled. */
  bidder?: Maybe<Scalars['Address']>;
  createdDate: Scalars['DateTime'];
  id: Scalars['String'];
  /** Whether the viewer's account placed it. */
  isMine: Scalars['Boolean'];
  isProxy: Scalars['Boolean'];
  paddle?: Maybe<SaleAuctionPaddle>;
};

/** What placing a bid changed. */
export type SaleAuctionBidResult = {
  __typename?: 'SaleAuctionBidResult';
  auction: SaleAuction;
  bids: Array<SaleAuctionBid>;
  maxBid: SaleAuctionMaxBid;
};

export type SaleAuctionBidResultSignatureRequest = SaleAuctionBidResult | SignatureRequest;

export type SaleAuctionConnection = {
  __typename?: 'SaleAuctionConnection';
  edges: Array<SaleAuctionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type SaleAuctionEdge = {
  __typename?: 'SaleAuctionEdge';
  cursor: Scalars['String'];
  node: SaleAuction;
};

export enum SaleAuctionKind {
  Sale = 'SALE',
  SellAndRepay = 'SELL_AND_REPAY',
}

/** A bidder's own silent maximum; never another bidder's. */
export type SaleAuctionMaxBid = Node & {
  __typename?: 'SaleAuctionMaxBid';
  createdDate: Scalars['DateTime'];
  id: Scalars['String'];
  maxAmount: Scalars['BigInt'];
  status: SaleAuctionMaxBidStatus;
};

export enum SaleAuctionMaxBidStatus {
  Active = 'ACTIVE',
  Invalid = 'INVALID',
  Superseded = 'SUPERSEDED',
  Won = 'WON',
}

/** The name a bidder shows as on one auction's ledger. */
export type SaleAuctionPaddle = Node & {
  __typename?: 'SaleAuctionPaddle';
  id: Scalars['String'];
  name: Scalars['String'];
  number: Scalars['Int'];
};

export type SaleAuctionSignatureRequest = SaleAuction | SignatureRequest;

/** How listSaleAuctions orders its page. */
export enum SaleAuctionSortField {
  EndingSoon = 'ENDING_SOON',
  HighestBid = 'HIGHEST_BID',
  Newest = 'NEWEST',
}

export enum SaleAuctionStatus {
  Cancelled = 'CANCELLED',
  Ended = 'ENDED',
  Expired = 'EXPIRED',
  Failed = 'FAILED',
  Live = 'LIVE',
  Open = 'OPEN',
  Settled = 'SETTLED',
  Settling = 'SETTLING',
}

export type SaleConnection = {
  __typename?: 'SaleConnection';
  edges: Array<SaleEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type SaleEdge = {
  __typename?: 'SaleEdge';
  cursor: Scalars['String'];
  node: Sale;
};

/** A single sale event used to build a collection sales history. */
export type SaleHistoryItem = {
  __typename?: 'SaleHistoryItem';
  /** Currency the sale was paid in. */
  currency: Currency;
  nftId: Scalars['Int'];
  timestamp: Scalars['DateTime'];
  /** Raw sale price in the sale's own currency. */
  value: Scalars['BigInt'];
};

export type SaleListingUpdate = {
  __typename?: 'SaleListingUpdate';
  changedAt: Scalars['DateTime'];
  collectionId: Scalars['Int'];
  nft?: Maybe<Nft>;
  nftId: Scalars['Int'];
};

/** Your order filled: as SELLER your listing sold, as BUYER your offer was accepted. Only the side whose order filled is notified, never the taker. */
export type SaleNotification = Node &
  Notification & {
    __typename?: 'SaleNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    /** What a sell-and-repay listing repaid of its loan out of the price, in the sale's currency. Null for any other sale. */
    loanRepaid?: Maybe<Scalars['BigInt']>;
    /** What reached the seller's wallet from a GONDI listing: the price less royalties, fees and any loan it repaid, in the sale's currency. Null for a buyer and for a listing on another marketplace. */
    netProceeds?: Maybe<Scalars['BigInt']>;
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    role: SaleNotificationRole;
    sale: Sale;
    user: User;
  };

export enum SaleNotificationRole {
  Buyer = 'BUYER',
  Seller = 'SELLER',
}

export enum SalesSortField {
  Price = 'PRICE',
  PriceUsd = 'PRICE_USD',
  Timestamp = 'TIMESTAMP',
}

export type SalesSortInput = {
  field: SalesSortField;
  order: Ordering;
};

export type SearchErc20Balance = {
  __typename?: 'SearchERC20Balance';
  address: Scalars['String'];
  amount: Scalars['BigInt'];
};

export type SellAndRepayOrder = Event &
  Node &
  Order & {
    __typename?: 'SellAndRepayOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    loan: MultiSourceLoan;
    loanDealOffer?: Maybe<Offer>;
    loanId: Scalars['String'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nft: Nft;
    nftId: Scalars['Int'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    repaymentCalldata: Scalars['Hex'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type SellAndRepayOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type SellAndRepayOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type SellAndRepayOrderSignatureRequestExtraSeaportData =
  | ExtraSeaportData
  | SellAndRepayOrder
  | SignatureRequest;

/** The trait condition a set bid was resolved from: the bid fills with any NFT the expression matches. */
export type SetBidCondition = {
  __typename?: 'SetBidCondition';
  /** The values of an OR trait bid, an any of traits of one key; empty for any other condition. */
  anyTraits: Array<Trait>;
  /** The condition in its stored form: {"all": [nodes]}, {"any": [nodes]}, {"not": node}, {"trait": traitId}, {"token": nftId} and {"collection": true} nodes. */
  expression: Scalars['JSON'];
  /** Every NFT the condition names by id, excluded ones included, in id order. */
  nfts: Array<Nft>;
  /** Every trait the condition names, excluded ones included, in id order. */
  traits: Array<Trait>;
};

export type SetBidOrder = Event &
  Node &
  Order & {
    __typename?: 'SetBidOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    collectionId: Scalars['Int'];
    /** The trait condition the set was resolved from when the bid was signed; null for a handpicked set. */
    condition?: Maybe<SetBidCondition>;
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    eligibleTokenCount: Scalars['Int'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    label?: Maybe<Scalars['String']>;
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    /** Up to 10 of the NFTs the set bid covers, in NFT id order. Stash bids list naked CryptoPunks only; a bid on one Punk previews exactly that Punk. */
    previewNfts: Array<Nft>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type SetBidOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type SetBidOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type SetOffer = Event &
  Node &
  Offer & {
    __typename?: 'SetOffer';
    aprBps: Scalars['BigInt'];
    availablePrincipalAmount: Scalars['BigInt'];
    borrowerAddress?: Maybe<Scalars['Address']>;
    borrowerName?: Maybe<Scalars['String']>;
    borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
    capacity: Scalars['BigInt'];
    collateralAddress?: Maybe<Scalars['Address']>;
    collection: Collection;
    collectionId?: Maybe<Scalars['Int']>;
    consumedCapacity: Scalars['BigInt'];
    contractAddress: Scalars['Address'];
    createdDate?: Maybe<Scalars['DateTime']>;
    currency: Currency;
    duration: Scalars['BigInt'];
    expirationTime: Scalars['BigInt'];
    fee: Scalars['BigInt'];
    hidden?: Maybe<Scalars['Boolean']>;
    id: Scalars['String'];
    lenderAddress?: Maybe<Scalars['Address']>;
    lenderAllowance?: Maybe<Scalars['BigInt']>;
    lenderAvailableBalance?: Maybe<Scalars['BigInt']>;
    lenderName?: Maybe<Scalars['String']>;
    lenderProfilePictureUrl?: Maybe<Scalars['String']>;
    lenderRefinanceDisabled: Scalars['Boolean'];
    maxPrincipal: Scalars['BigInt'];
    maxSeniorRepayment: Scalars['BigInt'];
    /**
     * Deprecated field: use maxSeniorRepayment instead.
     * @deprecated Use maxSeniorRepayment instead.
     */
    maxTrancheFloor: Scalars['BigInt'];
    netPrincipal: Scalars['BigInt'];
    nftId?: Maybe<Scalars['Int']>;
    offerHash?: Maybe<Scalars['Hash']>;
    offerId: Scalars['BigInt'];
    principalAddress: Scalars['Address'];
    principalAmount: Scalars['BigInt'];
    repayment: Scalars['BigInt'];
    requiresLiquidation?: Maybe<Scalars['Boolean']>;
    signature?: Maybe<Scalars['Signature']>;
    signerAddress?: Maybe<Scalars['Address']>;
    status: Scalars['String'];
    timestamp: Scalars['DateTime'];
    validators: Array<OfferValidator>;
  };

export type SignatureRequest = {
  __typename?: 'SignatureRequest';
  key: Scalars['String'];
  typedData: TypedData;
};

export type SignedRenegotiationOfferInput = {
  aprBps: Scalars['BigInt'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  feeAmount: Scalars['BigInt'];
  isAddNewTranche?: InputMaybe<Scalars['Boolean']>;
  lenderAddress: Scalars['Address'];
  loanId: Scalars['String'];
  offerHash: Scalars['Hash'];
  principalAmount: Scalars['BigInt'];
  /** Only the loan's borrower and the lender see the offer. Allowed only for a principal worth at least the private minimum in USD. */
  private?: Scalars['Boolean'];
  renegotiationId: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signature: Scalars['Signature'];
  signerAddress?: InputMaybe<Scalars['Address']>;
  strictImprovement?: InputMaybe<Scalars['Boolean']>;
  targetPrincipal?: InputMaybe<Array<Scalars['BigInt']>>;
  trancheIndex?: InputMaybe<Array<Scalars['BigInt']>>;
};

/** An account that holds some of the collections it was found by. */
export type SimilarCollector = {
  __typename?: 'SimilarCollector';
  name?: Maybe<Scalars['String']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** How many of the given collections (wrap families) it holds. */
  sharedCollectionCount: Scalars['Int'];
  /** The most valuable item it holds of each, highest first; at most five. */
  sharedNfts: Array<Nft>;
  /** The account's representative wallet; its profile is the row's. */
  walletAddress: Scalars['Address'];
};

export type SingleNftOffer = Event &
  Node &
  Offer & {
    __typename?: 'SingleNFTOffer';
    aprBps: Scalars['BigInt'];
    availablePrincipalAmount: Scalars['BigInt'];
    borrowerAddress?: Maybe<Scalars['Address']>;
    borrowerName?: Maybe<Scalars['String']>;
    borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
    capacity: Scalars['BigInt'];
    collateralAddress?: Maybe<Scalars['Address']>;
    collectionId?: Maybe<Scalars['Int']>;
    consumedCapacity: Scalars['BigInt'];
    contractAddress: Scalars['Address'];
    createdDate?: Maybe<Scalars['DateTime']>;
    currency: Currency;
    duration: Scalars['BigInt'];
    expirationTime: Scalars['BigInt'];
    fee: Scalars['BigInt'];
    hidden?: Maybe<Scalars['Boolean']>;
    id: Scalars['String'];
    lenderAddress?: Maybe<Scalars['Address']>;
    lenderAllowance?: Maybe<Scalars['BigInt']>;
    lenderAvailableBalance?: Maybe<Scalars['BigInt']>;
    lenderName?: Maybe<Scalars['String']>;
    lenderProfilePictureUrl?: Maybe<Scalars['String']>;
    lenderRefinanceDisabled: Scalars['Boolean'];
    maxPrincipal: Scalars['BigInt'];
    maxSeniorRepayment: Scalars['BigInt'];
    /**
     * Deprecated field: use maxSeniorRepayment instead.
     * @deprecated Use maxSeniorRepayment instead.
     */
    maxTrancheFloor: Scalars['BigInt'];
    netPrincipal: Scalars['BigInt'];
    nft: Nft;
    nftId?: Maybe<Scalars['Int']>;
    offerHash?: Maybe<Scalars['Hash']>;
    offerId: Scalars['BigInt'];
    principalAddress: Scalars['Address'];
    principalAmount: Scalars['BigInt'];
    repayment: Scalars['BigInt'];
    requiresLiquidation?: Maybe<Scalars['Boolean']>;
    signature?: Maybe<Scalars['Signature']>;
    signerAddress?: Maybe<Scalars['Address']>;
    statistics: OfferStatistics;
    status: Scalars['String'];
    timestamp: Scalars['DateTime'];
    validators: Array<OfferValidator>;
  };

export type SingleNftOfferCollectionOffer = CollectionOffer | SingleNftOffer;

export type SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiation =
  | CollectionOffer
  | Renegotiation
  | SetOffer
  | SingleNftOffer
  | TraitOffer;

export type SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiationConnection = {
  __typename?: 'SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnection';
  edges: Array<SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiationEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiationEdge = {
  __typename?: 'SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdge';
  cursor: Scalars['String'];
  node: SingleNftOfferCollectionOfferSetOfferTraitOfferRenegotiation;
};

export type SingleNftOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  nftId: Scalars['Int'];
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signerAddress?: InputMaybe<Scalars['Address']>;
};

export type SingleNftOrder = Event &
  Node &
  Order & {
    __typename?: 'SingleNFTOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    /** What a descending listing asks at `expiration`, its price falling linearly from `price` at `startTime`; null for a fixed price. */
    endPrice?: Maybe<Scalars['BigInt']>;
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    loanDealOffer?: Maybe<Offer>;
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nft: Nft;
    nftId: Scalars['Int'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type SingleNftOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type SingleNftOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type SingleNftOrderInput = {
  amount?: InputMaybe<Scalars['BigInt']>;
  /** A `BidBudget` of the caller to add this bid to. The bid is restricted to the budget zone, which stops its fills once the budget is used up. */
  budgetId?: InputMaybe<Scalars['Int64']>;
  contractAddress: Scalars['Address'];
  /** The maker's Seaport counter, which the order is built with. Optional: GONDI looks it up when it is missing. A signed order whose counter is not the maker's current one is rejected. */
  counter?: InputMaybe<Scalars['BigInt']>;
  currencyAddress: Scalars['Address'];
  /** Makes a listing's price fall linearly from `price` at `startTime` to this, below `price`, at `expirationTime`. Listings only, not stealth ones. */
  endPrice?: InputMaybe<Scalars['BigInt']>;
  expirationTime: Scalars['BigInt'];
  fees?: InputMaybe<Array<OrderFee>>;
  isAsk?: InputMaybe<Scalars['Boolean']>;
  /** Whether the ask's OpenSea listing also pays the creator fees the collection asks without OpenSea enforcing them (`OpenSeaListingTerms.optionalCreatorFees`). Only for an ask in a bulk order that lists on OpenSea. */
  openSeaPaysOptionalCreatorFees?: Scalars['Boolean'];
  /** The price of the ask's OpenSea listing when it differs from `price`, above it so the seller receives as much on OpenSea after its higher fees, or below it. Positive. Only in a bulk order that lists on OpenSea. */
  openSeaPrice?: InputMaybe<Scalars['BigInt']>;
  price?: InputMaybe<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
  tokenId: Scalars['BigInt'];
};

export type SingleNftOrderSignatureRequest = SignatureRequest | SingleNftOrder;

export type SingleNftSignedOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  nftId: Scalars['Int'];
  offerHash: Scalars['Hash'];
  offerId: Scalars['BigInt'];
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signature: Scalars['Signature'];
  signerAddress?: InputMaybe<Scalars['Address']>;
};

/** An NFT the www sitemap lists, by the collection slug and token id its page URL is built from. */
export type SitemapNft = {
  __typename?: 'SitemapNft';
  collectionSlug: Scalars['String'];
  tokenId: Scalars['BigInt'];
};

export type SitemapNftConnection = {
  __typename?: 'SitemapNftConnection';
  edges: Array<SitemapNftEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type SitemapNftEdge = {
  __typename?: 'SitemapNftEdge';
  cursor: Scalars['String'];
  node: SitemapNft;
};

export type SiweInput = {
  message: Scalars['String'];
  signature: Scalars['Signature'];
};

export type SluggedTokenInput = {
  slug: Scalars['String'];
  tokenId: Scalars['BigInt'];
};

/** This is the definition of a source. Sources are the lender/s of a loan. Take into account that the loan fields can change if renegotiation or refinance happens.If a renegotiation or refinance happens on a loan, the sources compromised turn into LostSource's. */
export type Source = Node & {
  __typename?: 'Source';
  accruedInterest: Scalars['BigInt'];
  aprBps: Scalars['BigInt'];
  borrowerEaprBps: Scalars['BigInt'];
  earnedInterest: Scalars['BigInt'];
  effectiveDuration: Scalars['BigInt'];
  endDate: Scalars['DateTime'];
  expectedInterestLeft: Scalars['BigInt'];
  id: Scalars['String'];
  lenderAddress: Scalars['String'];
  lenderEaprBps: Scalars['BigInt'];
  lenderName?: Maybe<Scalars['String']>;
  lenderProfilePictureUrl?: Maybe<Scalars['String']>;
  loan: MultiSourceLoan;
  loanId: Scalars['String'];
  loanIndex?: Maybe<Scalars['Int']>;
  loanReferenceId: Scalars['String'];
  netAccruedInterest: Scalars['BigInt'];
  netAprBps: Scalars['BigInt'];
  netEarnedInterest: Scalars['BigInt'];
  netExpectedInterestLeft: Scalars['BigInt'];
  netLenderEaprBps: Scalars['BigInt'];
  netOriginationFee: Scalars['BigInt'];
  netProfit: Scalars['BigInt'];
  netRepaidInterest: Scalars['BigInt'];
  originationFee: Scalars['BigInt'];
  principalAmount: Scalars['BigInt'];
  profit: Scalars['BigInt'];
  refinanceNetAprBps: Scalars['BigInt'];
  repaidInterest: Scalars['BigInt'];
  seniorPrincipalAmount?: Maybe<Scalars['BigInt']>;
  startTime: Scalars['DateTime'];
};

export type SourceHistory = Node & {
  __typename?: 'SourceHistory';
  accruedInterest: Scalars['BigInt'];
  aprBps: Scalars['BigInt'];
  id: Scalars['String'];
  lenderAddress: Scalars['String'];
  lenderName?: Maybe<Scalars['String']>;
  lenderProfilePictureUrl?: Maybe<Scalars['String']>;
  loanId: Scalars['String'];
  loanIndex?: Maybe<Scalars['Int']>;
  originationFee: Scalars['BigInt'];
  principalAmount: Scalars['BigInt'];
  seniorPrincipalAmount?: Maybe<Scalars['BigInt']>;
  startTime: Scalars['DateTime'];
};

export type SourceLostSource = LostSource | Source;

export type SourceLostSourceConnection = {
  __typename?: 'SourceLostSourceConnection';
  edges: Array<SourceLostSourceEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type SourceLostSourceEdge = {
  __typename?: 'SourceLostSourceEdge';
  cursor: Scalars['String'];
  node: SourceLostSource;
};

export enum SourceSortField {
  AccruedInterest = 'ACCRUED_INTEREST',
  AprBps = 'APR_BPS',
  DueDate = 'DUE_DATE',
  Duration = 'DURATION',
  EarnedInterest = 'EARNED_INTEREST',
  EndDate = 'END_DATE',
  OriginationFee = 'ORIGINATION_FEE',
  PrincipalAmount = 'PRINCIPAL_AMOUNT',
  RefinanceNetAprBps = 'REFINANCE_NET_APR_BPS',
  RepaidInterest = 'REPAID_INTEREST',
  StartTime = 'START_TIME',
}

export type SourceSortInput = {
  field: SourceSortField;
  order: Ordering;
};

export type SourceStatisticsFromCollection = {
  __typename?: 'SourceStatisticsFromCollection';
  collection: Collection;
  collectionId: Scalars['String'];
  stats: SourcesStatistics;
};

export type SourcesStatistics = {
  __typename?: 'SourcesStatistics';
  count: Scalars['Int'];
  earnedInterest: Scalars['BigInt'];
  expectedInterestLeft: Scalars['BigInt'];
  /** Yearly rate `earnedInterest` grows at: principal times APR, summed over the sources of open (`LOAN_INITIATED`) loans not yet past expiry; a loan past expiry stops accruing, and loans in any other status add nothing. Raw units of the currency. */
  interestAccrualPerYear: Scalars['BigInt'];
  netEarnedInterest: Scalars['BigInt'];
  netExpectedInterestLeft: Scalars['BigInt'];
  /** Yearly rate `netEarnedInterest` grows at: `interestAccrualPerYear` net of each source's protocol fee. Raw units of the currency. */
  netInterestAccrualPerYear: Scalars['BigInt'];
  netOriginationFee: Scalars['BigInt'];
  netProfit: Scalars['BigInt'];
  netRepaidInterest: Scalars['BigInt'];
  originationFee: Scalars['BigInt'];
  outstanding: Scalars['BigInt'];
  principal: Scalars['BigInt'];
  profit: Scalars['BigInt'];
  repaidInterest: Scalars['BigInt'];
  wavgAprBps: Scalars['BigInt'];
  wavgLenderEaprBps: Scalars['BigInt'];
  wavgNetAprBps: Scalars['BigInt'];
  wavgNetLenderEaprBps: Scalars['BigInt'];
};

export type StealthMaskedOrder = Event &
  Node &
  Order & {
    __typename?: 'StealthMaskedOrder';
    artist?: Maybe<Artist>;
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    collection?: Maybe<Collection>;
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    highestBidTrait?: Maybe<Trait>;
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    itemType?: Maybe<ItemType>;
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    revealedGroup?: Maybe<StealthRevealedGroup>;
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    updatedDate: Scalars['DateTime'];
  };

export type StealthMaskedOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type StealthMaskedOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type StealthRevealedGroup = {
  __typename?: 'StealthRevealedGroup';
  images: Array<Asset>;
  tier?: Maybe<Scalars['Int']>;
  totalCount: Scalars['Int'];
};

export type Subscription = {
  __typename?: 'Subscription';
  /** Stream new activity-feed events. Filters are optional and additive; unset or empty values mean the unfiltered stream. Most argument names match `listEvents` so clients can pass their existing query variables (`traits` and `currencyAddresses` are not supported yet). `artists`, `blockchains` and `priceUsd` keep what `listEvents` would list with them; the `priceUsd` bound is converted at the USDC rate of when the stream starts. `marketplaces` follows the marketplace shown in the activity feed: sales and orders use their stored marketplace, transfers match none, and GONDI lending and trade events match `NATIVE`. The `nfts` filter also matches collection-scoped events (collection loan offers and collection/trait bids) through the NFTs' collections; trait bids therefore match at collection granularity, not per trait. Set and trait loan offers match when their signed NFT set includes one of the NFTs. A `users` filter naming a wallet that is not the caller's own or confirmed linked wallet streams no loan offers, and ends at once when only loan offers were asked for. */
  activityUpdates: ActivityUpdate;
  /** Stream the changes to the OpenSea bids the bids table of `nftIds` lists (an NFT and its wrappers): their item bids, their collections' collection bids and the trait bids of their traits. At most one update a second per collection, holding every bid that changed since the last one, or `resync` when the client should reload its bids instead. Multiple-trait bids are not streamed yet. */
  bidUpdates: BidUpdates;
  /** Stream the mints of one artist drop as they are indexed: each update holds every mint since the last one, the mints a chain reorganisation took back, and the drop with its new minted supply and status. A drop the viewer may not open is not found. */
  dropMintUpdates: DropMintsUpdate;
  /** Stream statistics of the active loans in `currencyAddresses`: one snapshot on subscribe, then a fresh one whenever a loan in those currencies is created, changes or is removed. Amounts are summed in raw units, so pass currencies that share decimals (for example WETH and RWETH). */
  lendingMarketStatisticsUpdates: LendingMarketStatistics;
  /** Public native listings and bids being created, becoming unavailable, returning, being cancelled or being executed. Includes hides and unhides. A partial fill keeps the order available; use the order expiration for expiry. */
  nativeOrderUpdates: NativeOrderUpdate;
  saleListingUpdates: SaleListingUpdate;
};

export type SubscriptionActivityUpdatesArgs = {
  artists?: InputMaybe<Array<Scalars['Int']>>;
  blockchains?: InputMaybe<Array<BlockchainEnum>>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  eventTypes?: InputMaybe<Array<EventType>>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  nfts?: InputMaybe<Array<Scalars['Int']>>;
  offerCancellations?: InputMaybe<Scalars['Boolean']>;
  priceUsd?: InputMaybe<Interval>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
  users?: InputMaybe<Array<Scalars['Address']>>;
  usersSide?: EventSide;
};

export type SubscriptionBidUpdatesArgs = {
  nftIds: Array<Scalars['Int']>;
};

export type SubscriptionDropMintUpdatesArgs = {
  dropId: Scalars['Int'];
};

export type SubscriptionLendingMarketStatisticsUpdatesArgs = {
  currencyAddresses: Array<Scalars['Address']>;
};

export type SubscriptionNativeOrderUpdatesArgs = {
  change?: InputMaybe<NativeOrderChange>;
  collections?: InputMaybe<Array<Scalars['Int']>>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
};

export type SubscriptionSaleListingUpdatesArgs = {
  collections?: InputMaybe<Array<Scalars['Int']>>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  nftIds?: InputMaybe<Array<Scalars['Int']>>;
  slugs?: InputMaybe<Array<Scalars['String']>>;
};

export type SwapQuote = {
  __typename?: 'SwapQuote';
  feeBps: Scalars['Int'];
  rate: Scalars['Float'];
  slippageBps: Scalars['Int'];
};

/** A curated tag that groups items and collections across contracts. `label` is what a page shows; `slug` names it in filters. */
export type Tag = {
  __typename?: 'Tag';
  label: Scalars['String'];
  slug: Scalars['String'];
};

/** The Telegram chat the viewer's account gets its notifications in, through the account bot. */
export type TelegramConnection = {
  __typename?: 'TelegramConnection';
  /** When a wallet of the account linked the chat. */
  linkedOn: Scalars['DateTime'];
};

export type TermsFilter = {
  aprBps?: InputMaybe<Interval>;
  duration?: InputMaybe<Interval>;
  ethProfitLeft?: InputMaybe<Interval>;
  fee?: InputMaybe<Interval>;
  /** Loans only: the loan's original principal over its NFT's highest bid, in basis points. A loan whose NFT has no bid has no LTV and is excluded whenever a bound is set. */
  ltvBps?: InputMaybe<Interval>;
  maxPrincipal?: InputMaybe<Interval>;
  netPrincipal?: InputMaybe<Interval>;
  principal?: InputMaybe<Interval>;
  profitLeft?: InputMaybe<Interval>;
  remainingTime?: InputMaybe<Interval>;
};

export enum TokenStandardType {
  Cryptopunks = 'CRYPTOPUNKS',
  Erc721 = 'ERC721',
  Erc1155 = 'ERC1155',
  OldErc721 = 'OLD_ERC721',
}

/** Aggregate identity and tenure metrics over the sample of a collection's largest holders. */
export type TopHoldersInfo = {
  __typename?: 'TopHoldersInfo';
  anonymousHolders: Scalars['Int'];
  averageBluechipHoldings: Scalars['Float'];
  averageDaysHeld?: Maybe<Scalars['Float']>;
  averageDaysHeldPerItem?: Maybe<Scalars['Float']>;
  multiBluechipHolders: Scalars['Int'];
  sampleSize: Scalars['Int'];
};

export type TopLender = {
  __typename?: 'TopLender';
  defaultCount: Scalars['Int'];
  defaultRateBps?: Maybe<Scalars['BigInt']>;
  earnings?: Maybe<Scalars['BigInt']>;
  earningsUsd?: Maybe<Scalars['Float']>;
  name?: Maybe<Scalars['String']>;
  netEaprBps?: Maybe<Scalars['BigInt']>;
  originatedCount: Scalars['Int'];
  outstandingPrincipal?: Maybe<Scalars['BigInt']>;
  outstandingUsd?: Maybe<Scalars['Float']>;
  paidInterest?: Maybe<Scalars['BigInt']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  rank: Scalars['Int'];
  refinancedCount: Scalars['Int'];
  settledCount: Scalars['Int'];
  walletAddress: Scalars['Address'];
};

export type TopLenders = {
  __typename?: 'TopLenders';
  asOf: Scalars['DateTime'];
  endCursor?: Maybe<Scalars['String']>;
  excludedCount: Scalars['Int'];
  hasNextPage: Scalars['Boolean'];
  rows: Array<TopLender>;
  totalCount: Scalars['Int'];
  viewerRank?: Maybe<Scalars['Int']>;
};

/** The most valuable trade executed over a period: the larger of its two sides, each its ERC20 legs plus its NFTs at their collection's current floor. */
export type TopTrade = {
  __typename?: 'TopTrade';
  deal: Deal;
  /** The trade's value in ETH terms, at current rates and floors. */
  valueEth: Scalars['Float'];
};

export type TopUpRequest = Node & {
  __typename?: 'TopUpRequest';
  createdDate: Scalars['DateTime'];
  desiredAprBps?: Maybe<Scalars['BigInt']>;
  desiredTopUp?: Maybe<Scalars['BigInt']>;
  expirationDate: Scalars['DateTime'];
  id: Scalars['String'];
  loanId: Scalars['String'];
};

export type TopUpRequestedNotification = Node &
  Notification & {
    __typename?: 'TopUpRequestedNotification';
    aprBps?: Maybe<Scalars['BigInt']>;
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    loan: MultiSourceLoan;
    loanId: Scalars['String'];
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    topUp?: Maybe<Scalars['BigInt']>;
    user: User;
  };

/** A trade sent to the viewer, not answered yet, that expires within 24 hours. */
export type TradeAwaitingAnswer = NeedsActionItem & {
  __typename?: 'TradeAwaitingAnswer';
  /** When the trade expires. */
  deadline: Scalars['DateTime'];
  deal: Deal;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

/** One NFT an owner holds that an open trade-in request would take: the request wants it, does not exclude it, and the NFT can be traded. */
export type TradeInMatch = {
  __typename?: 'TradeInMatch';
  /** The request's id and the NFT's, as `<request id>:<nft id>`. */
  id: Scalars['String'];
  nft: Nft;
  request: TradeInRequest;
};

export type TradeInMatchConnection = {
  __typename?: 'TradeInMatchConnection';
  edges: Array<TradeInMatchEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TradeInMatchEdge = {
  __typename?: 'TradeInMatchEdge';
  cursor: Scalars['String'];
  node: TradeInMatch;
};

/** Who a trade-in request would reach, before it is sent. */
export type TradeInReach = {
  __typename?: 'TradeInReach';
  /** The wanted items someone other than the maker holds. */
  matchCount: Scalars['Int'];
  /** The wanted items whose owners the request notifies: what the maker gives (their items at their top offers plus their amount) is at least the item's top offer plus the amount its owner would add. */
  notifiedItemCount: Scalars['Int'];
  /** The distinct owners of those items. */
  walletCount: Scalars['Int'];
};

/** A trade-in request: the maker gives their NFTs plus `amount` for any one NFT of `collectionId` with `wantTraits`, or of `wantNfts`, never one of `excludedNftIds`, plus `wantAmount` from the owner who fills it. It is a Seaport order restricted to GONDI's signed zone, so a fill of it is a GONDI trade, and the filler pays GONDI's `fee` on top. */
export type TradeInRequest = {
  __typename?: 'TradeInRequest';
  amount: CurrencyAmount;
  collection: Collection;
  collectionId: Scalars['Int'];
  createdDate: Scalars['DateTime'];
  excludedNftIds: Array<Scalars['Int']>;
  expirationTime: Scalars['DateTime'];
  fee: CurrencyAmount;
  give: Array<Nft>;
  giveValue: CurrencyAmount;
  id: Scalars['String'];
  maker: Scalars['Address'];
  matchCount: Scalars['Int'];
  notifiedItemCount: Scalars['Int'];
  status: TradeInStatus;
  walletCount: Scalars['Int'];
  wantAmount?: Maybe<CurrencyAmount>;
  wantNfts: Array<Nft>;
  wantTraits: Array<TradeInTrait>;
};

export type TradeInRequestConnection = {
  __typename?: 'TradeInRequestConnection';
  edges: Array<TradeInRequestEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TradeInRequestEdge = {
  __typename?: 'TradeInRequestEdge';
  cursor: Scalars['String'];
  node: TradeInRequest;
};

/** A trade-in request: the maker's NFTs plus `amount` for any one NFT of the collection with `wantTraits`, or of `wantNftIds`, plus `wantAmount` from the owner who fills it. Published in two calls, as `publishDealOrder`: the first returns the order to sign; the second sends the same input with `signature`, and with `fee` set to the fee the signed order carries (its last consideration item). */
export type TradeInRequestInput = {
  amount: Scalars['Float'];
  collectionId: Scalars['Int'];
  currencyAddress: Scalars['Address'];
  excludedNftIds?: Array<Scalars['Int']>;
  expirationTime: Scalars['DateTime'];
  fee?: InputMaybe<Scalars['BigInt']>;
  giveNftIds: Array<Scalars['Int']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  wantAmount?: Scalars['Float'];
  wantNftIds?: Array<Scalars['Int']>;
  wantTraits?: Array<TraitKeyValueOptionsInput>;
};

/** An open trade-in request wants an NFT you hold, and what it gives beats the NFT's top offer plus what it asks you to add. One per request: `match` names the one of your NFTs it beats by the most, and listTradeInMatches lists every one it would take. */
export type TradeInRequestNotification = Node &
  Notification & {
    __typename?: 'TradeInRequestNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    match: TradeInMatch;
    notificationType: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type TradeInRequestSignatureRequest = SignatureRequest | TradeInRequest;

/** Where a trade-in stands. */
export enum TradeInStatus {
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Filled = 'FILLED',
  Inactive = 'INACTIVE',
  Open = 'OPEN',
}

/** What a trade-in request takes and gives, to count who it reaches before it is sent. */
export type TradeInTargetInput = {
  amount: Scalars['Float'];
  collectionId: Scalars['Int'];
  excludedNftIds?: Array<Scalars['Int']>;
  giveNftIds?: Array<Scalars['Int']>;
  wantAmount?: Scalars['Float'];
  wantNftIds?: Array<Scalars['Int']>;
  wantTraits?: Array<TraitKeyValueOptionsInput>;
};

/** A trait a trade-in wants, and the values it takes. */
export type TradeInTrait = {
  __typename?: 'TradeInTrait';
  key: Scalars['String'];
  values: Array<Scalars['String']>;
};

export type Trait = Node & {
  __typename?: 'Trait';
  collectionId: Scalars['String'];
  id: Scalars['String'];
  /** Whether GONDI computed the trait instead of reading it from the metadata: the `None` of a type the NFT lacks, or its `Trait count`. */
  isDerived: Scalars['Boolean'];
  /** Whether the trait is a filter and a count only, with no price and no trait bid: a punk's skin tone, or an ape's unclaimed Mudwater packs, which its holder can claim on chain at any moment. */
  isFilterOnly: Scalars['Boolean'];
  isSynthetic: Scalars['Boolean'];
  key: Scalars['String'];
  sampleAsset?: Maybe<Asset>;
  statistics: TraitStatistics;
  traitType?: Maybe<TraitType>;
  type: Scalars['String'];
  value: Scalars['String'];
};

export type TraitStatisticsArgs = {
  market?: InputMaybe<TraitMarketFilter>;
};

export type TraitFilterOption = {
  __typename?: 'TraitFilterOption';
  traitKeyValues: Array<TraitKeyValueOptions>;
};

export type TraitKeyOption = {
  __typename?: 'TraitKeyOption';
  count: Scalars['Int'];
  key: Scalars['String'];
  type: TraitKeyOptionType;
};

export type TraitKeyOptionConnection = {
  __typename?: 'TraitKeyOptionConnection';
  edges: Array<TraitKeyOptionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TraitKeyOptionEdge = {
  __typename?: 'TraitKeyOptionEdge';
  cursor: Scalars['String'];
  node: TraitKeyOption;
};

export enum TraitKeyOptionType {
  Range = 'RANGE',
  SingleValue = 'SINGLE_VALUE',
}

export type TraitKeyValueOptions = {
  __typename?: 'TraitKeyValueOptions';
  key: Scalars['String'];
  values: Array<TraitValueOptions>;
};

export type TraitKeyValueOptionsInput = {
  key: Scalars['String'];
  values: Array<Scalars['String']>;
};

export type TraitMarketFilter = {
  currencyAddresses?: InputMaybe<Array<Scalars['Address']>>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
  showLowOffers?: Scalars['Boolean'];
};

export type TraitOffer = Event &
  Node &
  Offer & {
    __typename?: 'TraitOffer';
    aprBps: Scalars['BigInt'];
    availablePrincipalAmount: Scalars['BigInt'];
    borrowerAddress?: Maybe<Scalars['Address']>;
    borrowerName?: Maybe<Scalars['String']>;
    borrowerProfilePictureUrl?: Maybe<Scalars['String']>;
    capacity: Scalars['BigInt'];
    collateralAddress?: Maybe<Scalars['Address']>;
    collection: Collection;
    collectionId?: Maybe<Scalars['Int']>;
    consumedCapacity: Scalars['BigInt'];
    contractAddress: Scalars['Address'];
    createdDate?: Maybe<Scalars['DateTime']>;
    currency: Currency;
    duration: Scalars['BigInt'];
    expirationTime: Scalars['BigInt'];
    fee: Scalars['BigInt'];
    hidden?: Maybe<Scalars['Boolean']>;
    id: Scalars['String'];
    lenderAddress?: Maybe<Scalars['Address']>;
    lenderAllowance?: Maybe<Scalars['BigInt']>;
    lenderAvailableBalance?: Maybe<Scalars['BigInt']>;
    lenderName?: Maybe<Scalars['String']>;
    lenderProfilePictureUrl?: Maybe<Scalars['String']>;
    lenderRefinanceDisabled: Scalars['Boolean'];
    maxPrincipal: Scalars['BigInt'];
    maxSeniorRepayment: Scalars['BigInt'];
    /**
     * Deprecated field: use maxSeniorRepayment instead.
     * @deprecated Use maxSeniorRepayment instead.
     */
    maxTrancheFloor: Scalars['BigInt'];
    netPrincipal: Scalars['BigInt'];
    nftId?: Maybe<Scalars['Int']>;
    offerHash?: Maybe<Scalars['Hash']>;
    offerId: Scalars['BigInt'];
    principalAddress: Scalars['Address'];
    principalAmount: Scalars['BigInt'];
    repayment: Scalars['BigInt'];
    requiresLiquidation?: Maybe<Scalars['Boolean']>;
    signature?: Maybe<Scalars['Signature']>;
    signerAddress?: Maybe<Scalars['Address']>;
    status: Scalars['String'];
    timestamp: Scalars['DateTime'];
    traits: Array<Trait>;
    validators: Array<OfferValidator>;
  };

export type TraitOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signerAddress?: InputMaybe<Scalars['Address']>;
  traitIds: Array<Scalars['Int']>;
};

export type TraitOrder = Event &
  Node &
  Order & {
    __typename?: 'TraitOrder';
    /** Whether `cancelTradeOrders` can cancel this order without a transaction: a native bid restricted to our signed zone, placed at least 5 minutes ago. */
    cancelsOffChain: Scalars['Boolean'];
    collection: Collection;
    collectionId: Scalars['Int'];
    createdDate: Scalars['DateTime'];
    currency: Currency;
    currencyAddress: Scalars['Address'];
    /** Edition this trait order targets, when the trait_id is the synthetic trait of an edition. Null for ordinary trait orders. */
    edition?: Maybe<Edition>;
    evmOrder?: Maybe<Scalars['JSON']>;
    executions: Scalars['Int'];
    expiration: Scalars['DateTime'];
    feeMetadata?: Maybe<OrderFeeMetadata>;
    fees: Scalars['BigInt'];
    hidden: Scalars['Boolean'];
    id: Scalars['String'];
    isAsk: Scalars['Boolean'];
    isPrivate: Scalars['Boolean'];
    maker: Scalars['Address'];
    makerName?: Maybe<Scalars['String']>;
    makerProfilePictureUrl?: Maybe<Scalars['String']>;
    marketPlace: Scalars['String'];
    marketPlaceAddress: Scalars['Address'];
    maxExecutions: Scalars['Int'];
    netAmount: Scalars['BigInt'];
    nonce: Scalars['BigInt'];
    orderType: Scalars['String'];
    originalId: Scalars['Hash'];
    platformFees: Array<PlatformFee>;
    price: Scalars['BigInt'];
    signature: Scalars['Signature'];
    startTime: Scalars['DateTime'];
    status: Scalars['String'];
    stealth: Scalars['Boolean'];
    /**
     * A bid's net amount; null for an ask.
     * @deprecated Bids rank on their raw net amount; read netAmount instead.
     */
    steppedNetAmount?: Maybe<Scalars['BigInt']>;
    /**
     * A bid's price; null for an ask.
     * @deprecated Bids rank on their raw price; read price instead.
     */
    steppedPrice?: Maybe<Scalars['BigInt']>;
    taker: Scalars['Address'];
    takerName?: Maybe<Scalars['String']>;
    takerProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    trait: Trait;
    traitId: Scalars['Int'];
    updatedDate: Scalars['DateTime'];
  };

export type TraitOrderEvmOrderArgs = {
  integerStrings?: Scalars['Boolean'];
};

export type TraitOrderPlatformFeesArgs = {
  operation: PlatformFeeOperationType;
};

export type TraitOrderInput = {
  amount?: InputMaybe<Scalars['BigInt']>;
  /** A `BidBudget` of the caller to add this bid to. The bid is restricted to the budget zone, which stops its fills once the budget is used up. */
  budgetId?: InputMaybe<Scalars['Int64']>;
  /** The maker's Seaport counter, which the order is built with. Optional: GONDI looks it up when it is missing. A signed order whose counter is not the maker's current one is rejected. */
  counter?: InputMaybe<Scalars['BigInt']>;
  currencyAddress: Scalars['Address'];
  expirationTime: Scalars['BigInt'];
  fees?: InputMaybe<Array<OrderFee>>;
  isAsk?: InputMaybe<Scalars['Boolean']>;
  maxExecutions?: InputMaybe<Scalars['BigInt']>;
  price?: InputMaybe<Scalars['BigInt']>;
  signature?: InputMaybe<Scalars['Signature']>;
  startTime: Scalars['BigInt'];
  stealth?: InputMaybe<Scalars['Boolean']>;
  taker?: InputMaybe<Scalars['Address']>;
  traitIds: Array<Scalars['Int']>;
};

export type TraitOrderSignatureRequest = MultipleTraitOrder | SignatureRequest | TraitOrder;

export type TraitRangeOptionsInput = {
  key: Scalars['String'];
  range: RangeInput;
};

export type TraitSignedOfferInput = {
  aprBps: Scalars['BigInt'];
  borrowerAddress: Scalars['Address'];
  capacity: Scalars['BigInt'];
  contractAddress: Scalars['Address'];
  duration: Scalars['BigInt'];
  expirationTime: Scalars['BigInt'];
  fee: Scalars['BigInt'];
  lenderAddress: Scalars['Address'];
  lenderRefinanceDisabled?: Scalars['Boolean'];
  maxSeniorRepayment?: InputMaybe<Scalars['BigInt']>;
  maxTrancheFloor?: InputMaybe<Scalars['BigInt']>;
  offerHash: Scalars['Hash'];
  offerId: Scalars['BigInt'];
  offerValidators: Array<OfferValidatorInput>;
  principalAddress: Scalars['Address'];
  principalAmount: Scalars['BigInt'];
  requiresLiquidation?: InputMaybe<Scalars['Boolean']>;
  signature: Scalars['Signature'];
  signerAddress?: InputMaybe<Scalars['Address']>;
  traitIds: Array<Scalars['Int']>;
};

export type TraitStatistics = {
  __typename?: 'TraitStatistics';
  floorPrice?: Maybe<CurrencyAmount>;
  higherItemOfferCount: Scalars['Int'];
  highestBid?: Maybe<Order>;
  lastSale?: Maybe<Sale>;
  rarity: Scalars['Int'];
  topItemOffer?: Maybe<Order>;
  topItemOfferUsd?: Maybe<Scalars['Float']>;
  topOffer?: Maybe<Order>;
  topOfferUsd?: Maybe<Scalars['Float']>;
};

export type TraitType = Node & {
  __typename?: 'TraitType';
  collectionId: Scalars['Int'];
  count: Scalars['Int'];
  id: Scalars['String'];
  /** Whether every value of the type is filter-only (`isFilterOnly` of a trait), so a trait bid has nothing to pick in it. */
  isFilterOnly: Scalars['Boolean'];
  isSynthetic: Scalars['Boolean'];
  /** How many items of the collection carry the type: the sum of its values' `rarity`, 0 when no item holds any of them. An item holding several values of one type, as a SuperRare piece holds several `tag`s, counts once per value, so such a type reads more than its items. Derived and synthetic values count like any other. */
  itemCount: Scalars['Int'];
  key: Scalars['String'];
  max?: Maybe<Scalars['Float']>;
  min?: Maybe<Scalars['Float']>;
  valueType: Scalars['String'];
};

export type TraitTypeConnection = {
  __typename?: 'TraitTypeConnection';
  edges: Array<TraitTypeEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TraitTypeEdge = {
  __typename?: 'TraitTypeEdge';
  cursor: Scalars['String'];
  node: TraitType;
};

/** What a collection's trait types are ordered by: their key, or how many items carry them (`itemCount`). Ties break on the key, then the collection. */
export enum TraitTypesSortField {
  ItemCount = 'ITEM_COUNT',
  Key = 'KEY',
}

export type TraitTypesSortInput = {
  field: TraitTypesSortField;
  order: Ordering;
};

export type TraitValue = Node & {
  __typename?: 'TraitValue';
  collectionId: Scalars['Int'];
  id: Scalars['String'];
  /** Whether single-trait bids on the value earn in the liquidity program. */
  inLiquidityProgram: Scalars['Boolean'];
  /** Whether GONDI computed the value instead of reading it from the metadata: the `None` of a type an NFT lacks, or its `Trait count`. */
  isDerived: Scalars['Boolean'];
  /** Whether the value is a filter and a count only, with no price and no trait bid: a punk's skin tone, or an ape's unclaimed Mudwater packs, which its holder can claim on chain at any moment. */
  isFilterOnly: Scalars['Boolean'];
  isSynthetic: Scalars['Boolean'];
  key: Scalars['String'];
  rarity: Scalars['Int'];
  sampleAsset?: Maybe<Asset>;
  sampleAssetId?: Maybe<Scalars['Int']>;
  statistics: TraitStatistics;
  value: Scalars['String'];
};

export type TraitValueStatisticsArgs = {
  market?: InputMaybe<TraitMarketFilter>;
};

export type TraitValueConnection = {
  __typename?: 'TraitValueConnection';
  edges: Array<TraitValueEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TraitValueEdge = {
  __typename?: 'TraitValueEdge';
  cursor: Scalars['String'];
  node: TraitValue;
};

export type TraitValueOptions = {
  __typename?: 'TraitValueOptions';
  rarity: Scalars['Int'];
  value: Scalars['String'];
};

export enum TraitValueSortField {
  /** By trait type, then value: a type's derived values first, then its numeric values by number (2 before 10), then the rest in text order (the reverse when descending). */
  Alphabetical = 'ALPHABETICAL',
  Floor = 'FLOOR',
  LastSale = 'LAST_SALE',
  Rarity = 'RARITY',
  TopOffer = 'TOP_OFFER',
  /** By trait type, a type's blank value after its named ones (before them when descending). Follow it with another field to order the values inside each type. */
  Type = 'TYPE',
}

export type TraitValueSortInput = {
  field: TraitValueSortField;
  order: Ordering;
};

export enum TraitValueType {
  Enum = 'ENUM',
  Range = 'RANGE',
}

export type Transfer = Activity &
  Event &
  Node & {
    __typename?: 'Transfer';
    amount: Scalars['BigInt'];
    id: Scalars['String'];
    nft: Nft;
    receiver: Scalars['Address'];
    receiverName?: Maybe<Scalars['String']>;
    receiverProfilePictureUrl?: Maybe<Scalars['String']>;
    sender: Scalars['Address'];
    senderName?: Maybe<Scalars['String']>;
    senderProfilePictureUrl?: Maybe<Scalars['String']>;
    timestamp: Scalars['DateTime'];
    txHash: Scalars['Hash'];
  };

export type TypedData = {
  __typename?: 'TypedData';
  domain: Scalars['JSON'];
  message: Scalars['JSON'];
  primaryType: Scalars['String'];
  types: Scalars['JSON'];
};

/** A loan offer of the viewer's that is not live because its lender has no allowance left for the offer's loan contract in the offer's currency: approving the contract again puts it back. */
export type UnderfundedOffer = NeedsActionItem & {
  __typename?: 'UnderfundedOffer';
  /** When the offer expires. */
  deadline: Scalars['DateTime'];
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  offer: Offer;
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
};

export type UnderfundedOfferNotification = Node &
  Notification & {
    __typename?: 'UnderfundedOfferNotification';
    createdOn: Scalars['DateTime'];
    id: Scalars['String'];
    notificationType: Scalars['String'];
    offer: Offer;
    offerId: Scalars['String'];
    readOn?: Maybe<Scalars['DateTime']>;
    user: User;
  };

export type User = Node & {
  __typename?: 'User';
  about?: Maybe<Scalars['String']>;
  activeLoansAsBorrowerCount: Scalars['Int'];
  activeLoansAsLenderCount: Scalars['Int'];
  /** @deprecated DEPRECATED */
  blockchain: Scalars['String'];
  createdDate: Scalars['DateTime'];
  ensName?: Maybe<Scalars['String']>;
  heldNftsCount: Scalars['Int'];
  id: Scalars['String'];
  intercomUserJwt?: Maybe<Scalars['String']>;
  linkedWallets: Array<LinkedWallets>;
  mail?: Maybe<Scalars['String']>;
  mailValidationCodeExpiration?: Maybe<Scalars['DateTime']>;
  mailValidationDate?: Maybe<Scalars['DateTime']>;
  mainMail?: Maybe<Scalars['String']>;
  /** @deprecated DEPRECATED */
  originalProfilePicture?: Maybe<Scalars['String']>;
  profilePictureId?: Maybe<Scalars['Int']>;
  profilePictureUrl?: Maybe<Scalars['String']>;
  /** @deprecated DEPRECATED */
  size64ProfilePicture?: Maybe<Scalars['String']>;
  /** @deprecated DEPRECATED */
  size128ProfilePicture?: Maybe<Scalars['String']>;
  /** @deprecated DEPRECATED */
  size256ProfilePicture?: Maybe<Scalars['String']>;
  /** @deprecated DEPRECATED */
  size512ProfilePicture?: Maybe<Scalars['String']>;
  twitterHandle?: Maybe<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  url?: Maybe<Scalars['String']>;
  usedProduct: Scalars['Boolean'];
  username?: Maybe<Scalars['String']>;
  usernameSuggestions: Array<Scalars['String']>;
  walletAddress: Scalars['Address'];
  watchNotificationsEnabled: Scalars['Boolean'];
};

export type UserConnection = {
  __typename?: 'UserConnection';
  edges: Array<UserEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type UserEdge = {
  __typename?: 'UserEdge';
  cursor: Scalars['String'];
  node: User;
};

export type UserFilter = {
  onlyOrExclude: Scalars['Boolean'];
  userId: Scalars['Int'];
};

/** The term that decided an NFT's estimated value. */
export enum ValuationBasis {
  ArtistSales = 'ARTIST_SALES',
  EditionSales = 'EDITION_SALES',
  FloorBidBlend = 'FLOOR_BID_BLEND',
  ItemBid = 'ITEM_BID',
  LastSale = 'LAST_SALE',
  Listing = 'LISTING',
  Loan = 'LOAN',
  SaleHistory = 'SALE_HISTORY',
  TraitFloor = 'TRAIT_FLOOR',
  VaultContents = 'VAULT_CONTENTS',
}

export enum VaultsFilter {
  Exclude = 'EXCLUDE',
  Include = 'INCLUDE',
  IncludeSingleCollection = 'INCLUDE_SINGLE_COLLECTION',
}

export type WalletActivityDay = {
  __typename?: 'WalletActivityDay';
  borrows: Scalars['Int'];
  day: Scalars['Date'];
  lends: Scalars['Int'];
  purchases: Scalars['Int'];
  sales: Scalars['Int'];
};

export type WalletBuyOfferStanding = {
  __typename?: 'WalletBuyOfferStanding';
  currencyAddress: Scalars['Address'];
  expiringSoon: Scalars['Boolean'];
  maker: Scalars['Address'];
  marketPlaceAddress: Scalars['Address'];
  orderId: Scalars['Int64'];
  price: Scalars['BigInt'];
  /** Whether the offer leads its item, trait or collection or is outbid there. A multiple-trait or set bid is only ever outbid, by another wallet's collection bid that nets the seller more, and null otherwise. Null when the target has no best bid to compare against. */
  standing?: Maybe<BuyOfferStanding>;
};

export type WalletBuyOffersCommitted = {
  __typename?: 'WalletBuyOffersCommitted';
  amount: Scalars['BigInt'];
  currencyAddress: Scalars['Address'];
  offerCount: Scalars['Int'];
};

export type WalletBuyOffersSummary = {
  __typename?: 'WalletBuyOffersSummary';
  activeCount: Scalars['Int'];
  committed: Array<WalletBuyOffersCommitted>;
  expiringSoonCount: Scalars['Int'];
  offers: Array<WalletBuyOfferStanding>;
  outbidCount: Scalars['Int'];
  topCount: Scalars['Int'];
  /** Whether the wallets have more than 500 live offers. The summary then covers the ones that expire soonest. */
  truncated: Scalars['Boolean'];
};

/** An item the wallets bought and later sold: the purchase, the sale, and what the flip made in ETH. */
export type WalletFlip = {
  __typename?: 'WalletFlip';
  /** The purchase price in ETH at its time's rate; null without one. */
  costEth?: Maybe<Scalars['Float']>;
  /** Whether proceedsEth is net of the fees of the order it filled. */
  netOfFees: Scalars['Boolean'];
  /** What the seller received in ETH at the sale's rate: the price less the fees of the order it filled, or the price when netOfFees is false. */
  proceedsEth?: Maybe<Scalars['Float']>;
  /** proceedsEth less costEth; null when either is. */
  profitEth?: Maybe<Scalars['Float']>;
  /** The sale that brought the item to the wallets. */
  purchase: Sale;
  /** The sale in which the wallets sold the item. */
  sale: Sale;
};

/** The wallets' flips (see listWalletFlips) of one collection: how many, how many made money, and what they made in ETH. */
export type WalletFlipCollection = {
  __typename?: 'WalletFlipCollection';
  /** The collection of the flipped items. */
  collection: Collection;
  flipCount: Scalars['Int'];
  /** The profit of the flips that made money added up, 0 without one; null when any flip's profit is. */
  gainEth?: Maybe<Scalars['Float']>;
  /** The profit of the flips that lost money added up, a negative number or 0 without one; null when any flip's profit is. */
  lossEth?: Maybe<Scalars['Float']>;
  /** The flips' profit added up; null when any flip's is. */
  profitEth?: Maybe<Scalars['Float']>;
  profitableCount: Scalars['Int'];
};

export type WalletFlipConnection = {
  __typename?: 'WalletFlipConnection';
  edges: Array<WalletFlipEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type WalletFlipEdge = {
  __typename?: 'WalletFlipEdge';
  cursor: Scalars['String'];
  node: WalletFlip;
};

export enum WalletFlipSortField {
  /** How long the wallets held the item, from purchase to sale. */
  HeldFor = 'HELD_FOR',
  Profit = 'PROFIT',
  /** When the wallets bought the item. */
  PurchasedAt = 'PURCHASED_AT',
  SoldAt = 'SOLD_AT',
}

export type WalletFlipSortInput = {
  field: WalletFlipSortField;
  order: Ordering;
};

export type WalletFlipSummary = {
  __typename?: 'WalletFlipSummary';
  /** The flip that made the most; null without flips. */
  best?: Maybe<WalletFlip>;
  flipCount: Scalars['Int'];
  /** The flips' profit added up; null when any flip's is. */
  profitEth?: Maybe<Scalars['Float']>;
  profitableCount: Scalars['Int'];
  /** The flip that made the least; null without flips. */
  worst?: Maybe<WalletFlip>;
};

/** One wallet in a follow list, with the listed wallets on the other end of the follow. */
export type WalletFollowEntry = {
  __typename?: 'WalletFollowEntry';
  /** For a follower, the listed wallets it follows; for a followed wallet, the listed wallets that follow it. Only ever the queried address, unless the viewer owns it. */
  viaWalletAddresses: Array<Scalars['Address']>;
  walletAddress: Scalars['Address'];
};

/** Follow counts for a wallet. To the wallet's owner they are read across the account, so a wallet and its confirmed links report the same numbers: `followersCount` counts each following wallet once however many of the account's wallets it follows, and `followingCount` counts each followed wallet once however many of the account's wallets follow it. To everyone else they count this address alone, since which wallets are linked is private. `isFollowed` is true when any wallet of the viewer's account follows this address, and false when anonymous. */
export type WalletFollowStats = {
  __typename?: 'WalletFollowStats';
  followersCount: Scalars['Int'];
  followingCount: Scalars['Int'];
  isFollowed: Scalars['Boolean'];
};

export type WalletHoldingCollection = {
  __typename?: 'WalletHoldingCollection';
  collection: Collection;
  estimatedValueUsd?: Maybe<Scalars['Float']>;
  heldCount: Scalars['Int64'];
};

export type WalletHoldingsSummary = {
  __typename?: 'WalletHoldingsSummary';
  topCollections: Array<WalletHoldingCollection>;
};

export type WalletLendingCollection = {
  __typename?: 'WalletLendingCollection';
  collection: Collection;
  principalUsd: Scalars['Float'];
};

export enum WalletLendingRole {
  Borrower = 'BORROWER',
  Lender = 'LENDER',
}

export type WalletLendingSummary = {
  __typename?: 'WalletLendingSummary';
  loanCount: Scalars['Int'];
  principalUsd?: Maybe<Scalars['Float']>;
  topCollections: Array<WalletLendingCollection>;
};

/** A request to link another wallet to one of the viewer's. Only that wallet can accept it, so the viewer has to be signed in with it. */
export type WalletLinkRequest = NeedsActionItem & {
  __typename?: 'WalletLinkRequest';
  createdDate: Scalars['DateTime'];
  /** When the action lapses. Null for one that never does (an auction to settle, a defaulted loan to liquidate, a wallet link request), which `needsAction` lists after every dated item, the longest waiting first. */
  deadline?: Maybe<Scalars['DateTime']>;
  /** What kind of item it is; dismissNeedsAction takes it. */
  kind: NeedsActionKind;
  /** What acceptLinkedWallets and removeLinkedWallets take. */
  linkedWalletsId: Scalars['String'];
  requesterAddress: Scalars['Address'];
  /** The id of what the item is about (its loan, listing, trade, auction, wallet link or loan offer), which dismissNeedsAction takes with kind. */
  subjectId: Scalars['String'];
  /** The viewer's wallet the request asks to link. */
  walletAddress: Scalars['Address'];
};

export type WalletLoanOffersOffered = {
  __typename?: 'WalletLoanOffersOffered';
  amount: Scalars['BigInt'];
  currencyAddress: Scalars['Address'];
  offerCount: Scalars['Int'];
};

export type WalletLoanOffersSummary = {
  __typename?: 'WalletLoanOffersSummary';
  activeCount: Scalars['Int'];
  /** Active offers that expire within 24 hours. */
  expiringSoonCount: Scalars['Int'];
  offered: Array<WalletLoanOffersOffered>;
  /** Active offers whose lender's balance (or allowance) cannot cover the full principal right now. A renegotiation never counts: it goes inactive as soon as its lender cannot fund it. */
  shortOfFundsCount: Scalars['Int'];
};

export type WalletTradingSummary = {
  __typename?: 'WalletTradingSummary';
  borrowCount: Scalars['Int'];
  borrowVolumeUsd?: Maybe<Scalars['Float']>;
  buyCount: Scalars['Int'];
  buyVolumeUsd?: Maybe<Scalars['Float']>;
  dailyActivity: Array<WalletActivityDay>;
  lendCount: Scalars['Int'];
  lendVolumeUsd?: Maybe<Scalars['Float']>;
  sellCount: Scalars['Int'];
  sellVolumeUsd?: Maybe<Scalars['Float']>;
};

export enum WatchedNftEventKind {
  AskChanged = 'ASK_CHANGED',
  Delisted = 'DELISTED',
  Listed = 'LISTED',
  PriceDropped = 'PRICE_DROPPED',
  Sold = 'SOLD',
  Transferred = 'TRANSFERRED',
}

/** A change on an NFT your account watches with notifications on. `amount` and `currency` are the listing or sale price, null for a transfer. ASK_CHANGED and DELISTED are recorded but never notified. */
export type WatchedNftNotification = Node &
  Notification & {
    __typename?: 'WatchedNftNotification';
    amount?: Maybe<Scalars['BigInt']>;
    createdOn: Scalars['DateTime'];
    currency?: Maybe<Currency>;
    id: Scalars['String'];
    kind: WatchedNftEventKind;
    nft: Nft;
    notificationType: Scalars['String'];
    /** The ask a price drop replaced, in `currency`. */
    previousAmount?: Maybe<Scalars['BigInt']>;
    readOn?: Maybe<Scalars['DateTime']>;
    /** The wallet a sale or transfer moved the item to. */
    receiver?: Maybe<Scalars['Address']>;
    receiverName?: Maybe<Scalars['String']>;
    /** The wallet the change came from: an ask's maker, a sale's seller or a transfer's sender. */
    sender?: Maybe<Scalars['Address']>;
    senderName?: Maybe<Scalars['String']>;
    user: User;
  };

/** Whether to show the viewer's account the first-connect welcome. */
export type Welcome = {
  __typename?: 'Welcome';
  /** Whether every wallet of the account was created since the welcome launched. False for everyone until it launches. */
  isNew: Scalars['Boolean'];
  /** The furthest any wallet of the account got in the welcome, or null when it was never shown. */
  status?: Maybe<WelcomeStatus>;
};

/** How far an account got in the first-connect welcome: OPENED once it was shown, DONE once it was finished or dismissed. */
export enum WelcomeStatus {
  Done = 'DONE',
  Opened = 'OPENED',
}

export type WithAsksInput = {
  enabled?: InputMaybe<Scalars['Boolean']>;
  marketplaces?: InputMaybe<Array<MarketPlaceType>>;
};

/** An X post that links to an NFT's GONDI item page. */
export type XPost = {
  __typename?: 'XPost';
  /** The author's handle, no @. */
  authorHandle: Scalars['String'];
  authorName: Scalars['String'];
  authorProfileImageUrl?: Maybe<Scalars['String']>;
  /** The post's id on X. */
  id: Scalars['String'];
  likeCount: Scalars['Int'];
  postedAt: Scalars['DateTime'];
  replyCount: Scalars['Int'];
  repostCount: Scalars['Int'];
  /** The post's text, its shortened links replaced by what they show. */
  text: Scalars['String'];
  /** The post on x.com. */
  url: Scalars['String'];
};

export type CurrencyAmountInfoFragment = {
  __typename?: 'CurrencyAmount';
  amount: number;
  currency: { __typename?: 'Currency'; address: Address; decimals: number };
};

export type CurrencyInfoFragment = { __typename?: 'Currency'; address: Address; decimals: number };

type MarketOrderInfo_BidWithLoanOrder_Fragment = {
  __typename: 'BidWithLoanOrder';
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_BuyNowPayLaterOrder_Fragment = {
  __typename: 'BuyNowPayLaterOrder';
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_CollectionOrder_Fragment = {
  __typename: 'CollectionOrder';
  collectionId: number;
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_MultipleTraitOrder_Fragment = {
  __typename: 'MultipleTraitOrder';
  collectionId: number;
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_SellAndRepayOrder_Fragment = {
  __typename: 'SellAndRepayOrder';
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_SetBidOrder_Fragment = {
  __typename: 'SetBidOrder';
  collectionId: number;
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_SingleNftOrder_Fragment = {
  __typename: 'SingleNFTOrder';
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
  nft: {
    __typename?: 'NFT';
    id: string;
    tokenId: bigint;
    collection?: { __typename?: 'Collection'; id: string } | null;
  };
};

type MarketOrderInfo_StealthMaskedOrder_Fragment = {
  __typename: 'StealthMaskedOrder';
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

type MarketOrderInfo_TraitOrder_Fragment = {
  __typename: 'TraitOrder';
  collectionId: number;
  id: string;
  price: bigint;
  currencyAddress: Address;
  maker: Address;
  isAsk: boolean;
  status: string;
  startTime: Date;
  expiration: Date;
  executions: number;
  maxExecutions: number;
  cancelsOffChain: boolean;
  marketPlace: string;
  marketPlaceAddress: Address;
};

export type MarketOrderInfoFragment =
  | MarketOrderInfo_BidWithLoanOrder_Fragment
  | MarketOrderInfo_BuyNowPayLaterOrder_Fragment
  | MarketOrderInfo_CollectionOrder_Fragment
  | MarketOrderInfo_MultipleTraitOrder_Fragment
  | MarketOrderInfo_SellAndRepayOrder_Fragment
  | MarketOrderInfo_SetBidOrder_Fragment
  | MarketOrderInfo_SingleNftOrder_Fragment
  | MarketOrderInfo_StealthMaskedOrder_Fragment
  | MarketOrderInfo_TraitOrder_Fragment;

export type SaleOfferInfoFragment = {
  __typename?: 'SingleNFTOrder';
  id: string;
  netAmount: bigint;
  status: string;
  marketPlace: string;
  fees: bigint;
  maker: Address;
  expiration: Date;
  createdDate: Date;
  startTime: Date;
  hidden: boolean;
  signature: Hex;
  currencyAddress: Address;
  nonce: bigint;
};

export type StreamNftInfoFragment = {
  __typename?: 'NFT';
  tokenId: bigint;
  collection?: {
    __typename?: 'Collection';
    slug: string;
    contractData: { __typename?: 'ContractData'; contractAddress: Address; blockchain: string };
  } | null;
};

export type ListNftMutationVariables = Exact<{
  nftId: Scalars['Int'];
}>;

export type ListNftMutation = {
  __typename?: 'Mutation';
  addOrUpdateListing: { __typename?: 'Listing'; id: string };
};

export type UnlistNftMutationVariables = Exact<{
  nftId: Scalars['Int'];
}>;

export type UnlistNftMutation = {
  __typename?: 'Mutation';
  removeListing: { __typename?: 'Listing'; id: string };
};

export type GenerateCollectionOfferHashMutationVariables = Exact<{
  offerInput: CollectionOfferInput;
}>;

export type GenerateCollectionOfferHashMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'CollectionOffer';
    offerHash?: Hash | null;
    offerId: bigint;
    lenderAddress?: Address | null;
    signerAddress?: Address | null;
    borrowerAddress?: Address | null;
    collateralAddress?: Address | null;
    fee: bigint;
    validators: Array<{ __typename?: 'OfferValidator'; validator: Address; arguments: Hex }>;
    collection: {
      __typename?: 'Collection';
      contractData: { __typename?: 'ContractData'; contractAddress: Address };
    };
  };
};

export type SaveCollectionOfferMutationVariables = Exact<{
  offer: CollectionSignedOfferInput;
  publication?: InputMaybe<LoanOfferPublicationInput>;
}>;

export type SaveCollectionOfferMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'CollectionOffer';
    id: string;
    status: string;
    collection: {
      __typename?: 'Collection';
      contractData: { __typename?: 'ContractData'; contractAddress: Address };
    };
  };
};

export type HideOfferMutationVariables = Exact<{
  contract: Scalars['Address'];
  id: Scalars['String'];
}>;

export type HideOfferMutation = {
  __typename?: 'Mutation';
  hideOffer:
    | { __typename?: 'CollectionOffer'; id: string }
    | { __typename?: 'SetOffer'; id: string }
    | { __typename?: 'SingleNFTOffer'; id: string }
    | { __typename?: 'TraitOffer'; id: string };
};

export type HideOffersMutationVariables = Exact<{
  contract: Scalars['Address'];
  ids: Array<Scalars['String']> | Scalars['String'];
}>;

export type HideOffersMutation = {
  __typename?: 'Mutation';
  hideOffers: Array<
    | { __typename?: 'CollectionOffer'; id: string }
    | { __typename?: 'SetOffer'; id: string }
    | { __typename?: 'SingleNFTOffer'; id: string }
    | { __typename?: 'TraitOffer'; id: string }
  >;
};

export type GenerateSingleNftOfferHashMutationVariables = Exact<{
  offerInput: SingleNftOfferInput;
}>;

export type GenerateSingleNftOfferHashMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'SingleNFTOffer';
    offerHash?: Hash | null;
    offerId: bigint;
    lenderAddress?: Address | null;
    signerAddress?: Address | null;
    borrowerAddress?: Address | null;
    collateralAddress?: Address | null;
    fee: bigint;
    validators: Array<{ __typename?: 'OfferValidator'; validator: Address; arguments: Hex }>;
    nft: {
      __typename?: 'NFT';
      tokenId: bigint;
      collection?: {
        __typename?: 'Collection';
        contractData: { __typename?: 'ContractData'; contractAddress: Address };
      } | null;
    };
  };
};

export type SaveSingleNftOfferMutationVariables = Exact<{
  offer: SingleNftSignedOfferInput;
  publication?: InputMaybe<LoanOfferPublicationInput>;
}>;

export type SaveSingleNftOfferMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'SingleNFTOffer';
    id: string;
    status: string;
    nft: {
      __typename?: 'NFT';
      tokenId: bigint;
      collection?: {
        __typename?: 'Collection';
        contractData: { __typename?: 'ContractData'; contractAddress: Address };
      } | null;
    };
  };
};

export type GenerateTraitOfferHashMutationVariables = Exact<{
  offerInput: TraitOfferInput;
}>;

export type GenerateTraitOfferHashMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'TraitOffer';
    offerHash?: Hash | null;
    offerId: bigint;
    lenderAddress?: Address | null;
    signerAddress?: Address | null;
    borrowerAddress?: Address | null;
    collateralAddress?: Address | null;
    fee: bigint;
    validators: Array<{ __typename?: 'OfferValidator'; validator: Address; arguments: Hex }>;
    collection: {
      __typename?: 'Collection';
      contractData: { __typename?: 'ContractData'; contractAddress: Address };
    };
  };
};

export type SaveTraitOfferMutationVariables = Exact<{
  offer: TraitSignedOfferInput;
}>;

export type SaveTraitOfferMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'TraitOffer';
    id: string;
    status: string;
    collection: {
      __typename?: 'Collection';
      contractData: { __typename?: 'ContractData'; contractAddress: Address };
    };
  };
};

export type UnhideOfferMutationVariables = Exact<{
  contract: Scalars['Address'];
  id: Scalars['String'];
}>;

export type UnhideOfferMutation = {
  __typename?: 'Mutation';
  showOffer:
    | { __typename?: 'CollectionOffer'; id: string }
    | { __typename?: 'SetOffer'; id: string }
    | { __typename?: 'SingleNFTOffer'; id: string }
    | { __typename?: 'TraitOffer'; id: string };
};

export type CancelTradeOrdersMutationVariables = Exact<{
  orderIds: Array<Scalars['Int64']> | Scalars['Int64'];
}>;

export type CancelTradeOrdersMutation = {
  __typename?: 'Mutation';
  cancelTradeOrders: {
    __typename?: 'CancelTradeOrdersResult';
    cancelledOrders: Array<
      | { __typename?: 'BidWithLoanOrder'; id: string }
      | { __typename?: 'BuyNowPayLaterOrder'; id: string }
      | { __typename?: 'CollectionOrder'; id: string }
      | { __typename?: 'MultipleTraitOrder'; id: string }
      | { __typename?: 'SellAndRepayOrder'; id: string }
      | { __typename?: 'SetBidOrder'; id: string }
      | { __typename?: 'SingleNFTOrder'; id: string }
      | { __typename?: 'StealthMaskedOrder'; id: string }
      | { __typename?: 'TraitOrder'; id: string }
    >;
    cancelOrdersCalldata: Array<{
      __typename?: 'CancelAllOrdersCalldata';
      calldata: Hex;
      marketPlaceAddress: Address;
    }>;
  };
};

export type HideOrderMutationVariables = Exact<{
  id: Scalars['Int64'];
}>;

export type HideOrderMutation = {
  __typename?: 'Mutation';
  hideOrder:
    | { __typename?: 'BidWithLoanOrder'; id: string }
    | { __typename?: 'BuyNowPayLaterOrder'; id: string }
    | { __typename?: 'CollectionOrder'; id: string }
    | { __typename?: 'MultipleTraitOrder'; id: string }
    | { __typename?: 'SellAndRepayOrder'; id: string }
    | { __typename?: 'SetBidOrder'; id: string }
    | { __typename?: 'SingleNFTOrder'; id: string }
    | { __typename?: 'StealthMaskedOrder'; id: string }
    | { __typename?: 'TraitOrder'; id: string };
};

export type PublishBidWithLoanOrderMutationVariables = Exact<{
  orderInput: BidWithLoanOrderInput;
}>;

export type PublishBidWithLoanOrderMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'BidWithLoanOrder';
        id: string;
        status: string;
        price: bigint;
        netAmount: bigint;
        fees: bigint;
        currencyAddress: Address;
        expiration: Date;
        taker: Address;
        downPayment: bigint;
        loanDuration: bigint;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishBulkOrdersMutationVariables = Exact<{
  bulkInput: BulkNftOrdersInput;
}>;

export type PublishBulkOrdersMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'BulkNFTOrdersResult';
        orders: Array<{
          __typename?: 'SingleNFTOrder';
          id: string;
          price: bigint;
          fees: bigint;
          currencyAddress: Address;
          marketPlace: string;
          status: string;
          startTime: Date;
          expiration: Date;
          maker: Address;
          isAsk: boolean;
          nonce: bigint;
          taker: Address;
          signature: Hex;
          marketPlaceAddress: Address;
          evmOrder?: object | null;
          nft: { __typename?: 'NFT'; id: string };
        }>;
        openSeaListings: Array<{
          __typename?: 'OpenSeaListingResult';
          id?: any | null;
          contractAddress: Address;
          tokenId: bigint;
          orderHash?: Hash | null;
          error?: string | null;
          failureReason?: OpenSeaListingFailureReason | null;
          status: OpenSeaListingStatus;
        }>;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishBuyNowPayLaterOrderMutationVariables = Exact<{
  orderInput: BnplOrderInput;
}>;

export type PublishBuyNowPayLaterOrderMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'BuyNowPayLaterOrder';
        id: string;
        status: string;
        signature: Hex;
        emitCalldata: Hex;
        marketPlaceAddress: Address;
        price: bigint;
        currencyAddress: Address;
      }
    | { __typename?: 'ExtraSeaportData'; extraData: Hex }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishDealMutationVariables = Exact<{
  dealInput: DealInput;
}>;

export type PublishDealMutation = {
  __typename?: 'Mutation';
  result:
    | { __typename?: 'Deal'; id: string; status: string; signature?: Hex | null }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishOrderForCollectionMutationVariables = Exact<{
  orderInput: CollectionOrderInput;
}>;

export type PublishOrderForCollectionMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'CollectionOrder';
        id: string;
        status: string;
        signature: Hex;
        marketPlaceAddress: Address;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishOrderForNftMutationVariables = Exact<{
  orderInput: SingleNftOrderInput;
}>;

export type PublishOrderForNftMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      }
    | {
        __typename?: 'SingleNFTOrder';
        id: string;
        status: string;
        signature: Hex;
        marketPlaceAddress: Address;
      };
};

export type PublishOrderForNftSetMutationVariables = Exact<{
  orderInput: NftSetOrderInput;
}>;

export type PublishOrderForNftSetMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'SetBidOrder';
        id: string;
        status: string;
        signature: Hex;
        marketPlaceAddress: Address;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type PublishOrderForTraitMutationVariables = Exact<{
  orderInput: TraitOrderInput;
}>;

export type PublishOrderForTraitMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'MultipleTraitOrder';
        id: string;
        status: string;
        signature: Hex;
        marketPlaceAddress: Address;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      }
    | {
        __typename?: 'TraitOrder';
        id: string;
        status: string;
        signature: Hex;
        marketPlaceAddress: Address;
      };
};

export type PublishSellAndRepayOrderMutationVariables = Exact<{
  orderInput: NftOrderInput;
}>;

export type PublishSellAndRepayOrderMutation = {
  __typename?: 'Mutation';
  result:
    | { __typename?: 'ExtraSeaportData'; extraData: Hex; criteriaProof?: Array<Hex> | null }
    | {
        __typename?: 'SellAndRepayOrder';
        id: string;
        status: string;
        signature: Hex;
        repaymentCalldata: Hex;
        marketPlaceAddress: Address;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type RelistOpenSeaListingsMutationVariables = Exact<{
  relistInput: RelistOpenSeaListingsInput;
}>;

export type RelistOpenSeaListingsMutation = {
  __typename?: 'Mutation';
  result:
    | {
        __typename?: 'RelistOpenSeaListingsResult';
        openSeaListings: Array<{
          __typename?: 'OpenSeaListingResult';
          id?: any | null;
          contractAddress: Address;
          tokenId: bigint;
          orderHash?: Hash | null;
          error?: string | null;
          failureReason?: OpenSeaListingFailureReason | null;
          status: OpenSeaListingStatus;
        }>;
      }
    | {
        __typename?: 'SignatureRequest';
        key: string;
        typedData: {
          __typename?: 'TypedData';
          types: object;
          primaryType: string;
          domain: object;
          message: object;
        };
      };
};

export type ShowOrderMutationVariables = Exact<{
  id: Scalars['Int64'];
}>;

export type ShowOrderMutation = {
  __typename?: 'Mutation';
  showOrder:
    | { __typename?: 'BidWithLoanOrder'; id: string }
    | { __typename?: 'BuyNowPayLaterOrder'; id: string }
    | { __typename?: 'CollectionOrder'; id: string }
    | { __typename?: 'MultipleTraitOrder'; id: string }
    | { __typename?: 'SellAndRepayOrder'; id: string }
    | { __typename?: 'SetBidOrder'; id: string }
    | { __typename?: 'SingleNFTOrder'; id: string }
    | { __typename?: 'StealthMaskedOrder'; id: string }
    | { __typename?: 'TraitOrder'; id: string };
};

export type GenerateRenegotiationOfferHashMutationVariables = Exact<{
  renegotiationInput: RenegotiationOfferInput;
}>;

export type GenerateRenegotiationOfferHashMutation = {
  __typename?: 'Mutation';
  offer: {
    __typename?: 'Renegotiation';
    loanId: bigint;
    renegotiationId: bigint;
    offerHash?: Hash | null;
    lenderAddress?: Address | null;
    signerAddress?: Address | null;
    nft: {
      __typename?: 'NFT';
      tokenId: bigint;
      collection?: {
        __typename?: 'Collection';
        contractData: { __typename?: 'ContractData'; contractAddress: Address };
      } | null;
    };
  };
};

export type HideRenegotiationOfferMutationVariables = Exact<{
  id: Scalars['String'];
  contractAddress: Scalars['Address'];
}>;

export type HideRenegotiationOfferMutation = {
  __typename?: 'Mutation';
  hideRenegotiation: { __typename?: 'Renegotiation'; id: string };
};

export type SaveRenegotiationOfferMutationVariables = Exact<{
  renegotiation: SignedRenegotiationOfferInput;
  publication?: InputMaybe<LoanOfferPublicationInput>;
  fallbackOffer?: InputMaybe<SingleNftSignedOfferInput>;
}>;

export type SaveRenegotiationOfferMutation = {
  __typename?: 'Mutation';
  renegotiation: { __typename?: 'Renegotiation'; id: string; status: string };
};

export type UnhideRenegotiationOfferMutationVariables = Exact<{
  id: Scalars['String'];
  contractAddress: Scalars['Address'];
}>;

export type UnhideRenegotiationOfferMutation = {
  __typename?: 'Mutation';
  showRenegotiation: { __typename?: 'Renegotiation'; id: string };
};

export type CollectionsQueryVariables = Exact<{
  currency: Scalars['Address'];
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  standards?: InputMaybe<Array<TokenStandardType> | TokenStandardType>;
  after?: InputMaybe<Scalars['String']>;
}>;

export type CollectionsQuery = {
  __typename?: 'Query';
  collections: {
    __typename?: 'CollectionConnection';
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'CollectionEdge';
      node: {
        __typename?: 'Collection';
        id: string;
        name?: string | null;
        slug: string;
        description?: string | null;
        discordUrl?: string | null;
        twitterUsername?: string | null;
        externalUrl?: string | null;
        collectionUrl?: string | null;
        verified: boolean;
        wrapperCollections: Array<{
          __typename?: 'Collection';
          contractData: { __typename?: 'ContractData'; contractAddress: Address };
        }>;
        image?: { __typename?: 'Asset'; cacheUrl?: string | null } | null;
        bannerImage?: { __typename?: 'Asset'; cacheUrl?: string | null } | null;
        contractData: {
          __typename?: 'ContractData';
          blockchain: string;
          contractAddress: Address;
          createdDate: Date;
          creatorAddress?: Address | null;
        };
        statistics: {
          __typename?: 'CollectionStatistics';
          floorPrice7d?: number | null;
          floorPrice30d?: number | null;
          totalVolume?: number | null;
          totalVolume1m?: number | null;
          totalVolume1w?: number | null;
          totalLoanVolume: bigint;
          totalLoanVolume1w: bigint;
          totalLoanVolume1m: bigint;
          totalLoanVolume3m: bigint;
          totalLoanVolume1y: bigint;
          numberOfPricedNfts: number;
          nftsCount?: number | null;
          percentageInOutstandingLoans: number;
          repaymentRate: number;
          floorPrice?: {
            __typename?: 'CurrencyAmount';
            amount: number;
            currency: { __typename?: 'Currency'; address: Address; decimals: number };
          } | null;
          highestBid?:
            | {
                __typename?: 'BidWithLoanOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'BuyNowPayLaterOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'CollectionOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'MultipleTraitOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'SellAndRepayOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'SetBidOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'SingleNFTOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'StealthMaskedOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | {
                __typename?: 'TraitOrder';
                netAmount: bigint;
                currency: { __typename?: 'Currency'; address: Address; decimals: number };
              }
            | null;
        };
      };
    }>;
  };
};

export type CollectionByContractAddressQueryVariables = Exact<{
  contractAddress: Scalars['Address'];
}>;

export type CollectionByContractAddressQuery = {
  __typename?: 'Query';
  collection: Array<{
    __typename?: 'Collection';
    contractData: { __typename?: 'ContractData'; contractAddress: Address };
    wrapperCollections: Array<{
      __typename?: 'Collection';
      contractData: { __typename?: 'ContractData'; contractAddress: Address };
    }>;
  }>;
};

export type CollectionsIdByContractAddressQueryVariables = Exact<{
  contractAddress: Scalars['Address'];
}>;

export type CollectionsIdByContractAddressQuery = {
  __typename?: 'Query';
  collections: Array<{ __typename?: 'Collection'; id: string }>;
};

export type CollectionIdBySlugQueryVariables = Exact<{
  slug: Scalars['String'];
}>;

export type CollectionIdBySlugQuery = {
  __typename?: 'Query';
  collection?: { __typename?: 'Collection'; id: string } | null;
};

export type CollectionMarketQueryVariables = Exact<{
  slug: Scalars['String'];
  currencyAddresses?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
}>;

export type CollectionMarketQuery = {
  __typename?: 'Query';
  collection?: {
    __typename?: 'Collection';
    id: string;
    seaportConduitKey: Hash;
    contractData: { __typename?: 'ContractData'; contractAddress: Address };
    royalties: Array<{
      __typename?: 'Royalty';
      beneficiary: Address;
      percentage: number;
      required: boolean;
    }>;
    statistics: {
      __typename?: 'CollectionStatistics';
      minAskPrice?: {
        __typename?: 'BigIntCurrencyAmount';
        amount: bigint;
        currency: { __typename?: 'Currency'; address: Address };
      } | null;
      highestApplicableBid?:
        | {
            __typename: 'BidWithLoanOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'BuyNowPayLaterOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'CollectionOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'MultipleTraitOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SellAndRepayOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SetBidOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SingleNFTOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
            nft: {
              __typename?: 'NFT';
              id: string;
              tokenId: bigint;
              collection?: { __typename?: 'Collection'; id: string } | null;
            };
          }
        | {
            __typename: 'StealthMaskedOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'TraitOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | null;
    };
  } | null;
};

export type CollectionStepsByIdQueryVariables = Exact<{
  collectionId: Scalars['Int'];
}>;

export type CollectionStepsByIdQuery = {
  __typename?: 'Query';
  steps: {
    __typename?: 'OfferSteps';
    aprBpsStep: bigint;
    origFeeBpsStep: bigint;
    usdcStep: bigint;
    wethStep: bigint;
  };
};

export type ListListingsQueryVariables = Exact<{
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  userFilter?: InputMaybe<UserFilter>;
  marketplaceNames?: InputMaybe<Array<MarketplaceEnum> | MarketplaceEnum>;
  first?: InputMaybe<Scalars['Int']>;
  after?: InputMaybe<Scalars['String']>;
}>;

export type ListListingsQuery = {
  __typename?: 'Query';
  result: {
    __typename?: 'ListingConnection';
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'ListingEdge';
      node: {
        __typename?: 'Listing';
        id: string;
        marketplaceName: MarketplaceEnum;
        createdDate: Date;
        desiredDuration?: number | null;
        desiredPrincipalAddress?: Address | null;
        user: { __typename?: 'User'; walletAddress: Address };
        nft: {
          __typename?: 'NFT';
          id: string;
          tokenId: bigint;
          collection?: {
            __typename?: 'Collection';
            id: string;
            slug: string;
            contractData: { __typename?: 'ContractData'; contractAddress: Address };
          } | null;
        };
      };
    }>;
  };
};

export type ListLoansQueryVariables = Exact<{
  borrowers?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  nfts?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  statuses?: InputMaybe<Array<LoanStatusType> | LoanStatusType>;
  sortBy?: InputMaybe<Array<LoanSortInput> | LoanSortInput>;
  terms?: InputMaybe<TermsFilter>;
  orderByStatuses?: InputMaybe<Scalars['Boolean']>;
  loansCurrencyAddresses?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
  first?: InputMaybe<Scalars['Int']>;
  after?: InputMaybe<Scalars['String']>;
}>;

export type ListLoansQuery = {
  __typename?: 'Query';
  loans: {
    __typename?: 'MultiSourceLoanConnection';
    totalCount: number;
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'MultiSourceLoanEdge';
      node: {
        __typename?: 'MultiSourceLoan';
        id: string;
        address: Address;
        loanId: number;
        timestamp: Date;
        txHash: Hash;
        indexInBlock: number;
        borrowerAddress: Address;
        principalAddress: Address;
        startTime: Date;
        contractStartTime: Date;
        duration: bigint;
        status: string;
        offerIds: Array<string>;
        principalAmount: bigint;
        blendedAprBps: number;
        totalOriginationFee: bigint;
        protocolFee: bigint;
        lenderRefinanceDisabled: boolean;
        currency: { __typename?: 'Currency'; symbol: string; decimals: number; address: Address };
        repaidActivity?: {
          __typename?: 'LoanRepaid';
          totalInterest: bigint;
          timestamp: Date;
        } | null;
        nft: {
          __typename?: 'NFT';
          id: string;
          name?: string | null;
          tokenId: bigint;
          nftId: string;
          owner?: Address | null;
          image?: {
            __typename?: 'Asset';
            data: string;
            cacheUrl?: string | null;
            contentTypeMime: string;
            accessTypeName: string;
          } | null;
          collection?: {
            __typename?: 'Collection';
            id: string;
            slug: string;
            name?: string | null;
            nftsCount?: number | null;
            contractData: { __typename?: 'ContractData'; contractAddress: Address };
          } | null;
        };
        sources: Array<{
          __typename?: 'Source';
          id: string;
          loanId: string;
          originationFee: bigint;
          principalAmount: bigint;
          lenderAddress: string;
          accruedInterest: bigint;
          aprBps: bigint;
          startTime: Date;
          seniorPrincipalAmount?: bigint | null;
        }>;
      };
    }>;
  };
};

export type NftFlaggedByContractAddressAndTokenIdQueryVariables = Exact<{
  contractAddress: Scalars['Address'];
  tokenId: Scalars['BigInt'];
}>;

export type NftFlaggedByContractAddressAndTokenIdQuery = {
  __typename?: 'Query';
  nft?: {
    __typename?: 'NFT';
    id: string;
    isFlagged?: boolean | null;
    wrapsNfts?: Array<{ __typename?: 'NFT'; id: string; isFlagged?: boolean | null }> | null;
  } | null;
};

export type NftIdByContractAddressAndTokenIdQueryVariables = Exact<{
  contractAddress: Scalars['Address'];
  tokenId: Scalars['BigInt'];
}>;

export type NftIdByContractAddressAndTokenIdQuery = {
  __typename?: 'Query';
  nft?: { __typename?: 'NFT'; id: string } | null;
};

export type NftIdBySlugTokenIdQueryVariables = Exact<{
  slug: Scalars['String'];
  tokenId: Scalars['BigInt'];
}>;

export type NftIdBySlugTokenIdQuery = {
  __typename?: 'Query';
  nft?: { __typename?: 'NFT'; id: string } | null;
};

export type OwnedNftsQueryVariables = Exact<{
  owner: Scalars['Address'];
  after?: InputMaybe<Scalars['String']>;
  includeInLoans: Scalars['Boolean'];
  includeInStash: Scalars['Boolean'];
  standards: Array<TokenStandardType> | TokenStandardType;
}>;

export type OwnedNftsQuery = {
  __typename?: 'Query';
  ownedNfts: {
    __typename?: 'NFTConnection';
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'NFTEdge';
      node: {
        __typename?: 'NFT';
        id: string;
        tokenId: bigint;
        collection?: {
          __typename?: 'Collection';
          id: string;
          contractData: { __typename?: 'ContractData'; contractAddress: Address };
          wrapperCollections: Array<{
            __typename?: 'Collection';
            contractData: { __typename?: 'ContractData'; contractAddress: Address };
          }>;
        } | null;
        activeLoan?: { __typename?: 'MultiSourceLoan'; id: string } | null;
        statistics: {
          __typename?: 'NftStatistics';
          lastSale?: {
            __typename?: 'Sale';
            order?:
              | {
                  __typename?: 'BidWithLoanOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'BuyNowPayLaterOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'CollectionOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'MultipleTraitOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'SellAndRepayOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'SetBidOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'SingleNFTOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'StealthMaskedOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | {
                  __typename?: 'TraitOrder';
                  price: bigint;
                  currency: { __typename?: 'Currency'; address: Address; decimals: number };
                }
              | null;
          } | null;
        };
      };
    }>;
  };
};

export type ListOffersQueryVariables = Exact<{
  borrowerAddress?: InputMaybe<Scalars['String']>;
  lenders?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  sortBy: OffersSortInput;
  terms?: InputMaybe<TermsFilter>;
  statuses?: InputMaybe<Array<OfferStatus> | OfferStatus>;
  contractAddresses?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
  nfts?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  onlySingleNftOffers?: InputMaybe<Scalars['Boolean']>;
  onlyCollectionOffers?: InputMaybe<Scalars['Boolean']>;
  first?: InputMaybe<Scalars['Int']>;
  after?: InputMaybe<Scalars['String']>;
}>;

export type ListOffersQuery = {
  __typename?: 'Query';
  result: {
    __typename?: 'OfferConnection';
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'OfferEdge';
      node:
        | {
            __typename?: 'CollectionOffer';
            id: string;
            offerId: bigint;
            lenderAddress?: Address | null;
            borrowerAddress?: Address | null;
            signerAddress?: Address | null;
            contractAddress: Address;
            requiresLiquidation?: boolean | null;
            principalAddress: Address;
            principalAmount: bigint;
            aprBps: bigint;
            fee: bigint;
            capacity: bigint;
            expirationTime: bigint;
            duration: bigint;
            status: string;
            offerHash?: Hash | null;
            signature?: Hex | null;
            createdDate?: Date | null;
            repayment: bigint;
            hidden?: boolean | null;
            maxSeniorRepayment: bigint;
            lenderRefinanceDisabled: boolean;
            collection: {
              __typename?: 'Collection';
              id: string;
              slug: string;
              contractData: { __typename?: 'ContractData'; contractAddress: Address };
            };
            currency: {
              __typename?: 'Currency';
              symbol: string;
              decimals: number;
              address: Address;
            };
            validators: Array<{
              __typename?: 'OfferValidator';
              arguments: Hex;
              validator: Address;
            }>;
          }
        | {
            __typename?: 'SetOffer';
            id: string;
            offerId: bigint;
            lenderAddress?: Address | null;
            borrowerAddress?: Address | null;
            signerAddress?: Address | null;
            contractAddress: Address;
            requiresLiquidation?: boolean | null;
            principalAddress: Address;
            principalAmount: bigint;
            aprBps: bigint;
            fee: bigint;
            capacity: bigint;
            expirationTime: bigint;
            duration: bigint;
            status: string;
            offerHash?: Hash | null;
            signature?: Hex | null;
            createdDate?: Date | null;
            repayment: bigint;
            hidden?: boolean | null;
            maxSeniorRepayment: bigint;
            lenderRefinanceDisabled: boolean;
            collection: {
              __typename?: 'Collection';
              id: string;
              slug: string;
              contractData: { __typename?: 'ContractData'; contractAddress: Address };
            };
            currency: {
              __typename?: 'Currency';
              symbol: string;
              decimals: number;
              address: Address;
            };
            validators: Array<{
              __typename?: 'OfferValidator';
              arguments: Hex;
              validator: Address;
            }>;
          }
        | {
            __typename?: 'SingleNFTOffer';
            id: string;
            offerId: bigint;
            lenderAddress?: Address | null;
            borrowerAddress?: Address | null;
            signerAddress?: Address | null;
            contractAddress: Address;
            requiresLiquidation?: boolean | null;
            principalAddress: Address;
            principalAmount: bigint;
            aprBps: bigint;
            fee: bigint;
            capacity: bigint;
            expirationTime: bigint;
            duration: bigint;
            status: string;
            offerHash?: Hash | null;
            signature?: Hex | null;
            createdDate?: Date | null;
            repayment: bigint;
            hidden?: boolean | null;
            maxSeniorRepayment: bigint;
            lenderRefinanceDisabled: boolean;
            nft: {
              __typename?: 'NFT';
              id: string;
              tokenId: bigint;
              collection?: {
                __typename?: 'Collection';
                id: string;
                slug: string;
                contractData: { __typename?: 'ContractData'; contractAddress: Address };
              } | null;
            };
            currency: {
              __typename?: 'Currency';
              symbol: string;
              decimals: number;
              address: Address;
            };
            validators: Array<{
              __typename?: 'OfferValidator';
              arguments: Hex;
              validator: Address;
            }>;
          }
        | {
            __typename?: 'TraitOffer';
            id: string;
            offerId: bigint;
            lenderAddress?: Address | null;
            borrowerAddress?: Address | null;
            signerAddress?: Address | null;
            contractAddress: Address;
            requiresLiquidation?: boolean | null;
            principalAddress: Address;
            principalAmount: bigint;
            aprBps: bigint;
            fee: bigint;
            capacity: bigint;
            expirationTime: bigint;
            duration: bigint;
            status: string;
            offerHash?: Hash | null;
            signature?: Hex | null;
            createdDate?: Date | null;
            repayment: bigint;
            hidden?: boolean | null;
            maxSeniorRepayment: bigint;
            lenderRefinanceDisabled: boolean;
            collection: {
              __typename?: 'Collection';
              id: string;
              slug: string;
              contractData: { __typename?: 'ContractData'; contractAddress: Address };
            };
            traits: Array<{ __typename?: 'Trait'; id: string; type: string; value: string }>;
            currency: {
              __typename?: 'Currency';
              symbol: string;
              decimals: number;
              address: Address;
            };
            validators: Array<{
              __typename?: 'OfferValidator';
              arguments: Hex;
              validator: Address;
            }>;
          };
    }>;
  };
};

export type BuyWithLoanListingQueryVariables = Exact<{
  orderId: Scalars['Int64'];
  buyer: Scalars['Address'];
}>;

export type BuyWithLoanListingQuery = {
  __typename?: 'Query';
  listOrdersV2: {
    __typename?: 'OrderConnection';
    edges: Array<{
      __typename?: 'OrderEdge';
      node:
        | {
            __typename: 'BidWithLoanOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'BuyNowPayLaterOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'CollectionOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'MultipleTraitOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'SellAndRepayOrder';
            repaymentCalldata: Hex;
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            loan: {
              __typename?: 'MultiSourceLoan';
              address: Address;
              loanId: number;
              status: string;
              principalAddress: Address;
              startTime: Date;
              duration: bigint;
            };
            nft: {
              __typename?: 'NFT';
              tokenId: bigint;
              collection?: {
                __typename?: 'Collection';
                contractData: {
                  __typename?: 'ContractData';
                  contractAddress: Address;
                  blockchain: string;
                };
              } | null;
            };
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'SetBidOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'SingleNFTOrder';
            evmOrder?: object | null;
            signature: Hex;
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            nft: {
              __typename?: 'NFT';
              tokenId: bigint;
              collection?: {
                __typename?: 'Collection';
                contractData: {
                  __typename?: 'ContractData';
                  contractAddress: Address;
                  blockchain: string;
                };
              } | null;
            };
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'StealthMaskedOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          }
        | {
            __typename: 'TraitOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            expiration: Date;
            status: string;
            isAsk: boolean;
            maker: Address;
            taker: Address;
            marketPlace: string;
            marketPlaceAddress: Address;
            platformFees: Array<{ __typename?: 'PlatformFee'; bps: bigint; beneficiary: Address }>;
          };
    }>;
  };
};

export type GetBidWithLoanFillQueryVariables = Exact<{
  orderId: Scalars['Int64'];
}>;

export type GetBidWithLoanFillQuery = {
  __typename?: 'Query';
  result: {
    __typename?: 'BidWithLoanFill';
    seaportAddress: Address;
    validateCalldata: Hex;
    purchaseBundlerAddress: Address;
    emitCalldata: Hex;
  };
};

export type GetCancelOrdersCalldataQueryVariables = Exact<{
  maker: Scalars['Address'];
  orderIds: Array<Scalars['Int64']> | Scalars['Int64'];
}>;

export type GetCancelOrdersCalldataQuery = {
  __typename?: 'Query';
  cancelOrdersCalldata: Array<{
    __typename?: 'CancelAllOrdersCalldata';
    calldata: Hex;
    marketPlaceAddress: Address;
  }>;
};

export type GetSaleCalldataQueryVariables = Exact<{
  orderId: Scalars['Int64'];
  nftId: Scalars['Int'];
  taker: Scalars['Address'];
  useFeeFreeTicket?: InputMaybe<Scalars['Boolean']>;
}>;

export type GetSaleCalldataQuery = { __typename?: 'Query'; saleCalldata: Hex };

export type ListBidsWithLoanQueryVariables = Exact<{
  nftId: Scalars['Int'];
}>;

export type ListBidsWithLoanQuery = {
  __typename?: 'Query';
  result: Array<{
    __typename?: 'BidWithLoanOrder';
    id: string;
    status: string;
    price: bigint;
    netAmount: bigint;
    fees: bigint;
    currencyAddress: Address;
    expiration: Date;
    maker: Address;
    taker: Address;
    downPayment: bigint;
    loanDuration: bigint;
    fillServed: boolean;
  }>;
};

export type ListOpenSeaListingResultsQueryVariables = Exact<{
  orderIds?: InputMaybe<Array<Scalars['Int64']> | Scalars['Int64']>;
  ids?: InputMaybe<Array<Scalars['Int64']> | Scalars['Int64']>;
}>;

export type ListOpenSeaListingResultsQuery = {
  __typename?: 'Query';
  result: Array<{
    __typename?: 'OpenSeaListingResult';
    id?: any | null;
    contractAddress: Address;
    tokenId: bigint;
    orderHash?: Hash | null;
    error?: string | null;
    failureReason?: OpenSeaListingFailureReason | null;
    status: OpenSeaListingStatus;
  }>;
};

export type ListOrdersQueryVariables = Exact<{
  side?: InputMaybe<OrderSide>;
  collectionIds?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  slugs?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  traitIds?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  nfts?: InputMaybe<Array<OrderForNft> | OrderForNft>;
  maker?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
  excludeMaker?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
  currencyAddresses?: InputMaybe<Array<Scalars['Address']> | Scalars['Address']>;
  statuses?: InputMaybe<Array<OrderStatusType> | OrderStatusType>;
  matchMode?: OrderMatchMode;
  orderTypes?: InputMaybe<Array<CollectionOrderType> | CollectionOrderType>;
  sortBy?: InputMaybe<Array<OrderSortInput> | OrderSortInput>;
  first?: InputMaybe<Scalars['Int']>;
  after?: InputMaybe<Scalars['String']>;
}>;

export type ListOrdersQuery = {
  __typename?: 'Query';
  result: {
    __typename?: 'OrderConnection';
    pageInfo: { __typename?: 'PageInfo'; endCursor?: string | null; hasNextPage: boolean };
    edges: Array<{
      __typename?: 'OrderEdge';
      node:
        | {
            __typename: 'BidWithLoanOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'BuyNowPayLaterOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'CollectionOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'MultipleTraitOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SellAndRepayOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SetBidOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'SingleNFTOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
            nft: {
              __typename?: 'NFT';
              id: string;
              tokenId: bigint;
              collection?: { __typename?: 'Collection'; id: string } | null;
            };
          }
        | {
            __typename: 'StealthMaskedOrder';
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          }
        | {
            __typename: 'TraitOrder';
            collectionId: number;
            id: string;
            price: bigint;
            currencyAddress: Address;
            maker: Address;
            isAsk: boolean;
            status: string;
            startTime: Date;
            expiration: Date;
            executions: number;
            maxExecutions: number;
            cancelsOffChain: boolean;
            marketPlace: string;
            marketPlaceAddress: Address;
          };
    }>;
  };
};

export type PreviewItemLoanOfferCompetitionQueryVariables = Exact<{
  offerInput: SingleNftOfferInput;
  replacementIds?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
}>;

export type PreviewItemLoanOfferCompetitionQuery = {
  __typename?: 'Query';
  preview: {
    __typename?: 'LoanOfferCompetitionPreview';
    complete: boolean;
    qualifies: boolean;
    reason?: string | null;
    replacementIds: Array<string>;
    references: Array<{
      __typename?: 'LoanOfferCompetitionReference';
      optionId: string;
      sourceIds: Array<string>;
      requiredNetPrincipal: bigint;
      maximumEaprNumerator: bigint;
      maximumEaprDenominator: bigint;
    }>;
  };
};

export type PreviewRenegotiationCompetitionQueryVariables = Exact<{
  renegotiationInput: RenegotiationOfferInput;
  replacementIds?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
}>;

export type PreviewRenegotiationCompetitionQuery = {
  __typename?: 'Query';
  preview: {
    __typename?: 'LoanOfferCompetitionPreview';
    complete: boolean;
    qualifies: boolean;
    reason?: string | null;
    replacementIds: Array<string>;
    references: Array<{
      __typename?: 'LoanOfferCompetitionReference';
      optionId: string;
      sourceIds: Array<string>;
      requiredNetPrincipal: bigint;
      maximumEaprNumerator: bigint;
      maximumEaprDenominator: bigint;
    }>;
  };
};

export type ActivityListingsSubscriptionVariables = Exact<{
  marketplaces?: InputMaybe<Array<MarketPlaceType> | MarketPlaceType>;
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  slugs?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum> | BlockchainEnum>;
  artists?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
}>;

export type ActivityListingsSubscription = {
  __typename?: 'Subscription';
  activityUpdates: {
    __typename?: 'ActivityUpdate';
    event:
      | {
          __typename: 'BidWithLoanOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | {
          __typename: 'BuyNowPayLaterOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'CollectionOffer' }
      | {
          __typename: 'CollectionOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'Deal' }
      | { __typename: 'LoanAuctioned' }
      | { __typename: 'LoanDefaulted' }
      | { __typename: 'LoanExtended' }
      | { __typename: 'LoanForeclosed' }
      | { __typename: 'LoanInitiated' }
      | { __typename: 'LoanListingEvent' }
      | { __typename: 'LoanRefinanced' }
      | { __typename: 'LoanRefinancedFromOffers' }
      | { __typename: 'LoanRepaid' }
      | { __typename: 'LoanSentToAuction' }
      | { __typename: 'Mint' }
      | {
          __typename: 'MultipleTraitOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'OffChainSale' }
      | { __typename: 'Renegotiation' }
      | { __typename: 'Sale' }
      | {
          __typename: 'SellAndRepayOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
          nft: {
            __typename?: 'NFT';
            tokenId: bigint;
            collection?: {
              __typename?: 'Collection';
              slug: string;
              contractData: {
                __typename?: 'ContractData';
                contractAddress: Address;
                blockchain: string;
              };
            } | null;
          };
        }
      | {
          __typename: 'SetBidOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'SetOffer' }
      | { __typename: 'SingleNFTOffer' }
      | {
          __typename: 'SingleNFTOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
          nft: {
            __typename?: 'NFT';
            tokenId: bigint;
            collection?: {
              __typename?: 'Collection';
              slug: string;
              contractData: {
                __typename?: 'ContractData';
                contractAddress: Address;
                blockchain: string;
              };
            } | null;
          };
        }
      | {
          __typename: 'StealthMaskedOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'TraitOffer' }
      | {
          __typename: 'TraitOrder';
          id: string;
          createdDate: Date;
          expiration: Date;
          price: bigint;
          maker: Address;
          marketPlace: string;
          currency: { __typename?: 'Currency'; address: Address; symbol: string; decimals: number };
        }
      | { __typename: 'Transfer' };
  };
};

export type ActivityOffersSubscriptionVariables = Exact<{
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  slugs?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
}>;

export type ActivityOffersSubscription = {
  __typename?: 'Subscription';
  activityUpdates: {
    __typename?: 'ActivityUpdate';
    event:
      | {
          __typename: 'BidWithLoanOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
        }
      | {
          __typename: 'BuyNowPayLaterOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
        }
      | { __typename: 'CollectionOffer' }
      | {
          __typename: 'CollectionOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
          collectionId: number;
        }
      | { __typename: 'Deal' }
      | { __typename: 'LoanAuctioned' }
      | { __typename: 'LoanDefaulted' }
      | { __typename: 'LoanExtended' }
      | { __typename: 'LoanForeclosed' }
      | { __typename: 'LoanInitiated' }
      | { __typename: 'LoanListingEvent' }
      | { __typename: 'LoanRefinanced' }
      | { __typename: 'LoanRefinancedFromOffers' }
      | { __typename: 'LoanRepaid' }
      | { __typename: 'LoanSentToAuction' }
      | { __typename: 'Mint' }
      | {
          __typename: 'MultipleTraitOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
          collectionId: number;
          traits: Array<{ __typename?: 'Trait'; id: string }>;
        }
      | { __typename: 'OffChainSale' }
      | { __typename: 'Renegotiation' }
      | { __typename: 'Sale' }
      | {
          __typename: 'SellAndRepayOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
        }
      | {
          __typename: 'SetBidOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
        }
      | { __typename: 'SetOffer' }
      | { __typename: 'SingleNFTOffer' }
      | {
          __typename: 'SingleNFTOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
          nftId: number;
        }
      | {
          __typename: 'StealthMaskedOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
        }
      | { __typename: 'TraitOffer' }
      | {
          __typename: 'TraitOrder';
          id: string;
          maker: Address;
          price: bigint;
          currencyAddress: Address;
          expiration: Date;
          maxExecutions: number;
          collectionId: number;
          traitId: number;
        }
      | { __typename: 'Transfer' };
  };
};

export type ActivitySalesSubscriptionVariables = Exact<{
  marketplaces?: InputMaybe<Array<MarketPlaceType> | MarketPlaceType>;
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  slugs?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  blockchains?: InputMaybe<Array<BlockchainEnum> | BlockchainEnum>;
  artists?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
}>;

export type ActivitySalesSubscription = {
  __typename?: 'Subscription';
  activityUpdates: {
    __typename?: 'ActivityUpdate';
    event:
      | { __typename: 'BidWithLoanOrder' }
      | { __typename: 'BuyNowPayLaterOrder' }
      | { __typename: 'CollectionOffer' }
      | { __typename: 'CollectionOrder' }
      | { __typename: 'Deal' }
      | { __typename: 'LoanAuctioned' }
      | { __typename: 'LoanDefaulted' }
      | { __typename: 'LoanExtended' }
      | { __typename: 'LoanForeclosed' }
      | { __typename: 'LoanInitiated' }
      | { __typename: 'LoanListingEvent' }
      | { __typename: 'LoanRefinanced' }
      | { __typename: 'LoanRefinancedFromOffers' }
      | { __typename: 'LoanRepaid' }
      | { __typename: 'LoanSentToAuction' }
      | { __typename: 'Mint' }
      | { __typename: 'MultipleTraitOrder' }
      | { __typename: 'OffChainSale' }
      | { __typename: 'Renegotiation' }
      | {
          __typename: 'Sale';
          id: string;
          timestamp: Date;
          txHash: Hash;
          price: bigint;
          currencyAddress: Address;
          usdcPriceAtTimestamp?: number | null;
          sender: Address;
          receiver: Address;
          marketPlace: string;
          nft: {
            __typename?: 'NFT';
            tokenId: bigint;
            collection?: {
              __typename?: 'Collection';
              slug: string;
              contractData: {
                __typename?: 'ContractData';
                contractAddress: Address;
                blockchain: string;
              };
            } | null;
          };
        }
      | { __typename: 'SellAndRepayOrder' }
      | { __typename: 'SetBidOrder' }
      | { __typename: 'SetOffer' }
      | { __typename: 'SingleNFTOffer' }
      | { __typename: 'SingleNFTOrder' }
      | { __typename: 'StealthMaskedOrder' }
      | { __typename: 'TraitOffer' }
      | { __typename: 'TraitOrder' }
      | { __typename: 'Transfer' };
  };
};

export type NativeOrderUpdatesSubscriptionVariables = Exact<{
  collections?: InputMaybe<Array<Scalars['Int']> | Scalars['Int']>;
  slugs?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  change: NativeOrderChange;
}>;

export type NativeOrderUpdatesSubscription = {
  __typename?: 'Subscription';
  nativeOrderUpdates: {
    __typename?: 'NativeOrderUpdate';
    orderId: string;
    originalId: Hash;
    orderType: string;
    isAsk: boolean;
    change: NativeOrderChange;
    collectionId: number;
    slug: string;
    blockchain: string;
    contractAddress: Address;
    tokenId?: bigint | null;
    price: bigint;
    endPrice?: bigint | null;
    netAmount: bigint;
    fees: bigint;
    currencyAddress: Address;
    maker: Address;
    startTime: Date;
    expiration: Date;
    executions: number;
    maxExecutions: number;
    marketPlaceAddress: Address;
    signature: Hex;
    evmOrder?: object | null;
  };
};

export type ActiveOfferNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'offer'
  | 'offerId'
  | 'readOn'
  | 'user'
  | ActiveOfferNotificationKeySpecifier
)[];
export type ActiveOfferNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ActivityKeySpecifier = ('id' | 'timestamp' | 'txHash' | ActivityKeySpecifier)[];
export type ActivityFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ActivityUpdateKeySpecifier = (
  | 'changedAt'
  | 'event'
  | 'removed'
  | ActivityUpdateKeySpecifier
)[];
export type ActivityUpdateFieldPolicy = {
  changedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  event?: FieldPolicy<any> | FieldReadFunction<any>;
  removed?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AddressProfileKeySpecifier = (
  | 'name'
  | 'profilePictureUrl'
  | AddressProfileKeySpecifier
)[];
export type AddressProfileFieldPolicy = {
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ApprovalExposureKeySpecifier = (
  | 'contractAddress'
  | 'exposedValueUsd'
  | 'heldCount'
  | 'isStandard'
  | 'nfts'
  | 'operator'
  | 'operatorKind'
  | 'operatorName'
  | 'owner'
  | ApprovalExposureKeySpecifier
)[];
export type ApprovalExposureFieldPolicy = {
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  exposedValueUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  heldCount?: FieldPolicy<any> | FieldReadFunction<any>;
  isStandard?: FieldPolicy<any> | FieldReadFunction<any>;
  nfts?: FieldPolicy<any> | FieldReadFunction<any>;
  operator?: FieldPolicy<any> | FieldReadFunction<any>;
  operatorKind?: FieldPolicy<any> | FieldReadFunction<any>;
  operatorName?: FieldPolicy<any> | FieldReadFunction<any>;
  owner?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ApprovalExposuresKeySpecifier = (
  | 'exposures'
  | 'incompleteOwners'
  | ApprovalExposuresKeySpecifier
)[];
export type ApprovalExposuresFieldPolicy = {
  exposures?: FieldPolicy<any> | FieldReadFunction<any>;
  incompleteOwners?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistKeySpecifier = (
  | 'artistType'
  | 'artworksCount'
  | 'bio'
  | 'collectionsCount'
  | 'dailyVolume7d'
  | 'ethMintAddresses'
  | 'floorPrice'
  | 'followersCount'
  | 'id'
  | 'image'
  | 'isFollowed'
  | 'lastMint'
  | 'latestWork'
  | 'marketCap'
  | 'marketStats'
  | 'name'
  | 'numberOfNftsOwned'
  | 'numberOfPricedNfts'
  | 'sales'
  | 'sales1d'
  | 'slug'
  | 'socials'
  | 'topCollections'
  | 'topCollectors'
  | 'topWorks'
  | 'totalVolume'
  | 'uniqueCollectors'
  | 'viewerCanManage'
  | 'volume'
  | 'volume1d'
  | 'volumeChange'
  | 'websites'
  | ArtistKeySpecifier
)[];
export type ArtistFieldPolicy = {
  artistType?: FieldPolicy<any> | FieldReadFunction<any>;
  artworksCount?: FieldPolicy<any> | FieldReadFunction<any>;
  bio?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  dailyVolume7d?: FieldPolicy<any> | FieldReadFunction<any>;
  ethMintAddresses?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  followersCount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  isFollowed?: FieldPolicy<any> | FieldReadFunction<any>;
  lastMint?: FieldPolicy<any> | FieldReadFunction<any>;
  latestWork?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCap?: FieldPolicy<any> | FieldReadFunction<any>;
  marketStats?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfNftsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfPricedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  sales?: FieldPolicy<any> | FieldReadFunction<any>;
  sales1d?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  socials?: FieldPolicy<any> | FieldReadFunction<any>;
  topCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  topCollectors?: FieldPolicy<any> | FieldReadFunction<any>;
  topWorks?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueCollectors?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCanManage?: FieldPolicy<any> | FieldReadFunction<any>;
  volume?: FieldPolicy<any> | FieldReadFunction<any>;
  volume1d?: FieldPolicy<any> | FieldReadFunction<any>;
  volumeChange?: FieldPolicy<any> | FieldReadFunction<any>;
  websites?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistCatalogEntryKeySpecifier = (
  | 'firstMintDate'
  | 'id'
  | 'item'
  | 'itemsCount'
  | 'lastSale'
  | 'ownersCount'
  | 'previewNfts'
  | 'price'
  | 'sales1d'
  | 'topOffer'
  | 'topOwners'
  | 'volume1d'
  | ArtistCatalogEntryKeySpecifier
)[];
export type ArtistCatalogEntryFieldPolicy = {
  firstMintDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  item?: FieldPolicy<any> | FieldReadFunction<any>;
  itemsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  lastSale?: FieldPolicy<any> | FieldReadFunction<any>;
  ownersCount?: FieldPolicy<any> | FieldReadFunction<any>;
  previewNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  sales1d?: FieldPolicy<any> | FieldReadFunction<any>;
  topOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  topOwners?: FieldPolicy<any> | FieldReadFunction<any>;
  volume1d?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistCatalogEntryConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ArtistCatalogEntryConnectionKeySpecifier
)[];
export type ArtistCatalogEntryConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistCatalogEntryEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ArtistCatalogEntryEdgeKeySpecifier
)[];
export type ArtistCatalogEntryEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ArtistConnectionKeySpecifier
)[];
export type ArtistConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistDropNotificationKeySpecifier = (
  | 'announcementKind'
  | 'createdOn'
  | 'drop'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | ArtistDropNotificationKeySpecifier
)[];
export type ArtistDropNotificationFieldPolicy = {
  announcementKind?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  drop?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistEdgeKeySpecifier = ('cursor' | 'node' | ArtistEdgeKeySpecifier)[];
export type ArtistEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderKeySpecifier = (
  | 'activity'
  | 'address'
  | 'addressType'
  | 'editionsOwned'
  | 'firstAcquired'
  | 'id'
  | 'lastAcquired'
  | 'name'
  | 'oneOfOnesOwned'
  | 'ownedAmount'
  | 'pfpsOwned'
  | 'previewItems'
  | 'profilePictureUrl'
  | 'seriesOwned'
  | ArtistHolderKeySpecifier
)[];
export type ArtistHolderFieldPolicy = {
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  addressType?: FieldPolicy<any> | FieldReadFunction<any>;
  editionsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  firstAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lastAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  oneOfOnesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  ownedAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  pfpsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  previewItems?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  seriesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ArtistHolderConnectionKeySpecifier
)[];
export type ArtistHolderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderEdgeKeySpecifier = ('cursor' | 'node' | ArtistHolderEdgeKeySpecifier)[];
export type ArtistHolderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderInsightsKeySpecifier = (
  | 'artworks'
  | 'buckets'
  | 'editions'
  | 'everyTypeHolders'
  | 'holders'
  | 'items'
  | 'largestHolderAddress'
  | 'largestHolderItems'
  | 'majorityHolders'
  | 'multiCollectionHolders'
  | 'oneOfOnes'
  | 'pfps'
  | 'series'
  | 'singletonHolders'
  | 'topTenItems'
  | 'unclassified'
  | ArtistHolderInsightsKeySpecifier
)[];
export type ArtistHolderInsightsFieldPolicy = {
  artworks?: FieldPolicy<any> | FieldReadFunction<any>;
  buckets?: FieldPolicy<any> | FieldReadFunction<any>;
  editions?: FieldPolicy<any> | FieldReadFunction<any>;
  everyTypeHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  holders?: FieldPolicy<any> | FieldReadFunction<any>;
  items?: FieldPolicy<any> | FieldReadFunction<any>;
  largestHolderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  largestHolderItems?: FieldPolicy<any> | FieldReadFunction<any>;
  majorityHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  multiCollectionHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  oneOfOnes?: FieldPolicy<any> | FieldReadFunction<any>;
  pfps?: FieldPolicy<any> | FieldReadFunction<any>;
  series?: FieldPolicy<any> | FieldReadFunction<any>;
  singletonHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  topTenItems?: FieldPolicy<any> | FieldReadFunction<any>;
  unclassified?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderPopulationConnectionKeySpecifier = (
  | 'edges'
  | 'insights'
  | 'pageInfo'
  | 'populationCount'
  | 'totalCount'
  | 'wallet'
  | ArtistHolderPopulationConnectionKeySpecifier
)[];
export type ArtistHolderPopulationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  insights?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  populationCount?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
  wallet?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderSizeBucketKeySpecifier = (
  | 'holders'
  | 'items'
  | 'maximum'
  | 'minimum'
  | ArtistHolderSizeBucketKeySpecifier
)[];
export type ArtistHolderSizeBucketFieldPolicy = {
  holders?: FieldPolicy<any> | FieldReadFunction<any>;
  items?: FieldPolicy<any> | FieldReadFunction<any>;
  maximum?: FieldPolicy<any> | FieldReadFunction<any>;
  minimum?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderV2KeySpecifier = (
  | 'activity'
  | 'address'
  | 'addressType'
  | 'editionsOwned'
  | 'firstAcquired'
  | 'id'
  | 'lastAcquired'
  | 'name'
  | 'oneOfOnesOwned'
  | 'ownedAmount'
  | 'pfpsOwned'
  | 'previewItems'
  | 'profilePictureUrl'
  | 'seriesOwned'
  | 'unclassifiedOwned'
  | ArtistHolderV2KeySpecifier
)[];
export type ArtistHolderV2FieldPolicy = {
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  addressType?: FieldPolicy<any> | FieldReadFunction<any>;
  editionsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  firstAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lastAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  oneOfOnesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  ownedAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  pfpsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  previewItems?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  seriesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  unclassifiedOwned?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderV2ConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ArtistHolderV2ConnectionKeySpecifier
)[];
export type ArtistHolderV2ConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHolderV2EdgeKeySpecifier = ('cursor' | 'node' | ArtistHolderV2EdgeKeySpecifier)[];
export type ArtistHolderV2EdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHoldingKeySpecifier = (
  | 'itemType'
  | 'nft'
  | 'quantity'
  | ArtistHoldingKeySpecifier
)[];
export type ArtistHoldingFieldPolicy = {
  itemType?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHoldingConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ArtistHoldingConnectionKeySpecifier
)[];
export type ArtistHoldingConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistHoldingEdgeKeySpecifier = ('cursor' | 'node' | ArtistHoldingEdgeKeySpecifier)[];
export type ArtistHoldingEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistLatestWorkKeySpecifier = (
  | 'item'
  | 'kind'
  | 'releasedAt'
  | ArtistLatestWorkKeySpecifier
)[];
export type ArtistLatestWorkFieldPolicy = {
  item?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  releasedAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistMarketStatsKeySpecifier = (
  | 'activeLoansCount'
  | 'outstandingDebtUsd'
  | 'salesCount7d'
  | 'salesCount30d'
  | 'salesCount365d'
  | 'salesVolumeUsd7d'
  | 'salesVolumeUsd30d'
  | 'salesVolumeUsd365d'
  | ArtistMarketStatsKeySpecifier
)[];
export type ArtistMarketStatsFieldPolicy = {
  activeLoansCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingDebtUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount7d?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount30d?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount365d?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolumeUsd7d?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolumeUsd30d?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolumeUsd365d?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistRankedHolderKeySpecifier = (
  | 'activity'
  | 'address'
  | 'addressType'
  | 'editionsOwned'
  | 'firstAcquired'
  | 'id'
  | 'lastAcquired'
  | 'name'
  | 'oneOfOnesOwned'
  | 'ownedAmount'
  | 'pageAfter'
  | 'pfpsOwned'
  | 'populationRank'
  | 'previewItems'
  | 'profilePictureUrl'
  | 'seriesOwned'
  | 'unclassifiedOwned'
  | 'value'
  | ArtistRankedHolderKeySpecifier
)[];
export type ArtistRankedHolderFieldPolicy = {
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  addressType?: FieldPolicy<any> | FieldReadFunction<any>;
  editionsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  firstAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lastAcquired?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  oneOfOnesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  ownedAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  pageAfter?: FieldPolicy<any> | FieldReadFunction<any>;
  pfpsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  populationRank?: FieldPolicy<any> | FieldReadFunction<any>;
  previewItems?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  seriesOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  unclassifiedOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistRankedHolderEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ArtistRankedHolderEdgeKeySpecifier
)[];
export type ArtistRankedHolderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ArtistsMarketSummaryKeySpecifier = (
  | 'mostSoldArtist'
  | 'mostSoldSales'
  | 'sales'
  | 'topSale'
  | 'volume'
  | ArtistsMarketSummaryKeySpecifier
)[];
export type ArtistsMarketSummaryFieldPolicy = {
  mostSoldArtist?: FieldPolicy<any> | FieldReadFunction<any>;
  mostSoldSales?: FieldPolicy<any> | FieldReadFunction<any>;
  sales?: FieldPolicy<any> | FieldReadFunction<any>;
  topSale?: FieldPolicy<any> | FieldReadFunction<any>;
  volume?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AskCancelledNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'order'
  | 'orderId'
  | 'readOn'
  | 'user'
  | AskCancelledNotificationKeySpecifier
)[];
export type AskCancelledNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AskCreatedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'order'
  | 'orderId'
  | 'readOn'
  | 'user'
  | AskCreatedNotificationKeySpecifier
)[];
export type AskCreatedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AssetKeySpecifier = (
  | 'accessTypeName'
  | 'cacheUrl'
  | 'contentTypeMime'
  | 'data'
  | 'id'
  | AssetKeySpecifier
)[];
export type AssetFieldPolicy = {
  accessTypeName?: FieldPolicy<any> | FieldReadFunction<any>;
  cacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  contentTypeMime?: FieldPolicy<any> | FieldReadFunction<any>;
  data?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionKeySpecifier = (
  | 'duration'
  | 'endTime'
  | 'highestBid'
  | 'id'
  | 'loan'
  | 'minBid'
  | 'originator'
  | 'settler'
  | 'startTime'
  | 'status'
  | 'triggerFee'
  | AuctionKeySpecifier
)[];
export type AuctionFieldPolicy = {
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  endTime?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  minBid?: FieldPolicy<any> | FieldReadFunction<any>;
  originator?: FieldPolicy<any> | FieldReadFunction<any>;
  settler?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  triggerFee?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionBidConfirmationNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'bid'
  | 'bidId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | AuctionBidConfirmationNotificationKeySpecifier
)[];
export type AuctionBidConfirmationNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  bid?: FieldPolicy<any> | FieldReadFunction<any>;
  bidId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | AuctionConnectionKeySpecifier
)[];
export type AuctionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionEdgeKeySpecifier = ('cursor' | 'node' | AuctionEdgeKeySpecifier)[];
export type AuctionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionEndedNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | AuctionEndedNotificationKeySpecifier
)[];
export type AuctionEndedNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionStartedNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | AuctionStartedNotificationKeySpecifier
)[];
export type AuctionStartedNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionToSettleKeySpecifier = (
  | 'auction'
  | 'deadline'
  | 'kind'
  | 'subjectId'
  | 'winningBid'
  | AuctionToSettleKeySpecifier
)[];
export type AuctionToSettleFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
  winningBid?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AuctionWonNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | AuctionWonNotificationKeySpecifier
)[];
export type AuctionWonNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AutoBidRuleKeySpecifier = (
  | 'activeRung'
  | 'capacity'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'currencyAddress'
  | 'expiration'
  | 'fills'
  | 'floorCap'
  | 'id'
  | 'maker'
  | 'marginBps'
  | 'maxPrice'
  | 'minPrice'
  | 'mode'
  | 'outbidBeyondMax'
  | 'outbidIncrement'
  | 'parkedReason'
  | 'rungs'
  | 'spent'
  | 'status'
  | 'stoppedReason'
  | 'updatedDate'
  | AutoBidRuleKeySpecifier
)[];
export type AutoBidRuleFieldPolicy = {
  activeRung?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  fills?: FieldPolicy<any> | FieldReadFunction<any>;
  floorCap?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  marginBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  minPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  mode?: FieldPolicy<any> | FieldReadFunction<any>;
  outbidBeyondMax?: FieldPolicy<any> | FieldReadFunction<any>;
  outbidIncrement?: FieldPolicy<any> | FieldReadFunction<any>;
  parkedReason?: FieldPolicy<any> | FieldReadFunction<any>;
  rungs?: FieldPolicy<any> | FieldReadFunction<any>;
  spent?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stoppedReason?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AutoBidRuleConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | AutoBidRuleConnectionKeySpecifier
)[];
export type AutoBidRuleConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AutoBidRuleEdgeKeySpecifier = ('cursor' | 'node' | AutoBidRuleEdgeKeySpecifier)[];
export type AutoBidRuleEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type AutoBidRungKeySpecifier = ('order' | 'position' | 'price' | AutoBidRungKeySpecifier)[];
export type AutoBidRungFieldPolicy = {
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  position?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BestOfferKeySpecifier = (
  | 'duration'
  | 'eaprBps'
  | 'netPrincipal'
  | 'offer'
  | 'roles'
  | 'score'
  | BestOfferKeySpecifier
)[];
export type BestOfferFieldPolicy = {
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  eaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  roles?: FieldPolicy<any> | FieldReadFunction<any>;
  score?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BestOfferImprovedNotificationKeySpecifier = (
  | 'collection'
  | 'createdOn'
  | 'currency'
  | 'id'
  | 'netAmount'
  | 'notificationType'
  | 'previousNetAmount'
  | 'readOn'
  | 'user'
  | BestOfferImprovedNotificationKeySpecifier
)[];
export type BestOfferImprovedNotificationFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  previousNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidKeySpecifier = (
  | 'amount'
  | 'auction'
  | 'auctionId'
  | 'bidder'
  | 'bidderName'
  | 'bidderProfilePictureUrl'
  | 'id'
  | 'indexInBlock'
  | 'timestamp'
  | 'txHash'
  | BidKeySpecifier
)[];
export type BidFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  bidder?: FieldPolicy<any> | FieldReadFunction<any>;
  bidderName?: FieldPolicy<any> | FieldReadFunction<any>;
  bidderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidBudgetKeySpecifier = (
  | 'cancelled'
  | 'currencyAddress'
  | 'id'
  | 'maker'
  | 'maxQuantity'
  | 'maxSpend'
  | 'zoneHash'
  | BidBudgetKeySpecifier
)[];
export type BidBudgetFieldPolicy = {
  cancelled?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  maxQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSpend?: FieldPolicy<any> | FieldReadFunction<any>;
  zoneHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | BidConnectionKeySpecifier
)[];
export type BidConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidEdgeKeySpecifier = ('cursor' | 'node' | BidEdgeKeySpecifier)[];
export type BidEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidHistoryKeySpecifier = ('price' | 'timestamp' | 'value' | BidHistoryKeySpecifier)[];
export type BidHistoryFieldPolicy = {
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidNearListingNotificationKeySpecifier = (
  | 'bidCurrency'
  | 'bidNetAmount'
  | 'createdOn'
  | 'id'
  | 'nft'
  | 'nftId'
  | 'notificationType'
  | 'order'
  | 'orderId'
  | 'readOn'
  | 'threshold'
  | 'user'
  | BidNearListingNotificationKeySpecifier
)[];
export type BidNearListingNotificationFieldPolicy = {
  bidCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  bidNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  threshold?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidUpdatesKeySpecifier = ('bids' | 'resync' | BidUpdatesKeySpecifier)[];
export type BidUpdatesFieldPolicy = {
  bids?: FieldPolicy<any> | FieldReadFunction<any>;
  resync?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidWithLoanFillKeySpecifier = (
  | 'emitCalldata'
  | 'purchaseBundlerAddress'
  | 'seaportAddress'
  | 'validateCalldata'
  | BidWithLoanFillKeySpecifier
)[];
export type BidWithLoanFillFieldPolicy = {
  emitCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  purchaseBundlerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  seaportAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  validateCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BidWithLoanOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'downPayment'
  | 'emitCalldata'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'fillServed'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'loanDuration'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nft'
  | 'nftId'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | BidWithLoanOrderKeySpecifier
)[];
export type BidWithLoanOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  downPayment?: FieldPolicy<any> | FieldReadFunction<any>;
  emitCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  fillServed?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  loanDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BigIntCurrencyAmountKeySpecifier = (
  | 'amount'
  | 'currency'
  | BigIntCurrencyAmountKeySpecifier
)[];
export type BigIntCurrencyAmountFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BlendLienKeySpecifier = (
  | 'amount'
  | 'auctionDuration'
  | 'auctionStartBlock'
  | 'borrower'
  | 'collection'
  | 'lastEventBlock'
  | 'lender'
  | 'lienId'
  | 'rate'
  | 'startTime'
  | 'tokenId'
  | BlendLienKeySpecifier
)[];
export type BlendLienFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionStartBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  borrower?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  lastEventBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  lender?: FieldPolicy<any> | FieldReadFunction<any>;
  lienId?: FieldPolicy<any> | FieldReadFunction<any>;
  rate?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BorrowerRequestKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'loan'
  | 'renegotiationRequest'
  | 'subjectId'
  | 'topUpRequest'
  | BorrowerRequestKeySpecifier
)[];
export type BorrowerRequestFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiationRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
  topUpRequest?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BulkNFTOrdersResultKeySpecifier = (
  | 'openSeaListings'
  | 'orders'
  | BulkNFTOrdersResultKeySpecifier
)[];
export type BulkNFTOrdersResultFieldPolicy = {
  openSeaListings?: FieldPolicy<any> | FieldReadFunction<any>;
  orders?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type BuyNowPayLaterOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'emitCalldata'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nft'
  | 'nftId'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | BuyNowPayLaterOrderKeySpecifier
)[];
export type BuyNowPayLaterOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  emitCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CancelAllOrdersCalldataKeySpecifier = (
  | 'calldata'
  | 'marketPlaceAddress'
  | CancelAllOrdersCalldataKeySpecifier
)[];
export type CancelAllOrdersCalldataFieldPolicy = {
  calldata?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CancelTradeOrdersResultKeySpecifier = (
  | 'cancelOrdersCalldata'
  | 'cancelledOrders'
  | 'onChainOrderIds'
  | CancelTradeOrdersResultKeySpecifier
)[];
export type CancelTradeOrdersResultFieldPolicy = {
  cancelOrdersCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelledOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  onChainOrderIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionKeySpecifier = (
  | 'actionsEnabled'
  | 'artistArtworksCount'
  | 'artistFloorPrice'
  | 'artistNumberOfSales1d'
  | 'artistTopCollectors'
  | 'artistTopWorks'
  | 'artistTotalVolume1d'
  | 'artistUniqueCollectorsCount'
  | 'artists'
  | 'authorizerZone'
  | 'bannerImage'
  | 'bestOffer'
  | 'bestOffersByDuration'
  | 'collectionBidsEnabled'
  | 'collectionUrl'
  | 'contractData'
  | 'description'
  | 'discordUrl'
  | 'editionIds'
  | 'erc1155Supply'
  | 'externalUrl'
  | 'followersCount'
  | 'genre'
  | 'hasTransferValidator'
  | 'holderStatistics'
  | 'id'
  | 'image'
  | 'imageId'
  | 'inLiquidityProgram'
  | 'isFollowed'
  | 'itemType'
  | 'loansEnabled'
  | 'maxNetPrincipalOffer'
  | 'name'
  | 'nftsCount'
  | 'platformFees'
  | 'platformTags'
  | 'previewNfts'
  | 'rarityEnabled'
  | 'royalties'
  | 'seaportConduitKey'
  | 'slug'
  | 'statistics'
  | 'supply'
  | 'tags'
  | 'topNfts'
  | 'traitOffersEnabled'
  | 'twitterUsername'
  | 'uniqueCollectors'
  | 'verified'
  | 'whitelistedSupply'
  | 'wrappedCollection'
  | 'wrappedCollectionId'
  | 'wrapperCollections'
  | CollectionKeySpecifier
)[];
export type CollectionFieldPolicy = {
  actionsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  artistArtworksCount?: FieldPolicy<any> | FieldReadFunction<any>;
  artistFloorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  artistNumberOfSales1d?: FieldPolicy<any> | FieldReadFunction<any>;
  artistTopCollectors?: FieldPolicy<any> | FieldReadFunction<any>;
  artistTopWorks?: FieldPolicy<any> | FieldReadFunction<any>;
  artistTotalVolume1d?: FieldPolicy<any> | FieldReadFunction<any>;
  artistUniqueCollectorsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  artists?: FieldPolicy<any> | FieldReadFunction<any>;
  authorizerZone?: FieldPolicy<any> | FieldReadFunction<any>;
  bannerImage?: FieldPolicy<any> | FieldReadFunction<any>;
  bestOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  bestOffersByDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionBidsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  contractData?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  discordUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  editionIds?: FieldPolicy<any> | FieldReadFunction<any>;
  erc1155Supply?: FieldPolicy<any> | FieldReadFunction<any>;
  externalUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  followersCount?: FieldPolicy<any> | FieldReadFunction<any>;
  genre?: FieldPolicy<any> | FieldReadFunction<any>;
  hasTransferValidator?: FieldPolicy<any> | FieldReadFunction<any>;
  holderStatistics?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  imageId?: FieldPolicy<any> | FieldReadFunction<any>;
  inLiquidityProgram?: FieldPolicy<any> | FieldReadFunction<any>;
  isFollowed?: FieldPolicy<any> | FieldReadFunction<any>;
  itemType?: FieldPolicy<any> | FieldReadFunction<any>;
  loansEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxNetPrincipalOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  nftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  platformTags?: FieldPolicy<any> | FieldReadFunction<any>;
  previewNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  rarityEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  royalties?: FieldPolicy<any> | FieldReadFunction<any>;
  seaportConduitKey?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  supply?: FieldPolicy<any> | FieldReadFunction<any>;
  tags?: FieldPolicy<any> | FieldReadFunction<any>;
  topNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  traitOffersEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  twitterUsername?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueCollectors?: FieldPolicy<any> | FieldReadFunction<any>;
  verified?: FieldPolicy<any> | FieldReadFunction<any>;
  whitelistedSupply?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedCollectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  wrapperCollections?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | CollectionConnectionKeySpecifier
)[];
export type CollectionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionEdgeKeySpecifier = ('cursor' | 'node' | CollectionEdgeKeySpecifier)[];
export type CollectionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionEventsCountByDayAndCurrencyKeySpecifier = (
  | 'auctions'
  | 'buyouts'
  | 'defaults'
  | 'foreclosings'
  | 'originations'
  | 'refinancings'
  | 'renegotiations'
  | 'repayments'
  | 'topUps'
  | CollectionEventsCountByDayAndCurrencyKeySpecifier
)[];
export type CollectionEventsCountByDayAndCurrencyFieldPolicy = {
  auctions?: FieldPolicy<any> | FieldReadFunction<any>;
  buyouts?: FieldPolicy<any> | FieldReadFunction<any>;
  defaults?: FieldPolicy<any> | FieldReadFunction<any>;
  foreclosings?: FieldPolicy<any> | FieldReadFunction<any>;
  originations?: FieldPolicy<any> | FieldReadFunction<any>;
  refinancings?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiations?: FieldPolicy<any> | FieldReadFunction<any>;
  repayments?: FieldPolicy<any> | FieldReadFunction<any>;
  topUps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionFloorChangeKeySpecifier = (
  | 'change'
  | 'collection'
  | CollectionFloorChangeKeySpecifier
)[];
export type CollectionFloorChangeFieldPolicy = {
  change?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionHolderStatisticsKeySpecifier = (
  | 'collectionId'
  | 'holders'
  | 'id'
  | 'items'
  | 'nakamotoCoefficient'
  | 'netBuyers30Days'
  | 'netSellers30Days'
  | 'newHolders30Days'
  | 'supply'
  | 'timestamp'
  | 'top10Count'
  | 'top10NetFlow30Days'
  | 'topHolderAddress'
  | 'topHolderCount'
  | 'topHolders'
  | 'topMoverAddress'
  | 'topMoverNetFlow30Days'
  | 'uniqueHolders'
  | CollectionHolderStatisticsKeySpecifier
)[];
export type CollectionHolderStatisticsFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  holders?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  items?: FieldPolicy<any> | FieldReadFunction<any>;
  nakamotoCoefficient?: FieldPolicy<any> | FieldReadFunction<any>;
  netBuyers30Days?: FieldPolicy<any> | FieldReadFunction<any>;
  netSellers30Days?: FieldPolicy<any> | FieldReadFunction<any>;
  newHolders30Days?: FieldPolicy<any> | FieldReadFunction<any>;
  supply?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  top10Count?: FieldPolicy<any> | FieldReadFunction<any>;
  top10NetFlow30Days?: FieldPolicy<any> | FieldReadFunction<any>;
  topHolderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  topHolderCount?: FieldPolicy<any> | FieldReadFunction<any>;
  topHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  topMoverAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  topMoverNetFlow30Days?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueHolders?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionLoansDataKeySpecifier = (
  | 'maxAprBps'
  | 'maxPrincipalAmount'
  | 'maxRemainingTime'
  | 'minAprBps'
  | 'minPrincipalAmount'
  | 'minRemainingTime'
  | CollectionLoansDataKeySpecifier
)[];
export type CollectionLoansDataFieldPolicy = {
  maxAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  maxRemainingTime?: FieldPolicy<any> | FieldReadFunction<any>;
  minAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  minPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  minRemainingTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionMarketDepthKeySpecifier = (
  | 'asOf'
  | 'asks'
  | 'bids'
  | 'nativeCurrencyAddress'
  | 'omittedCount'
  | CollectionMarketDepthKeySpecifier
)[];
export type CollectionMarketDepthFieldPolicy = {
  asOf?: FieldPolicy<any> | FieldReadFunction<any>;
  asks?: FieldPolicy<any> | FieldReadFunction<any>;
  bids?: FieldPolicy<any> | FieldReadFunction<any>;
  nativeCurrencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  omittedCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionOfferKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'capacity'
  | 'collateralAddress'
  | 'collection'
  | 'collectionId'
  | 'consumedCapacity'
  | 'contractAddress'
  | 'createdDate'
  | 'currency'
  | 'duration'
  | 'expirationTime'
  | 'fee'
  | 'hidden'
  | 'id'
  | 'lenderAddress'
  | 'lenderAllowance'
  | 'lenderAvailableBalance'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'lenderRefinanceDisabled'
  | 'maxPrincipal'
  | 'maxSeniorRepayment'
  | 'maxTrancheFloor'
  | 'netPrincipal'
  | 'nftId'
  | 'offerHash'
  | 'offerId'
  | 'principalAddress'
  | 'principalAmount'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'statistics'
  | 'status'
  | 'timestamp'
  | 'validators'
  | CollectionOfferKeySpecifier
)[];
export type CollectionOfferFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAllowance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAvailableBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSeniorRepayment?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTrancheFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  validators?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionOfferStatisticsKeySpecifier = (
  | 'acceptedLoans'
  | 'consumedCapacity'
  | CollectionOfferStatisticsKeySpecifier
)[];
export type CollectionOfferStatisticsFieldPolicy = {
  acceptedLoans?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | CollectionOrderKeySpecifier
)[];
export type CollectionOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionStatisticsKeySpecifier = (
  | 'bestOffer'
  | 'burnedNftsCount'
  | 'floorPrice'
  | 'floorPrice1d'
  | 'floorPrice7d'
  | 'floorPrice30d'
  | 'floorPriceAt'
  | 'floorPriceHistory'
  | 'highestApplicableBid'
  | 'highestBid'
  | 'loanInsights'
  | 'maxAskPrice'
  | 'medianLoanValue'
  | 'minAskPrice'
  | 'nftsCount'
  | 'numberOfListings'
  | 'numberOfNftsOwned'
  | 'numberOfOffers'
  | 'numberOfOffersForCurrencies'
  | 'numberOfPricedNfts'
  | 'numberOfSales1d'
  | 'numberOfSales7d'
  | 'numberOfSales30d'
  | 'numberOfUnitsOwned'
  | 'outstandingLoanCount'
  | 'outstandingNftsCount'
  | 'outstandingPrincipal'
  | 'percentageInOutstandingLoans'
  | 'repaymentRate'
  | 'saleInsights'
  | 'topBidHistory'
  | 'totalLoanVolume'
  | 'totalLoanVolume1d'
  | 'totalLoanVolume1m'
  | 'totalLoanVolume1w'
  | 'totalLoanVolume1y'
  | 'totalLoanVolume2m'
  | 'totalLoanVolume3m'
  | 'totalLoanVolume4m'
  | 'totalOutstandingPrincipal'
  | 'totalVolume'
  | 'totalVolume1d'
  | 'totalVolume1m'
  | 'totalVolume1w'
  | 'totalVolume1y'
  | 'totalVolume3m'
  | CollectionStatisticsKeySpecifier
)[];
export type CollectionStatisticsFieldPolicy = {
  bestOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  burnedNftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPrice1d?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPrice7d?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPrice30d?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceAt?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  highestApplicableBid?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  loanInsights?: FieldPolicy<any> | FieldReadFunction<any>;
  maxAskPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  medianLoanValue?: FieldPolicy<any> | FieldReadFunction<any>;
  minAskPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  nftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfListings?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfNftsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfOffers?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfOffersForCurrencies?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfPricedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfSales1d?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfSales7d?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfSales30d?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfUnitsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingLoanCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingNftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  percentageInOutstandingLoans?: FieldPolicy<any> | FieldReadFunction<any>;
  repaymentRate?: FieldPolicy<any> | FieldReadFunction<any>;
  saleInsights?: FieldPolicy<any> | FieldReadFunction<any>;
  topBidHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume1d?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume1m?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume1w?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume1y?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume2m?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume3m?: FieldPolicy<any> | FieldReadFunction<any>;
  totalLoanVolume4m?: FieldPolicy<any> | FieldReadFunction<any>;
  totalOutstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume1d?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume1m?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume1w?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume1y?: FieldPolicy<any> | FieldReadFunction<any>;
  totalVolume3m?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionValuationKeySpecifier = (
  | 'collection'
  | 'unvaluedNfts'
  | 'value'
  | 'valuedNfts'
  | CollectionValuationKeySpecifier
)[];
export type CollectionValuationFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  unvaluedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
  valuedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CollectionsSnapshotKeySpecifier = (
  | 'collectionsCount'
  | 'marketCapChange'
  | 'marketCapHistory'
  | 'marketCapUsd'
  | 'topGainer'
  | 'topLoser'
  | 'volumeHistory'
  | 'volumeUsd'
  | CollectionsSnapshotKeySpecifier
)[];
export type CollectionsSnapshotFieldPolicy = {
  collectionsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapChange?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  topGainer?: FieldPolicy<any> | FieldReadFunction<any>;
  topLoser?: FieldPolicy<any> | FieldReadFunction<any>;
  volumeHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  volumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ContractDataKeySpecifier = (
  | 'blockchain'
  | 'contractAddress'
  | 'createdDate'
  | 'creatorAddress'
  | 'id'
  | 'standard'
  | ContractDataKeySpecifier
)[];
export type ContractDataFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  creatorAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  standard?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CurrencyKeySpecifier = (
  | 'address'
  | 'currentEthRate'
  | 'currentUsdcPrice'
  | 'decimals'
  | 'id'
  | 'rateAtTimes'
  | 'symbol'
  | 'usdcPriceAtTimes'
  | CurrencyKeySpecifier
)[];
export type CurrencyFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  currentEthRate?: FieldPolicy<any> | FieldReadFunction<any>;
  currentUsdcPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  decimals?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  rateAtTimes?: FieldPolicy<any> | FieldReadFunction<any>;
  symbol?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimes?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CurrencyAmountKeySpecifier = ('amount' | 'currency' | CurrencyAmountKeySpecifier)[];
export type CurrencyAmountFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CurrencyConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | CurrencyConnectionKeySpecifier
)[];
export type CurrencyConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CurrencyEdgeKeySpecifier = ('cursor' | 'node' | CurrencyEdgeKeySpecifier)[];
export type CurrencyEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type CustomMessageNotificationKeySpecifier = (
  | 'body'
  | 'createdOn'
  | 'id'
  | 'link'
  | 'notificationType'
  | 'readOn'
  | 'title'
  | 'user'
  | CustomMessageNotificationKeySpecifier
)[];
export type CustomMessageNotificationFieldPolicy = {
  body?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  link?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  title?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealKeySpecifier = (
  | 'blockchain'
  | 'counterOfferForId'
  | 'counterOffered'
  | 'createdDate'
  | 'evmOrder'
  | 'executedTxHash'
  | 'expiration'
  | 'id'
  | 'maker'
  | 'makerErc20s'
  | 'makerErc20sAmounts'
  | 'makerName'
  | 'makerNfts'
  | 'makerNftsAmounts'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'nonce'
  | 'signature'
  | 'status'
  | 'taker'
  | 'takerErc20s'
  | 'takerErc20sAmounts'
  | 'takerName'
  | 'takerNfts'
  | 'takerNftsAmounts'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | DealKeySpecifier
)[];
export type DealFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  counterOfferForId?: FieldPolicy<any> | FieldReadFunction<any>;
  counterOffered?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executedTxHash?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerErc20s?: FieldPolicy<any> | FieldReadFunction<any>;
  makerErc20sAmounts?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  makerNftsAmounts?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerErc20s?: FieldPolicy<any> | FieldReadFunction<any>;
  takerErc20sAmounts?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  takerNftsAmounts?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | DealConnectionKeySpecifier
)[];
export type DealConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealEdgeKeySpecifier = ('cursor' | 'node' | DealEdgeKeySpecifier)[];
export type DealEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealExpirationReminderNotificationKeySpecifier = (
  | 'createdOn'
  | 'deal'
  | 'dealId'
  | 'expiresInSeconds'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | DealExpirationReminderNotificationKeySpecifier
)[];
export type DealExpirationReminderNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  deal?: FieldPolicy<any> | FieldReadFunction<any>;
  dealId?: FieldPolicy<any> | FieldReadFunction<any>;
  expiresInSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealNotificationKeySpecifier = (
  | 'createdOn'
  | 'deal'
  | 'dealId'
  | 'eventType'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | DealNotificationKeySpecifier
)[];
export type DealNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  deal?: FieldPolicy<any> | FieldReadFunction<any>;
  dealId?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealReadinessBlockerKeySpecifier = (
  | 'code'
  | 'currencyAddress'
  | 'currentAmount'
  | 'message'
  | 'nftId'
  | 'requiredAmount'
  | 'walletAddress'
  | DealReadinessBlockerKeySpecifier
)[];
export type DealReadinessBlockerFieldPolicy = {
  code?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  currentAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  requiredAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DealReadinessResultKeySpecifier = (
  | 'blockNumber'
  | 'blockers'
  | 'canExecute'
  | 'canStartAcceptance'
  | DealReadinessResultKeySpecifier
)[];
export type DealReadinessResultFieldPolicy = {
  blockNumber?: FieldPolicy<any> | FieldReadFunction<any>;
  blockers?: FieldPolicy<any> | FieldReadFunction<any>;
  canExecute?: FieldPolicy<any> | FieldReadFunction<any>;
  canStartAcceptance?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DefaultedLoanKeySpecifier = (
  | 'canClaim'
  | 'deadline'
  | 'kind'
  | 'loan'
  | 'subjectId'
  | DefaultedLoanKeySpecifier
)[];
export type DefaultedLoanFieldPolicy = {
  canClaim?: FieldPolicy<any> | FieldReadFunction<any>;
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DelegationKeySpecifier = (
  | 'contractAddress'
  | 'delegateTo'
  | 'id'
  | 'nft'
  | 'rights'
  | 'timestamp'
  | DelegationKeySpecifier
)[];
export type DelegationFieldPolicy = {
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  delegateTo?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  rights?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DelegationConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | DelegationConnectionKeySpecifier
)[];
export type DelegationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DelegationEdgeKeySpecifier = ('cursor' | 'node' | DelegationEdgeKeySpecifier)[];
export type DelegationEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropKeySpecifier = (
  | 'agreedFeeBps'
  | 'allowlistMerkleRoot'
  | 'approvedAt'
  | 'artist'
  | 'baseUri'
  | 'collection'
  | 'contractAddress'
  | 'coverUrl'
  | 'createdAt'
  | 'creationTransactionHash'
  | 'description'
  | 'feeRecipient'
  | 'heroUrl'
  | 'id'
  | 'loanPayers'
  | 'maxSupply'
  | 'mintWithLoanEnabled'
  | 'mintedSupply'
  | 'name'
  | 'payoutAddress'
  | 'preRevealUri'
  | 'provenanceHash'
  | 'reviewRequestedAt'
  | 'royaltyBps'
  | 'royaltyReceiver'
  | 'slug'
  | 'stages'
  | 'status'
  | 'symbol'
  | 'termsMismatchAt'
  | 'termsProblems'
  | 'updatedAt'
  | 'viewerCanManage'
  | DropKeySpecifier
)[];
export type DropFieldPolicy = {
  agreedFeeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  allowlistMerkleRoot?: FieldPolicy<any> | FieldReadFunction<any>;
  approvedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  artist?: FieldPolicy<any> | FieldReadFunction<any>;
  baseUri?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  coverUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  creationTransactionHash?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  feeRecipient?: FieldPolicy<any> | FieldReadFunction<any>;
  heroUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loanPayers?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSupply?: FieldPolicy<any> | FieldReadFunction<any>;
  mintWithLoanEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  mintedSupply?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  payoutAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  preRevealUri?: FieldPolicy<any> | FieldReadFunction<any>;
  provenanceHash?: FieldPolicy<any> | FieldReadFunction<any>;
  reviewRequestedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  royaltyBps?: FieldPolicy<any> | FieldReadFunction<any>;
  royaltyReceiver?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  stages?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  symbol?: FieldPolicy<any> | FieldReadFunction<any>;
  termsMismatchAt?: FieldPolicy<any> | FieldReadFunction<any>;
  termsProblems?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerCanManage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | DropConnectionKeySpecifier
)[];
export type DropConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropEdgeKeySpecifier = ('cursor' | 'node' | DropEdgeKeySpecifier)[];
export type DropEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintKeySpecifier = (
  | 'id'
  | 'minter'
  | 'payer'
  | 'quantity'
  | 'stageIndex'
  | 'timestamp'
  | 'txHash'
  | 'unitPrice'
  | DropMintKeySpecifier
)[];
export type DropMintFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  minter?: FieldPolicy<any> | FieldReadFunction<any>;
  payer?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
  stageIndex?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  unitPrice?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | DropMintConnectionKeySpecifier
)[];
export type DropMintConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintEdgeKeySpecifier = ('cursor' | 'node' | DropMintEdgeKeySpecifier)[];
export type DropMintEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintEligibilityKeySpecifier = (
  | 'maxQuantity'
  | 'mintParams'
  | 'proof'
  | 'remainingQuantity'
  | 'stage'
  | DropMintEligibilityKeySpecifier
)[];
export type DropMintEligibilityFieldPolicy = {
  maxQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  mintParams?: FieldPolicy<any> | FieldReadFunction<any>;
  proof?: FieldPolicy<any> | FieldReadFunction<any>;
  remainingQuantity?: FieldPolicy<any> | FieldReadFunction<any>;
  stage?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintParamsKeySpecifier = (
  | 'dropStageIndex'
  | 'endTime'
  | 'feeBps'
  | 'maxTokenSupplyForStage'
  | 'maxTotalMintableByWallet'
  | 'mintPrice'
  | 'restrictFeeRecipients'
  | 'startTime'
  | DropMintParamsKeySpecifier
)[];
export type DropMintParamsFieldPolicy = {
  dropStageIndex?: FieldPolicy<any> | FieldReadFunction<any>;
  endTime?: FieldPolicy<any> | FieldReadFunction<any>;
  feeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTokenSupplyForStage?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTotalMintableByWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  mintPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  restrictFeeRecipients?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintWithLoanFillKeySpecifier = (
  | 'emitCalldata'
  | 'loanContractAddress'
  | 'purchaseBundlerAddress'
  | 'tokenId'
  | 'value'
  | DropMintWithLoanFillKeySpecifier
)[];
export type DropMintWithLoanFillFieldPolicy = {
  emitCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  loanContractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  purchaseBundlerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropMintsUpdateKeySpecifier = (
  | 'drop'
  | 'mints'
  | 'removedMintIds'
  | DropMintsUpdateKeySpecifier
)[];
export type DropMintsUpdateFieldPolicy = {
  drop?: FieldPolicy<any> | FieldReadFunction<any>;
  mints?: FieldPolicy<any> | FieldReadFunction<any>;
  removedMintIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DropStageKeySpecifier = (
  | 'allowlistSize'
  | 'endTime'
  | 'id'
  | 'isPublic'
  | 'maxPerWallet'
  | 'maxStageSupply'
  | 'name'
  | 'price'
  | 'stageIndex'
  | 'startTime'
  | DropStageKeySpecifier
)[];
export type DropStageFieldPolicy = {
  allowlistSize?: FieldPolicy<any> | FieldReadFunction<any>;
  endTime?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isPublic?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPerWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  maxStageSupply?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  stageIndex?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type DueLoanKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'loan'
  | 'subjectId'
  | DueLoanKeySpecifier
)[];
export type DueLoanFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionKeySpecifier = (
  | 'collection'
  | 'collectionId'
  | 'id'
  | 'image'
  | 'isFollowed'
  | 'name'
  | 'offersEnabled'
  | 'sampleNft'
  | 'slug'
  | 'statistics'
  | 'trait'
  | 'traitId'
  | EditionKeySpecifier
)[];
export type EditionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  isFollowed?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  offersEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  sampleNft?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  trait?: FieldPolicy<any> | FieldReadFunction<any>;
  traitId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | EditionConnectionKeySpecifier
)[];
export type EditionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionEdgeKeySpecifier = ('cursor' | 'node' | EditionEdgeKeySpecifier)[];
export type EditionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionLoanOffersHiddenNotificationKeySpecifier = (
  | 'createdOn'
  | 'editionName'
  | 'hiddenOffersCount'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | EditionLoanOffersHiddenNotificationKeySpecifier
)[];
export type EditionLoanOffersHiddenNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  editionName?: FieldPolicy<any> | FieldReadFunction<any>;
  hiddenOffersCount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionNFTConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | EditionNFTConnectionKeySpecifier
)[];
export type EditionNFTConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionNFTEdgeKeySpecifier = ('cursor' | 'node' | EditionNFTEdgeKeySpecifier)[];
export type EditionNFTEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EditionStatisticsKeySpecifier = (
  | 'floorPrice'
  | 'highestBid'
  | 'lastSale'
  | 'numberOfNftsOwned'
  | 'supply'
  | 'uniqueOwners'
  | EditionStatisticsKeySpecifier
)[];
export type EditionStatisticsFieldPolicy = {
  floorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  lastSale?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfNftsOwned?: FieldPolicy<any> | FieldReadFunction<any>;
  supply?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueOwners?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventKeySpecifier = ('id' | 'timestamp' | EventKeySpecifier)[];
export type EventFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | EventConnectionKeySpecifier
)[];
export type EventConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventEdgeKeySpecifier = ('cursor' | 'node' | EventEdgeKeySpecifier)[];
export type EventEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventPointKeySpecifier = (
  | 'amount'
  | 'collectionSlug'
  | 'currencyAddress'
  | 'id'
  | 'kind'
  | 'nftId'
  | 'nftName'
  | 'timestamp'
  | 'tokenId'
  | EventPointKeySpecifier
)[];
export type EventPointFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nftName?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventPointConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | EventPointConnectionKeySpecifier
)[];
export type EventPointConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type EventPointEdgeKeySpecifier = ('cursor' | 'node' | EventPointEdgeKeySpecifier)[];
export type EventPointEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExposedNftKeySpecifier = ('nft' | 'priceUsd' | ExposedNftKeySpecifier)[];
export type ExposedNftFieldPolicy = {
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  priceUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ExtraSeaportDataKeySpecifier = (
  | 'criteriaProof'
  | 'extraData'
  | ExtraSeaportDataKeySpecifier
)[];
export type ExtraSeaportDataFieldPolicy = {
  criteriaProof?: FieldPolicy<any> | FieldReadFunction<any>;
  extraData?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketKeySpecifier = (
  | 'expiresAt'
  | 'grantedAt'
  | 'id'
  | 'savedAmount'
  | 'savedBlockchain'
  | 'savedCurrency'
  | 'source'
  | 'usedAt'
  | 'usedOnNft'
  | 'usedOnNftId'
  | FeeFreeTicketKeySpecifier
)[];
export type FeeFreeTicketFieldPolicy = {
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  grantedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  savedAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  savedBlockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  savedCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
  usedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  usedOnNft?: FieldPolicy<any> | FieldReadFunction<any>;
  usedOnNftId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketActivationStepStatusKeySpecifier = (
  | 'done'
  | 'step'
  | FeeFreeTicketActivationStepStatusKeySpecifier
)[];
export type FeeFreeTicketActivationStepStatusFieldPolicy = {
  done?: FieldPolicy<any> | FieldReadFunction<any>;
  step?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketEarnActionKeySpecifier = (
  | 'done'
  | 'earned'
  | 'source'
  | 'steps'
  | 'tickets'
  | FeeFreeTicketEarnActionKeySpecifier
)[];
export type FeeFreeTicketEarnActionFieldPolicy = {
  done?: FieldPolicy<any> | FieldReadFunction<any>;
  earned?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
  steps?: FieldPolicy<any> | FieldReadFunction<any>;
  tickets?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketEarnedNotificationKeySpecifier = (
  | 'capacity'
  | 'createdOn'
  | 'expiresAt'
  | 'id'
  | 'liveCount'
  | 'notificationType'
  | 'readOn'
  | 'source'
  | 'user'
  | FeeFreeTicketEarnedNotificationKeySpecifier
)[];
export type FeeFreeTicketEarnedNotificationFieldPolicy = {
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  liveCount?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketEligibilityKeySpecifier = (
  | 'blockchain'
  | 'currency'
  | 'discount'
  | 'eligible'
  | 'price'
  | 'priceWithTicket'
  | 'reason'
  | 'side'
  | FeeFreeTicketEligibilityKeySpecifier
)[];
export type FeeFreeTicketEligibilityFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  discount?: FieldPolicy<any> | FieldReadFunction<any>;
  eligible?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  priceWithTicket?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  side?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketExpiringNotificationKeySpecifier = (
  | 'createdOn'
  | 'expiresAt'
  | 'id'
  | 'liveCount'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | FeeFreeTicketExpiringNotificationKeySpecifier
)[];
export type FeeFreeTicketExpiringNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  expiresAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  liveCount?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FeeFreeTicketWalletKeySpecifier = (
  | 'capacity'
  | 'earnActions'
  | 'expired'
  | 'live'
  | 'used'
  | FeeFreeTicketWalletKeySpecifier
)[];
export type FeeFreeTicketWalletFieldPolicy = {
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  earnActions?: FieldPolicy<any> | FieldReadFunction<any>;
  expired?: FieldPolicy<any> | FieldReadFunction<any>;
  live?: FieldPolicy<any> | FieldReadFunction<any>;
  used?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FloatStatHistoryKeySpecifier = ('timestamp' | 'value' | FloatStatHistoryKeySpecifier)[];
export type FloatStatHistoryFieldPolicy = {
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FulfillManyBidOrdersCalldataKeySpecifier = (
  | 'calldata'
  | 'marketPlaceAddress'
  | 'nftIds'
  | FulfillManyBidOrdersCalldataKeySpecifier
)[];
export type FulfillManyBidOrdersCalldataFieldPolicy = {
  calldata?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  nftIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type FulfillManyOrdersCalldataKeySpecifier = (
  | 'calldata'
  | 'marketPlaceAddress'
  | FulfillManyOrdersCalldataKeySpecifier
)[];
export type FulfillManyOrdersCalldataFieldPolicy = {
  calldata?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GalleryKeySpecifier = (
  | 'colorMode'
  | 'coverNft'
  | 'createdAt'
  | 'description'
  | 'id'
  | 'isPublished'
  | 'name'
  | 'openingView'
  | 'owner'
  | 'palette'
  | 'publishedAt'
  | 'slug'
  | 'style'
  | 'updatedAt'
  | 'visitCount'
  | 'visitorModeSwitch'
  | 'workCount'
  | 'works'
  | GalleryKeySpecifier
)[];
export type GalleryFieldPolicy = {
  colorMode?: FieldPolicy<any> | FieldReadFunction<any>;
  coverNft?: FieldPolicy<any> | FieldReadFunction<any>;
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isPublished?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  openingView?: FieldPolicy<any> | FieldReadFunction<any>;
  owner?: FieldPolicy<any> | FieldReadFunction<any>;
  palette?: FieldPolicy<any> | FieldReadFunction<any>;
  publishedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  style?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  visitCount?: FieldPolicy<any> | FieldReadFunction<any>;
  visitorModeSwitch?: FieldPolicy<any> | FieldReadFunction<any>;
  workCount?: FieldPolicy<any> | FieldReadFunction<any>;
  works?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GalleryConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | GalleryConnectionKeySpecifier
)[];
export type GalleryConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GalleryEdgeKeySpecifier = ('cursor' | 'node' | GalleryEdgeKeySpecifier)[];
export type GalleryEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GalleryWorkKeySpecifier = (
  | 'chapter'
  | 'heldByOwner'
  | 'nft'
  | 'note'
  | 'position'
  | GalleryWorkKeySpecifier
)[];
export type GalleryWorkFieldPolicy = {
  chapter?: FieldPolicy<any> | FieldReadFunction<any>;
  heldByOwner?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  note?: FieldPolicy<any> | FieldReadFunction<any>;
  position?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GeoAccessKeySpecifier = (
  | 'blocked'
  | 'city'
  | 'country'
  | 'region'
  | 'tradeBlocked'
  | GeoAccessKeySpecifier
)[];
export type GeoAccessFieldPolicy = {
  blocked?: FieldPolicy<any> | FieldReadFunction<any>;
  city?: FieldPolicy<any> | FieldReadFunction<any>;
  country?: FieldPolicy<any> | FieldReadFunction<any>;
  region?: FieldPolicy<any> | FieldReadFunction<any>;
  tradeBlocked?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchResultKeySpecifier = ('id' | GlobalSearchResultKeySpecifier)[];
export type GlobalSearchResultFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchResultAccountKeySpecifier = (
  | 'id'
  | 'user'
  | GlobalSearchResultAccountKeySpecifier
)[];
export type GlobalSearchResultAccountFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchResultArtistKeySpecifier = (
  | 'artist'
  | 'id'
  | GlobalSearchResultArtistKeySpecifier
)[];
export type GlobalSearchResultArtistFieldPolicy = {
  artist?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchResultCollectionKeySpecifier = (
  | 'collection'
  | 'id'
  | GlobalSearchResultCollectionKeySpecifier
)[];
export type GlobalSearchResultCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchResultNFTKeySpecifier = (
  | 'id'
  | 'nft'
  | GlobalSearchResultNFTKeySpecifier
)[];
export type GlobalSearchResultNFTFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultAccountKeySpecifier = (
  | 'activeBorrowedLoansCount'
  | 'activeLentSourcesCount'
  | 'ensName'
  | 'heldNftsCount'
  | 'id'
  | 'openseaName'
  | 'username'
  | 'walletAddress'
  | GlobalSearchV2ResultAccountKeySpecifier
)[];
export type GlobalSearchV2ResultAccountFieldPolicy = {
  activeBorrowedLoansCount?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLentSourcesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  ensName?: FieldPolicy<any> | FieldReadFunction<any>;
  heldNftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  openseaName?: FieldPolicy<any> | FieldReadFunction<any>;
  username?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultArtistKeySpecifier = (
  | 'artistType'
  | 'artworksCount'
  | 'id'
  | 'imageCacheUrl'
  | 'imageContentType'
  | 'imageData'
  | 'name'
  | 'slug'
  | 'volume1d'
  | GlobalSearchV2ResultArtistKeySpecifier
)[];
export type GlobalSearchV2ResultArtistFieldPolicy = {
  artistType?: FieldPolicy<any> | FieldReadFunction<any>;
  artworksCount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  imageContentType?: FieldPolicy<any> | FieldReadFunction<any>;
  imageData?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  volume1d?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultCollectionKeySpecifier = (
  | 'blockchain'
  | 'contractAddress'
  | 'floorPriceAmount'
  | 'floorPriceCurrencyAddress'
  | 'floorPriceCurrencyDecimals'
  | 'floorPriceCurrencySymbol'
  | 'id'
  | 'imageCacheUrl'
  | 'imageContentType'
  | 'imageData'
  | 'name'
  | 'slug'
  | GlobalSearchV2ResultCollectionKeySpecifier
)[];
export type GlobalSearchV2ResultCollectionFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceCurrencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceCurrencyDecimals?: FieldPolicy<any> | FieldReadFunction<any>;
  floorPriceCurrencySymbol?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  imageContentType?: FieldPolicy<any> | FieldReadFunction<any>;
  imageData?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultEditionKeySpecifier = (
  | 'blockchain'
  | 'collectionImageCacheUrl'
  | 'collectionImageData'
  | 'collectionName'
  | 'collectionSlug'
  | 'id'
  | 'imageCacheUrl'
  | 'imageContentType'
  | 'imageData'
  | 'name'
  | 'slug'
  | GlobalSearchV2ResultEditionKeySpecifier
)[];
export type GlobalSearchV2ResultEditionFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionImageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionImageData?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionName?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  imageContentType?: FieldPolicy<any> | FieldReadFunction<any>;
  imageData?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultNFTKeySpecifier = (
  | 'blockchain'
  | 'collectionId'
  | 'collectionImageCacheUrl'
  | 'collectionImageData'
  | 'collectionName'
  | 'collectionSlug'
  | 'contractAddress'
  | 'erc20Balances'
  | 'id'
  | 'imageCacheUrl'
  | 'imageContentType'
  | 'imageData'
  | 'isVault'
  | 'name'
  | 'nftId'
  | 'owner'
  | 'priceCurrencyAddress'
  | 'priceCurrencyDecimals'
  | 'priceCurrencySymbol'
  | 'priceValue'
  | 'tokenId'
  | 'wrappedCounts'
  | 'wrappedImageCacheUrls'
  | 'wrappedImageContentTypes'
  | 'wrappedImageData'
  | GlobalSearchV2ResultNFTKeySpecifier
)[];
export type GlobalSearchV2ResultNFTFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionImageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionImageData?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionName?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  erc20Balances?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  imageCacheUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  imageContentType?: FieldPolicy<any> | FieldReadFunction<any>;
  imageData?: FieldPolicy<any> | FieldReadFunction<any>;
  isVault?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  owner?: FieldPolicy<any> | FieldReadFunction<any>;
  priceCurrencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  priceCurrencyDecimals?: FieldPolicy<any> | FieldReadFunction<any>;
  priceCurrencySymbol?: FieldPolicy<any> | FieldReadFunction<any>;
  priceValue?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedCounts?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedImageCacheUrls?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedImageContentTypes?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedImageData?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultTagKeySpecifier = (
  | 'artistId'
  | 'artistName'
  | 'artistSlug'
  | 'label'
  | 'slug'
  | GlobalSearchV2ResultTagKeySpecifier
)[];
export type GlobalSearchV2ResultTagFieldPolicy = {
  artistId?: FieldPolicy<any> | FieldReadFunction<any>;
  artistName?: FieldPolicy<any> | FieldReadFunction<any>;
  artistSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GlobalSearchV2ResultsKeySpecifier = (
  | 'accounts'
  | 'artists'
  | 'collections'
  | 'editions'
  | 'nfts'
  | 'tags'
  | GlobalSearchV2ResultsKeySpecifier
)[];
export type GlobalSearchV2ResultsFieldPolicy = {
  accounts?: FieldPolicy<any> | FieldReadFunction<any>;
  artists?: FieldPolicy<any> | FieldReadFunction<any>;
  collections?: FieldPolicy<any> | FieldReadFunction<any>;
  editions?: FieldPolicy<any> | FieldReadFunction<any>;
  nfts?: FieldPolicy<any> | FieldReadFunction<any>;
  tags?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GondiListingsComparisonKeySpecifier = (
  | 'averageSavingPercent'
  | 'exclusiveListings'
  | 'exclusiveSampleNfts'
  | 'gondiFloorCollections'
  | 'gondiFloorItems'
  | 'gondiFloorSampleNfts'
  | 'gondiListings'
  | 'itemsCheaperOnGondi'
  | 'itemsListedOnBoth'
  | 'medianDiscountPercent'
  | 'openseaFloorCollections'
  | 'totalDifferenceEth'
  | 'totalSavingEth'
  | GondiListingsComparisonKeySpecifier
)[];
export type GondiListingsComparisonFieldPolicy = {
  averageSavingPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  exclusiveListings?: FieldPolicy<any> | FieldReadFunction<any>;
  exclusiveSampleNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiFloorCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiFloorItems?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiFloorSampleNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiListings?: FieldPolicy<any> | FieldReadFunction<any>;
  itemsCheaperOnGondi?: FieldPolicy<any> | FieldReadFunction<any>;
  itemsListedOnBoth?: FieldPolicy<any> | FieldReadFunction<any>;
  medianDiscountPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  openseaFloorCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  totalDifferenceEth?: FieldPolicy<any> | FieldReadFunction<any>;
  totalSavingEth?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GondiListingsDealsKeySpecifier = (
  | 'atOrUnderTopOffer'
  | 'belowValuation'
  | 'buyableWithLoan'
  | 'largestValuationDiscountPercent'
  | 'lowestUpfrontEth'
  | 'nearTopOffer'
  | GondiListingsDealsKeySpecifier
)[];
export type GondiListingsDealsFieldPolicy = {
  atOrUnderTopOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  belowValuation?: FieldPolicy<any> | FieldReadFunction<any>;
  buyableWithLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  largestValuationDiscountPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  lowestUpfrontEth?: FieldPolicy<any> | FieldReadFunction<any>;
  nearTopOffer?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type GondiListingsLastDayKeySpecifier = (
  | 'largestPriceDropPercent'
  | 'newListingCollections'
  | 'newListingSampleNfts'
  | 'newListings'
  | 'newListingsValueEth'
  | 'priceDropSampleNfts'
  | 'priceDrops'
  | GondiListingsLastDayKeySpecifier
)[];
export type GondiListingsLastDayFieldPolicy = {
  largestPriceDropPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  newListingCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  newListingSampleNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  newListings?: FieldPolicy<any> | FieldReadFunction<any>;
  newListingsValueEth?: FieldPolicy<any> | FieldReadFunction<any>;
  priceDropSampleNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  priceDrops?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type HolderKeySpecifier = (
  | 'acquired'
  | 'activity'
  | 'address'
  | 'addressType'
  | 'id'
  | 'name'
  | 'nftOwnerBehaviorTypes'
  | 'ownedAmount'
  | 'previewItems'
  | 'profilePictureUrl'
  | 'sold'
  | HolderKeySpecifier
)[];
export type HolderFieldPolicy = {
  acquired?: FieldPolicy<any> | FieldReadFunction<any>;
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  addressType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  nftOwnerBehaviorTypes?: FieldPolicy<any> | FieldReadFunction<any>;
  ownedAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  previewItems?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  sold?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type HolderConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | HolderConnectionKeySpecifier
)[];
export type HolderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type HolderEdgeKeySpecifier = ('cursor' | 'node' | HolderEdgeKeySpecifier)[];
export type HolderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type HomeOpportunityKeySpecifier = (
  | 'bidPremiumBps'
  | 'nextPrice'
  | 'offer'
  | 'order'
  | 'rarityTopBps'
  | 'reason'
  | HomeOpportunityKeySpecifier
)[];
export type HomeOpportunityFieldPolicy = {
  bidPremiumBps?: FieldPolicy<any> | FieldReadFunction<any>;
  nextPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  rarityTopBps?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImportShortLinkKeySpecifier = (
  | 'destination'
  | 'utmCampaign'
  | 'utmContent'
  | 'utmMedium'
  | 'utmSource'
  | 'walletAddress'
  | ImportShortLinkKeySpecifier
)[];
export type ImportShortLinkFieldPolicy = {
  destination?: FieldPolicy<any> | FieldReadFunction<any>;
  utmCampaign?: FieldPolicy<any> | FieldReadFunction<any>;
  utmContent?: FieldPolicy<any> | FieldReadFunction<any>;
  utmMedium?: FieldPolicy<any> | FieldReadFunction<any>;
  utmSource?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImportableGalleryKeySpecifier = (
  | 'description'
  | 'name'
  | 'sourceWorkCount'
  | 'works'
  | ImportableGalleryKeySpecifier
)[];
export type ImportableGalleryFieldPolicy = {
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceWorkCount?: FieldPolicy<any> | FieldReadFunction<any>;
  works?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ImportableGalleryWorkKeySpecifier = (
  | 'chapter'
  | 'nft'
  | ImportableGalleryWorkKeySpecifier
)[];
export type ImportableGalleryWorkFieldPolicy = {
  chapter?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemLoanOfferBookKeySpecifier = (
  | 'complete'
  | 'currency'
  | 'durationCounts'
  | 'evaluatedAt'
  | 'options'
  | 'reason'
  | 'sourceCount'
  | ItemLoanOfferBookKeySpecifier
)[];
export type ItemLoanOfferBookFieldPolicy = {
  complete?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  durationCounts?: FieldPolicy<any> | FieldReadFunction<any>;
  evaluatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  options?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemLoanOptionKeySpecifier = (
  | 'additionalCount'
  | 'allocations'
  | 'duration'
  | 'eaprDenominator'
  | 'eaprNumerator'
  | 'grossPrincipal'
  | 'group'
  | 'id'
  | 'netPrincipal'
  | 'roles'
  | 'upfrontFee'
  | ItemLoanOptionKeySpecifier
)[];
export type ItemLoanOptionFieldPolicy = {
  additionalCount?: FieldPolicy<any> | FieldReadFunction<any>;
  allocations?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  eaprDenominator?: FieldPolicy<any> | FieldReadFunction<any>;
  eaprNumerator?: FieldPolicy<any> | FieldReadFunction<any>;
  grossPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  group?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  roles?: FieldPolicy<any> | FieldReadFunction<any>;
  upfrontFee?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemLoanOptionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ItemLoanOptionConnectionKeySpecifier
)[];
export type ItemLoanOptionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemLoanOptionEdgeKeySpecifier = ('cursor' | 'node' | ItemLoanOptionEdgeKeySpecifier)[];
export type ItemLoanOptionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemReferralRewardKeySpecifier = (
  | 'createdAt'
  | 'currencyAddress'
  | 'feeAmount'
  | 'id'
  | 'paidAt'
  | 'paidTxHash'
  | 'sale'
  | ItemReferralRewardKeySpecifier
)[];
export type ItemReferralRewardFieldPolicy = {
  createdAt?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  feeAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  paidAt?: FieldPolicy<any> | FieldReadFunction<any>;
  paidTxHash?: FieldPolicy<any> | FieldReadFunction<any>;
  sale?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemReferralRewardConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ItemReferralRewardConnectionKeySpecifier
)[];
export type ItemReferralRewardConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemReferralRewardEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | ItemReferralRewardEdgeKeySpecifier
)[];
export type ItemReferralRewardEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ItemReferralTotalKeySpecifier = (
  | 'currencyAddress'
  | 'earned'
  | 'paid'
  | 'saleCount'
  | ItemReferralTotalKeySpecifier
)[];
export type ItemReferralTotalFieldPolicy = {
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  earned?: FieldPolicy<any> | FieldReadFunction<any>;
  paid?: FieldPolicy<any> | FieldReadFunction<any>;
  saleCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LendingMarketCurrencyAmountKeySpecifier = (
  | 'amount'
  | 'currencyAddress'
  | 'decimals'
  | 'symbol'
  | 'usdAmount'
  | LendingMarketCurrencyAmountKeySpecifier
)[];
export type LendingMarketCurrencyAmountFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  decimals?: FieldPolicy<any> | FieldReadFunction<any>;
  symbol?: FieldPolicy<any> | FieldReadFunction<any>;
  usdAmount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LendingMarketDailyOriginationKeySpecifier = (
  | 'day'
  | 'originatedUsd'
  | LendingMarketDailyOriginationKeySpecifier
)[];
export type LendingMarketDailyOriginationFieldPolicy = {
  day?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LendingMarketPeriodStatisticsKeySpecifier = (
  | 'accruedDeltaPct'
  | 'accruedRateUsdPerSecond'
  | 'accruedUsd'
  | 'eaprP25Bps'
  | 'eaprP75Bps'
  | 'medianEaprBps'
  | 'medianEaprDeltaBps'
  | 'originatedCount'
  | 'originatedCountDeltaPct'
  | 'originatedDeltaPct'
  | 'originatedUsd'
  | 'period'
  | 'salesCount'
  | 'salesVolumeDeltaPct'
  | 'salesVolumeUsd'
  | LendingMarketPeriodStatisticsKeySpecifier
)[];
export type LendingMarketPeriodStatisticsFieldPolicy = {
  accruedDeltaPct?: FieldPolicy<any> | FieldReadFunction<any>;
  accruedRateUsdPerSecond?: FieldPolicy<any> | FieldReadFunction<any>;
  accruedUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  eaprP25Bps?: FieldPolicy<any> | FieldReadFunction<any>;
  eaprP75Bps?: FieldPolicy<any> | FieldReadFunction<any>;
  medianEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  medianEaprDeltaBps?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedCount?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedCountDeltaPct?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedDeltaPct?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  period?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolumeDeltaPct?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LendingMarketPulseKeySpecifier = (
  | 'accrualPerDayUsd'
  | 'accruedTodayUsd'
  | 'asOf'
  | 'newLoans24h'
  | 'originatedByDay'
  | 'outstandingPrincipalUsd'
  | 'paidInterest30dUsd'
  | 'periods'
  | 'principalByCurrency'
  | LendingMarketPulseKeySpecifier
)[];
export type LendingMarketPulseFieldPolicy = {
  accrualPerDayUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  accruedTodayUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  asOf?: FieldPolicy<any> | FieldReadFunction<any>;
  newLoans24h?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedByDay?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingPrincipalUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  paidInterest30dUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  periods?: FieldPolicy<any> | FieldReadFunction<any>;
  principalByCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LendingMarketStatisticsKeySpecifier = (
  | 'accruedInterest'
  | 'activeLoanCount'
  | 'asOf'
  | 'avgDurationSeconds'
  | 'interestAccrualPerYear'
  | 'outstandingPrincipal'
  | 'wavgAprBps'
  | LendingMarketStatisticsKeySpecifier
)[];
export type LendingMarketStatisticsFieldPolicy = {
  accruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLoanCount?: FieldPolicy<any> | FieldReadFunction<any>;
  asOf?: FieldPolicy<any> | FieldReadFunction<any>;
  avgDurationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  interestAccrualPerYear?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  wavgAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LinkWalletAcceptedNotificationKeySpecifier = (
  | 'counterpartyWalletAddress'
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LinkWalletAcceptedNotificationKeySpecifier
)[];
export type LinkWalletAcceptedNotificationFieldPolicy = {
  counterpartyWalletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LinkWalletRequestedNotificationKeySpecifier = (
  | 'counterpartyWalletAddress'
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LinkWalletRequestedNotificationKeySpecifier
)[];
export type LinkWalletRequestedNotificationFieldPolicy = {
  counterpartyWalletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LinkedWalletsKeySpecifier = (
  | 'id'
  | 'pending'
  | 'shouldAccept'
  | 'walletAddress'
  | LinkedWalletsKeySpecifier
)[];
export type LinkedWalletsFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  pending?: FieldPolicy<any> | FieldReadFunction<any>;
  shouldAccept?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LiquidityProgramCollectionKeySpecifier = (
  | 'collection'
  | 'volume1m'
  | LiquidityProgramCollectionKeySpecifier
)[];
export type LiquidityProgramCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  volume1m?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LiquidityRewardNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'rewardAmount'
  | 'txHash'
  | 'user'
  | 'walletAddress'
  | LiquidityRewardNotificationKeySpecifier
)[];
export type LiquidityRewardNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  rewardAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListOnGondiKeySpecifier = (
  | 'deadline'
  | 'gondiOrder'
  | 'kind'
  | 'order'
  | 'subjectId'
  | ListOnGondiKeySpecifier
)[];
export type ListOnGondiFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingKeySpecifier = (
  | 'createdDate'
  | 'desiredDuration'
  | 'desiredPrincipalAddress'
  | 'expirationDate'
  | 'id'
  | 'marketplaceName'
  | 'nft'
  | 'user'
  | ListingKeySpecifier
)[];
export type ListingFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredPrincipalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  marketplaceName?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | ListingConnectionKeySpecifier
)[];
export type ListingConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingEdgeKeySpecifier = ('cursor' | 'node' | ListingEdgeKeySpecifier)[];
export type ListingEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingEndedKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'order'
  | 'subjectId'
  | ListingEndedKeySpecifier
)[];
export type ListingEndedFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingEndingKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'order'
  | 'subjectId'
  | ListingEndingKeySpecifier
)[];
export type ListingEndingFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ListingTagsKeySpecifier = (
  | 'belowValuationPercent'
  | 'cheaperThanOpenSeaPercent'
  | 'isNew'
  | 'priceDropPercent'
  | ListingTagsKeySpecifier
)[];
export type ListingTagsFieldPolicy = {
  belowValuationPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  cheaperThanOpenSeaPercent?: FieldPolicy<any> | FieldReadFunction<any>;
  isNew?: FieldPolicy<any> | FieldReadFunction<any>;
  priceDropPercent?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LiveBidKeySpecifier = (
  | 'collectionId'
  | 'currencyAddress'
  | 'expiration'
  | 'id'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'maxExecutions'
  | 'netAmount'
  | 'nftId'
  | 'price'
  | 'startTime'
  | 'status'
  | 'traitId'
  | LiveBidKeySpecifier
)[];
export type LiveBidFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  traitId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanKeySpecifier = (
  | 'activities'
  | 'address'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'contractStartTime'
  | 'currency'
  | 'duration'
  | 'id'
  | 'indexInBlock'
  | 'loanId'
  | 'offer'
  | 'offerIds'
  | 'previousLoan'
  | 'principalAddress'
  | 'protocolFee'
  | 'repaidActivity'
  | 'repaymentTime'
  | 'replacementLoan'
  | 'startTime'
  | 'status'
  | 'timestamp'
  | 'txHash'
  | LoanKeySpecifier
)[];
export type LoanFieldPolicy = {
  activities?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  contractStartTime?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerIds?: FieldPolicy<any> | FieldReadFunction<any>;
  previousLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  protocolFee?: FieldPolicy<any> | FieldReadFunction<any>;
  repaidActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  repaymentTime?: FieldPolicy<any> | FieldReadFunction<any>;
  replacementLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanActivitiesStatisticsByMonthKeySpecifier = (
  | 'count'
  | 'outstanding'
  | LoanActivitiesStatisticsByMonthKeySpecifier
)[];
export type LoanActivitiesStatisticsByMonthFieldPolicy = {
  count?: FieldPolicy<any> | FieldReadFunction<any>;
  outstanding?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanActivityKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanActivityKeySpecifier
)[];
export type LoanActivityFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanActivityConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | LoanActivityConnectionKeySpecifier
)[];
export type LoanActivityConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanActivityEdgeKeySpecifier = ('cursor' | 'node' | LoanActivityEdgeKeySpecifier)[];
export type LoanActivityEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanAuctionedKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'loanPayments'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'totalAuctioned'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | 'withBuyout'
  | LoanAuctionedKeySpecifier
)[];
export type LoanAuctionedFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  loanPayments?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  totalAuctioned?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  withBuyout?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanAuctionedNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LoanAuctionedNotificationKeySpecifier
)[];
export type LoanAuctionedNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanBookDurationCountKeySpecifier = (
  | 'count'
  | 'duration'
  | LoanBookDurationCountKeySpecifier
)[];
export type LoanBookDurationCountFieldPolicy = {
  count?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanDealKeySpecifier = (
  | 'loanUsd'
  | 'ltvBps'
  | 'offer'
  | 'order'
  | LoanDealKeySpecifier
)[];
export type LoanDealFieldPolicy = {
  loanUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  ltvBps?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanDefaultReminderNotificationKeySpecifier = (
  | 'createdOn'
  | 'defaultsInHours'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LoanDefaultReminderNotificationKeySpecifier
)[];
export type LoanDefaultReminderNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultsInHours?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanDefaultedKeySpecifier = (
  | 'eventType'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'timestamp'
  | 'usdcPriceAtTimestamp'
  | LoanDefaultedKeySpecifier
)[];
export type LoanDefaultedFieldPolicy = {
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanDefaultedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LoanDefaultedNotificationKeySpecifier
)[];
export type LoanDefaultedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanEventKeySpecifier = (
  | 'eventType'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'timestamp'
  | 'usdcPriceAtTimestamp'
  | LoanEventKeySpecifier
)[];
export type LoanEventFieldPolicy = {
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanEventConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | LoanEventConnectionKeySpecifier
)[];
export type LoanEventConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanEventEdgeKeySpecifier = ('cursor' | 'node' | LoanEventEdgeKeySpecifier)[];
export type LoanEventEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanExtendedKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanExtendedKeySpecifier
)[];
export type LoanExtendedFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanExtendedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'newHistory'
  | 'newHistoryId'
  | 'notificationType'
  | 'previousHistory'
  | 'previousHistoryId'
  | 'readOn'
  | 'user'
  | LoanExtendedNotificationKeySpecifier
)[];
export type LoanExtendedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  newHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  newHistoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  previousHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  previousHistoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanForeclosedKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanForeclosedKeySpecifier
)[];
export type LoanForeclosedFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanHistoryItemKeySpecifier = (
  | 'currency'
  | 'loanId'
  | 'timestamp'
  | 'value'
  | LoanHistoryItemKeySpecifier
)[];
export type LoanHistoryItemFieldPolicy = {
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanInitiatedKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanInitiatedKeySpecifier
)[];
export type LoanInitiatedFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanInitiatedNotificationKeySpecifier = (
  | 'aprBps'
  | 'createdOn'
  | 'duration'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'principalAmount'
  | 'readOn'
  | 'user'
  | LoanInitiatedNotificationKeySpecifier
)[];
export type LoanInitiatedNotificationFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanListingEventKeySpecifier = (
  | 'createdDate'
  | 'desiredDuration'
  | 'desiredPrincipalAddress'
  | 'expirationDate'
  | 'id'
  | 'marketplaceName'
  | 'nft'
  | 'timestamp'
  | 'user'
  | LoanListingEventKeySpecifier
)[];
export type LoanListingEventFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredPrincipalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  marketplaceName?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanOfferCompetitionPreviewKeySpecifier = (
  | 'complete'
  | 'qualifies'
  | 'reason'
  | 'references'
  | 'replacementIds'
  | LoanOfferCompetitionPreviewKeySpecifier
)[];
export type LoanOfferCompetitionPreviewFieldPolicy = {
  complete?: FieldPolicy<any> | FieldReadFunction<any>;
  qualifies?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  references?: FieldPolicy<any> | FieldReadFunction<any>;
  replacementIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanOfferCompetitionReferenceKeySpecifier = (
  | 'maximumEaprDenominator'
  | 'maximumEaprNumerator'
  | 'optionId'
  | 'requiredNetPrincipal'
  | 'sourceIds'
  | LoanOfferCompetitionReferenceKeySpecifier
)[];
export type LoanOfferCompetitionReferenceFieldPolicy = {
  maximumEaprDenominator?: FieldPolicy<any> | FieldReadFunction<any>;
  maximumEaprNumerator?: FieldPolicy<any> | FieldReadFunction<any>;
  optionId?: FieldPolicy<any> | FieldReadFunction<any>;
  requiredNetPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceIds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanOptionAllocationKeySpecifier = (
  | 'amount'
  | 'fee'
  | 'interest'
  | 'offer'
  | 'renegotiation'
  | LoanOptionAllocationKeySpecifier
)[];
export type LoanOptionAllocationFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  interest?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiation?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanPaymentKeySpecifier = (
  | 'accruedInterest'
  | 'activityId'
  | 'destination'
  | 'id'
  | 'pendingInterest'
  | 'principalAddress'
  | 'principalAmount'
  | 'protocolFee'
  | 'source'
  | LoanPaymentKeySpecifier
)[];
export type LoanPaymentFieldPolicy = {
  accruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  activityId?: FieldPolicy<any> | FieldReadFunction<any>;
  destination?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  pendingInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  protocolFee?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanRefinancedKeySpecifier = (
  | 'activityType'
  | 'addedNewTranche'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'isRenegotiation'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanRefinancedKeySpecifier
)[];
export type LoanRefinancedFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  addedNewTranche?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  isRenegotiation?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanRefinancedFromOffersKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'flashRefinance'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanRefinancedFromOffersKeySpecifier
)[];
export type LoanRefinancedFromOffersFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  flashRefinance?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanRefinancedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'newHistory'
  | 'newHistoryId'
  | 'notificationType'
  | 'previousHistory'
  | 'previousHistoryId'
  | 'readOn'
  | 'user'
  | LoanRefinancedNotificationKeySpecifier
)[];
export type LoanRefinancedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  newHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  newHistoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  previousHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  previousHistoryId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanRepaidKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'totalInterest'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanRepaidKeySpecifier
)[];
export type LoanRepaidFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  totalInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanRepaidNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LoanRepaidNotificationKeySpecifier
)[];
export type LoanRepaidNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoanSentToAuctionKeySpecifier = (
  | 'activityType'
  | 'eventType'
  | 'id'
  | 'indexInBlock'
  | 'liquidatorAddress'
  | 'loan'
  | 'loanId'
  | 'multiSourceLoanHistory'
  | 'nextActivity'
  | 'prevActivity'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | LoanSentToAuctionKeySpecifier
)[];
export type LoanSentToAuctionFieldPolicy = {
  activityType?: FieldPolicy<any> | FieldReadFunction<any>;
  eventType?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  liquidatorAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  multiSourceLoanHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  nextActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  prevActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LoansDataKeySpecifier = (
  | 'maxAprBps'
  | 'maxPrincipalAmount'
  | 'maxRemainingTime'
  | 'minAprBps'
  | 'minPrincipalAmount'
  | 'minRemainingTime'
  | LoansDataKeySpecifier
)[];
export type LoansDataFieldPolicy = {
  maxAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  maxRemainingTime?: FieldPolicy<any> | FieldReadFunction<any>;
  minAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  minPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  minRemainingTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LostSourceKeySpecifier = (
  | 'accruedInterest'
  | 'activity'
  | 'activityId'
  | 'aprBps'
  | 'duration'
  | 'earnedInterest'
  | 'endDate'
  | 'expectedInterestLeft'
  | 'id'
  | 'lenderAddress'
  | 'lenderEaprBps'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'loan'
  | 'netAccruedInterest'
  | 'netAprBps'
  | 'netEarnedInterest'
  | 'netExpectedInterestLeft'
  | 'netLenderEaprBps'
  | 'netOriginationFee'
  | 'netProfit'
  | 'netRepaidInterest'
  | 'originationFee'
  | 'principalAmount'
  | 'profit'
  | 'repaidInterest'
  | 'startTime'
  | LostSourceKeySpecifier
)[];
export type LostSourceFieldPolicy = {
  accruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  activityId?: FieldPolicy<any> | FieldReadFunction<any>;
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  earnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  endDate?: FieldPolicy<any> | FieldReadFunction<any>;
  expectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  netAccruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  netAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  netEarnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  netExpectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  netLenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  netOriginationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  netProfit?: FieldPolicy<any> | FieldReadFunction<any>;
  netRepaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  originationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  profit?: FieldPolicy<any> | FieldReadFunction<any>;
  repaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type LostSourceNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'lostSource'
  | 'lostSourceId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | LostSourceNotificationKeySpecifier
)[];
export type LostSourceNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lostSource?: FieldPolicy<any> | FieldReadFunction<any>;
  lostSourceId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketAnalyticsKeySpecifier = (
  | 'collectionId'
  | 'days'
  | 'marketCapShareCollectionId'
  | 'previousDays'
  | MarketAnalyticsKeySpecifier
)[];
export type MarketAnalyticsFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  days?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapShareCollectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  previousDays?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketAnalyticsDayKeySpecifier = (
  | 'activeWallets'
  | 'buySalesCount'
  | 'buyVolumeEth'
  | 'buyVolumeUsd'
  | 'costBucketsFloor'
  | 'costBucketsValue'
  | 'estimatedValueBackCalculated'
  | 'estimatedValueEth'
  | 'estimatedValueShare'
  | 'ethUsd'
  | 'floorEth'
  | 'holderItems'
  | 'holdersCostEth'
  | 'itemsInProfitFloor'
  | 'itemsInProfitValue'
  | 'marketCapEth'
  | 'marketCapShare'
  | 'salesCount'
  | 'sellSalesCount'
  | 'sellVolumeEth'
  | 'sellVolumeUsd'
  | 'timestamp'
  | 'topOfferEth'
  | 'uniqueBuyers'
  | 'uniqueSellers'
  | 'volumeEth'
  | 'volumeUsd'
  | MarketAnalyticsDayKeySpecifier
)[];
export type MarketAnalyticsDayFieldPolicy = {
  activeWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  buySalesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  buyVolumeEth?: FieldPolicy<any> | FieldReadFunction<any>;
  buyVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  costBucketsFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  costBucketsValue?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedValueBackCalculated?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedValueEth?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedValueShare?: FieldPolicy<any> | FieldReadFunction<any>;
  ethUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  floorEth?: FieldPolicy<any> | FieldReadFunction<any>;
  holderItems?: FieldPolicy<any> | FieldReadFunction<any>;
  holdersCostEth?: FieldPolicy<any> | FieldReadFunction<any>;
  itemsInProfitFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  itemsInProfitValue?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapEth?: FieldPolicy<any> | FieldReadFunction<any>;
  marketCapShare?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  sellSalesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  sellVolumeEth?: FieldPolicy<any> | FieldReadFunction<any>;
  sellVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  topOfferEth?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueBuyers?: FieldPolicy<any> | FieldReadFunction<any>;
  uniqueSellers?: FieldPolicy<any> | FieldReadFunction<any>;
  volumeEth?: FieldPolicy<any> | FieldReadFunction<any>;
  volumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketDepthLevelKeySpecifier = (
  | 'priceNative'
  | 'quantity'
  | MarketDepthLevelKeySpecifier
)[];
export type MarketDepthLevelFieldPolicy = {
  priceNative?: FieldPolicy<any> | FieldReadFunction<any>;
  quantity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketOverviewKeySpecifier = (
  | 'movers'
  | 'top'
  | 'topBuyers'
  | 'volume'
  | MarketOverviewKeySpecifier
)[];
export type MarketOverviewFieldPolicy = {
  movers?: FieldPolicy<any> | FieldReadFunction<any>;
  top?: FieldPolicy<any> | FieldReadFunction<any>;
  topBuyers?: FieldPolicy<any> | FieldReadFunction<any>;
  volume?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketOverviewBuyerKeySpecifier = (
  | 'address'
  | 'buyingVolumeEth'
  | 'name'
  | 'profilePictureUrl'
  | MarketOverviewBuyerKeySpecifier
)[];
export type MarketOverviewBuyerFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  buyingVolumeEth?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketOverviewCollectionKeySpecifier = (
  | 'collection'
  | 'currencyAddress'
  | 'floorChangePercent'
  | 'loansCount'
  | 'recentBuyers'
  | 'salesCount'
  | 'salesVolume'
  | 'usersCount'
  | MarketOverviewCollectionKeySpecifier
)[];
export type MarketOverviewCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  floorChangePercent?: FieldPolicy<any> | FieldReadFunction<any>;
  loansCount?: FieldPolicy<any> | FieldReadFunction<any>;
  recentBuyers?: FieldPolicy<any> | FieldReadFunction<any>;
  salesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  salesVolume?: FieldPolicy<any> | FieldReadFunction<any>;
  usersCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MarketOverviewWalletKeySpecifier = (
  | 'address'
  | 'name'
  | 'profilePictureUrl'
  | MarketOverviewWalletKeySpecifier
)[];
export type MarketOverviewWalletFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MintKeySpecifier = (
  | 'amount'
  | 'id'
  | 'nft'
  | 'receiver'
  | 'receiverName'
  | 'receiverProfilePictureUrl'
  | 'timestamp'
  | 'txHash'
  | MintKeySpecifier
)[];
export type MintFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  receiver?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverName?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultiSourceLoanKeySpecifier = (
  | 'activities'
  | 'address'
  | 'auction'
  | 'blendedAprBps'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'contractStartTime'
  | 'currency'
  | 'duration'
  | 'durationFromRenegotiationOrStart'
  | 'endDate'
  | 'id'
  | 'indexInBlock'
  | 'isEndLockedUp'
  | 'lastOriginationFee'
  | 'lastRenegotiationDate'
  | 'lenderRefinanceDisabled'
  | 'loanId'
  | 'nft'
  | 'offer'
  | 'offerIds'
  | 'previousLoan'
  | 'principalAddress'
  | 'principalAmount'
  | 'protocolFee'
  | 'renegotiationCount'
  | 'renegotiationRequest'
  | 'repaidActivity'
  | 'repayment'
  | 'repaymentTime'
  | 'replacementLoan'
  | 'sources'
  | 'startLockDueDate'
  | 'startTime'
  | 'status'
  | 'timestamp'
  | 'topUpRequest'
  | 'totalOriginationFee'
  | 'txHash'
  | MultiSourceLoanKeySpecifier
)[];
export type MultiSourceLoanFieldPolicy = {
  activities?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  blendedAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  contractStartTime?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  durationFromRenegotiationOrStart?: FieldPolicy<any> | FieldReadFunction<any>;
  endDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  indexInBlock?: FieldPolicy<any> | FieldReadFunction<any>;
  isEndLockedUp?: FieldPolicy<any> | FieldReadFunction<any>;
  lastOriginationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  lastRenegotiationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerIds?: FieldPolicy<any> | FieldReadFunction<any>;
  previousLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  protocolFee?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiationCount?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiationRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  repaidActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  repaymentTime?: FieldPolicy<any> | FieldReadFunction<any>;
  replacementLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  sources?: FieldPolicy<any> | FieldReadFunction<any>;
  startLockDueDate?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  topUpRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  totalOriginationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultiSourceLoanConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | MultiSourceLoanConnectionKeySpecifier
)[];
export type MultiSourceLoanConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultiSourceLoanEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | MultiSourceLoanEdgeKeySpecifier
)[];
export type MultiSourceLoanEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultiSourceLoanHistoryKeySpecifier = (
  | 'activity'
  | 'activityId'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'currency'
  | 'duration'
  | 'durationFromRenegotiationOrStart'
  | 'id'
  | 'lastRenegotiationDate'
  | 'loanId'
  | 'nft'
  | 'offerIds'
  | 'principalAddress'
  | 'principalAmount'
  | 'sources'
  | 'startTime'
  | MultiSourceLoanHistoryKeySpecifier
)[];
export type MultiSourceLoanHistoryFieldPolicy = {
  activity?: FieldPolicy<any> | FieldReadFunction<any>;
  activityId?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  durationFromRenegotiationOrStart?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lastRenegotiationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  offerIds?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  sources?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MultipleTraitOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'traits'
  | 'updatedDate'
  | MultipleTraitOrderKeySpecifier
)[];
export type MultipleTraitOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type MutationKeySpecifier = (
  | 'acceptLinkedWallets'
  | 'addListingsOfNftsFromUser'
  | 'addOrUpdateListing'
  | 'addOrUpdateRenegotiationRequest'
  | 'addOrUpdateTopUpRequest'
  | 'addRecipientWallet'
  | 'cancelSaleAuction'
  | 'cancelTradeIn'
  | 'cancelTradeOrders'
  | 'completeTwitterVerification'
  | 'createAutoBidRule'
  | 'createBidBudget'
  | 'createDefaultGalleries'
  | 'createDrop'
  | 'createGallery'
  | 'createSaleAuction'
  | 'createTelegramLink'
  | 'deleteGallery'
  | 'deleteProfilePicture'
  | 'disconnectTelegram'
  | 'disconnectTwitter'
  | 'dismissNeedsAction'
  | 'editUser'
  | 'followArtist'
  | 'followArtists'
  | 'followCollection'
  | 'followCollections'
  | 'followEdition'
  | 'followNft'
  | 'followWallet'
  | 'generateCollectionOfferToBeSigned'
  | 'generateRenegotiationOfferToBeSigned'
  | 'generateSignInNonce'
  | 'generateSingleNftOfferToBeSigned'
  | 'generateTraitOfferToBeSigned'
  | 'hideAllOffers'
  | 'hideOffer'
  | 'hideOffers'
  | 'hideOrder'
  | 'hideRenegotiation'
  | 'linkWalletAddress'
  | 'markNotificationIdsAsRead'
  | 'markNotificationsAsRead'
  | 'nameRecipientWallet'
  | 'placeSaleAuctionBid'
  | 'prepareDropMintWithLoan'
  | 'publishBidWithLoanOrder'
  | 'publishBulkOrdersForNfts'
  | 'publishBuyNowPayLaterOrder'
  | 'publishDealOrder'
  | 'publishGallery'
  | 'publishOrderForCollection'
  | 'publishOrderForNft'
  | 'publishOrderForNftSet'
  | 'publishOrderForTrait'
  | 'publishSellAndRepayOrder'
  | 'publishTradeInRequest'
  | 'recordGalleryVisit'
  | 'recordImportShortLinkOpen'
  | 'recordItemReferral'
  | 'recordItemVisit'
  | 'refreshAccessToken'
  | 'refreshNftMetadata'
  | 'registerDevicePushToken'
  | 'registerDropDeployment'
  | 'registerPushSubscription'
  | 'relistOpenSeaListings'
  | 'removeLinkedWallets'
  | 'removeListing'
  | 'removeListingsOfNftsFromUser'
  | 'removeRecipientWallet'
  | 'removeRenegotiationRequest'
  | 'removeTopUpRequest'
  | 'requestDropReview'
  | 'resendVerificationEmail'
  | 'saveItemBrowseList'
  | 'saveRenegotiationSignedOffer'
  | 'saveSignedCollectionOffer'
  | 'saveSignedSingleNftOffer'
  | 'saveSignedTraitOffer'
  | 'setDropStageAllowlist'
  | 'setDropStages'
  | 'setMinimumOfferAmount'
  | 'setNftWatchNotifications'
  | 'setNotificationLanguage'
  | 'setNotificationPreferences'
  | 'setReferral'
  | 'setSaleAuctionPaddleName'
  | 'setWatchNotifications'
  | 'setWelcomeStatus'
  | 'showOffer'
  | 'showOrder'
  | 'showRenegotiation'
  | 'signInWithEthereum'
  | 'startTwitterVerification'
  | 'unfollowArtist'
  | 'unfollowCollection'
  | 'unfollowEdition'
  | 'unfollowNft'
  | 'unfollowWallet'
  | 'unpublishGallery'
  | 'unregisterDevicePushToken'
  | 'unregisterPushSubscription'
  | 'updateDrop'
  | 'updateGallery'
  | 'uploadDropMedia'
  | 'uploadProfilePicture'
  | 'verifyMailValidationCode'
  | MutationKeySpecifier
)[];
export type MutationFieldPolicy = {
  acceptLinkedWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  addListingsOfNftsFromUser?: FieldPolicy<any> | FieldReadFunction<any>;
  addOrUpdateListing?: FieldPolicy<any> | FieldReadFunction<any>;
  addOrUpdateRenegotiationRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  addOrUpdateTopUpRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  addRecipientWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelSaleAuction?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelTradeIn?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelTradeOrders?: FieldPolicy<any> | FieldReadFunction<any>;
  completeTwitterVerification?: FieldPolicy<any> | FieldReadFunction<any>;
  createAutoBidRule?: FieldPolicy<any> | FieldReadFunction<any>;
  createBidBudget?: FieldPolicy<any> | FieldReadFunction<any>;
  createDefaultGalleries?: FieldPolicy<any> | FieldReadFunction<any>;
  createDrop?: FieldPolicy<any> | FieldReadFunction<any>;
  createGallery?: FieldPolicy<any> | FieldReadFunction<any>;
  createSaleAuction?: FieldPolicy<any> | FieldReadFunction<any>;
  createTelegramLink?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteGallery?: FieldPolicy<any> | FieldReadFunction<any>;
  deleteProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  disconnectTelegram?: FieldPolicy<any> | FieldReadFunction<any>;
  disconnectTwitter?: FieldPolicy<any> | FieldReadFunction<any>;
  dismissNeedsAction?: FieldPolicy<any> | FieldReadFunction<any>;
  editUser?: FieldPolicy<any> | FieldReadFunction<any>;
  followArtist?: FieldPolicy<any> | FieldReadFunction<any>;
  followArtists?: FieldPolicy<any> | FieldReadFunction<any>;
  followCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  followCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  followEdition?: FieldPolicy<any> | FieldReadFunction<any>;
  followNft?: FieldPolicy<any> | FieldReadFunction<any>;
  followWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  generateCollectionOfferToBeSigned?: FieldPolicy<any> | FieldReadFunction<any>;
  generateRenegotiationOfferToBeSigned?: FieldPolicy<any> | FieldReadFunction<any>;
  generateSignInNonce?: FieldPolicy<any> | FieldReadFunction<any>;
  generateSingleNftOfferToBeSigned?: FieldPolicy<any> | FieldReadFunction<any>;
  generateTraitOfferToBeSigned?: FieldPolicy<any> | FieldReadFunction<any>;
  hideAllOffers?: FieldPolicy<any> | FieldReadFunction<any>;
  hideOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  hideOffers?: FieldPolicy<any> | FieldReadFunction<any>;
  hideOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  hideRenegotiation?: FieldPolicy<any> | FieldReadFunction<any>;
  linkWalletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  markNotificationIdsAsRead?: FieldPolicy<any> | FieldReadFunction<any>;
  markNotificationsAsRead?: FieldPolicy<any> | FieldReadFunction<any>;
  nameRecipientWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  placeSaleAuctionBid?: FieldPolicy<any> | FieldReadFunction<any>;
  prepareDropMintWithLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  publishBidWithLoanOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  publishBulkOrdersForNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  publishBuyNowPayLaterOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  publishDealOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  publishGallery?: FieldPolicy<any> | FieldReadFunction<any>;
  publishOrderForCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  publishOrderForNft?: FieldPolicy<any> | FieldReadFunction<any>;
  publishOrderForNftSet?: FieldPolicy<any> | FieldReadFunction<any>;
  publishOrderForTrait?: FieldPolicy<any> | FieldReadFunction<any>;
  publishSellAndRepayOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  publishTradeInRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  recordGalleryVisit?: FieldPolicy<any> | FieldReadFunction<any>;
  recordImportShortLinkOpen?: FieldPolicy<any> | FieldReadFunction<any>;
  recordItemReferral?: FieldPolicy<any> | FieldReadFunction<any>;
  recordItemVisit?: FieldPolicy<any> | FieldReadFunction<any>;
  refreshAccessToken?: FieldPolicy<any> | FieldReadFunction<any>;
  refreshNftMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  registerDevicePushToken?: FieldPolicy<any> | FieldReadFunction<any>;
  registerDropDeployment?: FieldPolicy<any> | FieldReadFunction<any>;
  registerPushSubscription?: FieldPolicy<any> | FieldReadFunction<any>;
  relistOpenSeaListings?: FieldPolicy<any> | FieldReadFunction<any>;
  removeLinkedWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  removeListing?: FieldPolicy<any> | FieldReadFunction<any>;
  removeListingsOfNftsFromUser?: FieldPolicy<any> | FieldReadFunction<any>;
  removeRecipientWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  removeRenegotiationRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  removeTopUpRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  requestDropReview?: FieldPolicy<any> | FieldReadFunction<any>;
  resendVerificationEmail?: FieldPolicy<any> | FieldReadFunction<any>;
  saveItemBrowseList?: FieldPolicy<any> | FieldReadFunction<any>;
  saveRenegotiationSignedOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  saveSignedCollectionOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  saveSignedSingleNftOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  saveSignedTraitOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  setDropStageAllowlist?: FieldPolicy<any> | FieldReadFunction<any>;
  setDropStages?: FieldPolicy<any> | FieldReadFunction<any>;
  setMinimumOfferAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  setNftWatchNotifications?: FieldPolicy<any> | FieldReadFunction<any>;
  setNotificationLanguage?: FieldPolicy<any> | FieldReadFunction<any>;
  setNotificationPreferences?: FieldPolicy<any> | FieldReadFunction<any>;
  setReferral?: FieldPolicy<any> | FieldReadFunction<any>;
  setSaleAuctionPaddleName?: FieldPolicy<any> | FieldReadFunction<any>;
  setWatchNotifications?: FieldPolicy<any> | FieldReadFunction<any>;
  setWelcomeStatus?: FieldPolicy<any> | FieldReadFunction<any>;
  showOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  showOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  showRenegotiation?: FieldPolicy<any> | FieldReadFunction<any>;
  signInWithEthereum?: FieldPolicy<any> | FieldReadFunction<any>;
  startTwitterVerification?: FieldPolicy<any> | FieldReadFunction<any>;
  unfollowArtist?: FieldPolicy<any> | FieldReadFunction<any>;
  unfollowCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  unfollowEdition?: FieldPolicy<any> | FieldReadFunction<any>;
  unfollowNft?: FieldPolicy<any> | FieldReadFunction<any>;
  unfollowWallet?: FieldPolicy<any> | FieldReadFunction<any>;
  unpublishGallery?: FieldPolicy<any> | FieldReadFunction<any>;
  unregisterDevicePushToken?: FieldPolicy<any> | FieldReadFunction<any>;
  unregisterPushSubscription?: FieldPolicy<any> | FieldReadFunction<any>;
  updateDrop?: FieldPolicy<any> | FieldReadFunction<any>;
  updateGallery?: FieldPolicy<any> | FieldReadFunction<any>;
  uploadDropMedia?: FieldPolicy<any> | FieldReadFunction<any>;
  uploadProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  verifyMailValidationCode?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NFTKeySpecifier = (
  | 'acquiredAt'
  | 'acquisitionSale'
  | 'activeLoan'
  | 'animation'
  | 'artists'
  | 'bestOffer'
  | 'bestOffersByDuration'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'description'
  | 'edition'
  | 'editionId'
  | 'erc20Balances'
  | 'erc1155Balance'
  | 'erc1155Supply'
  | 'erc1155TotalBalance'
  | 'expirationDate'
  | 'genre'
  | 'id'
  | 'image'
  | 'isExcluded'
  | 'isFlagged'
  | 'isFollowed'
  | 'issuedSupply'
  | 'itemType'
  | 'listed'
  | 'marketPlaceOfPrice'
  | 'maxNetPrincipalOffer'
  | 'mintDate'
  | 'nakedNft'
  | 'name'
  | 'nftId'
  | 'nftOwnerBehaviorTypes'
  | 'nftPriceSample'
  | 'owner'
  | 'ownerName'
  | 'ownerProfilePictureUrl'
  | 'price'
  | 'priceCurrencyAddress'
  | 'rarityRank'
  | 'rarityScore'
  | 'royalties'
  | 'saleAuction'
  | 'singleItemVaultIds'
  | 'statistics'
  | 'tags'
  | 'tokenId'
  | 'traits'
  | 'url'
  | 'valuation'
  | 'watchNotificationsEnabled'
  | 'wrappedCount'
  | 'wrappersAndNakedNftIds'
  | 'wrappersAndNakedNfts'
  | 'wrapsNfts'
  | 'xPosts'
  | NFTKeySpecifier
)[];
export type NFTFieldPolicy = {
  acquiredAt?: FieldPolicy<any> | FieldReadFunction<any>;
  acquisitionSale?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  animation?: FieldPolicy<any> | FieldReadFunction<any>;
  artists?: FieldPolicy<any> | FieldReadFunction<any>;
  bestOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  bestOffersByDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  description?: FieldPolicy<any> | FieldReadFunction<any>;
  edition?: FieldPolicy<any> | FieldReadFunction<any>;
  editionId?: FieldPolicy<any> | FieldReadFunction<any>;
  erc20Balances?: FieldPolicy<any> | FieldReadFunction<any>;
  erc1155Balance?: FieldPolicy<any> | FieldReadFunction<any>;
  erc1155Supply?: FieldPolicy<any> | FieldReadFunction<any>;
  erc1155TotalBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  genre?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  image?: FieldPolicy<any> | FieldReadFunction<any>;
  isExcluded?: FieldPolicy<any> | FieldReadFunction<any>;
  isFlagged?: FieldPolicy<any> | FieldReadFunction<any>;
  isFollowed?: FieldPolicy<any> | FieldReadFunction<any>;
  issuedSupply?: FieldPolicy<any> | FieldReadFunction<any>;
  itemType?: FieldPolicy<any> | FieldReadFunction<any>;
  listed?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceOfPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  maxNetPrincipalOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  mintDate?: FieldPolicy<any> | FieldReadFunction<any>;
  nakedNft?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nftOwnerBehaviorTypes?: FieldPolicy<any> | FieldReadFunction<any>;
  nftPriceSample?: FieldPolicy<any> | FieldReadFunction<any>;
  owner?: FieldPolicy<any> | FieldReadFunction<any>;
  ownerName?: FieldPolicy<any> | FieldReadFunction<any>;
  ownerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  priceCurrencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  rarityRank?: FieldPolicy<any> | FieldReadFunction<any>;
  rarityScore?: FieldPolicy<any> | FieldReadFunction<any>;
  royalties?: FieldPolicy<any> | FieldReadFunction<any>;
  saleAuction?: FieldPolicy<any> | FieldReadFunction<any>;
  singleItemVaultIds?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  tags?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
  url?: FieldPolicy<any> | FieldReadFunction<any>;
  valuation?: FieldPolicy<any> | FieldReadFunction<any>;
  watchNotificationsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappedCount?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappersAndNakedNftIds?: FieldPolicy<any> | FieldReadFunction<any>;
  wrappersAndNakedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  wrapsNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  xPosts?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NFTConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | 'totalUnits'
  | NFTConnectionKeySpecifier
)[];
export type NFTConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
  totalUnits?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NFTEdgeKeySpecifier = ('cursor' | 'node' | NFTEdgeKeySpecifier)[];
export type NFTEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NFTPriceSampleKeySpecifier = (
  | 'bestOfferForBuyWithLoan'
  | 'currencyAddress'
  | 'id'
  | 'listingTags'
  | 'order'
  | 'orderId'
  | 'surveyedId'
  | 'taker'
  | 'timestamp'
  | 'value'
  | NFTPriceSampleKeySpecifier
)[];
export type NFTPriceSampleFieldPolicy = {
  bestOfferForBuyWithLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  listingTags?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  surveyedId?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NativeOrderUpdateKeySpecifier = (
  | 'blockchain'
  | 'change'
  | 'collectionId'
  | 'contractAddress'
  | 'currencyAddress'
  | 'endPrice'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'fees'
  | 'isAsk'
  | 'maker'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'orderId'
  | 'orderType'
  | 'originalId'
  | 'price'
  | 'signature'
  | 'slug'
  | 'startTime'
  | 'taker'
  | 'tokenId'
  | NativeOrderUpdateKeySpecifier
)[];
export type NativeOrderUpdateFieldPolicy = {
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  change?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  endPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NeedsActionItemKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'subjectId'
  | NeedsActionItemKeySpecifier
)[];
export type NeedsActionItemFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NewCollectionUnlistedOfferNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | NewCollectionUnlistedOfferNotificationKeySpecifier
)[];
export type NewCollectionUnlistedOfferNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NewFollowerNotificationKeySpecifier = (
  | 'createdOn'
  | 'followerWalletAddress'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | NewFollowerNotificationKeySpecifier
)[];
export type NewFollowerNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  followerWalletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NewOfferNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'offer'
  | 'offerId'
  | 'readOn'
  | 'user'
  | NewOfferNotificationKeySpecifier
)[];
export type NewOfferNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NewRenegotiationOfferNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'renegotiation'
  | 'renegotiationId'
  | 'user'
  | NewRenegotiationOfferNotificationKeySpecifier
)[];
export type NewRenegotiationOfferNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiation?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiationId?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftReceivedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'nft'
  | 'notificationType'
  | 'readOn'
  | 'sender'
  | 'senderName'
  | 'transferredAt'
  | 'user'
  | NftReceivedNotificationKeySpecifier
)[];
export type NftReceivedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  sender?: FieldPolicy<any> | FieldReadFunction<any>;
  senderName?: FieldPolicy<any> | FieldReadFunction<any>;
  transferredAt?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftSetConditionPreviewKeySpecifier = (
  | 'matchCount'
  | 'previewNfts'
  | NftSetConditionPreviewKeySpecifier
)[];
export type NftSetConditionPreviewFieldPolicy = {
  matchCount?: FieldPolicy<any> | FieldReadFunction<any>;
  previewNfts?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftStatisticsKeySpecifier = (
  | 'highestBid'
  | 'lastSale'
  | 'loansTotalVolume'
  | 'numberOfOffersForCurrencies'
  | 'topTraitFloorPrice'
  | NftStatisticsKeySpecifier
)[];
export type NftStatisticsFieldPolicy = {
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  lastSale?: FieldPolicy<any> | FieldReadFunction<any>;
  loansTotalVolume?: FieldPolicy<any> | FieldReadFunction<any>;
  numberOfOffersForCurrencies?: FieldPolicy<any> | FieldReadFunction<any>;
  topTraitFloorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftStrategyDeploymentKeySpecifier = (
  | 'collectionAddress'
  | 'contractAddress'
  | 'id'
  | NftStrategyDeploymentKeySpecifier
)[];
export type NftStrategyDeploymentFieldPolicy = {
  collectionAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftStrategyDeploymentConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | NftStrategyDeploymentConnectionKeySpecifier
)[];
export type NftStrategyDeploymentConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftStrategyDeploymentEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | NftStrategyDeploymentEdgeKeySpecifier
)[];
export type NftStrategyDeploymentEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NftValuationKeySpecifier = (
  | 'anchor'
  | 'basis'
  | 'confidence'
  | 'evidenceTimestamp'
  | 'liquidity'
  | 'multiplier'
  | 'value'
  | NftValuationKeySpecifier
)[];
export type NftValuationFieldPolicy = {
  anchor?: FieldPolicy<any> | FieldReadFunction<any>;
  basis?: FieldPolicy<any> | FieldReadFunction<any>;
  confidence?: FieldPolicy<any> | FieldReadFunction<any>;
  evidenceTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  liquidity?: FieldPolicy<any> | FieldReadFunction<any>;
  multiplier?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];
export type NodeFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | NotificationKeySpecifier
)[];
export type NotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NotificationConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | NotificationConnectionKeySpecifier
)[];
export type NotificationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NotificationEdgeKeySpecifier = ('cursor' | 'node' | NotificationEdgeKeySpecifier)[];
export type NotificationEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type NotificationPreferenceKeySpecifier = (
  | 'channel'
  | 'enabled'
  | 'event'
  | NotificationPreferenceKeySpecifier
)[];
export type NotificationPreferenceFieldPolicy = {
  channel?: FieldPolicy<any> | FieldReadFunction<any>;
  enabled?: FieldPolicy<any> | FieldReadFunction<any>;
  event?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OffChainSaleKeySpecifier = (
  | 'currencyAddress'
  | 'id'
  | 'nft'
  | 'note'
  | 'price'
  | 'priceUsd'
  | 'sourceUrl'
  | 'timestamp'
  | 'venue'
  | OffChainSaleKeySpecifier
)[];
export type OffChainSaleFieldPolicy = {
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  note?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  priceUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  sourceUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  venue?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'capacity'
  | 'collateralAddress'
  | 'collectionId'
  | 'consumedCapacity'
  | 'contractAddress'
  | 'createdDate'
  | 'currency'
  | 'duration'
  | 'expirationTime'
  | 'fee'
  | 'hidden'
  | 'id'
  | 'lenderAddress'
  | 'lenderAllowance'
  | 'lenderAvailableBalance'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'lenderRefinanceDisabled'
  | 'maxPrincipal'
  | 'maxSeniorRepayment'
  | 'maxTrancheFloor'
  | 'netPrincipal'
  | 'nftId'
  | 'offerHash'
  | 'offerId'
  | 'principalAddress'
  | 'principalAmount'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'status'
  | 'timestamp'
  | 'validators'
  | OfferKeySpecifier
)[];
export type OfferFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAllowance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAvailableBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSeniorRepayment?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTrancheFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  validators?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferAcceptedNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'offer'
  | 'offerId'
  | 'readOn'
  | 'user'
  | OfferAcceptedNotificationKeySpecifier
)[];
export type OfferAcceptedNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | OfferConnectionKeySpecifier
)[];
export type OfferConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferEdgeKeySpecifier = ('cursor' | 'node' | OfferEdgeKeySpecifier)[];
export type OfferEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferOutbidNotificationKeySpecifier = (
  | 'collection'
  | 'createdOn'
  | 'currency'
  | 'id'
  | 'notificationType'
  | 'offerNft'
  | 'offerPrice'
  | 'readOn'
  | 'topOfferCurrency'
  | 'topOfferPrice'
  | 'user'
  | OfferOutbidNotificationKeySpecifier
)[];
export type OfferOutbidNotificationFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  offerNft?: FieldPolicy<any> | FieldReadFunction<any>;
  offerPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  topOfferCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  topOfferPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferStatisticsKeySpecifier = ('consumedCapacity' | OfferStatisticsKeySpecifier)[];
export type OfferStatisticsFieldPolicy = {
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferStepsKeySpecifier = (
  | 'aprBpsStep'
  | 'collectionId'
  | 'id'
  | 'origFeeBpsStep'
  | 'usdcStep'
  | 'wethStep'
  | 'whypeStep'
  | OfferStepsKeySpecifier
)[];
export type OfferStepsFieldPolicy = {
  aprBpsStep?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  origFeeBpsStep?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcStep?: FieldPolicy<any> | FieldReadFunction<any>;
  wethStep?: FieldPolicy<any> | FieldReadFunction<any>;
  whypeStep?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OfferValidatorKeySpecifier = (
  | 'arguments'
  | 'id'
  | 'offerId'
  | 'validator'
  | OfferValidatorKeySpecifier
)[];
export type OfferValidatorFieldPolicy = {
  arguments?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  validator?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OpenSeaListingResultKeySpecifier = (
  | 'contractAddress'
  | 'createdDate'
  | 'error'
  | 'failureReason'
  | 'id'
  | 'nft'
  | 'orderHash'
  | 'orderId'
  | 'settledDate'
  | 'status'
  | 'tokenId'
  | OpenSeaListingResultKeySpecifier
)[];
export type OpenSeaListingResultFieldPolicy = {
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  error?: FieldPolicy<any> | FieldReadFunction<any>;
  failureReason?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  orderHash?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  settledDate?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OpenSeaListingTermsKeySpecifier = (
  | 'collectionId'
  | 'creatorFees'
  | 'listingCurrency'
  | 'marketplaceFeeBps'
  | 'optionalCreatorFees'
  | OpenSeaListingTermsKeySpecifier
)[];
export type OpenSeaListingTermsFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  creatorFees?: FieldPolicy<any> | FieldReadFunction<any>;
  listingCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  marketplaceFeeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  optionalCreatorFees?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | OrderKeySpecifier
)[];
export type OrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | OrderConnectionKeySpecifier
)[];
export type OrderConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderEdgeKeySpecifier = ('cursor' | 'node' | OrderEdgeKeySpecifier)[];
export type OrderEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OrderFeeMetadataKeySpecifier = (
  | 'executionFee'
  | 'executionFeeConcept'
  | 'publicationFee'
  | 'publicationFeeConcept'
  | OrderFeeMetadataKeySpecifier
)[];
export type OrderFeeMetadataFieldPolicy = {
  executionFee?: FieldPolicy<any> | FieldReadFunction<any>;
  executionFeeConcept?: FieldPolicy<any> | FieldReadFunction<any>;
  publicationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  publicationFeeConcept?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OutbidKeySpecifier = (
  | 'auction'
  | 'bid'
  | 'deadline'
  | 'highestBid'
  | 'kind'
  | 'subjectId'
  | OutbidKeySpecifier
)[];
export type OutbidFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  bid?: FieldPolicy<any> | FieldReadFunction<any>;
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OutbidNotificationKeySpecifier = (
  | 'auction'
  | 'auctionId'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'newBid'
  | 'newBidId'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | 'userBid'
  | 'userBidId'
  | OutbidNotificationKeySpecifier
)[];
export type OutbidNotificationFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  newBid?: FieldPolicy<any> | FieldReadFunction<any>;
  newBidId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
  userBid?: FieldPolicy<any> | FieldReadFunction<any>;
  userBidId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type OutstandingLoanStatisticsKeySpecifier = (
  | 'loansData'
  | 'outstandingLoanCount'
  | 'outstandingNftsCount'
  | 'outstandingPrincipal'
  | 'totalOutstandingPrincipal'
  | OutstandingLoanStatisticsKeySpecifier
)[];
export type OutstandingLoanStatisticsFieldPolicy = {
  loansData?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingLoanCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingNftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  totalOutstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PageInfoKeySpecifier = (
  | 'endCursor'
  | 'hasNextPage'
  | 'hasPreviousPage'
  | 'startCursor'
  | PageInfoKeySpecifier
)[];
export type PageInfoFieldPolicy = {
  endCursor?: FieldPolicy<any> | FieldReadFunction<any>;
  hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
  hasPreviousPage?: FieldPolicy<any> | FieldReadFunction<any>;
  startCursor?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PlatformFeeKeySpecifier = ('beneficiary' | 'bps' | PlatformFeeKeySpecifier)[];
export type PlatformFeeFieldPolicy = {
  beneficiary?: FieldPolicy<any> | FieldReadFunction<any>;
  bps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PointActivityKeySpecifier = (
  | 'id'
  | 'loanActivity'
  | 'points'
  | 'reason'
  | 'timestamp'
  | 'userId'
  | PointActivityKeySpecifier
)[];
export type PointActivityFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loanActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  points?: FieldPolicy<any> | FieldReadFunction<any>;
  reason?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  userId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PointActivityConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | PointActivityConnectionKeySpecifier
)[];
export type PointActivityConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PointActivityEdgeKeySpecifier = ('cursor' | 'node' | PointActivityEdgeKeySpecifier)[];
export type PointActivityEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolKeySpecifier = (
  | 'activeLoanCount'
  | 'activeLoanWeightedAprBps'
  | 'address'
  | 'asset'
  | 'assetsPerShare'
  | 'availableToWithdraw'
  | 'blockchain'
  | 'collateralCollection'
  | 'earnings'
  | 'history'
  | 'id'
  | 'idleAssets'
  | 'isActive'
  | 'liquidationLosses'
  | 'loanedAssets'
  | 'netApy'
  | 'offerTermFacets'
  | 'offerTermSummary'
  | 'oracleFloor'
  | 'parameters'
  | 'pendingWithdrawalQueue'
  | 'shareDecimals'
  | 'shareName'
  | 'shareSymbol'
  | 'slug'
  | 'totalAssets'
  | 'updatedAt'
  | 'utilization'
  | PoolKeySpecifier
)[];
export type PoolFieldPolicy = {
  activeLoanCount?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLoanWeightedAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  asset?: FieldPolicy<any> | FieldReadFunction<any>;
  assetsPerShare?: FieldPolicy<any> | FieldReadFunction<any>;
  availableToWithdraw?: FieldPolicy<any> | FieldReadFunction<any>;
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  earnings?: FieldPolicy<any> | FieldReadFunction<any>;
  history?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  idleAssets?: FieldPolicy<any> | FieldReadFunction<any>;
  isActive?: FieldPolicy<any> | FieldReadFunction<any>;
  liquidationLosses?: FieldPolicy<any> | FieldReadFunction<any>;
  loanedAssets?: FieldPolicy<any> | FieldReadFunction<any>;
  netApy?: FieldPolicy<any> | FieldReadFunction<any>;
  offerTermFacets?: FieldPolicy<any> | FieldReadFunction<any>;
  offerTermSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  oracleFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  parameters?: FieldPolicy<any> | FieldReadFunction<any>;
  pendingWithdrawalQueue?: FieldPolicy<any> | FieldReadFunction<any>;
  shareDecimals?: FieldPolicy<any> | FieldReadFunction<any>;
  shareName?: FieldPolicy<any> | FieldReadFunction<any>;
  shareSymbol?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
  totalAssets?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  utilization?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolActivityEventKeySpecifier = (
  | 'assets'
  | 'id'
  | 'shares'
  | 'timestamp'
  | 'txHash'
  | 'type'
  | 'walletAddress'
  | PoolActivityEventKeySpecifier
)[];
export type PoolActivityEventFieldPolicy = {
  assets?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  shares?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolActivityEventConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | PoolActivityEventConnectionKeySpecifier
)[];
export type PoolActivityEventConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolActivityEventEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | PoolActivityEventEdgeKeySpecifier
)[];
export type PoolActivityEventEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolEarningsKeySpecifier = (
  | 'borrowerInterest'
  | 'days'
  | 'liquidationResult'
  | 'netToShareholders'
  | 'poolFee'
  | 'protocolFee'
  | 'weightedAprBps'
  | PoolEarningsKeySpecifier
)[];
export type PoolEarningsFieldPolicy = {
  borrowerInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  days?: FieldPolicy<any> | FieldReadFunction<any>;
  liquidationResult?: FieldPolicy<any> | FieldReadFunction<any>;
  netToShareholders?: FieldPolicy<any> | FieldReadFunction<any>;
  poolFee?: FieldPolicy<any> | FieldReadFunction<any>;
  protocolFee?: FieldPolicy<any> | FieldReadFunction<any>;
  weightedAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolHistoryPointKeySpecifier = (
  | 'assetsPerShare'
  | 'netApy'
  | 'timestamp'
  | 'totalAssets'
  | 'utilization'
  | PoolHistoryPointKeySpecifier
)[];
export type PoolHistoryPointFieldPolicy = {
  assetsPerShare?: FieldPolicy<any> | FieldReadFunction<any>;
  netApy?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  totalAssets?: FieldPolicy<any> | FieldReadFunction<any>;
  utilization?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolLoanKeySpecifier = (
  | 'endedAt'
  | 'id'
  | 'interest'
  | 'loanToValueBps'
  | 'outcome'
  | 'received'
  | 'source'
  | PoolLoanKeySpecifier
)[];
export type PoolLoanFieldPolicy = {
  endedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  interest?: FieldPolicy<any> | FieldReadFunction<any>;
  loanToValueBps?: FieldPolicy<any> | FieldReadFunction<any>;
  outcome?: FieldPolicy<any> | FieldReadFunction<any>;
  received?: FieldPolicy<any> | FieldReadFunction<any>;
  source?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolLoanConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | PoolLoanConnectionKeySpecifier
)[];
export type PoolLoanConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolLoanEdgeKeySpecifier = ('cursor' | 'node' | PoolLoanEdgeKeySpecifier)[];
export type PoolLoanEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermKeySpecifier = (
  | 'aprBps'
  | 'collateralAddress'
  | 'durationSeconds'
  | 'historicalFloorLtvBps'
  | 'maxLtvBps'
  | 'maxPrincipal'
  | 'status'
  | 'traits'
  | PoolOfferTermKeySpecifier
)[];
export type PoolOfferTermFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  durationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  historicalFloorLtvBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxLtvBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | PoolOfferTermConnectionKeySpecifier
)[];
export type PoolOfferTermConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermEdgeKeySpecifier = ('cursor' | 'node' | PoolOfferTermEdgeKeySpecifier)[];
export type PoolOfferTermEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermFacetsKeySpecifier = (
  | 'durationsSeconds'
  | 'traits'
  | PoolOfferTermFacetsKeySpecifier
)[];
export type PoolOfferTermFacetsFieldPolicy = {
  durationsSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermSummaryKeySpecifier = (
  | 'maxAprBps'
  | 'maxDurationSeconds'
  | 'maxLtvBps'
  | 'minAprBps'
  | 'minDurationSeconds'
  | 'termCount'
  | PoolOfferTermSummaryKeySpecifier
)[];
export type PoolOfferTermSummaryFieldPolicy = {
  maxAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  maxDurationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  maxLtvBps?: FieldPolicy<any> | FieldReadFunction<any>;
  minAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  minDurationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  termCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOfferTermTraitKeySpecifier = (
  | 'termCount'
  | 'trait'
  | PoolOfferTermTraitKeySpecifier
)[];
export type PoolOfferTermTraitFieldPolicy = {
  termCount?: FieldPolicy<any> | FieldReadFunction<any>;
  trait?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOracleMaxAgeKeySpecifier = (
  | 'durationSeconds'
  | 'floorMaxAgeSeconds'
  | 'historicalFloorMaxAgeSeconds'
  | PoolOracleMaxAgeKeySpecifier
)[];
export type PoolOracleMaxAgeFieldPolicy = {
  durationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  floorMaxAgeSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  historicalFloorMaxAgeSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolOracleValueKeySpecifier = ('updatedAt' | 'value' | PoolOracleValueKeySpecifier)[];
export type PoolOracleValueFieldPolicy = {
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolParametersKeySpecifier = (
  | 'loanBufferSeconds'
  | 'managementFee'
  | 'maxDurationSeconds'
  | 'maxWithdrawalQueues'
  | 'minAprBps'
  | 'oracleMaxAges'
  | 'performanceFee'
  | 'protocolFeeBps'
  | 'withdrawalQueueCadenceSeconds'
  | PoolParametersKeySpecifier
)[];
export type PoolParametersFieldPolicy = {
  loanBufferSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  managementFee?: FieldPolicy<any> | FieldReadFunction<any>;
  maxDurationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  maxWithdrawalQueues?: FieldPolicy<any> | FieldReadFunction<any>;
  minAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  oracleMaxAges?: FieldPolicy<any> | FieldReadFunction<any>;
  performanceFee?: FieldPolicy<any> | FieldReadFunction<any>;
  protocolFeeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  withdrawalQueueCadenceSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolPositionKeySpecifier = (
  | 'costBasis'
  | 'earned'
  | 'poolAddress'
  | 'shares'
  | 'value'
  | 'walletAddress'
  | 'withdrawalPositions'
  | PoolPositionKeySpecifier
)[];
export type PoolPositionFieldPolicy = {
  costBasis?: FieldPolicy<any> | FieldReadFunction<any>;
  earned?: FieldPolicy<any> | FieldReadFunction<any>;
  poolAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  shares?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  withdrawalPositions?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolReturnKeySpecifier = (
  | 'apy'
  | 'periodReturn'
  | 'windowDays'
  | PoolReturnKeySpecifier
)[];
export type PoolReturnFieldPolicy = {
  apy?: FieldPolicy<any> | FieldReadFunction<any>;
  periodReturn?: FieldPolicy<any> | FieldReadFunction<any>;
  windowDays?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolWithdrawalPositionKeySpecifier = (
  | 'assetsAtRequest'
  | 'available'
  | 'id'
  | 'queue'
  | 'requestedAt'
  | 'shares'
  | 'status'
  | 'tokenId'
  | 'txHash'
  | 'unlockAt'
  | 'withdrawn'
  | PoolWithdrawalPositionKeySpecifier
)[];
export type PoolWithdrawalPositionFieldPolicy = {
  assetsAtRequest?: FieldPolicy<any> | FieldReadFunction<any>;
  available?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  queue?: FieldPolicy<any> | FieldReadFunction<any>;
  requestedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  shares?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  unlockAt?: FieldPolicy<any> | FieldReadFunction<any>;
  withdrawn?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PoolWithdrawalQueueKeySpecifier = (
  | 'address'
  | 'closedAt'
  | 'deployedAt'
  | 'earliestCloseAt'
  | 'id'
  | 'sequenceNumber'
  | 'totalShares'
  | 'totalSharesValue'
  | 'worstCaseSettlementAt'
  | PoolWithdrawalQueueKeySpecifier
)[];
export type PoolWithdrawalQueueFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  closedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  deployedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  earliestCloseAt?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  sequenceNumber?: FieldPolicy<any> | FieldReadFunction<any>;
  totalShares?: FieldPolicy<any> | FieldReadFunction<any>;
  totalSharesValue?: FieldPolicy<any> | FieldReadFunction<any>;
  worstCaseSettlementAt?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PortfolioLeaderboardKeySpecifier = (
  | 'asOf'
  | 'comparedWith'
  | 'endCursor'
  | 'hasNextPage'
  | 'rows'
  | 'totalCount'
  | 'viewerRank'
  | 'viewerRow'
  | PortfolioLeaderboardKeySpecifier
)[];
export type PortfolioLeaderboardFieldPolicy = {
  asOf?: FieldPolicy<any> | FieldReadFunction<any>;
  comparedWith?: FieldPolicy<any> | FieldReadFunction<any>;
  endCursor?: FieldPolicy<any> | FieldReadFunction<any>;
  hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
  rows?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerRank?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerRow?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PortfolioLeaderboardRowKeySpecifier = (
  | 'collectionCount'
  | 'isNew'
  | 'name'
  | 'profilePictureUrl'
  | 'rank'
  | 'rankChange'
  | 'topNfts'
  | 'unvaluedNfts'
  | 'value'
  | 'valueChange'
  | 'valuedNfts'
  | 'walletAddress'
  | 'walletCount'
  | PortfolioLeaderboardRowKeySpecifier
)[];
export type PortfolioLeaderboardRowFieldPolicy = {
  collectionCount?: FieldPolicy<any> | FieldReadFunction<any>;
  isNew?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  rank?: FieldPolicy<any> | FieldReadFunction<any>;
  rankChange?: FieldPolicy<any> | FieldReadFunction<any>;
  topNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  unvaluedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
  valueChange?: FieldPolicy<any> | FieldReadFunction<any>;
  valuedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  walletCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PortfolioValuationKeySpecifier = (
  | 'collections'
  | 'truncated'
  | 'unvaluedNfts'
  | 'value'
  | 'valuedNfts'
  | PortfolioValuationKeySpecifier
)[];
export type PortfolioValuationFieldPolicy = {
  collections?: FieldPolicy<any> | FieldReadFunction<any>;
  truncated?: FieldPolicy<any> | FieldReadFunction<any>;
  unvaluedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
  valuedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type PortfolioValuationDayKeySpecifier = (
  | 'day'
  | 'value'
  | 'valuedNfts'
  | PortfolioValuationDayKeySpecifier
)[];
export type PortfolioValuationDayFieldPolicy = {
  day?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
  valuedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type QueryKeySpecifier = (
  | 'analyticsCollections'
  | 'collectionMarketDepth'
  | 'collectionsSnapshot'
  | 'dealReadiness'
  | 'featuredListings'
  | 'galleries'
  | 'gallery'
  | 'geoAccess'
  | 'getAddressByName'
  | 'getAddressByUsername'
  | 'getArtist'
  | 'getArtistBySlug'
  | 'getArtistsMarketSummary'
  | 'getBidWithLoanFill'
  | 'getBorrowingPower'
  | 'getCancelAllNftOrdersCalldata'
  | 'getCancelOrdersCalldata'
  | 'getCollectionActivitiesCount'
  | 'getCollectionBySlug'
  | 'getCollectionHighestBidMatchingTraits'
  | 'getCollectionLoansData'
  | 'getCollectionOfferSteps'
  | 'getCollectionsByContractAddress'
  | 'getCurrency'
  | 'getDrop'
  | 'getDropMintEligibility'
  | 'getEditionBySlug'
  | 'getFeeFreeTicketEligibility'
  | 'getFeeFreeTickets'
  | 'getFeedId'
  | 'getFulfillManyOrdersCalldata'
  | 'getItemReferralTotals'
  | 'getLendingMarketPulse'
  | 'getLiquidityProgramCollections'
  | 'getListingById'
  | 'getLoanActivitiesStatisticsByMonth'
  | 'getLoanById'
  | 'getMarketOverview'
  | 'getNftByContractAddressAndTokenId'
  | 'getNftBySlugAndTokenId'
  | 'getOrderCancelCalldata'
  | 'getOrderSaleCalldata'
  | 'getOutstandingDebt'
  | 'getOutstandingLoanStatistics'
  | 'getPointsFromReferrals'
  | 'getPoolBySlug'
  | 'getPoolPosition'
  | 'getPortfolioLeaderboard'
  | 'getPortfolioValuation'
  | 'getPortfolioValuationHistory'
  | 'getPurchaseBundlerFromOrder'
  | 'getRealizedProfitsByDay'
  | 'getReferredWallets'
  | 'getSaleAuction'
  | 'getSaleManyOrdersCalldata'
  | 'getSellAndRepayOrderSwapCalldata'
  | 'getSourcesStatistics'
  | 'getSourcesStatisticsByCollection'
  | 'getSwapQuote'
  | 'getTopLenders'
  | 'getUserPointActivities'
  | 'getUserPoints'
  | 'getWalletBuyOffersSummary'
  | 'getWalletFlipSummary'
  | 'getWalletFollowStats'
  | 'getWalletHoldingsSummary'
  | 'getWalletLendingSummary'
  | 'getWalletLoanOffersSummary'
  | 'getWalletTradingSummary'
  | 'globalSearch'
  | 'globalSearchV2'
  | 'gondiListingsComparison'
  | 'gondiListingsDeals'
  | 'gondiListingsLastDay'
  | 'homeOpportunities'
  | 'importShortLink'
  | 'importableGalleries'
  | 'isUsernameAvailable'
  | 'itemBrowseList'
  | 'itemLoanOfferBook'
  | 'listApprovalExposures'
  | 'listArtistCatalog'
  | 'listArtistFollows'
  | 'listArtistHolderItems'
  | 'listArtistHolderPopulation'
  | 'listArtistHolders'
  | 'listArtistHoldersV2'
  | 'listArtists'
  | 'listAuctions'
  | 'listAutoBidRules'
  | 'listBids'
  | 'listBidsWithLoan'
  | 'listBlendLiens'
  | 'listCollectionFollows'
  | 'listCollectionHolders'
  | 'listCollectionListings'
  | 'listCollectionTraitFilterOptions'
  | 'listCollectionTraitKeyOptions'
  | 'listCollectionTraitTypes'
  | 'listCollectionTraitValues'
  | 'listCollections'
  | 'listCollectionsWithListings'
  | 'listCollectionsWithLoans'
  | 'listCurrencies'
  | 'listDeals'
  | 'listDropMints'
  | 'listDrops'
  | 'listEditionFollows'
  | 'listEditions'
  | 'listEditionsV2'
  | 'listEventPoints'
  | 'listEvents'
  | 'listGalleries'
  | 'listItemReferralExcludedCollectionIds'
  | 'listItemReferralRewards'
  | 'listListings'
  | 'listListingsForSale'
  | 'listLoanActivities'
  | 'listLoanEvents'
  | 'listLoans'
  | 'listNftDelegations'
  | 'listNftFollows'
  | 'listNftOffersAndRenegotiations'
  | 'listNftStrategyDeployments'
  | 'listNfts'
  | 'listNftsFromCollections'
  | 'listNotifications'
  | 'listOffers'
  | 'listOpenSeaListingResults'
  | 'listOpenSeaListingTerms'
  | 'listOrdersV2'
  | 'listPlatformFees'
  | 'listPoolActivity'
  | 'listPoolLoans'
  | 'listPoolOfferTerms'
  | 'listPools'
  | 'listPopularSearches'
  | 'listProfiles'
  | 'listRecentOpenSeaListingResults'
  | 'listRecipientWallets'
  | 'listRenegotiations'
  | 'listSaleAuctions'
  | 'listSales'
  | 'listSimilarCollections'
  | 'listSimilarCollectors'
  | 'listSimilarCollectorsTo'
  | 'listSitemapNfts'
  | 'listSources'
  | 'listTradeInMatches'
  | 'listTradeInRequests'
  | 'listUsers'
  | 'listWalletFlipCollections'
  | 'listWalletFlips'
  | 'listWalletFollowers'
  | 'listWalletFollowing'
  | 'loanDeals'
  | 'marketAnalytics'
  | 'me'
  | 'minimumOfferAmount'
  | 'mostViewedGalleries'
  | 'needsAction'
  | 'nftGalleries'
  | 'notificationPreferences'
  | 'previewAutoBidLadder'
  | 'previewItemLoanOfferCompetition'
  | 'previewNftSetCondition'
  | 'previewRenegotiationCompetition'
  | 'telegramConnection'
  | 'topTrade'
  | 'tradeInReach'
  | 'webPushPublicKey'
  | 'welcome'
  | QueryKeySpecifier
)[];
export type QueryFieldPolicy = {
  analyticsCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionMarketDepth?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionsSnapshot?: FieldPolicy<any> | FieldReadFunction<any>;
  dealReadiness?: FieldPolicy<any> | FieldReadFunction<any>;
  featuredListings?: FieldPolicy<any> | FieldReadFunction<any>;
  galleries?: FieldPolicy<any> | FieldReadFunction<any>;
  gallery?: FieldPolicy<any> | FieldReadFunction<any>;
  geoAccess?: FieldPolicy<any> | FieldReadFunction<any>;
  getAddressByName?: FieldPolicy<any> | FieldReadFunction<any>;
  getAddressByUsername?: FieldPolicy<any> | FieldReadFunction<any>;
  getArtist?: FieldPolicy<any> | FieldReadFunction<any>;
  getArtistBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  getArtistsMarketSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getBidWithLoanFill?: FieldPolicy<any> | FieldReadFunction<any>;
  getBorrowingPower?: FieldPolicy<any> | FieldReadFunction<any>;
  getCancelAllNftOrdersCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getCancelOrdersCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionActivitiesCount?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionHighestBidMatchingTraits?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionLoansData?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionOfferSteps?: FieldPolicy<any> | FieldReadFunction<any>;
  getCollectionsByContractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  getCurrency?: FieldPolicy<any> | FieldReadFunction<any>;
  getDrop?: FieldPolicy<any> | FieldReadFunction<any>;
  getDropMintEligibility?: FieldPolicy<any> | FieldReadFunction<any>;
  getEditionBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  getFeeFreeTicketEligibility?: FieldPolicy<any> | FieldReadFunction<any>;
  getFeeFreeTickets?: FieldPolicy<any> | FieldReadFunction<any>;
  getFeedId?: FieldPolicy<any> | FieldReadFunction<any>;
  getFulfillManyOrdersCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getItemReferralTotals?: FieldPolicy<any> | FieldReadFunction<any>;
  getLendingMarketPulse?: FieldPolicy<any> | FieldReadFunction<any>;
  getLiquidityProgramCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  getListingById?: FieldPolicy<any> | FieldReadFunction<any>;
  getLoanActivitiesStatisticsByMonth?: FieldPolicy<any> | FieldReadFunction<any>;
  getLoanById?: FieldPolicy<any> | FieldReadFunction<any>;
  getMarketOverview?: FieldPolicy<any> | FieldReadFunction<any>;
  getNftByContractAddressAndTokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  getNftBySlugAndTokenId?: FieldPolicy<any> | FieldReadFunction<any>;
  getOrderCancelCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getOrderSaleCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getOutstandingDebt?: FieldPolicy<any> | FieldReadFunction<any>;
  getOutstandingLoanStatistics?: FieldPolicy<any> | FieldReadFunction<any>;
  getPointsFromReferrals?: FieldPolicy<any> | FieldReadFunction<any>;
  getPoolBySlug?: FieldPolicy<any> | FieldReadFunction<any>;
  getPoolPosition?: FieldPolicy<any> | FieldReadFunction<any>;
  getPortfolioLeaderboard?: FieldPolicy<any> | FieldReadFunction<any>;
  getPortfolioValuation?: FieldPolicy<any> | FieldReadFunction<any>;
  getPortfolioValuationHistory?: FieldPolicy<any> | FieldReadFunction<any>;
  getPurchaseBundlerFromOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  getRealizedProfitsByDay?: FieldPolicy<any> | FieldReadFunction<any>;
  getReferredWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  getSaleAuction?: FieldPolicy<any> | FieldReadFunction<any>;
  getSaleManyOrdersCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getSellAndRepayOrderSwapCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  getSourcesStatistics?: FieldPolicy<any> | FieldReadFunction<any>;
  getSourcesStatisticsByCollection?: FieldPolicy<any> | FieldReadFunction<any>;
  getSwapQuote?: FieldPolicy<any> | FieldReadFunction<any>;
  getTopLenders?: FieldPolicy<any> | FieldReadFunction<any>;
  getUserPointActivities?: FieldPolicy<any> | FieldReadFunction<any>;
  getUserPoints?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletBuyOffersSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletFlipSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletFollowStats?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletHoldingsSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletLendingSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletLoanOffersSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  getWalletTradingSummary?: FieldPolicy<any> | FieldReadFunction<any>;
  globalSearch?: FieldPolicy<any> | FieldReadFunction<any>;
  globalSearchV2?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiListingsComparison?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiListingsDeals?: FieldPolicy<any> | FieldReadFunction<any>;
  gondiListingsLastDay?: FieldPolicy<any> | FieldReadFunction<any>;
  homeOpportunities?: FieldPolicy<any> | FieldReadFunction<any>;
  importShortLink?: FieldPolicy<any> | FieldReadFunction<any>;
  importableGalleries?: FieldPolicy<any> | FieldReadFunction<any>;
  isUsernameAvailable?: FieldPolicy<any> | FieldReadFunction<any>;
  itemBrowseList?: FieldPolicy<any> | FieldReadFunction<any>;
  itemLoanOfferBook?: FieldPolicy<any> | FieldReadFunction<any>;
  listApprovalExposures?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistCatalog?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistFollows?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistHolderItems?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistHolderPopulation?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtistHoldersV2?: FieldPolicy<any> | FieldReadFunction<any>;
  listArtists?: FieldPolicy<any> | FieldReadFunction<any>;
  listAuctions?: FieldPolicy<any> | FieldReadFunction<any>;
  listAutoBidRules?: FieldPolicy<any> | FieldReadFunction<any>;
  listBids?: FieldPolicy<any> | FieldReadFunction<any>;
  listBidsWithLoan?: FieldPolicy<any> | FieldReadFunction<any>;
  listBlendLiens?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionFollows?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionListings?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionTraitFilterOptions?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionTraitKeyOptions?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionTraitTypes?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionTraitValues?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionsWithListings?: FieldPolicy<any> | FieldReadFunction<any>;
  listCollectionsWithLoans?: FieldPolicy<any> | FieldReadFunction<any>;
  listCurrencies?: FieldPolicy<any> | FieldReadFunction<any>;
  listDeals?: FieldPolicy<any> | FieldReadFunction<any>;
  listDropMints?: FieldPolicy<any> | FieldReadFunction<any>;
  listDrops?: FieldPolicy<any> | FieldReadFunction<any>;
  listEditionFollows?: FieldPolicy<any> | FieldReadFunction<any>;
  listEditions?: FieldPolicy<any> | FieldReadFunction<any>;
  listEditionsV2?: FieldPolicy<any> | FieldReadFunction<any>;
  listEventPoints?: FieldPolicy<any> | FieldReadFunction<any>;
  listEvents?: FieldPolicy<any> | FieldReadFunction<any>;
  listGalleries?: FieldPolicy<any> | FieldReadFunction<any>;
  listItemReferralExcludedCollectionIds?: FieldPolicy<any> | FieldReadFunction<any>;
  listItemReferralRewards?: FieldPolicy<any> | FieldReadFunction<any>;
  listListings?: FieldPolicy<any> | FieldReadFunction<any>;
  listListingsForSale?: FieldPolicy<any> | FieldReadFunction<any>;
  listLoanActivities?: FieldPolicy<any> | FieldReadFunction<any>;
  listLoanEvents?: FieldPolicy<any> | FieldReadFunction<any>;
  listLoans?: FieldPolicy<any> | FieldReadFunction<any>;
  listNftDelegations?: FieldPolicy<any> | FieldReadFunction<any>;
  listNftFollows?: FieldPolicy<any> | FieldReadFunction<any>;
  listNftOffersAndRenegotiations?: FieldPolicy<any> | FieldReadFunction<any>;
  listNftStrategyDeployments?: FieldPolicy<any> | FieldReadFunction<any>;
  listNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  listNftsFromCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  listNotifications?: FieldPolicy<any> | FieldReadFunction<any>;
  listOffers?: FieldPolicy<any> | FieldReadFunction<any>;
  listOpenSeaListingResults?: FieldPolicy<any> | FieldReadFunction<any>;
  listOpenSeaListingTerms?: FieldPolicy<any> | FieldReadFunction<any>;
  listOrdersV2?: FieldPolicy<any> | FieldReadFunction<any>;
  listPlatformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  listPoolActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  listPoolLoans?: FieldPolicy<any> | FieldReadFunction<any>;
  listPoolOfferTerms?: FieldPolicy<any> | FieldReadFunction<any>;
  listPools?: FieldPolicy<any> | FieldReadFunction<any>;
  listPopularSearches?: FieldPolicy<any> | FieldReadFunction<any>;
  listProfiles?: FieldPolicy<any> | FieldReadFunction<any>;
  listRecentOpenSeaListingResults?: FieldPolicy<any> | FieldReadFunction<any>;
  listRecipientWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  listRenegotiations?: FieldPolicy<any> | FieldReadFunction<any>;
  listSaleAuctions?: FieldPolicy<any> | FieldReadFunction<any>;
  listSales?: FieldPolicy<any> | FieldReadFunction<any>;
  listSimilarCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  listSimilarCollectors?: FieldPolicy<any> | FieldReadFunction<any>;
  listSimilarCollectorsTo?: FieldPolicy<any> | FieldReadFunction<any>;
  listSitemapNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  listSources?: FieldPolicy<any> | FieldReadFunction<any>;
  listTradeInMatches?: FieldPolicy<any> | FieldReadFunction<any>;
  listTradeInRequests?: FieldPolicy<any> | FieldReadFunction<any>;
  listUsers?: FieldPolicy<any> | FieldReadFunction<any>;
  listWalletFlipCollections?: FieldPolicy<any> | FieldReadFunction<any>;
  listWalletFlips?: FieldPolicy<any> | FieldReadFunction<any>;
  listWalletFollowers?: FieldPolicy<any> | FieldReadFunction<any>;
  listWalletFollowing?: FieldPolicy<any> | FieldReadFunction<any>;
  loanDeals?: FieldPolicy<any> | FieldReadFunction<any>;
  marketAnalytics?: FieldPolicy<any> | FieldReadFunction<any>;
  me?: FieldPolicy<any> | FieldReadFunction<any>;
  minimumOfferAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  mostViewedGalleries?: FieldPolicy<any> | FieldReadFunction<any>;
  needsAction?: FieldPolicy<any> | FieldReadFunction<any>;
  nftGalleries?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationPreferences?: FieldPolicy<any> | FieldReadFunction<any>;
  previewAutoBidLadder?: FieldPolicy<any> | FieldReadFunction<any>;
  previewItemLoanOfferCompetition?: FieldPolicy<any> | FieldReadFunction<any>;
  previewNftSetCondition?: FieldPolicy<any> | FieldReadFunction<any>;
  previewRenegotiationCompetition?: FieldPolicy<any> | FieldReadFunction<any>;
  telegramConnection?: FieldPolicy<any> | FieldReadFunction<any>;
  topTrade?: FieldPolicy<any> | FieldReadFunction<any>;
  tradeInReach?: FieldPolicy<any> | FieldReadFunction<any>;
  webPushPublicKey?: FieldPolicy<any> | FieldReadFunction<any>;
  welcome?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RealizedProfitDayKeySpecifier = (
  | 'currencyAddress'
  | 'day'
  | 'netProfit'
  | 'profit'
  | RealizedProfitDayKeySpecifier
)[];
export type RealizedProfitDayFieldPolicy = {
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  day?: FieldPolicy<any> | FieldReadFunction<any>;
  netProfit?: FieldPolicy<any> | FieldReadFunction<any>;
  profit?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RecipientWalletKeySpecifier = (
  | 'name'
  | 'walletAddress'
  | RecipientWalletKeySpecifier
)[];
export type RecipientWalletFieldPolicy = {
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RelistOpenSeaListingsResultKeySpecifier = (
  | 'openSeaListings'
  | RelistOpenSeaListingsResultKeySpecifier
)[];
export type RelistOpenSeaListingsResultFieldPolicy = {
  openSeaListings?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RenegotiationKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'createdDate'
  | 'duration'
  | 'expirationTime'
  | 'fallbackOfferId'
  | 'feeAmount'
  | 'hidden'
  | 'id'
  | 'isAddNewTranche'
  | 'lenderAddress'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'loan'
  | 'loanAddress'
  | 'loanId'
  | 'loanReferenceId'
  | 'nft'
  | 'offerHash'
  | 'principalAmount'
  | 'private'
  | 'renegotiationId'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'status'
  | 'strictImprovement'
  | 'timestamp'
  | RenegotiationKeySpecifier
)[];
export type RenegotiationFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fallbackOfferId?: FieldPolicy<any> | FieldReadFunction<any>;
  feeAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAddNewTranche?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  loanReferenceId?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  private?: FieldPolicy<any> | FieldReadFunction<any>;
  renegotiationId?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  strictImprovement?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RenegotiationConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | RenegotiationConnectionKeySpecifier
)[];
export type RenegotiationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RenegotiationEdgeKeySpecifier = ('cursor' | 'node' | RenegotiationEdgeKeySpecifier)[];
export type RenegotiationEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RenegotiationRequestKeySpecifier = (
  | 'createdDate'
  | 'desiredAprBps'
  | 'desiredDuration'
  | 'desiredPrincipalAmount'
  | 'expirationDate'
  | 'id'
  | 'loanId'
  | RenegotiationRequestKeySpecifier
)[];
export type RenegotiationRequestFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RenegotiationRequestedNotificationKeySpecifier = (
  | 'aprBps'
  | 'createdOn'
  | 'duration'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'principalAmount'
  | 'readOn'
  | 'user'
  | RenegotiationRequestedNotificationKeySpecifier
)[];
export type RenegotiationRequestedNotificationFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type ReservedListingKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'order'
  | 'subjectId'
  | ReservedListingKeySpecifier
)[];
export type ReservedListingFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type RoyaltyKeySpecifier = (
  | 'beneficiary'
  | 'id'
  | 'percentage'
  | 'required'
  | RoyaltyKeySpecifier
)[];
export type RoyaltyFieldPolicy = {
  beneficiary?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  percentage?: FieldPolicy<any> | FieldReadFunction<any>;
  required?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleKeySpecifier = (
  | 'currencyAddress'
  | 'forwardTransfers'
  | 'id'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'nft'
  | 'order'
  | 'orderId'
  | 'originatedFromAsk'
  | 'price'
  | 'receiver'
  | 'receiverName'
  | 'receiverProfilePictureUrl'
  | 'sender'
  | 'senderName'
  | 'senderProfilePictureUrl'
  | 'settlementTransfers'
  | 'taker'
  | 'timestamp'
  | 'txHash'
  | 'usdcPriceAtTimestamp'
  | 'viaGondi'
  | SaleKeySpecifier
)[];
export type SaleFieldPolicy = {
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  forwardTransfers?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  order?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedFromAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  receiver?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverName?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  sender?: FieldPolicy<any> | FieldReadFunction<any>;
  senderName?: FieldPolicy<any> | FieldReadFunction<any>;
  senderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  settlementTransfers?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
  usdcPriceAtTimestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  viaGondi?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionKeySpecifier = (
  | 'bidCount'
  | 'bids'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'currentAmount'
  | 'durationSeconds'
  | 'endTime'
  | 'extensionCount'
  | 'feeBps'
  | 'hammerAmount'
  | 'id'
  | 'isSeller'
  | 'kind'
  | 'myMaxBid'
  | 'myPaddle'
  | 'nextMinimumBid'
  | 'nft'
  | 'nftId'
  | 'seller'
  | 'settlementTxHash'
  | 'startTime'
  | 'startingPrice'
  | 'status'
  | 'winner'
  | 'winnerPaddle'
  | 'withRoyalties'
  | SaleAuctionKeySpecifier
)[];
export type SaleAuctionFieldPolicy = {
  bidCount?: FieldPolicy<any> | FieldReadFunction<any>;
  bids?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  currentAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  durationSeconds?: FieldPolicy<any> | FieldReadFunction<any>;
  endTime?: FieldPolicy<any> | FieldReadFunction<any>;
  extensionCount?: FieldPolicy<any> | FieldReadFunction<any>;
  feeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  hammerAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isSeller?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  myMaxBid?: FieldPolicy<any> | FieldReadFunction<any>;
  myPaddle?: FieldPolicy<any> | FieldReadFunction<any>;
  nextMinimumBid?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  seller?: FieldPolicy<any> | FieldReadFunction<any>;
  settlementTxHash?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  startingPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  winner?: FieldPolicy<any> | FieldReadFunction<any>;
  winnerPaddle?: FieldPolicy<any> | FieldReadFunction<any>;
  withRoyalties?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionBidKeySpecifier = (
  | 'amount'
  | 'auctionId'
  | 'bidder'
  | 'createdDate'
  | 'id'
  | 'isMine'
  | 'isProxy'
  | 'paddle'
  | SaleAuctionBidKeySpecifier
)[];
export type SaleAuctionBidFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  auctionId?: FieldPolicy<any> | FieldReadFunction<any>;
  bidder?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isMine?: FieldPolicy<any> | FieldReadFunction<any>;
  isProxy?: FieldPolicy<any> | FieldReadFunction<any>;
  paddle?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionBidResultKeySpecifier = (
  | 'auction'
  | 'bids'
  | 'maxBid'
  | SaleAuctionBidResultKeySpecifier
)[];
export type SaleAuctionBidResultFieldPolicy = {
  auction?: FieldPolicy<any> | FieldReadFunction<any>;
  bids?: FieldPolicy<any> | FieldReadFunction<any>;
  maxBid?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | SaleAuctionConnectionKeySpecifier
)[];
export type SaleAuctionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionEdgeKeySpecifier = ('cursor' | 'node' | SaleAuctionEdgeKeySpecifier)[];
export type SaleAuctionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionMaxBidKeySpecifier = (
  | 'createdDate'
  | 'id'
  | 'maxAmount'
  | 'status'
  | SaleAuctionMaxBidKeySpecifier
)[];
export type SaleAuctionMaxBidFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maxAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleAuctionPaddleKeySpecifier = (
  | 'id'
  | 'name'
  | 'number'
  | SaleAuctionPaddleKeySpecifier
)[];
export type SaleAuctionPaddleFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  number?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | SaleConnectionKeySpecifier
)[];
export type SaleConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleEdgeKeySpecifier = ('cursor' | 'node' | SaleEdgeKeySpecifier)[];
export type SaleEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleHistoryItemKeySpecifier = (
  | 'currency'
  | 'nftId'
  | 'timestamp'
  | 'value'
  | SaleHistoryItemKeySpecifier
)[];
export type SaleHistoryItemFieldPolicy = {
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleListingUpdateKeySpecifier = (
  | 'changedAt'
  | 'collectionId'
  | 'nft'
  | 'nftId'
  | SaleListingUpdateKeySpecifier
)[];
export type SaleListingUpdateFieldPolicy = {
  changedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SaleNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'loanRepaid'
  | 'netProceeds'
  | 'notificationType'
  | 'readOn'
  | 'role'
  | 'sale'
  | 'user'
  | SaleNotificationKeySpecifier
)[];
export type SaleNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loanRepaid?: FieldPolicy<any> | FieldReadFunction<any>;
  netProceeds?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  role?: FieldPolicy<any> | FieldReadFunction<any>;
  sale?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SearchERC20BalanceKeySpecifier = (
  | 'address'
  | 'amount'
  | SearchERC20BalanceKeySpecifier
)[];
export type SearchERC20BalanceFieldPolicy = {
  address?: FieldPolicy<any> | FieldReadFunction<any>;
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SellAndRepayOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'loan'
  | 'loanDealOffer'
  | 'loanId'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nft'
  | 'nftId'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'repaymentCalldata'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | SellAndRepayOrderKeySpecifier
)[];
export type SellAndRepayOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanDealOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  repaymentCalldata?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetBidConditionKeySpecifier = (
  | 'anyTraits'
  | 'expression'
  | 'nfts'
  | 'traits'
  | SetBidConditionKeySpecifier
)[];
export type SetBidConditionFieldPolicy = {
  anyTraits?: FieldPolicy<any> | FieldReadFunction<any>;
  expression?: FieldPolicy<any> | FieldReadFunction<any>;
  nfts?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetBidOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'collectionId'
  | 'condition'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'eligibleTokenCount'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'label'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'previewNfts'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | SetBidOrderKeySpecifier
)[];
export type SetBidOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  condition?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  eligibleTokenCount?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  previewNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SetOfferKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'capacity'
  | 'collateralAddress'
  | 'collection'
  | 'collectionId'
  | 'consumedCapacity'
  | 'contractAddress'
  | 'createdDate'
  | 'currency'
  | 'duration'
  | 'expirationTime'
  | 'fee'
  | 'hidden'
  | 'id'
  | 'lenderAddress'
  | 'lenderAllowance'
  | 'lenderAvailableBalance'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'lenderRefinanceDisabled'
  | 'maxPrincipal'
  | 'maxSeniorRepayment'
  | 'maxTrancheFloor'
  | 'netPrincipal'
  | 'nftId'
  | 'offerHash'
  | 'offerId'
  | 'principalAddress'
  | 'principalAmount'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'status'
  | 'timestamp'
  | 'validators'
  | SetOfferKeySpecifier
)[];
export type SetOfferFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAllowance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAvailableBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSeniorRepayment?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTrancheFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  validators?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SignatureRequestKeySpecifier = ('key' | 'typedData' | SignatureRequestKeySpecifier)[];
export type SignatureRequestFieldPolicy = {
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  typedData?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SimilarCollectorKeySpecifier = (
  | 'name'
  | 'profilePictureUrl'
  | 'sharedCollectionCount'
  | 'sharedNfts'
  | 'walletAddress'
  | SimilarCollectorKeySpecifier
)[];
export type SimilarCollectorFieldPolicy = {
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  sharedCollectionCount?: FieldPolicy<any> | FieldReadFunction<any>;
  sharedNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SingleNFTOfferKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'capacity'
  | 'collateralAddress'
  | 'collectionId'
  | 'consumedCapacity'
  | 'contractAddress'
  | 'createdDate'
  | 'currency'
  | 'duration'
  | 'expirationTime'
  | 'fee'
  | 'hidden'
  | 'id'
  | 'lenderAddress'
  | 'lenderAllowance'
  | 'lenderAvailableBalance'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'lenderRefinanceDisabled'
  | 'maxPrincipal'
  | 'maxSeniorRepayment'
  | 'maxTrancheFloor'
  | 'netPrincipal'
  | 'nft'
  | 'nftId'
  | 'offerHash'
  | 'offerId'
  | 'principalAddress'
  | 'principalAmount'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'statistics'
  | 'status'
  | 'timestamp'
  | 'validators'
  | SingleNFTOfferKeySpecifier
)[];
export type SingleNFTOfferFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAllowance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAvailableBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSeniorRepayment?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTrancheFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  validators?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionKeySpecifier
)[];
export type SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeKeySpecifier
)[];
export type SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SingleNFTOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'endPrice'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'loanDealOffer'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nft'
  | 'nftId'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | SingleNFTOrderKeySpecifier
)[];
export type SingleNFTOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  endPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  loanDealOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SitemapNftKeySpecifier = ('collectionSlug' | 'tokenId' | SitemapNftKeySpecifier)[];
export type SitemapNftFieldPolicy = {
  collectionSlug?: FieldPolicy<any> | FieldReadFunction<any>;
  tokenId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SitemapNftConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | SitemapNftConnectionKeySpecifier
)[];
export type SitemapNftConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SitemapNftEdgeKeySpecifier = ('cursor' | 'node' | SitemapNftEdgeKeySpecifier)[];
export type SitemapNftEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceKeySpecifier = (
  | 'accruedInterest'
  | 'aprBps'
  | 'borrowerEaprBps'
  | 'earnedInterest'
  | 'effectiveDuration'
  | 'endDate'
  | 'expectedInterestLeft'
  | 'id'
  | 'lenderAddress'
  | 'lenderEaprBps'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'loan'
  | 'loanId'
  | 'loanIndex'
  | 'loanReferenceId'
  | 'netAccruedInterest'
  | 'netAprBps'
  | 'netEarnedInterest'
  | 'netExpectedInterestLeft'
  | 'netLenderEaprBps'
  | 'netOriginationFee'
  | 'netProfit'
  | 'netRepaidInterest'
  | 'originationFee'
  | 'principalAmount'
  | 'profit'
  | 'refinanceNetAprBps'
  | 'repaidInterest'
  | 'seniorPrincipalAmount'
  | 'startTime'
  | SourceKeySpecifier
)[];
export type SourceFieldPolicy = {
  accruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  earnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  effectiveDuration?: FieldPolicy<any> | FieldReadFunction<any>;
  endDate?: FieldPolicy<any> | FieldReadFunction<any>;
  expectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  loanIndex?: FieldPolicy<any> | FieldReadFunction<any>;
  loanReferenceId?: FieldPolicy<any> | FieldReadFunction<any>;
  netAccruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  netAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  netEarnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  netExpectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  netLenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  netOriginationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  netProfit?: FieldPolicy<any> | FieldReadFunction<any>;
  netRepaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  originationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  profit?: FieldPolicy<any> | FieldReadFunction<any>;
  refinanceNetAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  repaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  seniorPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceHistoryKeySpecifier = (
  | 'accruedInterest'
  | 'aprBps'
  | 'id'
  | 'lenderAddress'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'loanId'
  | 'loanIndex'
  | 'originationFee'
  | 'principalAmount'
  | 'seniorPrincipalAmount'
  | 'startTime'
  | SourceHistoryKeySpecifier
)[];
export type SourceHistoryFieldPolicy = {
  accruedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  loanIndex?: FieldPolicy<any> | FieldReadFunction<any>;
  originationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  seniorPrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceLostSourceConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | SourceLostSourceConnectionKeySpecifier
)[];
export type SourceLostSourceConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceLostSourceEdgeKeySpecifier = (
  | 'cursor'
  | 'node'
  | SourceLostSourceEdgeKeySpecifier
)[];
export type SourceLostSourceEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourceStatisticsFromCollectionKeySpecifier = (
  | 'collection'
  | 'collectionId'
  | 'stats'
  | SourceStatisticsFromCollectionKeySpecifier
)[];
export type SourceStatisticsFromCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  stats?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SourcesStatisticsKeySpecifier = (
  | 'count'
  | 'earnedInterest'
  | 'expectedInterestLeft'
  | 'interestAccrualPerYear'
  | 'netEarnedInterest'
  | 'netExpectedInterestLeft'
  | 'netInterestAccrualPerYear'
  | 'netOriginationFee'
  | 'netProfit'
  | 'netRepaidInterest'
  | 'originationFee'
  | 'outstanding'
  | 'principal'
  | 'profit'
  | 'repaidInterest'
  | 'wavgAprBps'
  | 'wavgLenderEaprBps'
  | 'wavgNetAprBps'
  | 'wavgNetLenderEaprBps'
  | SourcesStatisticsKeySpecifier
)[];
export type SourcesStatisticsFieldPolicy = {
  count?: FieldPolicy<any> | FieldReadFunction<any>;
  earnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  expectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  interestAccrualPerYear?: FieldPolicy<any> | FieldReadFunction<any>;
  netEarnedInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  netExpectedInterestLeft?: FieldPolicy<any> | FieldReadFunction<any>;
  netInterestAccrualPerYear?: FieldPolicy<any> | FieldReadFunction<any>;
  netOriginationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  netProfit?: FieldPolicy<any> | FieldReadFunction<any>;
  netRepaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  originationFee?: FieldPolicy<any> | FieldReadFunction<any>;
  outstanding?: FieldPolicy<any> | FieldReadFunction<any>;
  principal?: FieldPolicy<any> | FieldReadFunction<any>;
  profit?: FieldPolicy<any> | FieldReadFunction<any>;
  repaidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  wavgAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  wavgLenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  wavgNetAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  wavgNetLenderEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StealthMaskedOrderKeySpecifier = (
  | 'artist'
  | 'cancelsOffChain'
  | 'collection'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'highestBidTrait'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'itemType'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'revealedGroup'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'updatedDate'
  | StealthMaskedOrderKeySpecifier
)[];
export type StealthMaskedOrderFieldPolicy = {
  artist?: FieldPolicy<any> | FieldReadFunction<any>;
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBidTrait?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  itemType?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  revealedGroup?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StealthRevealedGroupKeySpecifier = (
  | 'images'
  | 'tier'
  | 'totalCount'
  | StealthRevealedGroupKeySpecifier
)[];
export type StealthRevealedGroupFieldPolicy = {
  images?: FieldPolicy<any> | FieldReadFunction<any>;
  tier?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SubscriptionKeySpecifier = (
  | 'activityUpdates'
  | 'bidUpdates'
  | 'dropMintUpdates'
  | 'lendingMarketStatisticsUpdates'
  | 'nativeOrderUpdates'
  | 'saleListingUpdates'
  | SubscriptionKeySpecifier
)[];
export type SubscriptionFieldPolicy = {
  activityUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
  bidUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
  dropMintUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
  lendingMarketStatisticsUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
  nativeOrderUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
  saleListingUpdates?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type SwapQuoteKeySpecifier = ('feeBps' | 'rate' | 'slippageBps' | SwapQuoteKeySpecifier)[];
export type SwapQuoteFieldPolicy = {
  feeBps?: FieldPolicy<any> | FieldReadFunction<any>;
  rate?: FieldPolicy<any> | FieldReadFunction<any>;
  slippageBps?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TagKeySpecifier = ('label' | 'slug' | TagKeySpecifier)[];
export type TagFieldPolicy = {
  label?: FieldPolicy<any> | FieldReadFunction<any>;
  slug?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TelegramConnectionKeySpecifier = ('linkedOn' | TelegramConnectionKeySpecifier)[];
export type TelegramConnectionFieldPolicy = {
  linkedOn?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopHoldersInfoKeySpecifier = (
  | 'anonymousHolders'
  | 'averageBluechipHoldings'
  | 'averageDaysHeld'
  | 'averageDaysHeldPerItem'
  | 'multiBluechipHolders'
  | 'sampleSize'
  | TopHoldersInfoKeySpecifier
)[];
export type TopHoldersInfoFieldPolicy = {
  anonymousHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  averageBluechipHoldings?: FieldPolicy<any> | FieldReadFunction<any>;
  averageDaysHeld?: FieldPolicy<any> | FieldReadFunction<any>;
  averageDaysHeldPerItem?: FieldPolicy<any> | FieldReadFunction<any>;
  multiBluechipHolders?: FieldPolicy<any> | FieldReadFunction<any>;
  sampleSize?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopLenderKeySpecifier = (
  | 'defaultCount'
  | 'defaultRateBps'
  | 'earnings'
  | 'earningsUsd'
  | 'name'
  | 'netEaprBps'
  | 'originatedCount'
  | 'outstandingPrincipal'
  | 'outstandingUsd'
  | 'paidInterest'
  | 'profilePictureUrl'
  | 'rank'
  | 'refinancedCount'
  | 'settledCount'
  | 'walletAddress'
  | TopLenderKeySpecifier
)[];
export type TopLenderFieldPolicy = {
  defaultCount?: FieldPolicy<any> | FieldReadFunction<any>;
  defaultRateBps?: FieldPolicy<any> | FieldReadFunction<any>;
  earnings?: FieldPolicy<any> | FieldReadFunction<any>;
  earningsUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  name?: FieldPolicy<any> | FieldReadFunction<any>;
  netEaprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  originatedCount?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  outstandingUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  paidInterest?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  rank?: FieldPolicy<any> | FieldReadFunction<any>;
  refinancedCount?: FieldPolicy<any> | FieldReadFunction<any>;
  settledCount?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopLendersKeySpecifier = (
  | 'asOf'
  | 'endCursor'
  | 'excludedCount'
  | 'hasNextPage'
  | 'rows'
  | 'totalCount'
  | 'viewerRank'
  | TopLendersKeySpecifier
)[];
export type TopLendersFieldPolicy = {
  asOf?: FieldPolicy<any> | FieldReadFunction<any>;
  endCursor?: FieldPolicy<any> | FieldReadFunction<any>;
  excludedCount?: FieldPolicy<any> | FieldReadFunction<any>;
  hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>;
  rows?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
  viewerRank?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopTradeKeySpecifier = ('deal' | 'valueEth' | TopTradeKeySpecifier)[];
export type TopTradeFieldPolicy = {
  deal?: FieldPolicy<any> | FieldReadFunction<any>;
  valueEth?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopUpRequestKeySpecifier = (
  | 'createdDate'
  | 'desiredAprBps'
  | 'desiredTopUp'
  | 'expirationDate'
  | 'id'
  | 'loanId'
  | TopUpRequestKeySpecifier
)[];
export type TopUpRequestFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredAprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  desiredTopUp?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TopUpRequestedNotificationKeySpecifier = (
  | 'aprBps'
  | 'createdOn'
  | 'id'
  | 'loan'
  | 'loanId'
  | 'notificationType'
  | 'readOn'
  | 'topUp'
  | 'user'
  | TopUpRequestedNotificationKeySpecifier
)[];
export type TopUpRequestedNotificationFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  loan?: FieldPolicy<any> | FieldReadFunction<any>;
  loanId?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  topUp?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeAwaitingAnswerKeySpecifier = (
  | 'deadline'
  | 'deal'
  | 'kind'
  | 'subjectId'
  | TradeAwaitingAnswerKeySpecifier
)[];
export type TradeAwaitingAnswerFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  deal?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInMatchKeySpecifier = ('id' | 'nft' | 'request' | TradeInMatchKeySpecifier)[];
export type TradeInMatchFieldPolicy = {
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  request?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInMatchConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | TradeInMatchConnectionKeySpecifier
)[];
export type TradeInMatchConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInMatchEdgeKeySpecifier = ('cursor' | 'node' | TradeInMatchEdgeKeySpecifier)[];
export type TradeInMatchEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInReachKeySpecifier = (
  | 'matchCount'
  | 'notifiedItemCount'
  | 'walletCount'
  | TradeInReachKeySpecifier
)[];
export type TradeInReachFieldPolicy = {
  matchCount?: FieldPolicy<any> | FieldReadFunction<any>;
  notifiedItemCount?: FieldPolicy<any> | FieldReadFunction<any>;
  walletCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInRequestKeySpecifier = (
  | 'amount'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'excludedNftIds'
  | 'expirationTime'
  | 'fee'
  | 'give'
  | 'giveValue'
  | 'id'
  | 'maker'
  | 'matchCount'
  | 'notifiedItemCount'
  | 'status'
  | 'walletCount'
  | 'wantAmount'
  | 'wantNfts'
  | 'wantTraits'
  | TradeInRequestKeySpecifier
)[];
export type TradeInRequestFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  excludedNftIds?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  give?: FieldPolicy<any> | FieldReadFunction<any>;
  giveValue?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  matchCount?: FieldPolicy<any> | FieldReadFunction<any>;
  notifiedItemCount?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  walletCount?: FieldPolicy<any> | FieldReadFunction<any>;
  wantAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  wantNfts?: FieldPolicy<any> | FieldReadFunction<any>;
  wantTraits?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInRequestConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | TradeInRequestConnectionKeySpecifier
)[];
export type TradeInRequestConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInRequestEdgeKeySpecifier = ('cursor' | 'node' | TradeInRequestEdgeKeySpecifier)[];
export type TradeInRequestEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInRequestNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'match'
  | 'notificationType'
  | 'readOn'
  | 'user'
  | TradeInRequestNotificationKeySpecifier
)[];
export type TradeInRequestNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  match?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TradeInTraitKeySpecifier = ('key' | 'values' | TradeInTraitKeySpecifier)[];
export type TradeInTraitFieldPolicy = {
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  values?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitKeySpecifier = (
  | 'collectionId'
  | 'id'
  | 'isDerived'
  | 'isFilterOnly'
  | 'isSynthetic'
  | 'key'
  | 'sampleAsset'
  | 'statistics'
  | 'traitType'
  | 'type'
  | 'value'
  | TraitKeySpecifier
)[];
export type TraitFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isDerived?: FieldPolicy<any> | FieldReadFunction<any>;
  isFilterOnly?: FieldPolicy<any> | FieldReadFunction<any>;
  isSynthetic?: FieldPolicy<any> | FieldReadFunction<any>;
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  sampleAsset?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  traitType?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitFilterOptionKeySpecifier = ('traitKeyValues' | TraitFilterOptionKeySpecifier)[];
export type TraitFilterOptionFieldPolicy = {
  traitKeyValues?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitKeyOptionKeySpecifier = ('count' | 'key' | 'type' | TraitKeyOptionKeySpecifier)[];
export type TraitKeyOptionFieldPolicy = {
  count?: FieldPolicy<any> | FieldReadFunction<any>;
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  type?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitKeyOptionConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | TraitKeyOptionConnectionKeySpecifier
)[];
export type TraitKeyOptionConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitKeyOptionEdgeKeySpecifier = ('cursor' | 'node' | TraitKeyOptionEdgeKeySpecifier)[];
export type TraitKeyOptionEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitKeyValueOptionsKeySpecifier = (
  | 'key'
  | 'values'
  | TraitKeyValueOptionsKeySpecifier
)[];
export type TraitKeyValueOptionsFieldPolicy = {
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  values?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitOfferKeySpecifier = (
  | 'aprBps'
  | 'availablePrincipalAmount'
  | 'borrowerAddress'
  | 'borrowerName'
  | 'borrowerProfilePictureUrl'
  | 'capacity'
  | 'collateralAddress'
  | 'collection'
  | 'collectionId'
  | 'consumedCapacity'
  | 'contractAddress'
  | 'createdDate'
  | 'currency'
  | 'duration'
  | 'expirationTime'
  | 'fee'
  | 'hidden'
  | 'id'
  | 'lenderAddress'
  | 'lenderAllowance'
  | 'lenderAvailableBalance'
  | 'lenderName'
  | 'lenderProfilePictureUrl'
  | 'lenderRefinanceDisabled'
  | 'maxPrincipal'
  | 'maxSeniorRepayment'
  | 'maxTrancheFloor'
  | 'netPrincipal'
  | 'nftId'
  | 'offerHash'
  | 'offerId'
  | 'principalAddress'
  | 'principalAmount'
  | 'repayment'
  | 'requiresLiquidation'
  | 'signature'
  | 'signerAddress'
  | 'status'
  | 'timestamp'
  | 'traits'
  | 'validators'
  | TraitOfferKeySpecifier
)[];
export type TraitOfferFieldPolicy = {
  aprBps?: FieldPolicy<any> | FieldReadFunction<any>;
  availablePrincipalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerName?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  capacity?: FieldPolicy<any> | FieldReadFunction<any>;
  collateralAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  consumedCapacity?: FieldPolicy<any> | FieldReadFunction<any>;
  contractAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  duration?: FieldPolicy<any> | FieldReadFunction<any>;
  expirationTime?: FieldPolicy<any> | FieldReadFunction<any>;
  fee?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAllowance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderAvailableBalance?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderName?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  lenderRefinanceDisabled?: FieldPolicy<any> | FieldReadFunction<any>;
  maxPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  maxSeniorRepayment?: FieldPolicy<any> | FieldReadFunction<any>;
  maxTrancheFloor?: FieldPolicy<any> | FieldReadFunction<any>;
  netPrincipal?: FieldPolicy<any> | FieldReadFunction<any>;
  nftId?: FieldPolicy<any> | FieldReadFunction<any>;
  offerHash?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  principalAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  repayment?: FieldPolicy<any> | FieldReadFunction<any>;
  requiresLiquidation?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  signerAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  traits?: FieldPolicy<any> | FieldReadFunction<any>;
  validators?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitOrderKeySpecifier = (
  | 'cancelsOffChain'
  | 'collection'
  | 'collectionId'
  | 'createdDate'
  | 'currency'
  | 'currencyAddress'
  | 'edition'
  | 'evmOrder'
  | 'executions'
  | 'expiration'
  | 'feeMetadata'
  | 'fees'
  | 'hidden'
  | 'id'
  | 'isAsk'
  | 'isPrivate'
  | 'maker'
  | 'makerName'
  | 'makerProfilePictureUrl'
  | 'marketPlace'
  | 'marketPlaceAddress'
  | 'maxExecutions'
  | 'netAmount'
  | 'nonce'
  | 'orderType'
  | 'originalId'
  | 'platformFees'
  | 'price'
  | 'signature'
  | 'startTime'
  | 'status'
  | 'stealth'
  | 'steppedNetAmount'
  | 'steppedPrice'
  | 'taker'
  | 'takerName'
  | 'takerProfilePictureUrl'
  | 'timestamp'
  | 'trait'
  | 'traitId'
  | 'updatedDate'
  | TraitOrderKeySpecifier
)[];
export type TraitOrderFieldPolicy = {
  cancelsOffChain?: FieldPolicy<any> | FieldReadFunction<any>;
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  edition?: FieldPolicy<any> | FieldReadFunction<any>;
  evmOrder?: FieldPolicy<any> | FieldReadFunction<any>;
  executions?: FieldPolicy<any> | FieldReadFunction<any>;
  expiration?: FieldPolicy<any> | FieldReadFunction<any>;
  feeMetadata?: FieldPolicy<any> | FieldReadFunction<any>;
  fees?: FieldPolicy<any> | FieldReadFunction<any>;
  hidden?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isAsk?: FieldPolicy<any> | FieldReadFunction<any>;
  isPrivate?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  makerName?: FieldPolicy<any> | FieldReadFunction<any>;
  makerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlace?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  maxExecutions?: FieldPolicy<any> | FieldReadFunction<any>;
  netAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  nonce?: FieldPolicy<any> | FieldReadFunction<any>;
  orderType?: FieldPolicy<any> | FieldReadFunction<any>;
  originalId?: FieldPolicy<any> | FieldReadFunction<any>;
  platformFees?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  signature?: FieldPolicy<any> | FieldReadFunction<any>;
  startTime?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
  stealth?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedNetAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  steppedPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  taker?: FieldPolicy<any> | FieldReadFunction<any>;
  takerName?: FieldPolicy<any> | FieldReadFunction<any>;
  takerProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  trait?: FieldPolicy<any> | FieldReadFunction<any>;
  traitId?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedDate?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitStatisticsKeySpecifier = (
  | 'floorPrice'
  | 'higherItemOfferCount'
  | 'highestBid'
  | 'lastSale'
  | 'rarity'
  | 'topItemOffer'
  | 'topItemOfferUsd'
  | 'topOffer'
  | 'topOfferUsd'
  | TraitStatisticsKeySpecifier
)[];
export type TraitStatisticsFieldPolicy = {
  floorPrice?: FieldPolicy<any> | FieldReadFunction<any>;
  higherItemOfferCount?: FieldPolicy<any> | FieldReadFunction<any>;
  highestBid?: FieldPolicy<any> | FieldReadFunction<any>;
  lastSale?: FieldPolicy<any> | FieldReadFunction<any>;
  rarity?: FieldPolicy<any> | FieldReadFunction<any>;
  topItemOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  topItemOfferUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  topOffer?: FieldPolicy<any> | FieldReadFunction<any>;
  topOfferUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitTypeKeySpecifier = (
  | 'collectionId'
  | 'count'
  | 'id'
  | 'isFilterOnly'
  | 'isSynthetic'
  | 'itemCount'
  | 'key'
  | 'max'
  | 'min'
  | 'valueType'
  | TraitTypeKeySpecifier
)[];
export type TraitTypeFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  count?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  isFilterOnly?: FieldPolicy<any> | FieldReadFunction<any>;
  isSynthetic?: FieldPolicy<any> | FieldReadFunction<any>;
  itemCount?: FieldPolicy<any> | FieldReadFunction<any>;
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  max?: FieldPolicy<any> | FieldReadFunction<any>;
  min?: FieldPolicy<any> | FieldReadFunction<any>;
  valueType?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitTypeConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | TraitTypeConnectionKeySpecifier
)[];
export type TraitTypeConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitTypeEdgeKeySpecifier = ('cursor' | 'node' | TraitTypeEdgeKeySpecifier)[];
export type TraitTypeEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitValueKeySpecifier = (
  | 'collectionId'
  | 'id'
  | 'inLiquidityProgram'
  | 'isDerived'
  | 'isFilterOnly'
  | 'isSynthetic'
  | 'key'
  | 'rarity'
  | 'sampleAsset'
  | 'sampleAssetId'
  | 'statistics'
  | 'value'
  | TraitValueKeySpecifier
)[];
export type TraitValueFieldPolicy = {
  collectionId?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  inLiquidityProgram?: FieldPolicy<any> | FieldReadFunction<any>;
  isDerived?: FieldPolicy<any> | FieldReadFunction<any>;
  isFilterOnly?: FieldPolicy<any> | FieldReadFunction<any>;
  isSynthetic?: FieldPolicy<any> | FieldReadFunction<any>;
  key?: FieldPolicy<any> | FieldReadFunction<any>;
  rarity?: FieldPolicy<any> | FieldReadFunction<any>;
  sampleAsset?: FieldPolicy<any> | FieldReadFunction<any>;
  sampleAssetId?: FieldPolicy<any> | FieldReadFunction<any>;
  statistics?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitValueConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | TraitValueConnectionKeySpecifier
)[];
export type TraitValueConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitValueEdgeKeySpecifier = ('cursor' | 'node' | TraitValueEdgeKeySpecifier)[];
export type TraitValueEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TraitValueOptionsKeySpecifier = ('rarity' | 'value' | TraitValueOptionsKeySpecifier)[];
export type TraitValueOptionsFieldPolicy = {
  rarity?: FieldPolicy<any> | FieldReadFunction<any>;
  value?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TransferKeySpecifier = (
  | 'amount'
  | 'id'
  | 'nft'
  | 'receiver'
  | 'receiverName'
  | 'receiverProfilePictureUrl'
  | 'sender'
  | 'senderName'
  | 'senderProfilePictureUrl'
  | 'timestamp'
  | 'txHash'
  | TransferKeySpecifier
)[];
export type TransferFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  receiver?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverName?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  sender?: FieldPolicy<any> | FieldReadFunction<any>;
  senderName?: FieldPolicy<any> | FieldReadFunction<any>;
  senderProfilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  timestamp?: FieldPolicy<any> | FieldReadFunction<any>;
  txHash?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type TypedDataKeySpecifier = (
  | 'domain'
  | 'message'
  | 'primaryType'
  | 'types'
  | TypedDataKeySpecifier
)[];
export type TypedDataFieldPolicy = {
  domain?: FieldPolicy<any> | FieldReadFunction<any>;
  message?: FieldPolicy<any> | FieldReadFunction<any>;
  primaryType?: FieldPolicy<any> | FieldReadFunction<any>;
  types?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnderfundedOfferKeySpecifier = (
  | 'deadline'
  | 'kind'
  | 'offer'
  | 'subjectId'
  | UnderfundedOfferKeySpecifier
)[];
export type UnderfundedOfferFieldPolicy = {
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UnderfundedOfferNotificationKeySpecifier = (
  | 'createdOn'
  | 'id'
  | 'notificationType'
  | 'offer'
  | 'offerId'
  | 'readOn'
  | 'user'
  | UnderfundedOfferNotificationKeySpecifier
)[];
export type UnderfundedOfferNotificationFieldPolicy = {
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  offer?: FieldPolicy<any> | FieldReadFunction<any>;
  offerId?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserKeySpecifier = (
  | 'about'
  | 'activeLoansAsBorrowerCount'
  | 'activeLoansAsLenderCount'
  | 'blockchain'
  | 'createdDate'
  | 'ensName'
  | 'heldNftsCount'
  | 'id'
  | 'intercomUserJwt'
  | 'linkedWallets'
  | 'mail'
  | 'mailValidationCodeExpiration'
  | 'mailValidationDate'
  | 'mainMail'
  | 'originalProfilePicture'
  | 'profilePictureId'
  | 'profilePictureUrl'
  | 'size64ProfilePicture'
  | 'size128ProfilePicture'
  | 'size256ProfilePicture'
  | 'size512ProfilePicture'
  | 'twitterHandle'
  | 'updatedAt'
  | 'url'
  | 'usedProduct'
  | 'username'
  | 'usernameSuggestions'
  | 'walletAddress'
  | 'watchNotificationsEnabled'
  | UserKeySpecifier
)[];
export type UserFieldPolicy = {
  about?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLoansAsBorrowerCount?: FieldPolicy<any> | FieldReadFunction<any>;
  activeLoansAsLenderCount?: FieldPolicy<any> | FieldReadFunction<any>;
  blockchain?: FieldPolicy<any> | FieldReadFunction<any>;
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  ensName?: FieldPolicy<any> | FieldReadFunction<any>;
  heldNftsCount?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  intercomUserJwt?: FieldPolicy<any> | FieldReadFunction<any>;
  linkedWallets?: FieldPolicy<any> | FieldReadFunction<any>;
  mail?: FieldPolicy<any> | FieldReadFunction<any>;
  mailValidationCodeExpiration?: FieldPolicy<any> | FieldReadFunction<any>;
  mailValidationDate?: FieldPolicy<any> | FieldReadFunction<any>;
  mainMail?: FieldPolicy<any> | FieldReadFunction<any>;
  originalProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureId?: FieldPolicy<any> | FieldReadFunction<any>;
  profilePictureUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  size64ProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  size128ProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  size256ProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  size512ProfilePicture?: FieldPolicy<any> | FieldReadFunction<any>;
  twitterHandle?: FieldPolicy<any> | FieldReadFunction<any>;
  updatedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  url?: FieldPolicy<any> | FieldReadFunction<any>;
  usedProduct?: FieldPolicy<any> | FieldReadFunction<any>;
  username?: FieldPolicy<any> | FieldReadFunction<any>;
  usernameSuggestions?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  watchNotificationsEnabled?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | UserConnectionKeySpecifier
)[];
export type UserConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type UserEdgeKeySpecifier = ('cursor' | 'node' | UserEdgeKeySpecifier)[];
export type UserEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletActivityDayKeySpecifier = (
  | 'borrows'
  | 'day'
  | 'lends'
  | 'purchases'
  | 'sales'
  | WalletActivityDayKeySpecifier
)[];
export type WalletActivityDayFieldPolicy = {
  borrows?: FieldPolicy<any> | FieldReadFunction<any>;
  day?: FieldPolicy<any> | FieldReadFunction<any>;
  lends?: FieldPolicy<any> | FieldReadFunction<any>;
  purchases?: FieldPolicy<any> | FieldReadFunction<any>;
  sales?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletBuyOfferStandingKeySpecifier = (
  | 'currencyAddress'
  | 'expiringSoon'
  | 'maker'
  | 'marketPlaceAddress'
  | 'orderId'
  | 'price'
  | 'standing'
  | WalletBuyOfferStandingKeySpecifier
)[];
export type WalletBuyOfferStandingFieldPolicy = {
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  expiringSoon?: FieldPolicy<any> | FieldReadFunction<any>;
  maker?: FieldPolicy<any> | FieldReadFunction<any>;
  marketPlaceAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  orderId?: FieldPolicy<any> | FieldReadFunction<any>;
  price?: FieldPolicy<any> | FieldReadFunction<any>;
  standing?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletBuyOffersCommittedKeySpecifier = (
  | 'amount'
  | 'currencyAddress'
  | 'offerCount'
  | WalletBuyOffersCommittedKeySpecifier
)[];
export type WalletBuyOffersCommittedFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  offerCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletBuyOffersSummaryKeySpecifier = (
  | 'activeCount'
  | 'committed'
  | 'expiringSoonCount'
  | 'offers'
  | 'outbidCount'
  | 'topCount'
  | 'truncated'
  | WalletBuyOffersSummaryKeySpecifier
)[];
export type WalletBuyOffersSummaryFieldPolicy = {
  activeCount?: FieldPolicy<any> | FieldReadFunction<any>;
  committed?: FieldPolicy<any> | FieldReadFunction<any>;
  expiringSoonCount?: FieldPolicy<any> | FieldReadFunction<any>;
  offers?: FieldPolicy<any> | FieldReadFunction<any>;
  outbidCount?: FieldPolicy<any> | FieldReadFunction<any>;
  topCount?: FieldPolicy<any> | FieldReadFunction<any>;
  truncated?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFlipKeySpecifier = (
  | 'costEth'
  | 'netOfFees'
  | 'proceedsEth'
  | 'profitEth'
  | 'purchase'
  | 'sale'
  | WalletFlipKeySpecifier
)[];
export type WalletFlipFieldPolicy = {
  costEth?: FieldPolicy<any> | FieldReadFunction<any>;
  netOfFees?: FieldPolicy<any> | FieldReadFunction<any>;
  proceedsEth?: FieldPolicy<any> | FieldReadFunction<any>;
  profitEth?: FieldPolicy<any> | FieldReadFunction<any>;
  purchase?: FieldPolicy<any> | FieldReadFunction<any>;
  sale?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFlipCollectionKeySpecifier = (
  | 'collection'
  | 'flipCount'
  | 'gainEth'
  | 'lossEth'
  | 'profitEth'
  | 'profitableCount'
  | WalletFlipCollectionKeySpecifier
)[];
export type WalletFlipCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  flipCount?: FieldPolicy<any> | FieldReadFunction<any>;
  gainEth?: FieldPolicy<any> | FieldReadFunction<any>;
  lossEth?: FieldPolicy<any> | FieldReadFunction<any>;
  profitEth?: FieldPolicy<any> | FieldReadFunction<any>;
  profitableCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFlipConnectionKeySpecifier = (
  | 'edges'
  | 'pageInfo'
  | 'totalCount'
  | WalletFlipConnectionKeySpecifier
)[];
export type WalletFlipConnectionFieldPolicy = {
  edges?: FieldPolicy<any> | FieldReadFunction<any>;
  pageInfo?: FieldPolicy<any> | FieldReadFunction<any>;
  totalCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFlipEdgeKeySpecifier = ('cursor' | 'node' | WalletFlipEdgeKeySpecifier)[];
export type WalletFlipEdgeFieldPolicy = {
  cursor?: FieldPolicy<any> | FieldReadFunction<any>;
  node?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFlipSummaryKeySpecifier = (
  | 'best'
  | 'flipCount'
  | 'profitEth'
  | 'profitableCount'
  | 'worst'
  | WalletFlipSummaryKeySpecifier
)[];
export type WalletFlipSummaryFieldPolicy = {
  best?: FieldPolicy<any> | FieldReadFunction<any>;
  flipCount?: FieldPolicy<any> | FieldReadFunction<any>;
  profitEth?: FieldPolicy<any> | FieldReadFunction<any>;
  profitableCount?: FieldPolicy<any> | FieldReadFunction<any>;
  worst?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFollowEntryKeySpecifier = (
  | 'viaWalletAddresses'
  | 'walletAddress'
  | WalletFollowEntryKeySpecifier
)[];
export type WalletFollowEntryFieldPolicy = {
  viaWalletAddresses?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletFollowStatsKeySpecifier = (
  | 'followersCount'
  | 'followingCount'
  | 'isFollowed'
  | WalletFollowStatsKeySpecifier
)[];
export type WalletFollowStatsFieldPolicy = {
  followersCount?: FieldPolicy<any> | FieldReadFunction<any>;
  followingCount?: FieldPolicy<any> | FieldReadFunction<any>;
  isFollowed?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletHoldingCollectionKeySpecifier = (
  | 'collection'
  | 'estimatedValueUsd'
  | 'heldCount'
  | WalletHoldingCollectionKeySpecifier
)[];
export type WalletHoldingCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  estimatedValueUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  heldCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletHoldingsSummaryKeySpecifier = (
  | 'topCollections'
  | WalletHoldingsSummaryKeySpecifier
)[];
export type WalletHoldingsSummaryFieldPolicy = {
  topCollections?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletLendingCollectionKeySpecifier = (
  | 'collection'
  | 'principalUsd'
  | WalletLendingCollectionKeySpecifier
)[];
export type WalletLendingCollectionFieldPolicy = {
  collection?: FieldPolicy<any> | FieldReadFunction<any>;
  principalUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletLendingSummaryKeySpecifier = (
  | 'loanCount'
  | 'principalUsd'
  | 'topCollections'
  | WalletLendingSummaryKeySpecifier
)[];
export type WalletLendingSummaryFieldPolicy = {
  loanCount?: FieldPolicy<any> | FieldReadFunction<any>;
  principalUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  topCollections?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletLinkRequestKeySpecifier = (
  | 'createdDate'
  | 'deadline'
  | 'kind'
  | 'linkedWalletsId'
  | 'requesterAddress'
  | 'subjectId'
  | 'walletAddress'
  | WalletLinkRequestKeySpecifier
)[];
export type WalletLinkRequestFieldPolicy = {
  createdDate?: FieldPolicy<any> | FieldReadFunction<any>;
  deadline?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  linkedWalletsId?: FieldPolicy<any> | FieldReadFunction<any>;
  requesterAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  subjectId?: FieldPolicy<any> | FieldReadFunction<any>;
  walletAddress?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletLoanOffersOfferedKeySpecifier = (
  | 'amount'
  | 'currencyAddress'
  | 'offerCount'
  | WalletLoanOffersOfferedKeySpecifier
)[];
export type WalletLoanOffersOfferedFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  currencyAddress?: FieldPolicy<any> | FieldReadFunction<any>;
  offerCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletLoanOffersSummaryKeySpecifier = (
  | 'activeCount'
  | 'expiringSoonCount'
  | 'offered'
  | 'shortOfFundsCount'
  | WalletLoanOffersSummaryKeySpecifier
)[];
export type WalletLoanOffersSummaryFieldPolicy = {
  activeCount?: FieldPolicy<any> | FieldReadFunction<any>;
  expiringSoonCount?: FieldPolicy<any> | FieldReadFunction<any>;
  offered?: FieldPolicy<any> | FieldReadFunction<any>;
  shortOfFundsCount?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WalletTradingSummaryKeySpecifier = (
  | 'borrowCount'
  | 'borrowVolumeUsd'
  | 'buyCount'
  | 'buyVolumeUsd'
  | 'dailyActivity'
  | 'lendCount'
  | 'lendVolumeUsd'
  | 'sellCount'
  | 'sellVolumeUsd'
  | WalletTradingSummaryKeySpecifier
)[];
export type WalletTradingSummaryFieldPolicy = {
  borrowCount?: FieldPolicy<any> | FieldReadFunction<any>;
  borrowVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  buyCount?: FieldPolicy<any> | FieldReadFunction<any>;
  buyVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  dailyActivity?: FieldPolicy<any> | FieldReadFunction<any>;
  lendCount?: FieldPolicy<any> | FieldReadFunction<any>;
  lendVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
  sellCount?: FieldPolicy<any> | FieldReadFunction<any>;
  sellVolumeUsd?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WatchedNftNotificationKeySpecifier = (
  | 'amount'
  | 'createdOn'
  | 'currency'
  | 'id'
  | 'kind'
  | 'nft'
  | 'notificationType'
  | 'previousAmount'
  | 'readOn'
  | 'receiver'
  | 'receiverName'
  | 'sender'
  | 'senderName'
  | 'user'
  | WatchedNftNotificationKeySpecifier
)[];
export type WatchedNftNotificationFieldPolicy = {
  amount?: FieldPolicy<any> | FieldReadFunction<any>;
  createdOn?: FieldPolicy<any> | FieldReadFunction<any>;
  currency?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  kind?: FieldPolicy<any> | FieldReadFunction<any>;
  nft?: FieldPolicy<any> | FieldReadFunction<any>;
  notificationType?: FieldPolicy<any> | FieldReadFunction<any>;
  previousAmount?: FieldPolicy<any> | FieldReadFunction<any>;
  readOn?: FieldPolicy<any> | FieldReadFunction<any>;
  receiver?: FieldPolicy<any> | FieldReadFunction<any>;
  receiverName?: FieldPolicy<any> | FieldReadFunction<any>;
  sender?: FieldPolicy<any> | FieldReadFunction<any>;
  senderName?: FieldPolicy<any> | FieldReadFunction<any>;
  user?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type WelcomeKeySpecifier = ('isNew' | 'status' | WelcomeKeySpecifier)[];
export type WelcomeFieldPolicy = {
  isNew?: FieldPolicy<any> | FieldReadFunction<any>;
  status?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type XPostKeySpecifier = (
  | 'authorHandle'
  | 'authorName'
  | 'authorProfileImageUrl'
  | 'id'
  | 'likeCount'
  | 'postedAt'
  | 'replyCount'
  | 'repostCount'
  | 'text'
  | 'url'
  | XPostKeySpecifier
)[];
export type XPostFieldPolicy = {
  authorHandle?: FieldPolicy<any> | FieldReadFunction<any>;
  authorName?: FieldPolicy<any> | FieldReadFunction<any>;
  authorProfileImageUrl?: FieldPolicy<any> | FieldReadFunction<any>;
  id?: FieldPolicy<any> | FieldReadFunction<any>;
  likeCount?: FieldPolicy<any> | FieldReadFunction<any>;
  postedAt?: FieldPolicy<any> | FieldReadFunction<any>;
  replyCount?: FieldPolicy<any> | FieldReadFunction<any>;
  repostCount?: FieldPolicy<any> | FieldReadFunction<any>;
  text?: FieldPolicy<any> | FieldReadFunction<any>;
  url?: FieldPolicy<any> | FieldReadFunction<any>;
};
export type StrictTypedTypePolicies = {
  ActiveOfferNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ActiveOfferNotificationKeySpecifier
      | (() => undefined | ActiveOfferNotificationKeySpecifier);
    fields?: ActiveOfferNotificationFieldPolicy;
  };
  Activity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ActivityKeySpecifier | (() => undefined | ActivityKeySpecifier);
    fields?: ActivityFieldPolicy;
  };
  ActivityUpdate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ActivityUpdateKeySpecifier | (() => undefined | ActivityUpdateKeySpecifier);
    fields?: ActivityUpdateFieldPolicy;
  };
  AddressProfile?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AddressProfileKeySpecifier | (() => undefined | AddressProfileKeySpecifier);
    fields?: AddressProfileFieldPolicy;
  };
  ApprovalExposure?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ApprovalExposureKeySpecifier
      | (() => undefined | ApprovalExposureKeySpecifier);
    fields?: ApprovalExposureFieldPolicy;
  };
  ApprovalExposures?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ApprovalExposuresKeySpecifier
      | (() => undefined | ApprovalExposuresKeySpecifier);
    fields?: ApprovalExposuresFieldPolicy;
  };
  Artist?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArtistKeySpecifier | (() => undefined | ArtistKeySpecifier);
    fields?: ArtistFieldPolicy;
  };
  ArtistCatalogEntry?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistCatalogEntryKeySpecifier
      | (() => undefined | ArtistCatalogEntryKeySpecifier);
    fields?: ArtistCatalogEntryFieldPolicy;
  };
  ArtistCatalogEntryConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistCatalogEntryConnectionKeySpecifier
      | (() => undefined | ArtistCatalogEntryConnectionKeySpecifier);
    fields?: ArtistCatalogEntryConnectionFieldPolicy;
  };
  ArtistCatalogEntryEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistCatalogEntryEdgeKeySpecifier
      | (() => undefined | ArtistCatalogEntryEdgeKeySpecifier);
    fields?: ArtistCatalogEntryEdgeFieldPolicy;
  };
  ArtistConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistConnectionKeySpecifier
      | (() => undefined | ArtistConnectionKeySpecifier);
    fields?: ArtistConnectionFieldPolicy;
  };
  ArtistDropNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistDropNotificationKeySpecifier
      | (() => undefined | ArtistDropNotificationKeySpecifier);
    fields?: ArtistDropNotificationFieldPolicy;
  };
  ArtistEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArtistEdgeKeySpecifier | (() => undefined | ArtistEdgeKeySpecifier);
    fields?: ArtistEdgeFieldPolicy;
  };
  ArtistHolder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArtistHolderKeySpecifier | (() => undefined | ArtistHolderKeySpecifier);
    fields?: ArtistHolderFieldPolicy;
  };
  ArtistHolderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderConnectionKeySpecifier
      | (() => undefined | ArtistHolderConnectionKeySpecifier);
    fields?: ArtistHolderConnectionFieldPolicy;
  };
  ArtistHolderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderEdgeKeySpecifier
      | (() => undefined | ArtistHolderEdgeKeySpecifier);
    fields?: ArtistHolderEdgeFieldPolicy;
  };
  ArtistHolderInsights?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderInsightsKeySpecifier
      | (() => undefined | ArtistHolderInsightsKeySpecifier);
    fields?: ArtistHolderInsightsFieldPolicy;
  };
  ArtistHolderPopulationConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderPopulationConnectionKeySpecifier
      | (() => undefined | ArtistHolderPopulationConnectionKeySpecifier);
    fields?: ArtistHolderPopulationConnectionFieldPolicy;
  };
  ArtistHolderSizeBucket?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderSizeBucketKeySpecifier
      | (() => undefined | ArtistHolderSizeBucketKeySpecifier);
    fields?: ArtistHolderSizeBucketFieldPolicy;
  };
  ArtistHolderV2?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArtistHolderV2KeySpecifier | (() => undefined | ArtistHolderV2KeySpecifier);
    fields?: ArtistHolderV2FieldPolicy;
  };
  ArtistHolderV2Connection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderV2ConnectionKeySpecifier
      | (() => undefined | ArtistHolderV2ConnectionKeySpecifier);
    fields?: ArtistHolderV2ConnectionFieldPolicy;
  };
  ArtistHolderV2Edge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHolderV2EdgeKeySpecifier
      | (() => undefined | ArtistHolderV2EdgeKeySpecifier);
    fields?: ArtistHolderV2EdgeFieldPolicy;
  };
  ArtistHolding?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ArtistHoldingKeySpecifier | (() => undefined | ArtistHoldingKeySpecifier);
    fields?: ArtistHoldingFieldPolicy;
  };
  ArtistHoldingConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHoldingConnectionKeySpecifier
      | (() => undefined | ArtistHoldingConnectionKeySpecifier);
    fields?: ArtistHoldingConnectionFieldPolicy;
  };
  ArtistHoldingEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistHoldingEdgeKeySpecifier
      | (() => undefined | ArtistHoldingEdgeKeySpecifier);
    fields?: ArtistHoldingEdgeFieldPolicy;
  };
  ArtistLatestWork?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistLatestWorkKeySpecifier
      | (() => undefined | ArtistLatestWorkKeySpecifier);
    fields?: ArtistLatestWorkFieldPolicy;
  };
  ArtistMarketStats?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistMarketStatsKeySpecifier
      | (() => undefined | ArtistMarketStatsKeySpecifier);
    fields?: ArtistMarketStatsFieldPolicy;
  };
  ArtistRankedHolder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistRankedHolderKeySpecifier
      | (() => undefined | ArtistRankedHolderKeySpecifier);
    fields?: ArtistRankedHolderFieldPolicy;
  };
  ArtistRankedHolderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistRankedHolderEdgeKeySpecifier
      | (() => undefined | ArtistRankedHolderEdgeKeySpecifier);
    fields?: ArtistRankedHolderEdgeFieldPolicy;
  };
  ArtistsMarketSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ArtistsMarketSummaryKeySpecifier
      | (() => undefined | ArtistsMarketSummaryKeySpecifier);
    fields?: ArtistsMarketSummaryFieldPolicy;
  };
  AskCancelledNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AskCancelledNotificationKeySpecifier
      | (() => undefined | AskCancelledNotificationKeySpecifier);
    fields?: AskCancelledNotificationFieldPolicy;
  };
  AskCreatedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AskCreatedNotificationKeySpecifier
      | (() => undefined | AskCreatedNotificationKeySpecifier);
    fields?: AskCreatedNotificationFieldPolicy;
  };
  Asset?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AssetKeySpecifier | (() => undefined | AssetKeySpecifier);
    fields?: AssetFieldPolicy;
  };
  Auction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AuctionKeySpecifier | (() => undefined | AuctionKeySpecifier);
    fields?: AuctionFieldPolicy;
  };
  AuctionBidConfirmationNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionBidConfirmationNotificationKeySpecifier
      | (() => undefined | AuctionBidConfirmationNotificationKeySpecifier);
    fields?: AuctionBidConfirmationNotificationFieldPolicy;
  };
  AuctionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionConnectionKeySpecifier
      | (() => undefined | AuctionConnectionKeySpecifier);
    fields?: AuctionConnectionFieldPolicy;
  };
  AuctionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AuctionEdgeKeySpecifier | (() => undefined | AuctionEdgeKeySpecifier);
    fields?: AuctionEdgeFieldPolicy;
  };
  AuctionEndedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionEndedNotificationKeySpecifier
      | (() => undefined | AuctionEndedNotificationKeySpecifier);
    fields?: AuctionEndedNotificationFieldPolicy;
  };
  AuctionStartedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionStartedNotificationKeySpecifier
      | (() => undefined | AuctionStartedNotificationKeySpecifier);
    fields?: AuctionStartedNotificationFieldPolicy;
  };
  AuctionToSettle?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionToSettleKeySpecifier
      | (() => undefined | AuctionToSettleKeySpecifier);
    fields?: AuctionToSettleFieldPolicy;
  };
  AuctionWonNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AuctionWonNotificationKeySpecifier
      | (() => undefined | AuctionWonNotificationKeySpecifier);
    fields?: AuctionWonNotificationFieldPolicy;
  };
  AutoBidRule?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AutoBidRuleKeySpecifier | (() => undefined | AutoBidRuleKeySpecifier);
    fields?: AutoBidRuleFieldPolicy;
  };
  AutoBidRuleConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AutoBidRuleConnectionKeySpecifier
      | (() => undefined | AutoBidRuleConnectionKeySpecifier);
    fields?: AutoBidRuleConnectionFieldPolicy;
  };
  AutoBidRuleEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | AutoBidRuleEdgeKeySpecifier
      | (() => undefined | AutoBidRuleEdgeKeySpecifier);
    fields?: AutoBidRuleEdgeFieldPolicy;
  };
  AutoBidRung?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | AutoBidRungKeySpecifier | (() => undefined | AutoBidRungKeySpecifier);
    fields?: AutoBidRungFieldPolicy;
  };
  BestOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BestOfferKeySpecifier | (() => undefined | BestOfferKeySpecifier);
    fields?: BestOfferFieldPolicy;
  };
  BestOfferImprovedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BestOfferImprovedNotificationKeySpecifier
      | (() => undefined | BestOfferImprovedNotificationKeySpecifier);
    fields?: BestOfferImprovedNotificationFieldPolicy;
  };
  Bid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidKeySpecifier | (() => undefined | BidKeySpecifier);
    fields?: BidFieldPolicy;
  };
  BidBudget?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidBudgetKeySpecifier | (() => undefined | BidBudgetKeySpecifier);
    fields?: BidBudgetFieldPolicy;
  };
  BidConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidConnectionKeySpecifier | (() => undefined | BidConnectionKeySpecifier);
    fields?: BidConnectionFieldPolicy;
  };
  BidEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidEdgeKeySpecifier | (() => undefined | BidEdgeKeySpecifier);
    fields?: BidEdgeFieldPolicy;
  };
  BidHistory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidHistoryKeySpecifier | (() => undefined | BidHistoryKeySpecifier);
    fields?: BidHistoryFieldPolicy;
  };
  BidNearListingNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BidNearListingNotificationKeySpecifier
      | (() => undefined | BidNearListingNotificationKeySpecifier);
    fields?: BidNearListingNotificationFieldPolicy;
  };
  BidUpdates?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BidUpdatesKeySpecifier | (() => undefined | BidUpdatesKeySpecifier);
    fields?: BidUpdatesFieldPolicy;
  };
  BidWithLoanFill?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BidWithLoanFillKeySpecifier
      | (() => undefined | BidWithLoanFillKeySpecifier);
    fields?: BidWithLoanFillFieldPolicy;
  };
  BidWithLoanOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BidWithLoanOrderKeySpecifier
      | (() => undefined | BidWithLoanOrderKeySpecifier);
    fields?: BidWithLoanOrderFieldPolicy;
  };
  BigIntCurrencyAmount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BigIntCurrencyAmountKeySpecifier
      | (() => undefined | BigIntCurrencyAmountKeySpecifier);
    fields?: BigIntCurrencyAmountFieldPolicy;
  };
  BlendLien?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | BlendLienKeySpecifier | (() => undefined | BlendLienKeySpecifier);
    fields?: BlendLienFieldPolicy;
  };
  BorrowerRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BorrowerRequestKeySpecifier
      | (() => undefined | BorrowerRequestKeySpecifier);
    fields?: BorrowerRequestFieldPolicy;
  };
  BulkNFTOrdersResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BulkNFTOrdersResultKeySpecifier
      | (() => undefined | BulkNFTOrdersResultKeySpecifier);
    fields?: BulkNFTOrdersResultFieldPolicy;
  };
  BuyNowPayLaterOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | BuyNowPayLaterOrderKeySpecifier
      | (() => undefined | BuyNowPayLaterOrderKeySpecifier);
    fields?: BuyNowPayLaterOrderFieldPolicy;
  };
  CancelAllOrdersCalldata?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CancelAllOrdersCalldataKeySpecifier
      | (() => undefined | CancelAllOrdersCalldataKeySpecifier);
    fields?: CancelAllOrdersCalldataFieldPolicy;
  };
  CancelTradeOrdersResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CancelTradeOrdersResultKeySpecifier
      | (() => undefined | CancelTradeOrdersResultKeySpecifier);
    fields?: CancelTradeOrdersResultFieldPolicy;
  };
  Collection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CollectionKeySpecifier | (() => undefined | CollectionKeySpecifier);
    fields?: CollectionFieldPolicy;
  };
  CollectionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionConnectionKeySpecifier
      | (() => undefined | CollectionConnectionKeySpecifier);
    fields?: CollectionConnectionFieldPolicy;
  };
  CollectionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CollectionEdgeKeySpecifier | (() => undefined | CollectionEdgeKeySpecifier);
    fields?: CollectionEdgeFieldPolicy;
  };
  CollectionEventsCountByDayAndCurrency?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionEventsCountByDayAndCurrencyKeySpecifier
      | (() => undefined | CollectionEventsCountByDayAndCurrencyKeySpecifier);
    fields?: CollectionEventsCountByDayAndCurrencyFieldPolicy;
  };
  CollectionFloorChange?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionFloorChangeKeySpecifier
      | (() => undefined | CollectionFloorChangeKeySpecifier);
    fields?: CollectionFloorChangeFieldPolicy;
  };
  CollectionHolderStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionHolderStatisticsKeySpecifier
      | (() => undefined | CollectionHolderStatisticsKeySpecifier);
    fields?: CollectionHolderStatisticsFieldPolicy;
  };
  CollectionLoansData?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionLoansDataKeySpecifier
      | (() => undefined | CollectionLoansDataKeySpecifier);
    fields?: CollectionLoansDataFieldPolicy;
  };
  CollectionMarketDepth?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionMarketDepthKeySpecifier
      | (() => undefined | CollectionMarketDepthKeySpecifier);
    fields?: CollectionMarketDepthFieldPolicy;
  };
  CollectionOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionOfferKeySpecifier
      | (() => undefined | CollectionOfferKeySpecifier);
    fields?: CollectionOfferFieldPolicy;
  };
  CollectionOfferStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionOfferStatisticsKeySpecifier
      | (() => undefined | CollectionOfferStatisticsKeySpecifier);
    fields?: CollectionOfferStatisticsFieldPolicy;
  };
  CollectionOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionOrderKeySpecifier
      | (() => undefined | CollectionOrderKeySpecifier);
    fields?: CollectionOrderFieldPolicy;
  };
  CollectionStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionStatisticsKeySpecifier
      | (() => undefined | CollectionStatisticsKeySpecifier);
    fields?: CollectionStatisticsFieldPolicy;
  };
  CollectionValuation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionValuationKeySpecifier
      | (() => undefined | CollectionValuationKeySpecifier);
    fields?: CollectionValuationFieldPolicy;
  };
  CollectionsSnapshot?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CollectionsSnapshotKeySpecifier
      | (() => undefined | CollectionsSnapshotKeySpecifier);
    fields?: CollectionsSnapshotFieldPolicy;
  };
  ContractData?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ContractDataKeySpecifier | (() => undefined | ContractDataKeySpecifier);
    fields?: ContractDataFieldPolicy;
  };
  Currency?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CurrencyKeySpecifier | (() => undefined | CurrencyKeySpecifier);
    fields?: CurrencyFieldPolicy;
  };
  CurrencyAmount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CurrencyAmountKeySpecifier | (() => undefined | CurrencyAmountKeySpecifier);
    fields?: CurrencyAmountFieldPolicy;
  };
  CurrencyConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CurrencyConnectionKeySpecifier
      | (() => undefined | CurrencyConnectionKeySpecifier);
    fields?: CurrencyConnectionFieldPolicy;
  };
  CurrencyEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | CurrencyEdgeKeySpecifier | (() => undefined | CurrencyEdgeKeySpecifier);
    fields?: CurrencyEdgeFieldPolicy;
  };
  CustomMessageNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | CustomMessageNotificationKeySpecifier
      | (() => undefined | CustomMessageNotificationKeySpecifier);
    fields?: CustomMessageNotificationFieldPolicy;
  };
  Deal?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DealKeySpecifier | (() => undefined | DealKeySpecifier);
    fields?: DealFieldPolicy;
  };
  DealConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DealConnectionKeySpecifier | (() => undefined | DealConnectionKeySpecifier);
    fields?: DealConnectionFieldPolicy;
  };
  DealEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DealEdgeKeySpecifier | (() => undefined | DealEdgeKeySpecifier);
    fields?: DealEdgeFieldPolicy;
  };
  DealExpirationReminderNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DealExpirationReminderNotificationKeySpecifier
      | (() => undefined | DealExpirationReminderNotificationKeySpecifier);
    fields?: DealExpirationReminderNotificationFieldPolicy;
  };
  DealNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DealNotificationKeySpecifier
      | (() => undefined | DealNotificationKeySpecifier);
    fields?: DealNotificationFieldPolicy;
  };
  DealReadinessBlocker?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DealReadinessBlockerKeySpecifier
      | (() => undefined | DealReadinessBlockerKeySpecifier);
    fields?: DealReadinessBlockerFieldPolicy;
  };
  DealReadinessResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DealReadinessResultKeySpecifier
      | (() => undefined | DealReadinessResultKeySpecifier);
    fields?: DealReadinessResultFieldPolicy;
  };
  DefaultedLoan?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DefaultedLoanKeySpecifier | (() => undefined | DefaultedLoanKeySpecifier);
    fields?: DefaultedLoanFieldPolicy;
  };
  Delegation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DelegationKeySpecifier | (() => undefined | DelegationKeySpecifier);
    fields?: DelegationFieldPolicy;
  };
  DelegationConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DelegationConnectionKeySpecifier
      | (() => undefined | DelegationConnectionKeySpecifier);
    fields?: DelegationConnectionFieldPolicy;
  };
  DelegationEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DelegationEdgeKeySpecifier | (() => undefined | DelegationEdgeKeySpecifier);
    fields?: DelegationEdgeFieldPolicy;
  };
  Drop?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropKeySpecifier | (() => undefined | DropKeySpecifier);
    fields?: DropFieldPolicy;
  };
  DropConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropConnectionKeySpecifier | (() => undefined | DropConnectionKeySpecifier);
    fields?: DropConnectionFieldPolicy;
  };
  DropEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropEdgeKeySpecifier | (() => undefined | DropEdgeKeySpecifier);
    fields?: DropEdgeFieldPolicy;
  };
  DropMint?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropMintKeySpecifier | (() => undefined | DropMintKeySpecifier);
    fields?: DropMintFieldPolicy;
  };
  DropMintConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DropMintConnectionKeySpecifier
      | (() => undefined | DropMintConnectionKeySpecifier);
    fields?: DropMintConnectionFieldPolicy;
  };
  DropMintEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropMintEdgeKeySpecifier | (() => undefined | DropMintEdgeKeySpecifier);
    fields?: DropMintEdgeFieldPolicy;
  };
  DropMintEligibility?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DropMintEligibilityKeySpecifier
      | (() => undefined | DropMintEligibilityKeySpecifier);
    fields?: DropMintEligibilityFieldPolicy;
  };
  DropMintParams?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropMintParamsKeySpecifier | (() => undefined | DropMintParamsKeySpecifier);
    fields?: DropMintParamsFieldPolicy;
  };
  DropMintWithLoanFill?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DropMintWithLoanFillKeySpecifier
      | (() => undefined | DropMintWithLoanFillKeySpecifier);
    fields?: DropMintWithLoanFillFieldPolicy;
  };
  DropMintsUpdate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | DropMintsUpdateKeySpecifier
      | (() => undefined | DropMintsUpdateKeySpecifier);
    fields?: DropMintsUpdateFieldPolicy;
  };
  DropStage?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DropStageKeySpecifier | (() => undefined | DropStageKeySpecifier);
    fields?: DropStageFieldPolicy;
  };
  DueLoan?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | DueLoanKeySpecifier | (() => undefined | DueLoanKeySpecifier);
    fields?: DueLoanFieldPolicy;
  };
  Edition?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EditionKeySpecifier | (() => undefined | EditionKeySpecifier);
    fields?: EditionFieldPolicy;
  };
  EditionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EditionConnectionKeySpecifier
      | (() => undefined | EditionConnectionKeySpecifier);
    fields?: EditionConnectionFieldPolicy;
  };
  EditionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EditionEdgeKeySpecifier | (() => undefined | EditionEdgeKeySpecifier);
    fields?: EditionEdgeFieldPolicy;
  };
  EditionLoanOffersHiddenNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EditionLoanOffersHiddenNotificationKeySpecifier
      | (() => undefined | EditionLoanOffersHiddenNotificationKeySpecifier);
    fields?: EditionLoanOffersHiddenNotificationFieldPolicy;
  };
  EditionNFTConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EditionNFTConnectionKeySpecifier
      | (() => undefined | EditionNFTConnectionKeySpecifier);
    fields?: EditionNFTConnectionFieldPolicy;
  };
  EditionNFTEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EditionNFTEdgeKeySpecifier | (() => undefined | EditionNFTEdgeKeySpecifier);
    fields?: EditionNFTEdgeFieldPolicy;
  };
  EditionStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EditionStatisticsKeySpecifier
      | (() => undefined | EditionStatisticsKeySpecifier);
    fields?: EditionStatisticsFieldPolicy;
  };
  Event?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EventKeySpecifier | (() => undefined | EventKeySpecifier);
    fields?: EventFieldPolicy;
  };
  EventConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EventConnectionKeySpecifier
      | (() => undefined | EventConnectionKeySpecifier);
    fields?: EventConnectionFieldPolicy;
  };
  EventEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EventEdgeKeySpecifier | (() => undefined | EventEdgeKeySpecifier);
    fields?: EventEdgeFieldPolicy;
  };
  EventPoint?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EventPointKeySpecifier | (() => undefined | EventPointKeySpecifier);
    fields?: EventPointFieldPolicy;
  };
  EventPointConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | EventPointConnectionKeySpecifier
      | (() => undefined | EventPointConnectionKeySpecifier);
    fields?: EventPointConnectionFieldPolicy;
  };
  EventPointEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | EventPointEdgeKeySpecifier | (() => undefined | EventPointEdgeKeySpecifier);
    fields?: EventPointEdgeFieldPolicy;
  };
  ExposedNft?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ExposedNftKeySpecifier | (() => undefined | ExposedNftKeySpecifier);
    fields?: ExposedNftFieldPolicy;
  };
  ExtraSeaportData?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ExtraSeaportDataKeySpecifier
      | (() => undefined | ExtraSeaportDataKeySpecifier);
    fields?: ExtraSeaportDataFieldPolicy;
  };
  FeeFreeTicket?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | FeeFreeTicketKeySpecifier | (() => undefined | FeeFreeTicketKeySpecifier);
    fields?: FeeFreeTicketFieldPolicy;
  };
  FeeFreeTicketActivationStepStatus?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketActivationStepStatusKeySpecifier
      | (() => undefined | FeeFreeTicketActivationStepStatusKeySpecifier);
    fields?: FeeFreeTicketActivationStepStatusFieldPolicy;
  };
  FeeFreeTicketEarnAction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketEarnActionKeySpecifier
      | (() => undefined | FeeFreeTicketEarnActionKeySpecifier);
    fields?: FeeFreeTicketEarnActionFieldPolicy;
  };
  FeeFreeTicketEarnedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketEarnedNotificationKeySpecifier
      | (() => undefined | FeeFreeTicketEarnedNotificationKeySpecifier);
    fields?: FeeFreeTicketEarnedNotificationFieldPolicy;
  };
  FeeFreeTicketEligibility?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketEligibilityKeySpecifier
      | (() => undefined | FeeFreeTicketEligibilityKeySpecifier);
    fields?: FeeFreeTicketEligibilityFieldPolicy;
  };
  FeeFreeTicketExpiringNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketExpiringNotificationKeySpecifier
      | (() => undefined | FeeFreeTicketExpiringNotificationKeySpecifier);
    fields?: FeeFreeTicketExpiringNotificationFieldPolicy;
  };
  FeeFreeTicketWallet?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FeeFreeTicketWalletKeySpecifier
      | (() => undefined | FeeFreeTicketWalletKeySpecifier);
    fields?: FeeFreeTicketWalletFieldPolicy;
  };
  FloatStatHistory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FloatStatHistoryKeySpecifier
      | (() => undefined | FloatStatHistoryKeySpecifier);
    fields?: FloatStatHistoryFieldPolicy;
  };
  FulfillManyBidOrdersCalldata?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FulfillManyBidOrdersCalldataKeySpecifier
      | (() => undefined | FulfillManyBidOrdersCalldataKeySpecifier);
    fields?: FulfillManyBidOrdersCalldataFieldPolicy;
  };
  FulfillManyOrdersCalldata?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | FulfillManyOrdersCalldataKeySpecifier
      | (() => undefined | FulfillManyOrdersCalldataKeySpecifier);
    fields?: FulfillManyOrdersCalldataFieldPolicy;
  };
  Gallery?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | GalleryKeySpecifier | (() => undefined | GalleryKeySpecifier);
    fields?: GalleryFieldPolicy;
  };
  GalleryConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GalleryConnectionKeySpecifier
      | (() => undefined | GalleryConnectionKeySpecifier);
    fields?: GalleryConnectionFieldPolicy;
  };
  GalleryEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | GalleryEdgeKeySpecifier | (() => undefined | GalleryEdgeKeySpecifier);
    fields?: GalleryEdgeFieldPolicy;
  };
  GalleryWork?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | GalleryWorkKeySpecifier | (() => undefined | GalleryWorkKeySpecifier);
    fields?: GalleryWorkFieldPolicy;
  };
  GeoAccess?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | GeoAccessKeySpecifier | (() => undefined | GeoAccessKeySpecifier);
    fields?: GeoAccessFieldPolicy;
  };
  GlobalSearchResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchResultKeySpecifier
      | (() => undefined | GlobalSearchResultKeySpecifier);
    fields?: GlobalSearchResultFieldPolicy;
  };
  GlobalSearchResultAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchResultAccountKeySpecifier
      | (() => undefined | GlobalSearchResultAccountKeySpecifier);
    fields?: GlobalSearchResultAccountFieldPolicy;
  };
  GlobalSearchResultArtist?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchResultArtistKeySpecifier
      | (() => undefined | GlobalSearchResultArtistKeySpecifier);
    fields?: GlobalSearchResultArtistFieldPolicy;
  };
  GlobalSearchResultCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchResultCollectionKeySpecifier
      | (() => undefined | GlobalSearchResultCollectionKeySpecifier);
    fields?: GlobalSearchResultCollectionFieldPolicy;
  };
  GlobalSearchResultNFT?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchResultNFTKeySpecifier
      | (() => undefined | GlobalSearchResultNFTKeySpecifier);
    fields?: GlobalSearchResultNFTFieldPolicy;
  };
  GlobalSearchV2ResultAccount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultAccountKeySpecifier
      | (() => undefined | GlobalSearchV2ResultAccountKeySpecifier);
    fields?: GlobalSearchV2ResultAccountFieldPolicy;
  };
  GlobalSearchV2ResultArtist?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultArtistKeySpecifier
      | (() => undefined | GlobalSearchV2ResultArtistKeySpecifier);
    fields?: GlobalSearchV2ResultArtistFieldPolicy;
  };
  GlobalSearchV2ResultCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultCollectionKeySpecifier
      | (() => undefined | GlobalSearchV2ResultCollectionKeySpecifier);
    fields?: GlobalSearchV2ResultCollectionFieldPolicy;
  };
  GlobalSearchV2ResultEdition?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultEditionKeySpecifier
      | (() => undefined | GlobalSearchV2ResultEditionKeySpecifier);
    fields?: GlobalSearchV2ResultEditionFieldPolicy;
  };
  GlobalSearchV2ResultNFT?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultNFTKeySpecifier
      | (() => undefined | GlobalSearchV2ResultNFTKeySpecifier);
    fields?: GlobalSearchV2ResultNFTFieldPolicy;
  };
  GlobalSearchV2ResultTag?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultTagKeySpecifier
      | (() => undefined | GlobalSearchV2ResultTagKeySpecifier);
    fields?: GlobalSearchV2ResultTagFieldPolicy;
  };
  GlobalSearchV2Results?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GlobalSearchV2ResultsKeySpecifier
      | (() => undefined | GlobalSearchV2ResultsKeySpecifier);
    fields?: GlobalSearchV2ResultsFieldPolicy;
  };
  GondiListingsComparison?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GondiListingsComparisonKeySpecifier
      | (() => undefined | GondiListingsComparisonKeySpecifier);
    fields?: GondiListingsComparisonFieldPolicy;
  };
  GondiListingsDeals?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GondiListingsDealsKeySpecifier
      | (() => undefined | GondiListingsDealsKeySpecifier);
    fields?: GondiListingsDealsFieldPolicy;
  };
  GondiListingsLastDay?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | GondiListingsLastDayKeySpecifier
      | (() => undefined | GondiListingsLastDayKeySpecifier);
    fields?: GondiListingsLastDayFieldPolicy;
  };
  Holder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | HolderKeySpecifier | (() => undefined | HolderKeySpecifier);
    fields?: HolderFieldPolicy;
  };
  HolderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | HolderConnectionKeySpecifier
      | (() => undefined | HolderConnectionKeySpecifier);
    fields?: HolderConnectionFieldPolicy;
  };
  HolderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | HolderEdgeKeySpecifier | (() => undefined | HolderEdgeKeySpecifier);
    fields?: HolderEdgeFieldPolicy;
  };
  HomeOpportunity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | HomeOpportunityKeySpecifier
      | (() => undefined | HomeOpportunityKeySpecifier);
    fields?: HomeOpportunityFieldPolicy;
  };
  ImportShortLink?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ImportShortLinkKeySpecifier
      | (() => undefined | ImportShortLinkKeySpecifier);
    fields?: ImportShortLinkFieldPolicy;
  };
  ImportableGallery?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ImportableGalleryKeySpecifier
      | (() => undefined | ImportableGalleryKeySpecifier);
    fields?: ImportableGalleryFieldPolicy;
  };
  ImportableGalleryWork?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ImportableGalleryWorkKeySpecifier
      | (() => undefined | ImportableGalleryWorkKeySpecifier);
    fields?: ImportableGalleryWorkFieldPolicy;
  };
  ItemLoanOfferBook?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemLoanOfferBookKeySpecifier
      | (() => undefined | ItemLoanOfferBookKeySpecifier);
    fields?: ItemLoanOfferBookFieldPolicy;
  };
  ItemLoanOption?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ItemLoanOptionKeySpecifier | (() => undefined | ItemLoanOptionKeySpecifier);
    fields?: ItemLoanOptionFieldPolicy;
  };
  ItemLoanOptionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemLoanOptionConnectionKeySpecifier
      | (() => undefined | ItemLoanOptionConnectionKeySpecifier);
    fields?: ItemLoanOptionConnectionFieldPolicy;
  };
  ItemLoanOptionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemLoanOptionEdgeKeySpecifier
      | (() => undefined | ItemLoanOptionEdgeKeySpecifier);
    fields?: ItemLoanOptionEdgeFieldPolicy;
  };
  ItemReferralReward?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemReferralRewardKeySpecifier
      | (() => undefined | ItemReferralRewardKeySpecifier);
    fields?: ItemReferralRewardFieldPolicy;
  };
  ItemReferralRewardConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemReferralRewardConnectionKeySpecifier
      | (() => undefined | ItemReferralRewardConnectionKeySpecifier);
    fields?: ItemReferralRewardConnectionFieldPolicy;
  };
  ItemReferralRewardEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemReferralRewardEdgeKeySpecifier
      | (() => undefined | ItemReferralRewardEdgeKeySpecifier);
    fields?: ItemReferralRewardEdgeFieldPolicy;
  };
  ItemReferralTotal?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ItemReferralTotalKeySpecifier
      | (() => undefined | ItemReferralTotalKeySpecifier);
    fields?: ItemReferralTotalFieldPolicy;
  };
  LendingMarketCurrencyAmount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LendingMarketCurrencyAmountKeySpecifier
      | (() => undefined | LendingMarketCurrencyAmountKeySpecifier);
    fields?: LendingMarketCurrencyAmountFieldPolicy;
  };
  LendingMarketDailyOrigination?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LendingMarketDailyOriginationKeySpecifier
      | (() => undefined | LendingMarketDailyOriginationKeySpecifier);
    fields?: LendingMarketDailyOriginationFieldPolicy;
  };
  LendingMarketPeriodStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LendingMarketPeriodStatisticsKeySpecifier
      | (() => undefined | LendingMarketPeriodStatisticsKeySpecifier);
    fields?: LendingMarketPeriodStatisticsFieldPolicy;
  };
  LendingMarketPulse?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LendingMarketPulseKeySpecifier
      | (() => undefined | LendingMarketPulseKeySpecifier);
    fields?: LendingMarketPulseFieldPolicy;
  };
  LendingMarketStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LendingMarketStatisticsKeySpecifier
      | (() => undefined | LendingMarketStatisticsKeySpecifier);
    fields?: LendingMarketStatisticsFieldPolicy;
  };
  LinkWalletAcceptedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LinkWalletAcceptedNotificationKeySpecifier
      | (() => undefined | LinkWalletAcceptedNotificationKeySpecifier);
    fields?: LinkWalletAcceptedNotificationFieldPolicy;
  };
  LinkWalletRequestedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LinkWalletRequestedNotificationKeySpecifier
      | (() => undefined | LinkWalletRequestedNotificationKeySpecifier);
    fields?: LinkWalletRequestedNotificationFieldPolicy;
  };
  LinkedWallets?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LinkedWalletsKeySpecifier | (() => undefined | LinkedWalletsKeySpecifier);
    fields?: LinkedWalletsFieldPolicy;
  };
  LiquidityProgramCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LiquidityProgramCollectionKeySpecifier
      | (() => undefined | LiquidityProgramCollectionKeySpecifier);
    fields?: LiquidityProgramCollectionFieldPolicy;
  };
  LiquidityRewardNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LiquidityRewardNotificationKeySpecifier
      | (() => undefined | LiquidityRewardNotificationKeySpecifier);
    fields?: LiquidityRewardNotificationFieldPolicy;
  };
  ListOnGondi?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListOnGondiKeySpecifier | (() => undefined | ListOnGondiKeySpecifier);
    fields?: ListOnGondiFieldPolicy;
  };
  Listing?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListingKeySpecifier | (() => undefined | ListingKeySpecifier);
    fields?: ListingFieldPolicy;
  };
  ListingConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ListingConnectionKeySpecifier
      | (() => undefined | ListingConnectionKeySpecifier);
    fields?: ListingConnectionFieldPolicy;
  };
  ListingEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListingEdgeKeySpecifier | (() => undefined | ListingEdgeKeySpecifier);
    fields?: ListingEdgeFieldPolicy;
  };
  ListingEnded?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListingEndedKeySpecifier | (() => undefined | ListingEndedKeySpecifier);
    fields?: ListingEndedFieldPolicy;
  };
  ListingEnding?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListingEndingKeySpecifier | (() => undefined | ListingEndingKeySpecifier);
    fields?: ListingEndingFieldPolicy;
  };
  ListingTags?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | ListingTagsKeySpecifier | (() => undefined | ListingTagsKeySpecifier);
    fields?: ListingTagsFieldPolicy;
  };
  LiveBid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LiveBidKeySpecifier | (() => undefined | LiveBidKeySpecifier);
    fields?: LiveBidFieldPolicy;
  };
  Loan?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanKeySpecifier | (() => undefined | LoanKeySpecifier);
    fields?: LoanFieldPolicy;
  };
  LoanActivitiesStatisticsByMonth?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanActivitiesStatisticsByMonthKeySpecifier
      | (() => undefined | LoanActivitiesStatisticsByMonthKeySpecifier);
    fields?: LoanActivitiesStatisticsByMonthFieldPolicy;
  };
  LoanActivity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanActivityKeySpecifier | (() => undefined | LoanActivityKeySpecifier);
    fields?: LoanActivityFieldPolicy;
  };
  LoanActivityConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanActivityConnectionKeySpecifier
      | (() => undefined | LoanActivityConnectionKeySpecifier);
    fields?: LoanActivityConnectionFieldPolicy;
  };
  LoanActivityEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanActivityEdgeKeySpecifier
      | (() => undefined | LoanActivityEdgeKeySpecifier);
    fields?: LoanActivityEdgeFieldPolicy;
  };
  LoanAuctioned?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanAuctionedKeySpecifier | (() => undefined | LoanAuctionedKeySpecifier);
    fields?: LoanAuctionedFieldPolicy;
  };
  LoanAuctionedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanAuctionedNotificationKeySpecifier
      | (() => undefined | LoanAuctionedNotificationKeySpecifier);
    fields?: LoanAuctionedNotificationFieldPolicy;
  };
  LoanBookDurationCount?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanBookDurationCountKeySpecifier
      | (() => undefined | LoanBookDurationCountKeySpecifier);
    fields?: LoanBookDurationCountFieldPolicy;
  };
  LoanDeal?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanDealKeySpecifier | (() => undefined | LoanDealKeySpecifier);
    fields?: LoanDealFieldPolicy;
  };
  LoanDefaultReminderNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanDefaultReminderNotificationKeySpecifier
      | (() => undefined | LoanDefaultReminderNotificationKeySpecifier);
    fields?: LoanDefaultReminderNotificationFieldPolicy;
  };
  LoanDefaulted?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanDefaultedKeySpecifier | (() => undefined | LoanDefaultedKeySpecifier);
    fields?: LoanDefaultedFieldPolicy;
  };
  LoanDefaultedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanDefaultedNotificationKeySpecifier
      | (() => undefined | LoanDefaultedNotificationKeySpecifier);
    fields?: LoanDefaultedNotificationFieldPolicy;
  };
  LoanEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanEventKeySpecifier | (() => undefined | LoanEventKeySpecifier);
    fields?: LoanEventFieldPolicy;
  };
  LoanEventConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanEventConnectionKeySpecifier
      | (() => undefined | LoanEventConnectionKeySpecifier);
    fields?: LoanEventConnectionFieldPolicy;
  };
  LoanEventEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanEventEdgeKeySpecifier | (() => undefined | LoanEventEdgeKeySpecifier);
    fields?: LoanEventEdgeFieldPolicy;
  };
  LoanExtended?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanExtendedKeySpecifier | (() => undefined | LoanExtendedKeySpecifier);
    fields?: LoanExtendedFieldPolicy;
  };
  LoanExtendedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanExtendedNotificationKeySpecifier
      | (() => undefined | LoanExtendedNotificationKeySpecifier);
    fields?: LoanExtendedNotificationFieldPolicy;
  };
  LoanForeclosed?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanForeclosedKeySpecifier | (() => undefined | LoanForeclosedKeySpecifier);
    fields?: LoanForeclosedFieldPolicy;
  };
  LoanHistoryItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanHistoryItemKeySpecifier
      | (() => undefined | LoanHistoryItemKeySpecifier);
    fields?: LoanHistoryItemFieldPolicy;
  };
  LoanInitiated?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanInitiatedKeySpecifier | (() => undefined | LoanInitiatedKeySpecifier);
    fields?: LoanInitiatedFieldPolicy;
  };
  LoanInitiatedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanInitiatedNotificationKeySpecifier
      | (() => undefined | LoanInitiatedNotificationKeySpecifier);
    fields?: LoanInitiatedNotificationFieldPolicy;
  };
  LoanListingEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanListingEventKeySpecifier
      | (() => undefined | LoanListingEventKeySpecifier);
    fields?: LoanListingEventFieldPolicy;
  };
  LoanOfferCompetitionPreview?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanOfferCompetitionPreviewKeySpecifier
      | (() => undefined | LoanOfferCompetitionPreviewKeySpecifier);
    fields?: LoanOfferCompetitionPreviewFieldPolicy;
  };
  LoanOfferCompetitionReference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanOfferCompetitionReferenceKeySpecifier
      | (() => undefined | LoanOfferCompetitionReferenceKeySpecifier);
    fields?: LoanOfferCompetitionReferenceFieldPolicy;
  };
  LoanOptionAllocation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanOptionAllocationKeySpecifier
      | (() => undefined | LoanOptionAllocationKeySpecifier);
    fields?: LoanOptionAllocationFieldPolicy;
  };
  LoanPayment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanPaymentKeySpecifier | (() => undefined | LoanPaymentKeySpecifier);
    fields?: LoanPaymentFieldPolicy;
  };
  LoanRefinanced?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanRefinancedKeySpecifier | (() => undefined | LoanRefinancedKeySpecifier);
    fields?: LoanRefinancedFieldPolicy;
  };
  LoanRefinancedFromOffers?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanRefinancedFromOffersKeySpecifier
      | (() => undefined | LoanRefinancedFromOffersKeySpecifier);
    fields?: LoanRefinancedFromOffersFieldPolicy;
  };
  LoanRefinancedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanRefinancedNotificationKeySpecifier
      | (() => undefined | LoanRefinancedNotificationKeySpecifier);
    fields?: LoanRefinancedNotificationFieldPolicy;
  };
  LoanRepaid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoanRepaidKeySpecifier | (() => undefined | LoanRepaidKeySpecifier);
    fields?: LoanRepaidFieldPolicy;
  };
  LoanRepaidNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanRepaidNotificationKeySpecifier
      | (() => undefined | LoanRepaidNotificationKeySpecifier);
    fields?: LoanRepaidNotificationFieldPolicy;
  };
  LoanSentToAuction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LoanSentToAuctionKeySpecifier
      | (() => undefined | LoanSentToAuctionKeySpecifier);
    fields?: LoanSentToAuctionFieldPolicy;
  };
  LoansData?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LoansDataKeySpecifier | (() => undefined | LoansDataKeySpecifier);
    fields?: LoansDataFieldPolicy;
  };
  LostSource?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | LostSourceKeySpecifier | (() => undefined | LostSourceKeySpecifier);
    fields?: LostSourceFieldPolicy;
  };
  LostSourceNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | LostSourceNotificationKeySpecifier
      | (() => undefined | LostSourceNotificationKeySpecifier);
    fields?: LostSourceNotificationFieldPolicy;
  };
  MarketAnalytics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketAnalyticsKeySpecifier
      | (() => undefined | MarketAnalyticsKeySpecifier);
    fields?: MarketAnalyticsFieldPolicy;
  };
  MarketAnalyticsDay?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketAnalyticsDayKeySpecifier
      | (() => undefined | MarketAnalyticsDayKeySpecifier);
    fields?: MarketAnalyticsDayFieldPolicy;
  };
  MarketDepthLevel?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketDepthLevelKeySpecifier
      | (() => undefined | MarketDepthLevelKeySpecifier);
    fields?: MarketDepthLevelFieldPolicy;
  };
  MarketOverview?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | MarketOverviewKeySpecifier | (() => undefined | MarketOverviewKeySpecifier);
    fields?: MarketOverviewFieldPolicy;
  };
  MarketOverviewBuyer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketOverviewBuyerKeySpecifier
      | (() => undefined | MarketOverviewBuyerKeySpecifier);
    fields?: MarketOverviewBuyerFieldPolicy;
  };
  MarketOverviewCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketOverviewCollectionKeySpecifier
      | (() => undefined | MarketOverviewCollectionKeySpecifier);
    fields?: MarketOverviewCollectionFieldPolicy;
  };
  MarketOverviewWallet?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MarketOverviewWalletKeySpecifier
      | (() => undefined | MarketOverviewWalletKeySpecifier);
    fields?: MarketOverviewWalletFieldPolicy;
  };
  Mint?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | MintKeySpecifier | (() => undefined | MintKeySpecifier);
    fields?: MintFieldPolicy;
  };
  MultiSourceLoan?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MultiSourceLoanKeySpecifier
      | (() => undefined | MultiSourceLoanKeySpecifier);
    fields?: MultiSourceLoanFieldPolicy;
  };
  MultiSourceLoanConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MultiSourceLoanConnectionKeySpecifier
      | (() => undefined | MultiSourceLoanConnectionKeySpecifier);
    fields?: MultiSourceLoanConnectionFieldPolicy;
  };
  MultiSourceLoanEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MultiSourceLoanEdgeKeySpecifier
      | (() => undefined | MultiSourceLoanEdgeKeySpecifier);
    fields?: MultiSourceLoanEdgeFieldPolicy;
  };
  MultiSourceLoanHistory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MultiSourceLoanHistoryKeySpecifier
      | (() => undefined | MultiSourceLoanHistoryKeySpecifier);
    fields?: MultiSourceLoanHistoryFieldPolicy;
  };
  MultipleTraitOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | MultipleTraitOrderKeySpecifier
      | (() => undefined | MultipleTraitOrderKeySpecifier);
    fields?: MultipleTraitOrderFieldPolicy;
  };
  Mutation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier);
    fields?: MutationFieldPolicy;
  };
  NFT?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NFTKeySpecifier | (() => undefined | NFTKeySpecifier);
    fields?: NFTFieldPolicy;
  };
  NFTConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NFTConnectionKeySpecifier | (() => undefined | NFTConnectionKeySpecifier);
    fields?: NFTConnectionFieldPolicy;
  };
  NFTEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NFTEdgeKeySpecifier | (() => undefined | NFTEdgeKeySpecifier);
    fields?: NFTEdgeFieldPolicy;
  };
  NFTPriceSample?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NFTPriceSampleKeySpecifier | (() => undefined | NFTPriceSampleKeySpecifier);
    fields?: NFTPriceSampleFieldPolicy;
  };
  NativeOrderUpdate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NativeOrderUpdateKeySpecifier
      | (() => undefined | NativeOrderUpdateKeySpecifier);
    fields?: NativeOrderUpdateFieldPolicy;
  };
  NeedsActionItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NeedsActionItemKeySpecifier
      | (() => undefined | NeedsActionItemKeySpecifier);
    fields?: NeedsActionItemFieldPolicy;
  };
  NewCollectionUnlistedOfferNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NewCollectionUnlistedOfferNotificationKeySpecifier
      | (() => undefined | NewCollectionUnlistedOfferNotificationKeySpecifier);
    fields?: NewCollectionUnlistedOfferNotificationFieldPolicy;
  };
  NewFollowerNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NewFollowerNotificationKeySpecifier
      | (() => undefined | NewFollowerNotificationKeySpecifier);
    fields?: NewFollowerNotificationFieldPolicy;
  };
  NewOfferNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NewOfferNotificationKeySpecifier
      | (() => undefined | NewOfferNotificationKeySpecifier);
    fields?: NewOfferNotificationFieldPolicy;
  };
  NewRenegotiationOfferNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NewRenegotiationOfferNotificationKeySpecifier
      | (() => undefined | NewRenegotiationOfferNotificationKeySpecifier);
    fields?: NewRenegotiationOfferNotificationFieldPolicy;
  };
  NftReceivedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NftReceivedNotificationKeySpecifier
      | (() => undefined | NftReceivedNotificationKeySpecifier);
    fields?: NftReceivedNotificationFieldPolicy;
  };
  NftSetConditionPreview?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NftSetConditionPreviewKeySpecifier
      | (() => undefined | NftSetConditionPreviewKeySpecifier);
    fields?: NftSetConditionPreviewFieldPolicy;
  };
  NftStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NftStatisticsKeySpecifier | (() => undefined | NftStatisticsKeySpecifier);
    fields?: NftStatisticsFieldPolicy;
  };
  NftStrategyDeployment?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NftStrategyDeploymentKeySpecifier
      | (() => undefined | NftStrategyDeploymentKeySpecifier);
    fields?: NftStrategyDeploymentFieldPolicy;
  };
  NftStrategyDeploymentConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NftStrategyDeploymentConnectionKeySpecifier
      | (() => undefined | NftStrategyDeploymentConnectionKeySpecifier);
    fields?: NftStrategyDeploymentConnectionFieldPolicy;
  };
  NftStrategyDeploymentEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NftStrategyDeploymentEdgeKeySpecifier
      | (() => undefined | NftStrategyDeploymentEdgeKeySpecifier);
    fields?: NftStrategyDeploymentEdgeFieldPolicy;
  };
  NftValuation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NftValuationKeySpecifier | (() => undefined | NftValuationKeySpecifier);
    fields?: NftValuationFieldPolicy;
  };
  Node?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NodeKeySpecifier | (() => undefined | NodeKeySpecifier);
    fields?: NodeFieldPolicy;
  };
  Notification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | NotificationKeySpecifier | (() => undefined | NotificationKeySpecifier);
    fields?: NotificationFieldPolicy;
  };
  NotificationConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NotificationConnectionKeySpecifier
      | (() => undefined | NotificationConnectionKeySpecifier);
    fields?: NotificationConnectionFieldPolicy;
  };
  NotificationEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NotificationEdgeKeySpecifier
      | (() => undefined | NotificationEdgeKeySpecifier);
    fields?: NotificationEdgeFieldPolicy;
  };
  NotificationPreference?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | NotificationPreferenceKeySpecifier
      | (() => undefined | NotificationPreferenceKeySpecifier);
    fields?: NotificationPreferenceFieldPolicy;
  };
  OffChainSale?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OffChainSaleKeySpecifier | (() => undefined | OffChainSaleKeySpecifier);
    fields?: OffChainSaleFieldPolicy;
  };
  Offer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OfferKeySpecifier | (() => undefined | OfferKeySpecifier);
    fields?: OfferFieldPolicy;
  };
  OfferAcceptedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OfferAcceptedNotificationKeySpecifier
      | (() => undefined | OfferAcceptedNotificationKeySpecifier);
    fields?: OfferAcceptedNotificationFieldPolicy;
  };
  OfferConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OfferConnectionKeySpecifier
      | (() => undefined | OfferConnectionKeySpecifier);
    fields?: OfferConnectionFieldPolicy;
  };
  OfferEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OfferEdgeKeySpecifier | (() => undefined | OfferEdgeKeySpecifier);
    fields?: OfferEdgeFieldPolicy;
  };
  OfferOutbidNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OfferOutbidNotificationKeySpecifier
      | (() => undefined | OfferOutbidNotificationKeySpecifier);
    fields?: OfferOutbidNotificationFieldPolicy;
  };
  OfferStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OfferStatisticsKeySpecifier
      | (() => undefined | OfferStatisticsKeySpecifier);
    fields?: OfferStatisticsFieldPolicy;
  };
  OfferSteps?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OfferStepsKeySpecifier | (() => undefined | OfferStepsKeySpecifier);
    fields?: OfferStepsFieldPolicy;
  };
  OfferValidator?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OfferValidatorKeySpecifier | (() => undefined | OfferValidatorKeySpecifier);
    fields?: OfferValidatorFieldPolicy;
  };
  OpenSeaListingResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OpenSeaListingResultKeySpecifier
      | (() => undefined | OpenSeaListingResultKeySpecifier);
    fields?: OpenSeaListingResultFieldPolicy;
  };
  OpenSeaListingTerms?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OpenSeaListingTermsKeySpecifier
      | (() => undefined | OpenSeaListingTermsKeySpecifier);
    fields?: OpenSeaListingTermsFieldPolicy;
  };
  Order?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderKeySpecifier | (() => undefined | OrderKeySpecifier);
    fields?: OrderFieldPolicy;
  };
  OrderConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderConnectionKeySpecifier
      | (() => undefined | OrderConnectionKeySpecifier);
    fields?: OrderConnectionFieldPolicy;
  };
  OrderEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OrderEdgeKeySpecifier | (() => undefined | OrderEdgeKeySpecifier);
    fields?: OrderEdgeFieldPolicy;
  };
  OrderFeeMetadata?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OrderFeeMetadataKeySpecifier
      | (() => undefined | OrderFeeMetadataKeySpecifier);
    fields?: OrderFeeMetadataFieldPolicy;
  };
  Outbid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | OutbidKeySpecifier | (() => undefined | OutbidKeySpecifier);
    fields?: OutbidFieldPolicy;
  };
  OutbidNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OutbidNotificationKeySpecifier
      | (() => undefined | OutbidNotificationKeySpecifier);
    fields?: OutbidNotificationFieldPolicy;
  };
  OutstandingLoanStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | OutstandingLoanStatisticsKeySpecifier
      | (() => undefined | OutstandingLoanStatisticsKeySpecifier);
    fields?: OutstandingLoanStatisticsFieldPolicy;
  };
  PageInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier);
    fields?: PageInfoFieldPolicy;
  };
  PlatformFee?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PlatformFeeKeySpecifier | (() => undefined | PlatformFeeKeySpecifier);
    fields?: PlatformFeeFieldPolicy;
  };
  PointActivity?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PointActivityKeySpecifier | (() => undefined | PointActivityKeySpecifier);
    fields?: PointActivityFieldPolicy;
  };
  PointActivityConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PointActivityConnectionKeySpecifier
      | (() => undefined | PointActivityConnectionKeySpecifier);
    fields?: PointActivityConnectionFieldPolicy;
  };
  PointActivityEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PointActivityEdgeKeySpecifier
      | (() => undefined | PointActivityEdgeKeySpecifier);
    fields?: PointActivityEdgeFieldPolicy;
  };
  Pool?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolKeySpecifier | (() => undefined | PoolKeySpecifier);
    fields?: PoolFieldPolicy;
  };
  PoolActivityEvent?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolActivityEventKeySpecifier
      | (() => undefined | PoolActivityEventKeySpecifier);
    fields?: PoolActivityEventFieldPolicy;
  };
  PoolActivityEventConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolActivityEventConnectionKeySpecifier
      | (() => undefined | PoolActivityEventConnectionKeySpecifier);
    fields?: PoolActivityEventConnectionFieldPolicy;
  };
  PoolActivityEventEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolActivityEventEdgeKeySpecifier
      | (() => undefined | PoolActivityEventEdgeKeySpecifier);
    fields?: PoolActivityEventEdgeFieldPolicy;
  };
  PoolEarnings?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolEarningsKeySpecifier | (() => undefined | PoolEarningsKeySpecifier);
    fields?: PoolEarningsFieldPolicy;
  };
  PoolHistoryPoint?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolHistoryPointKeySpecifier
      | (() => undefined | PoolHistoryPointKeySpecifier);
    fields?: PoolHistoryPointFieldPolicy;
  };
  PoolLoan?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolLoanKeySpecifier | (() => undefined | PoolLoanKeySpecifier);
    fields?: PoolLoanFieldPolicy;
  };
  PoolLoanConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolLoanConnectionKeySpecifier
      | (() => undefined | PoolLoanConnectionKeySpecifier);
    fields?: PoolLoanConnectionFieldPolicy;
  };
  PoolLoanEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolLoanEdgeKeySpecifier | (() => undefined | PoolLoanEdgeKeySpecifier);
    fields?: PoolLoanEdgeFieldPolicy;
  };
  PoolOfferTerm?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolOfferTermKeySpecifier | (() => undefined | PoolOfferTermKeySpecifier);
    fields?: PoolOfferTermFieldPolicy;
  };
  PoolOfferTermConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOfferTermConnectionKeySpecifier
      | (() => undefined | PoolOfferTermConnectionKeySpecifier);
    fields?: PoolOfferTermConnectionFieldPolicy;
  };
  PoolOfferTermEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOfferTermEdgeKeySpecifier
      | (() => undefined | PoolOfferTermEdgeKeySpecifier);
    fields?: PoolOfferTermEdgeFieldPolicy;
  };
  PoolOfferTermFacets?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOfferTermFacetsKeySpecifier
      | (() => undefined | PoolOfferTermFacetsKeySpecifier);
    fields?: PoolOfferTermFacetsFieldPolicy;
  };
  PoolOfferTermSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOfferTermSummaryKeySpecifier
      | (() => undefined | PoolOfferTermSummaryKeySpecifier);
    fields?: PoolOfferTermSummaryFieldPolicy;
  };
  PoolOfferTermTrait?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOfferTermTraitKeySpecifier
      | (() => undefined | PoolOfferTermTraitKeySpecifier);
    fields?: PoolOfferTermTraitFieldPolicy;
  };
  PoolOracleMaxAge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOracleMaxAgeKeySpecifier
      | (() => undefined | PoolOracleMaxAgeKeySpecifier);
    fields?: PoolOracleMaxAgeFieldPolicy;
  };
  PoolOracleValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolOracleValueKeySpecifier
      | (() => undefined | PoolOracleValueKeySpecifier);
    fields?: PoolOracleValueFieldPolicy;
  };
  PoolParameters?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolParametersKeySpecifier | (() => undefined | PoolParametersKeySpecifier);
    fields?: PoolParametersFieldPolicy;
  };
  PoolPosition?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolPositionKeySpecifier | (() => undefined | PoolPositionKeySpecifier);
    fields?: PoolPositionFieldPolicy;
  };
  PoolReturn?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | PoolReturnKeySpecifier | (() => undefined | PoolReturnKeySpecifier);
    fields?: PoolReturnFieldPolicy;
  };
  PoolWithdrawalPosition?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolWithdrawalPositionKeySpecifier
      | (() => undefined | PoolWithdrawalPositionKeySpecifier);
    fields?: PoolWithdrawalPositionFieldPolicy;
  };
  PoolWithdrawalQueue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PoolWithdrawalQueueKeySpecifier
      | (() => undefined | PoolWithdrawalQueueKeySpecifier);
    fields?: PoolWithdrawalQueueFieldPolicy;
  };
  PortfolioLeaderboard?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PortfolioLeaderboardKeySpecifier
      | (() => undefined | PortfolioLeaderboardKeySpecifier);
    fields?: PortfolioLeaderboardFieldPolicy;
  };
  PortfolioLeaderboardRow?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PortfolioLeaderboardRowKeySpecifier
      | (() => undefined | PortfolioLeaderboardRowKeySpecifier);
    fields?: PortfolioLeaderboardRowFieldPolicy;
  };
  PortfolioValuation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PortfolioValuationKeySpecifier
      | (() => undefined | PortfolioValuationKeySpecifier);
    fields?: PortfolioValuationFieldPolicy;
  };
  PortfolioValuationDay?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | PortfolioValuationDayKeySpecifier
      | (() => undefined | PortfolioValuationDayKeySpecifier);
    fields?: PortfolioValuationDayFieldPolicy;
  };
  Query?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier);
    fields?: QueryFieldPolicy;
  };
  RealizedProfitDay?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RealizedProfitDayKeySpecifier
      | (() => undefined | RealizedProfitDayKeySpecifier);
    fields?: RealizedProfitDayFieldPolicy;
  };
  RecipientWallet?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RecipientWalletKeySpecifier
      | (() => undefined | RecipientWalletKeySpecifier);
    fields?: RecipientWalletFieldPolicy;
  };
  RelistOpenSeaListingsResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RelistOpenSeaListingsResultKeySpecifier
      | (() => undefined | RelistOpenSeaListingsResultKeySpecifier);
    fields?: RelistOpenSeaListingsResultFieldPolicy;
  };
  Renegotiation?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RenegotiationKeySpecifier | (() => undefined | RenegotiationKeySpecifier);
    fields?: RenegotiationFieldPolicy;
  };
  RenegotiationConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RenegotiationConnectionKeySpecifier
      | (() => undefined | RenegotiationConnectionKeySpecifier);
    fields?: RenegotiationConnectionFieldPolicy;
  };
  RenegotiationEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RenegotiationEdgeKeySpecifier
      | (() => undefined | RenegotiationEdgeKeySpecifier);
    fields?: RenegotiationEdgeFieldPolicy;
  };
  RenegotiationRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RenegotiationRequestKeySpecifier
      | (() => undefined | RenegotiationRequestKeySpecifier);
    fields?: RenegotiationRequestFieldPolicy;
  };
  RenegotiationRequestedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | RenegotiationRequestedNotificationKeySpecifier
      | (() => undefined | RenegotiationRequestedNotificationKeySpecifier);
    fields?: RenegotiationRequestedNotificationFieldPolicy;
  };
  ReservedListing?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | ReservedListingKeySpecifier
      | (() => undefined | ReservedListingKeySpecifier);
    fields?: ReservedListingFieldPolicy;
  };
  Royalty?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | RoyaltyKeySpecifier | (() => undefined | RoyaltyKeySpecifier);
    fields?: RoyaltyFieldPolicy;
  };
  Sale?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SaleKeySpecifier | (() => undefined | SaleKeySpecifier);
    fields?: SaleFieldPolicy;
  };
  SaleAuction?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SaleAuctionKeySpecifier | (() => undefined | SaleAuctionKeySpecifier);
    fields?: SaleAuctionFieldPolicy;
  };
  SaleAuctionBid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SaleAuctionBidKeySpecifier | (() => undefined | SaleAuctionBidKeySpecifier);
    fields?: SaleAuctionBidFieldPolicy;
  };
  SaleAuctionBidResult?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleAuctionBidResultKeySpecifier
      | (() => undefined | SaleAuctionBidResultKeySpecifier);
    fields?: SaleAuctionBidResultFieldPolicy;
  };
  SaleAuctionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleAuctionConnectionKeySpecifier
      | (() => undefined | SaleAuctionConnectionKeySpecifier);
    fields?: SaleAuctionConnectionFieldPolicy;
  };
  SaleAuctionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleAuctionEdgeKeySpecifier
      | (() => undefined | SaleAuctionEdgeKeySpecifier);
    fields?: SaleAuctionEdgeFieldPolicy;
  };
  SaleAuctionMaxBid?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleAuctionMaxBidKeySpecifier
      | (() => undefined | SaleAuctionMaxBidKeySpecifier);
    fields?: SaleAuctionMaxBidFieldPolicy;
  };
  SaleAuctionPaddle?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleAuctionPaddleKeySpecifier
      | (() => undefined | SaleAuctionPaddleKeySpecifier);
    fields?: SaleAuctionPaddleFieldPolicy;
  };
  SaleConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SaleConnectionKeySpecifier | (() => undefined | SaleConnectionKeySpecifier);
    fields?: SaleConnectionFieldPolicy;
  };
  SaleEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SaleEdgeKeySpecifier | (() => undefined | SaleEdgeKeySpecifier);
    fields?: SaleEdgeFieldPolicy;
  };
  SaleHistoryItem?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleHistoryItemKeySpecifier
      | (() => undefined | SaleHistoryItemKeySpecifier);
    fields?: SaleHistoryItemFieldPolicy;
  };
  SaleListingUpdate?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleListingUpdateKeySpecifier
      | (() => undefined | SaleListingUpdateKeySpecifier);
    fields?: SaleListingUpdateFieldPolicy;
  };
  SaleNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SaleNotificationKeySpecifier
      | (() => undefined | SaleNotificationKeySpecifier);
    fields?: SaleNotificationFieldPolicy;
  };
  SearchERC20Balance?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SearchERC20BalanceKeySpecifier
      | (() => undefined | SearchERC20BalanceKeySpecifier);
    fields?: SearchERC20BalanceFieldPolicy;
  };
  SellAndRepayOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SellAndRepayOrderKeySpecifier
      | (() => undefined | SellAndRepayOrderKeySpecifier);
    fields?: SellAndRepayOrderFieldPolicy;
  };
  SetBidCondition?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SetBidConditionKeySpecifier
      | (() => undefined | SetBidConditionKeySpecifier);
    fields?: SetBidConditionFieldPolicy;
  };
  SetBidOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SetBidOrderKeySpecifier | (() => undefined | SetBidOrderKeySpecifier);
    fields?: SetBidOrderFieldPolicy;
  };
  SetOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SetOfferKeySpecifier | (() => undefined | SetOfferKeySpecifier);
    fields?: SetOfferFieldPolicy;
  };
  SignatureRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SignatureRequestKeySpecifier
      | (() => undefined | SignatureRequestKeySpecifier);
    fields?: SignatureRequestFieldPolicy;
  };
  SimilarCollector?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SimilarCollectorKeySpecifier
      | (() => undefined | SimilarCollectorKeySpecifier);
    fields?: SimilarCollectorFieldPolicy;
  };
  SingleNFTOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SingleNFTOfferKeySpecifier | (() => undefined | SingleNFTOfferKeySpecifier);
    fields?: SingleNFTOfferFieldPolicy;
  };
  SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnection?: Omit<
    TypePolicy,
    'fields' | 'keyFields'
  > & {
    keyFields?:
      | false
      | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionKeySpecifier
      | (() =>
          | undefined
          | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionKeySpecifier);
    fields?: SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationConnectionFieldPolicy;
  };
  SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdge?: Omit<
    TypePolicy,
    'fields' | 'keyFields'
  > & {
    keyFields?:
      | false
      | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeKeySpecifier
      | (() =>
          | undefined
          | SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeKeySpecifier);
    fields?: SingleNFTOfferCollectionOfferSetOfferTraitOfferRenegotiationEdgeFieldPolicy;
  };
  SingleNFTOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SingleNFTOrderKeySpecifier | (() => undefined | SingleNFTOrderKeySpecifier);
    fields?: SingleNFTOrderFieldPolicy;
  };
  SitemapNft?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SitemapNftKeySpecifier | (() => undefined | SitemapNftKeySpecifier);
    fields?: SitemapNftFieldPolicy;
  };
  SitemapNftConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SitemapNftConnectionKeySpecifier
      | (() => undefined | SitemapNftConnectionKeySpecifier);
    fields?: SitemapNftConnectionFieldPolicy;
  };
  SitemapNftEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SitemapNftEdgeKeySpecifier | (() => undefined | SitemapNftEdgeKeySpecifier);
    fields?: SitemapNftEdgeFieldPolicy;
  };
  Source?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SourceKeySpecifier | (() => undefined | SourceKeySpecifier);
    fields?: SourceFieldPolicy;
  };
  SourceHistory?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SourceHistoryKeySpecifier | (() => undefined | SourceHistoryKeySpecifier);
    fields?: SourceHistoryFieldPolicy;
  };
  SourceLostSourceConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SourceLostSourceConnectionKeySpecifier
      | (() => undefined | SourceLostSourceConnectionKeySpecifier);
    fields?: SourceLostSourceConnectionFieldPolicy;
  };
  SourceLostSourceEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SourceLostSourceEdgeKeySpecifier
      | (() => undefined | SourceLostSourceEdgeKeySpecifier);
    fields?: SourceLostSourceEdgeFieldPolicy;
  };
  SourceStatisticsFromCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SourceStatisticsFromCollectionKeySpecifier
      | (() => undefined | SourceStatisticsFromCollectionKeySpecifier);
    fields?: SourceStatisticsFromCollectionFieldPolicy;
  };
  SourcesStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | SourcesStatisticsKeySpecifier
      | (() => undefined | SourcesStatisticsKeySpecifier);
    fields?: SourcesStatisticsFieldPolicy;
  };
  StealthMaskedOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | StealthMaskedOrderKeySpecifier
      | (() => undefined | StealthMaskedOrderKeySpecifier);
    fields?: StealthMaskedOrderFieldPolicy;
  };
  StealthRevealedGroup?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | StealthRevealedGroupKeySpecifier
      | (() => undefined | StealthRevealedGroupKeySpecifier);
    fields?: StealthRevealedGroupFieldPolicy;
  };
  Subscription?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier);
    fields?: SubscriptionFieldPolicy;
  };
  SwapQuote?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | SwapQuoteKeySpecifier | (() => undefined | SwapQuoteKeySpecifier);
    fields?: SwapQuoteFieldPolicy;
  };
  Tag?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TagKeySpecifier | (() => undefined | TagKeySpecifier);
    fields?: TagFieldPolicy;
  };
  TelegramConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TelegramConnectionKeySpecifier
      | (() => undefined | TelegramConnectionKeySpecifier);
    fields?: TelegramConnectionFieldPolicy;
  };
  TopHoldersInfo?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TopHoldersInfoKeySpecifier | (() => undefined | TopHoldersInfoKeySpecifier);
    fields?: TopHoldersInfoFieldPolicy;
  };
  TopLender?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TopLenderKeySpecifier | (() => undefined | TopLenderKeySpecifier);
    fields?: TopLenderFieldPolicy;
  };
  TopLenders?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TopLendersKeySpecifier | (() => undefined | TopLendersKeySpecifier);
    fields?: TopLendersFieldPolicy;
  };
  TopTrade?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TopTradeKeySpecifier | (() => undefined | TopTradeKeySpecifier);
    fields?: TopTradeFieldPolicy;
  };
  TopUpRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TopUpRequestKeySpecifier | (() => undefined | TopUpRequestKeySpecifier);
    fields?: TopUpRequestFieldPolicy;
  };
  TopUpRequestedNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TopUpRequestedNotificationKeySpecifier
      | (() => undefined | TopUpRequestedNotificationKeySpecifier);
    fields?: TopUpRequestedNotificationFieldPolicy;
  };
  TradeAwaitingAnswer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeAwaitingAnswerKeySpecifier
      | (() => undefined | TradeAwaitingAnswerKeySpecifier);
    fields?: TradeAwaitingAnswerFieldPolicy;
  };
  TradeInMatch?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TradeInMatchKeySpecifier | (() => undefined | TradeInMatchKeySpecifier);
    fields?: TradeInMatchFieldPolicy;
  };
  TradeInMatchConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeInMatchConnectionKeySpecifier
      | (() => undefined | TradeInMatchConnectionKeySpecifier);
    fields?: TradeInMatchConnectionFieldPolicy;
  };
  TradeInMatchEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeInMatchEdgeKeySpecifier
      | (() => undefined | TradeInMatchEdgeKeySpecifier);
    fields?: TradeInMatchEdgeFieldPolicy;
  };
  TradeInReach?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TradeInReachKeySpecifier | (() => undefined | TradeInReachKeySpecifier);
    fields?: TradeInReachFieldPolicy;
  };
  TradeInRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TradeInRequestKeySpecifier | (() => undefined | TradeInRequestKeySpecifier);
    fields?: TradeInRequestFieldPolicy;
  };
  TradeInRequestConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeInRequestConnectionKeySpecifier
      | (() => undefined | TradeInRequestConnectionKeySpecifier);
    fields?: TradeInRequestConnectionFieldPolicy;
  };
  TradeInRequestEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeInRequestEdgeKeySpecifier
      | (() => undefined | TradeInRequestEdgeKeySpecifier);
    fields?: TradeInRequestEdgeFieldPolicy;
  };
  TradeInRequestNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TradeInRequestNotificationKeySpecifier
      | (() => undefined | TradeInRequestNotificationKeySpecifier);
    fields?: TradeInRequestNotificationFieldPolicy;
  };
  TradeInTrait?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TradeInTraitKeySpecifier | (() => undefined | TradeInTraitKeySpecifier);
    fields?: TradeInTraitFieldPolicy;
  };
  Trait?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitKeySpecifier | (() => undefined | TraitKeySpecifier);
    fields?: TraitFieldPolicy;
  };
  TraitFilterOption?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitFilterOptionKeySpecifier
      | (() => undefined | TraitFilterOptionKeySpecifier);
    fields?: TraitFilterOptionFieldPolicy;
  };
  TraitKeyOption?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitKeyOptionKeySpecifier | (() => undefined | TraitKeyOptionKeySpecifier);
    fields?: TraitKeyOptionFieldPolicy;
  };
  TraitKeyOptionConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitKeyOptionConnectionKeySpecifier
      | (() => undefined | TraitKeyOptionConnectionKeySpecifier);
    fields?: TraitKeyOptionConnectionFieldPolicy;
  };
  TraitKeyOptionEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitKeyOptionEdgeKeySpecifier
      | (() => undefined | TraitKeyOptionEdgeKeySpecifier);
    fields?: TraitKeyOptionEdgeFieldPolicy;
  };
  TraitKeyValueOptions?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitKeyValueOptionsKeySpecifier
      | (() => undefined | TraitKeyValueOptionsKeySpecifier);
    fields?: TraitKeyValueOptionsFieldPolicy;
  };
  TraitOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitOfferKeySpecifier | (() => undefined | TraitOfferKeySpecifier);
    fields?: TraitOfferFieldPolicy;
  };
  TraitOrder?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitOrderKeySpecifier | (() => undefined | TraitOrderKeySpecifier);
    fields?: TraitOrderFieldPolicy;
  };
  TraitStatistics?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitStatisticsKeySpecifier
      | (() => undefined | TraitStatisticsKeySpecifier);
    fields?: TraitStatisticsFieldPolicy;
  };
  TraitType?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitTypeKeySpecifier | (() => undefined | TraitTypeKeySpecifier);
    fields?: TraitTypeFieldPolicy;
  };
  TraitTypeConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitTypeConnectionKeySpecifier
      | (() => undefined | TraitTypeConnectionKeySpecifier);
    fields?: TraitTypeConnectionFieldPolicy;
  };
  TraitTypeEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitTypeEdgeKeySpecifier | (() => undefined | TraitTypeEdgeKeySpecifier);
    fields?: TraitTypeEdgeFieldPolicy;
  };
  TraitValue?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitValueKeySpecifier | (() => undefined | TraitValueKeySpecifier);
    fields?: TraitValueFieldPolicy;
  };
  TraitValueConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitValueConnectionKeySpecifier
      | (() => undefined | TraitValueConnectionKeySpecifier);
    fields?: TraitValueConnectionFieldPolicy;
  };
  TraitValueEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TraitValueEdgeKeySpecifier | (() => undefined | TraitValueEdgeKeySpecifier);
    fields?: TraitValueEdgeFieldPolicy;
  };
  TraitValueOptions?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | TraitValueOptionsKeySpecifier
      | (() => undefined | TraitValueOptionsKeySpecifier);
    fields?: TraitValueOptionsFieldPolicy;
  };
  Transfer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TransferKeySpecifier | (() => undefined | TransferKeySpecifier);
    fields?: TransferFieldPolicy;
  };
  TypedData?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | TypedDataKeySpecifier | (() => undefined | TypedDataKeySpecifier);
    fields?: TypedDataFieldPolicy;
  };
  UnderfundedOffer?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UnderfundedOfferKeySpecifier
      | (() => undefined | UnderfundedOfferKeySpecifier);
    fields?: UnderfundedOfferFieldPolicy;
  };
  UnderfundedOfferNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | UnderfundedOfferNotificationKeySpecifier
      | (() => undefined | UnderfundedOfferNotificationKeySpecifier);
    fields?: UnderfundedOfferNotificationFieldPolicy;
  };
  User?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserKeySpecifier | (() => undefined | UserKeySpecifier);
    fields?: UserFieldPolicy;
  };
  UserConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserConnectionKeySpecifier | (() => undefined | UserConnectionKeySpecifier);
    fields?: UserConnectionFieldPolicy;
  };
  UserEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | UserEdgeKeySpecifier | (() => undefined | UserEdgeKeySpecifier);
    fields?: UserEdgeFieldPolicy;
  };
  WalletActivityDay?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletActivityDayKeySpecifier
      | (() => undefined | WalletActivityDayKeySpecifier);
    fields?: WalletActivityDayFieldPolicy;
  };
  WalletBuyOfferStanding?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletBuyOfferStandingKeySpecifier
      | (() => undefined | WalletBuyOfferStandingKeySpecifier);
    fields?: WalletBuyOfferStandingFieldPolicy;
  };
  WalletBuyOffersCommitted?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletBuyOffersCommittedKeySpecifier
      | (() => undefined | WalletBuyOffersCommittedKeySpecifier);
    fields?: WalletBuyOffersCommittedFieldPolicy;
  };
  WalletBuyOffersSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletBuyOffersSummaryKeySpecifier
      | (() => undefined | WalletBuyOffersSummaryKeySpecifier);
    fields?: WalletBuyOffersSummaryFieldPolicy;
  };
  WalletFlip?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | WalletFlipKeySpecifier | (() => undefined | WalletFlipKeySpecifier);
    fields?: WalletFlipFieldPolicy;
  };
  WalletFlipCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletFlipCollectionKeySpecifier
      | (() => undefined | WalletFlipCollectionKeySpecifier);
    fields?: WalletFlipCollectionFieldPolicy;
  };
  WalletFlipConnection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletFlipConnectionKeySpecifier
      | (() => undefined | WalletFlipConnectionKeySpecifier);
    fields?: WalletFlipConnectionFieldPolicy;
  };
  WalletFlipEdge?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | WalletFlipEdgeKeySpecifier | (() => undefined | WalletFlipEdgeKeySpecifier);
    fields?: WalletFlipEdgeFieldPolicy;
  };
  WalletFlipSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletFlipSummaryKeySpecifier
      | (() => undefined | WalletFlipSummaryKeySpecifier);
    fields?: WalletFlipSummaryFieldPolicy;
  };
  WalletFollowEntry?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletFollowEntryKeySpecifier
      | (() => undefined | WalletFollowEntryKeySpecifier);
    fields?: WalletFollowEntryFieldPolicy;
  };
  WalletFollowStats?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletFollowStatsKeySpecifier
      | (() => undefined | WalletFollowStatsKeySpecifier);
    fields?: WalletFollowStatsFieldPolicy;
  };
  WalletHoldingCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletHoldingCollectionKeySpecifier
      | (() => undefined | WalletHoldingCollectionKeySpecifier);
    fields?: WalletHoldingCollectionFieldPolicy;
  };
  WalletHoldingsSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletHoldingsSummaryKeySpecifier
      | (() => undefined | WalletHoldingsSummaryKeySpecifier);
    fields?: WalletHoldingsSummaryFieldPolicy;
  };
  WalletLendingCollection?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletLendingCollectionKeySpecifier
      | (() => undefined | WalletLendingCollectionKeySpecifier);
    fields?: WalletLendingCollectionFieldPolicy;
  };
  WalletLendingSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletLendingSummaryKeySpecifier
      | (() => undefined | WalletLendingSummaryKeySpecifier);
    fields?: WalletLendingSummaryFieldPolicy;
  };
  WalletLinkRequest?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletLinkRequestKeySpecifier
      | (() => undefined | WalletLinkRequestKeySpecifier);
    fields?: WalletLinkRequestFieldPolicy;
  };
  WalletLoanOffersOffered?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletLoanOffersOfferedKeySpecifier
      | (() => undefined | WalletLoanOffersOfferedKeySpecifier);
    fields?: WalletLoanOffersOfferedFieldPolicy;
  };
  WalletLoanOffersSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletLoanOffersSummaryKeySpecifier
      | (() => undefined | WalletLoanOffersSummaryKeySpecifier);
    fields?: WalletLoanOffersSummaryFieldPolicy;
  };
  WalletTradingSummary?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WalletTradingSummaryKeySpecifier
      | (() => undefined | WalletTradingSummaryKeySpecifier);
    fields?: WalletTradingSummaryFieldPolicy;
  };
  WatchedNftNotification?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?:
      | false
      | WatchedNftNotificationKeySpecifier
      | (() => undefined | WatchedNftNotificationKeySpecifier);
    fields?: WatchedNftNotificationFieldPolicy;
  };
  Welcome?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | WelcomeKeySpecifier | (() => undefined | WelcomeKeySpecifier);
    fields?: WelcomeFieldPolicy;
  };
  XPost?: Omit<TypePolicy, 'fields' | 'keyFields'> & {
    keyFields?: false | XPostKeySpecifier | (() => undefined | XPostKeySpecifier);
    fields?: XPostFieldPolicy;
  };
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;
export const CurrencyInfoFragmentDoc = gql`
  fragment CurrencyInfo on Currency {
    address
    decimals
  }
`;
export const CurrencyAmountInfoFragmentDoc = gql`
  fragment CurrencyAmountInfo on CurrencyAmount {
    amount
    currency {
      ...CurrencyInfo
    }
  }
  ${CurrencyInfoFragmentDoc}
`;
export const MarketOrderInfoFragmentDoc = gql`
  fragment MarketOrderInfo on Order {
    __typename
    id
    price
    currencyAddress
    maker
    isAsk
    status
    startTime
    expiration
    executions
    maxExecutions
    cancelsOffChain
    marketPlace
    marketPlaceAddress
    ... on SingleNFTOrder {
      nft {
        id
        tokenId
        collection {
          id
        }
      }
    }
    ... on CollectionOrder {
      collectionId
    }
    ... on TraitOrder {
      collectionId
    }
    ... on MultipleTraitOrder {
      collectionId
    }
    ... on SetBidOrder {
      collectionId
    }
  }
`;
export const SaleOfferInfoFragmentDoc = gql`
  fragment SaleOfferInfo on SingleNFTOrder {
    id
    netAmount
    status
    marketPlace
    fees
    maker
    expiration
    createdDate
    startTime
    hidden
    signature
    currencyAddress
    nonce
  }
`;
export const StreamNftInfoFragmentDoc = gql`
  fragment StreamNftInfo on NFT {
    tokenId
    collection {
      slug
      contractData {
        contractAddress
        blockchain
      }
    }
  }
`;
export const ListNftDocument = gql`
  mutation listNft($nftId: Int!) {
    addOrUpdateListing(nftId: $nftId) {
      id
    }
  }
`;
export const UnlistNftDocument = gql`
  mutation unlistNft($nftId: Int!) {
    removeListing(nftId: $nftId) {
      id
    }
  }
`;
export const GenerateCollectionOfferHashDocument = gql`
  mutation generateCollectionOfferHash($offerInput: CollectionOfferInput!) {
    offer: generateCollectionOfferToBeSigned(offerInput: $offerInput) {
      offerHash
      offerId
      lenderAddress
      signerAddress
      borrowerAddress
      collateralAddress
      fee
      validators {
        validator
        arguments
      }
      collection {
        contractData {
          contractAddress
        }
      }
    }
  }
`;
export const SaveCollectionOfferDocument = gql`
  mutation saveCollectionOffer(
    $offer: CollectionSignedOfferInput!
    $publication: LoanOfferPublicationInput
  ) {
    offer: saveSignedCollectionOffer(signedOfferInput: $offer, publication: $publication) {
      id
      status
      collection {
        contractData {
          contractAddress
        }
      }
    }
  }
`;
export const HideOfferDocument = gql`
  mutation hideOffer($contract: Address!, $id: String!) {
    hideOffer(contractAddress: $contract, offerId: $id) {
      id
    }
  }
`;
export const HideOffersDocument = gql`
  mutation hideOffers($contract: Address!, $ids: [String!]!) {
    hideOffers(contractAddress: $contract, offerIds: $ids) {
      id
    }
  }
`;
export const GenerateSingleNftOfferHashDocument = gql`
  mutation generateSingleNftOfferHash($offerInput: SingleNFTOfferInput!) {
    offer: generateSingleNftOfferToBeSigned(offerInput: $offerInput) {
      offerHash
      offerId
      lenderAddress
      signerAddress
      borrowerAddress
      collateralAddress
      fee
      validators {
        validator
        arguments
      }
      nft {
        tokenId
        collection {
          contractData {
            contractAddress
          }
        }
      }
    }
  }
`;
export const SaveSingleNftOfferDocument = gql`
  mutation saveSingleNftOffer(
    $offer: SingleNFTSignedOfferInput!
    $publication: LoanOfferPublicationInput
  ) {
    offer: saveSignedSingleNftOffer(signedOfferInput: $offer, publication: $publication) {
      id
      status
      nft {
        tokenId
        collection {
          contractData {
            contractAddress
          }
        }
      }
    }
  }
`;
export const GenerateTraitOfferHashDocument = gql`
  mutation generateTraitOfferHash($offerInput: TraitOfferInput!) {
    offer: generateTraitOfferToBeSigned(offerInput: $offerInput) {
      offerHash
      offerId
      lenderAddress
      signerAddress
      borrowerAddress
      collateralAddress
      fee
      validators {
        validator
        arguments
      }
      collection {
        contractData {
          contractAddress
        }
      }
    }
  }
`;
export const SaveTraitOfferDocument = gql`
  mutation saveTraitOffer($offer: TraitSignedOfferInput!) {
    offer: saveSignedTraitOffer(signedOfferInput: $offer) {
      id
      status
      collection {
        contractData {
          contractAddress
        }
      }
    }
  }
`;
export const UnhideOfferDocument = gql`
  mutation unhideOffer($contract: Address!, $id: String!) {
    showOffer(contractAddress: $contract, offerId: $id) {
      id
    }
  }
`;
export const CancelTradeOrdersDocument = gql`
  mutation cancelTradeOrders($orderIds: [Int64!]!) {
    cancelTradeOrders(orderIds: $orderIds) {
      cancelledOrders {
        id
      }
      cancelOrdersCalldata {
        calldata
        marketPlaceAddress
      }
    }
  }
`;
export const HideOrderDocument = gql`
  mutation hideOrder($id: Int64!) {
    hideOrder(orderIdInt64: $id) {
      id
    }
  }
`;
export const PublishBidWithLoanOrderDocument = gql`
  mutation publishBidWithLoanOrder($orderInput: BidWithLoanOrderInput!) {
    result: publishBidWithLoanOrder(orderInput: $orderInput) {
      ... on BidWithLoanOrder {
        id
        status
        price
        netAmount
        fees
        currencyAddress
        expiration
        taker
        downPayment
        loanDuration
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishBulkOrdersDocument = gql`
  mutation publishBulkOrders($bulkInput: BulkNFTOrdersInput!) {
    result: publishBulkOrdersForNfts(bulkInput: $bulkInput) {
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
      ... on BulkNFTOrdersResult {
        orders {
          id
          nft {
            id
          }
          price
          fees
          currencyAddress
          marketPlace
          status
          startTime
          expiration
          maker
          isAsk
          nonce
          taker
          signature
          marketPlaceAddress
          evmOrder
        }
        openSeaListings {
          id
          contractAddress
          tokenId
          orderHash
          error
          failureReason
          status
        }
      }
    }
  }
`;
export const PublishBuyNowPayLaterOrderDocument = gql`
  mutation publishBuyNowPayLaterOrder($orderInput: BNPLOrderInput!) {
    result: publishBuyNowPayLaterOrder(orderInput: $orderInput) {
      ... on BuyNowPayLaterOrder {
        id
        status
        signature
        emitCalldata
        marketPlaceAddress
        price
        currencyAddress
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
      ... on ExtraSeaportData {
        extraData
      }
    }
  }
`;
export const PublishDealDocument = gql`
  mutation publishDeal($dealInput: DealInput!) {
    result: publishDealOrder(dealInput: $dealInput) {
      ... on Deal {
        id
        status
        signature
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishOrderForCollectionDocument = gql`
  mutation publishOrderForCollection($orderInput: CollectionOrderInput!) {
    result: publishOrderForCollection(orderInput: $orderInput) {
      ... on CollectionOrder {
        id
        status
        signature
        marketPlaceAddress
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishOrderForNftDocument = gql`
  mutation publishOrderForNft($orderInput: SingleNFTOrderInput!) {
    result: publishOrderForNft(orderInput: $orderInput) {
      ... on SingleNFTOrder {
        id
        status
        signature
        marketPlaceAddress
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishOrderForNftSetDocument = gql`
  mutation publishOrderForNftSet($orderInput: NftSetOrderInput!) {
    result: publishOrderForNftSet(orderInput: $orderInput) {
      ... on SetBidOrder {
        id
        status
        signature
        marketPlaceAddress
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishOrderForTraitDocument = gql`
  mutation publishOrderForTrait($orderInput: TraitOrderInput!) {
    result: publishOrderForTrait(orderInput: $orderInput) {
      ... on TraitOrder {
        id
        status
        signature
        marketPlaceAddress
      }
      ... on MultipleTraitOrder {
        id
        status
        signature
        marketPlaceAddress
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const PublishSellAndRepayOrderDocument = gql`
  mutation publishSellAndRepayOrder($orderInput: NFTOrderInput!) {
    result: publishSellAndRepayOrder(orderInput: $orderInput) {
      ... on SellAndRepayOrder {
        id
        status
        signature
        repaymentCalldata
        marketPlaceAddress
      }
      ... on ExtraSeaportData {
        extraData
        criteriaProof
      }
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
    }
  }
`;
export const RelistOpenSeaListingsDocument = gql`
  mutation relistOpenSeaListings($relistInput: RelistOpenSeaListingsInput!) {
    result: relistOpenSeaListings(relistInput: $relistInput) {
      ... on SignatureRequest {
        key
        typedData {
          types
          primaryType
          domain
          message
        }
      }
      ... on RelistOpenSeaListingsResult {
        openSeaListings {
          id
          contractAddress
          tokenId
          orderHash
          error
          failureReason
          status
        }
      }
    }
  }
`;
export const ShowOrderDocument = gql`
  mutation showOrder($id: Int64!) {
    showOrder(orderIdInt64: $id) {
      id
    }
  }
`;
export const GenerateRenegotiationOfferHashDocument = gql`
  mutation generateRenegotiationOfferHash($renegotiationInput: RenegotiationOfferInput!) {
    offer: generateRenegotiationOfferToBeSigned(renegotiationInput: $renegotiationInput) {
      loanId
      renegotiationId
      offerHash
      lenderAddress
      signerAddress
      nft {
        tokenId
        collection {
          contractData {
            contractAddress
          }
        }
      }
    }
  }
`;
export const HideRenegotiationOfferDocument = gql`
  mutation hideRenegotiationOffer($id: String!, $contractAddress: Address!) {
    hideRenegotiation(renegotiationId: $id, contractAddress: $contractAddress) {
      id
    }
  }
`;
export const SaveRenegotiationOfferDocument = gql`
  mutation saveRenegotiationOffer(
    $renegotiation: SignedRenegotiationOfferInput!
    $publication: LoanOfferPublicationInput
    $fallbackOffer: SingleNFTSignedOfferInput
  ) {
    renegotiation: saveRenegotiationSignedOffer(
      signedRenegotiationInput: $renegotiation
      publication: $publication
      fallbackOfferInput: $fallbackOffer
    ) {
      id
      status
    }
  }
`;
export const UnhideRenegotiationOfferDocument = gql`
  mutation unhideRenegotiationOffer($id: String!, $contractAddress: Address!) {
    showRenegotiation(renegotiationId: $id, contractAddress: $contractAddress) {
      id
    }
  }
`;
export const CollectionsDocument = gql`
  query collections(
    $currency: Address!
    $collections: [Int!]
    $standards: [TokenStandardType!]
    $after: String
  ) {
    collections: listCollections(collections: $collections, standards: $standards, after: $after) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          name
          slug
          description
          discordUrl
          twitterUsername
          externalUrl
          collectionUrl
          verified
          wrapperCollections {
            contractData {
              contractAddress
            }
          }
          image {
            cacheUrl
          }
          bannerImage {
            cacheUrl
          }
          contractData {
            blockchain
            contractAddress
            createdDate
            creatorAddress
          }
          statistics {
            floorPrice {
              ...CurrencyAmountInfo
            }
            floorPrice7d
            floorPrice30d
            highestBid {
              netAmount
              currency {
                ...CurrencyInfo
              }
            }
            totalVolume
            totalVolume1m
            totalVolume1w
            totalLoanVolume(currencyAddress: $currency)
            totalLoanVolume1w(currencyAddress: $currency)
            totalLoanVolume1m(currencyAddress: $currency)
            totalLoanVolume3m(currencyAddress: $currency)
            totalLoanVolume1y(currencyAddress: $currency)
            numberOfPricedNfts
            nftsCount
            percentageInOutstandingLoans
            repaymentRate
          }
        }
      }
    }
  }
  ${CurrencyAmountInfoFragmentDoc}
  ${CurrencyInfoFragmentDoc}
`;
export const CollectionByContractAddressDocument = gql`
  query collectionByContractAddress($contractAddress: Address!) {
    collection: getCollectionsByContractAddress(contractAddress: $contractAddress) {
      contractData {
        contractAddress
      }
      wrapperCollections {
        contractData {
          contractAddress
        }
      }
    }
  }
`;
export const CollectionsIdByContractAddressDocument = gql`
  query collectionsIdByContractAddress($contractAddress: Address!) {
    collections: getCollectionsByContractAddress(contractAddress: $contractAddress) {
      id
    }
  }
`;
export const CollectionIdBySlugDocument = gql`
  query collectionIdBySlug($slug: String!) {
    collection: getCollectionBySlug(slug: $slug) {
      id
    }
  }
`;
export const CollectionMarketDocument = gql`
  query collectionMarket($slug: String!, $currencyAddresses: [Address!]) {
    collection: getCollectionBySlug(slug: $slug) {
      id
      seaportConduitKey
      contractData {
        contractAddress
      }
      royalties {
        beneficiary
        percentage
        required
      }
      statistics {
        minAskPrice(currencyAddresses: $currencyAddresses) {
          amount
          currency {
            address
          }
        }
        highestApplicableBid {
          ...MarketOrderInfo
        }
      }
    }
  }
  ${MarketOrderInfoFragmentDoc}
`;
export const CollectionStepsByIdDocument = gql`
  query collectionStepsById($collectionId: Int!) {
    steps: getCollectionOfferSteps(collectionId: $collectionId) {
      aprBpsStep
      origFeeBpsStep
      usdcStep
      wethStep
    }
  }
`;
export const ListListingsDocument = gql`
  query listListings(
    $collections: [Int!]
    $userFilter: UserFilter
    $marketplaceNames: [MarketplaceEnum!]
    $first: Int = 24
    $after: String
  ) {
    result: listListings(
      collectionIds: $collections
      userFilter: $userFilter
      marketplaceNames: $marketplaceNames
      first: $first
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          marketplaceName
          createdDate
          desiredDuration
          desiredPrincipalAddress
          user {
            walletAddress
          }
          nft {
            id
            tokenId
            collection {
              id
              slug
              contractData {
                contractAddress
              }
            }
          }
        }
      }
    }
  }
`;
export const ListLoansDocument = gql`
  query listLoans(
    $borrowers: [String!] = []
    $collections: [Int!] = []
    $nfts: [Int!]
    $statuses: [LoanStatusType!] = []
    $sortBy: [LoanSortInput!] = []
    $terms: TermsFilter
    $orderByStatuses: Boolean
    $loansCurrencyAddresses: [Address!]
    $first: Int = 24
    $after: String
  ) {
    loans: listLoans(
      borrowers: $borrowers
      collections: $collections
      nfts: $nfts
      statuses: $statuses
      sortBy: $sortBy
      terms: $terms
      orderByStatuses: $orderByStatuses
      currencyAddresses: $loansCurrencyAddresses
      first: $first
      after: $after
    ) {
      totalCount
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          address
          loanId
          timestamp
          txHash
          indexInBlock
          borrowerAddress
          principalAddress
          startTime
          contractStartTime
          duration
          status
          offerIds
          currency {
            symbol
            decimals
            address
          }
          repaidActivity {
            totalInterest
            timestamp
          }
          principalAmount
          blendedAprBps
          totalOriginationFee
          protocolFee
          lenderRefinanceDisabled
          nft {
            id
            name
            tokenId
            nftId
            owner
            image {
              data
              cacheUrl
              contentTypeMime
              accessTypeName
            }
            collection {
              id
              slug
              name
              nftsCount
              contractData {
                contractAddress
              }
            }
          }
          sources {
            id
            loanId
            originationFee
            principalAmount
            lenderAddress
            accruedInterest
            aprBps
            startTime
            seniorPrincipalAmount
          }
        }
      }
    }
  }
`;
export const NftFlaggedByContractAddressAndTokenIdDocument = gql`
  query nftFlaggedByContractAddressAndTokenId($contractAddress: Address!, $tokenId: BigInt!) {
    nft: getNftByContractAddressAndTokenId(contractAddress: $contractAddress, tokenId: $tokenId) {
      id
      isFlagged
      wrapsNfts {
        id
        isFlagged
      }
    }
  }
`;
export const NftIdByContractAddressAndTokenIdDocument = gql`
  query nftIdByContractAddressAndTokenId($contractAddress: Address!, $tokenId: BigInt!) {
    nft: getNftByContractAddressAndTokenId(contractAddress: $contractAddress, tokenId: $tokenId) {
      id
    }
  }
`;
export const NftIdBySlugTokenIdDocument = gql`
  query nftIdBySlugTokenId($slug: String!, $tokenId: BigInt!) {
    nft: getNftBySlugAndTokenId(slug: $slug, tokenId: $tokenId) {
      id
    }
  }
`;
export const OwnedNftsDocument = gql`
  query ownedNfts(
    $owner: Address!
    $after: String
    $includeInLoans: Boolean!
    $includeInStash: Boolean!
    $standards: [TokenStandardType!]!
  ) {
    ownedNfts: listNfts(
      ownersFilter: { owners: [$owner], withInLoan: $includeInLoans, withInStash: $includeInStash }
      standards: $standards
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          collection {
            id
            contractData {
              contractAddress
            }
            wrapperCollections {
              contractData {
                contractAddress
              }
              contractData {
                contractAddress
              }
            }
          }
          tokenId
          activeLoan {
            id
          }
          statistics {
            lastSale {
              order {
                price
                currency {
                  ...CurrencyInfo
                }
              }
            }
          }
        }
      }
    }
  }
  ${CurrencyInfoFragmentDoc}
`;
export const ListOffersDocument = gql`
  query listOffers(
    $borrowerAddress: String
    $lenders: [String!]
    $sortBy: OffersSortInput!
    $terms: TermsFilter
    $statuses: [OfferStatus!] = [ACTIVE, CANCELLED, INACTIVE, EXPIRED]
    $contractAddresses: [Address!]
    $nfts: [Int!]
    $collections: [Int!]
    $onlySingleNftOffers: Boolean
    $onlyCollectionOffers: Boolean
    $first: Int = 24
    $after: String
  ) {
    result: listOffers(
      borrowerAddress: $borrowerAddress
      lenders: $lenders
      sortBy: [$sortBy]
      terms: $terms
      nfts: $nfts
      collections: $collections
      onlySingleNftOffers: $onlySingleNftOffers
      onlyCollectionOffers: $onlyCollectionOffers
      statuses: $statuses
      contractAddresses: $contractAddresses
      first: $first
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          id
          offerId
          lenderAddress
          borrowerAddress
          signerAddress
          contractAddress
          requiresLiquidation
          principalAddress
          principalAmount
          currency {
            symbol
            decimals
            address
          }
          aprBps
          fee
          capacity
          expirationTime
          duration
          status
          offerHash
          signature
          createdDate
          repayment
          hidden
          maxSeniorRepayment
          lenderRefinanceDisabled
          validators {
            arguments
            validator
          }
          ... on SingleNFTOffer {
            nft {
              id
              tokenId
              collection {
                id
                slug
                contractData {
                  contractAddress
                }
              }
            }
          }
          ... on CollectionOffer {
            collection {
              id
              slug
              contractData {
                contractAddress
              }
            }
          }
          ... on SetOffer {
            collection {
              id
              slug
              contractData {
                contractAddress
              }
            }
          }
          ... on TraitOffer {
            collection {
              id
              slug
              contractData {
                contractAddress
              }
            }
            traits {
              id
              type
              value
            }
          }
        }
      }
    }
  }
`;
export const BuyWithLoanListingDocument = gql`
  query buyWithLoanListing($orderId: Int64!, $buyer: Address!) {
    listOrdersV2(idsInt64: [$orderId], first: 1, side: ASK, taker: $buyer) {
      edges {
        node {
          __typename
          id
          price
          currencyAddress
          expiration
          status
          isAsk
          maker
          taker
          marketPlace
          marketPlaceAddress
          platformFees(operation: BUY_NOW_PAY_LATER) {
            bps
            beneficiary
          }
          ... on SingleNFTOrder {
            evmOrder(integerStrings: true)
            signature
            nft {
              tokenId
              collection {
                contractData {
                  contractAddress
                  blockchain
                }
              }
            }
          }
          ... on SellAndRepayOrder {
            repaymentCalldata
            loan {
              address
              loanId
              status
              principalAddress
              startTime
              duration
            }
            nft {
              tokenId
              collection {
                contractData {
                  contractAddress
                  blockchain
                }
              }
            }
          }
        }
      }
    }
  }
`;
export const GetBidWithLoanFillDocument = gql`
  query getBidWithLoanFill($orderId: Int64!) {
    result: getBidWithLoanFill(orderId: $orderId) {
      seaportAddress
      validateCalldata
      purchaseBundlerAddress
      emitCalldata
    }
  }
`;
export const GetCancelOrdersCalldataDocument = gql`
  query getCancelOrdersCalldata($maker: Address!, $orderIds: [Int64!]!) {
    cancelOrdersCalldata: getCancelOrdersCalldata(maker: $maker, orderIds: $orderIds) {
      calldata
      marketPlaceAddress
    }
  }
`;
export const GetSaleCalldataDocument = gql`
  query getSaleCalldata(
    $orderId: Int64!
    $nftId: Int!
    $taker: Address!
    $useFeeFreeTicket: Boolean = false
  ) {
    saleCalldata: getOrderSaleCalldata(
      orderIdInt64: $orderId
      nftId: $nftId
      taker: $taker
      useFeeFreeTicket: $useFeeFreeTicket
    )
  }
`;
export const ListBidsWithLoanDocument = gql`
  query listBidsWithLoan($nftId: Int!) {
    result: listBidsWithLoan(nftId: $nftId) {
      id
      status
      price
      netAmount
      fees
      currencyAddress
      expiration
      maker
      taker
      downPayment
      loanDuration
      fillServed
    }
  }
`;
export const ListOpenSeaListingResultsDocument = gql`
  query listOpenSeaListingResults($orderIds: [Int64!], $ids: [Int64!]) {
    result: listOpenSeaListingResults(orderIds: $orderIds, ids: $ids) {
      id
      contractAddress
      tokenId
      orderHash
      error
      failureReason
      status
    }
  }
`;
export const ListOrdersDocument = gql`
  query listOrders(
    $side: OrderSide
    $collectionIds: [Int!]
    $slugs: [String!]
    $traitIds: [Int!]
    $nfts: [OrderForNft!]
    $maker: [Address!]
    $excludeMaker: [Address!]
    $currencyAddresses: [Address!]
    $statuses: [OrderStatusType!]
    $matchMode: OrderMatchMode! = ALL
    $orderTypes: [CollectionOrderType!]
    $sortBy: [OrderSortInput!]
    $first: Int = 20
    $after: String
  ) {
    result: listOrdersV2(
      side: $side
      collectionIds: $collectionIds
      slugs: $slugs
      traitIds: $traitIds
      nfts: $nfts
      maker: $maker
      excludeMaker: $excludeMaker
      currencyAddresses: $currencyAddresses
      statuses: $statuses
      matchMode: $matchMode
      orderTypes: $orderTypes
      sortBy: $sortBy
      first: $first
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNextPage
      }
      edges {
        node {
          ...MarketOrderInfo
        }
      }
    }
  }
  ${MarketOrderInfoFragmentDoc}
`;
export const PreviewItemLoanOfferCompetitionDocument = gql`
  query previewItemLoanOfferCompetition(
    $offerInput: SingleNFTOfferInput!
    $replacementIds: [String!]
  ) {
    preview: previewItemLoanOfferCompetition(
      offerInput: $offerInput
      replacementIds: $replacementIds
    ) {
      complete
      qualifies
      reason
      replacementIds
      references {
        optionId
        sourceIds
        requiredNetPrincipal
        maximumEaprNumerator
        maximumEaprDenominator
      }
    }
  }
`;
export const PreviewRenegotiationCompetitionDocument = gql`
  query previewRenegotiationCompetition(
    $renegotiationInput: RenegotiationOfferInput!
    $replacementIds: [String!]
  ) {
    preview: previewRenegotiationCompetition(
      renegotiationInput: $renegotiationInput
      replacementIds: $replacementIds
    ) {
      complete
      qualifies
      reason
      replacementIds
      references {
        optionId
        sourceIds
        requiredNetPrincipal
        maximumEaprNumerator
        maximumEaprDenominator
      }
    }
  }
`;
export const ActivityListingsDocument = gql`
  subscription activityListings(
    $marketplaces: [MarketPlaceType!]
    $collections: [Int!]
    $slugs: [String!]
    $blockchains: [BlockchainEnum!]
    $artists: [Int!]
  ) {
    activityUpdates(
      eventTypes: [SALE_LISTING]
      marketplaces: $marketplaces
      collections: $collections
      slugs: $slugs
      blockchains: $blockchains
      artists: $artists
    ) {
      event {
        __typename
        ... on Order {
          id
          createdDate
          expiration
          price
          currency {
            address
            symbol
            decimals
          }
          maker
          marketPlace
        }
        ... on SingleNFTOrder {
          nft {
            ...StreamNftInfo
          }
        }
        ... on SellAndRepayOrder {
          nft {
            ...StreamNftInfo
          }
        }
      }
    }
  }
  ${StreamNftInfoFragmentDoc}
`;
export const ActivityOffersDocument = gql`
  subscription activityOffers($collections: [Int!], $slugs: [String!]) {
    activityUpdates(
      eventTypes: [BUY_OFFER, COLLECTION_BUY_OFFER]
      marketplaces: [NATIVE]
      collections: $collections
      slugs: $slugs
    ) {
      event {
        __typename
        ... on Order {
          id
          maker
          price
          currencyAddress
          expiration
          maxExecutions
        }
        ... on SingleNFTOrder {
          nftId
        }
        ... on CollectionOrder {
          collectionId
        }
        ... on TraitOrder {
          collectionId
          traitId
        }
        ... on MultipleTraitOrder {
          collectionId
          traits {
            id
          }
        }
      }
    }
  }
`;
export const ActivitySalesDocument = gql`
  subscription activitySales(
    $marketplaces: [MarketPlaceType!]
    $collections: [Int!]
    $slugs: [String!]
    $blockchains: [BlockchainEnum!]
    $artists: [Int!]
  ) {
    activityUpdates(
      eventTypes: [SALE]
      marketplaces: $marketplaces
      collections: $collections
      slugs: $slugs
      blockchains: $blockchains
      artists: $artists
    ) {
      event {
        __typename
        ... on Sale {
          id
          timestamp
          txHash
          price
          currencyAddress
          usdcPriceAtTimestamp
          sender
          receiver
          marketPlace
          nft {
            ...StreamNftInfo
          }
        }
      }
    }
  }
  ${StreamNftInfoFragmentDoc}
`;
export const NativeOrderUpdatesDocument = gql`
  subscription nativeOrderUpdates(
    $collections: [Int!]
    $slugs: [String!]
    $change: NativeOrderChange!
  ) {
    nativeOrderUpdates(collections: $collections, slugs: $slugs, change: $change) {
      orderId
      originalId
      orderType
      isAsk
      change
      collectionId
      slug
      blockchain
      contractAddress
      tokenId
      price
      endPrice
      netAmount
      fees
      currencyAddress
      maker
      startTime
      expiration
      executions
      maxExecutions
      marketPlaceAddress
      signature
      evmOrder(integerStrings: true)
    }
  }
`;
export type Requester<C = {}, E = unknown> = <R, V>(
  doc: DocumentNode,
  vars?: V,
  options?: C,
) => Promise<R> | AsyncIterable<R>;
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    listNft(variables: ListNftMutationVariables, options?: C): Promise<ListNftMutation> {
      return requester<ListNftMutation, ListNftMutationVariables>(
        ListNftDocument,
        variables,
        options,
      ) as Promise<ListNftMutation>;
    },
    unlistNft(variables: UnlistNftMutationVariables, options?: C): Promise<UnlistNftMutation> {
      return requester<UnlistNftMutation, UnlistNftMutationVariables>(
        UnlistNftDocument,
        variables,
        options,
      ) as Promise<UnlistNftMutation>;
    },
    generateCollectionOfferHash(
      variables: GenerateCollectionOfferHashMutationVariables,
      options?: C,
    ): Promise<GenerateCollectionOfferHashMutation> {
      return requester<
        GenerateCollectionOfferHashMutation,
        GenerateCollectionOfferHashMutationVariables
      >(
        GenerateCollectionOfferHashDocument,
        variables,
        options,
      ) as Promise<GenerateCollectionOfferHashMutation>;
    },
    saveCollectionOffer(
      variables: SaveCollectionOfferMutationVariables,
      options?: C,
    ): Promise<SaveCollectionOfferMutation> {
      return requester<SaveCollectionOfferMutation, SaveCollectionOfferMutationVariables>(
        SaveCollectionOfferDocument,
        variables,
        options,
      ) as Promise<SaveCollectionOfferMutation>;
    },
    hideOffer(variables: HideOfferMutationVariables, options?: C): Promise<HideOfferMutation> {
      return requester<HideOfferMutation, HideOfferMutationVariables>(
        HideOfferDocument,
        variables,
        options,
      ) as Promise<HideOfferMutation>;
    },
    hideOffers(variables: HideOffersMutationVariables, options?: C): Promise<HideOffersMutation> {
      return requester<HideOffersMutation, HideOffersMutationVariables>(
        HideOffersDocument,
        variables,
        options,
      ) as Promise<HideOffersMutation>;
    },
    generateSingleNftOfferHash(
      variables: GenerateSingleNftOfferHashMutationVariables,
      options?: C,
    ): Promise<GenerateSingleNftOfferHashMutation> {
      return requester<
        GenerateSingleNftOfferHashMutation,
        GenerateSingleNftOfferHashMutationVariables
      >(
        GenerateSingleNftOfferHashDocument,
        variables,
        options,
      ) as Promise<GenerateSingleNftOfferHashMutation>;
    },
    saveSingleNftOffer(
      variables: SaveSingleNftOfferMutationVariables,
      options?: C,
    ): Promise<SaveSingleNftOfferMutation> {
      return requester<SaveSingleNftOfferMutation, SaveSingleNftOfferMutationVariables>(
        SaveSingleNftOfferDocument,
        variables,
        options,
      ) as Promise<SaveSingleNftOfferMutation>;
    },
    generateTraitOfferHash(
      variables: GenerateTraitOfferHashMutationVariables,
      options?: C,
    ): Promise<GenerateTraitOfferHashMutation> {
      return requester<GenerateTraitOfferHashMutation, GenerateTraitOfferHashMutationVariables>(
        GenerateTraitOfferHashDocument,
        variables,
        options,
      ) as Promise<GenerateTraitOfferHashMutation>;
    },
    saveTraitOffer(
      variables: SaveTraitOfferMutationVariables,
      options?: C,
    ): Promise<SaveTraitOfferMutation> {
      return requester<SaveTraitOfferMutation, SaveTraitOfferMutationVariables>(
        SaveTraitOfferDocument,
        variables,
        options,
      ) as Promise<SaveTraitOfferMutation>;
    },
    unhideOffer(
      variables: UnhideOfferMutationVariables,
      options?: C,
    ): Promise<UnhideOfferMutation> {
      return requester<UnhideOfferMutation, UnhideOfferMutationVariables>(
        UnhideOfferDocument,
        variables,
        options,
      ) as Promise<UnhideOfferMutation>;
    },
    cancelTradeOrders(
      variables: CancelTradeOrdersMutationVariables,
      options?: C,
    ): Promise<CancelTradeOrdersMutation> {
      return requester<CancelTradeOrdersMutation, CancelTradeOrdersMutationVariables>(
        CancelTradeOrdersDocument,
        variables,
        options,
      ) as Promise<CancelTradeOrdersMutation>;
    },
    hideOrder(variables: HideOrderMutationVariables, options?: C): Promise<HideOrderMutation> {
      return requester<HideOrderMutation, HideOrderMutationVariables>(
        HideOrderDocument,
        variables,
        options,
      ) as Promise<HideOrderMutation>;
    },
    publishBidWithLoanOrder(
      variables: PublishBidWithLoanOrderMutationVariables,
      options?: C,
    ): Promise<PublishBidWithLoanOrderMutation> {
      return requester<PublishBidWithLoanOrderMutation, PublishBidWithLoanOrderMutationVariables>(
        PublishBidWithLoanOrderDocument,
        variables,
        options,
      ) as Promise<PublishBidWithLoanOrderMutation>;
    },
    publishBulkOrders(
      variables: PublishBulkOrdersMutationVariables,
      options?: C,
    ): Promise<PublishBulkOrdersMutation> {
      return requester<PublishBulkOrdersMutation, PublishBulkOrdersMutationVariables>(
        PublishBulkOrdersDocument,
        variables,
        options,
      ) as Promise<PublishBulkOrdersMutation>;
    },
    publishBuyNowPayLaterOrder(
      variables: PublishBuyNowPayLaterOrderMutationVariables,
      options?: C,
    ): Promise<PublishBuyNowPayLaterOrderMutation> {
      return requester<
        PublishBuyNowPayLaterOrderMutation,
        PublishBuyNowPayLaterOrderMutationVariables
      >(
        PublishBuyNowPayLaterOrderDocument,
        variables,
        options,
      ) as Promise<PublishBuyNowPayLaterOrderMutation>;
    },
    publishDeal(
      variables: PublishDealMutationVariables,
      options?: C,
    ): Promise<PublishDealMutation> {
      return requester<PublishDealMutation, PublishDealMutationVariables>(
        PublishDealDocument,
        variables,
        options,
      ) as Promise<PublishDealMutation>;
    },
    publishOrderForCollection(
      variables: PublishOrderForCollectionMutationVariables,
      options?: C,
    ): Promise<PublishOrderForCollectionMutation> {
      return requester<
        PublishOrderForCollectionMutation,
        PublishOrderForCollectionMutationVariables
      >(
        PublishOrderForCollectionDocument,
        variables,
        options,
      ) as Promise<PublishOrderForCollectionMutation>;
    },
    publishOrderForNft(
      variables: PublishOrderForNftMutationVariables,
      options?: C,
    ): Promise<PublishOrderForNftMutation> {
      return requester<PublishOrderForNftMutation, PublishOrderForNftMutationVariables>(
        PublishOrderForNftDocument,
        variables,
        options,
      ) as Promise<PublishOrderForNftMutation>;
    },
    publishOrderForNftSet(
      variables: PublishOrderForNftSetMutationVariables,
      options?: C,
    ): Promise<PublishOrderForNftSetMutation> {
      return requester<PublishOrderForNftSetMutation, PublishOrderForNftSetMutationVariables>(
        PublishOrderForNftSetDocument,
        variables,
        options,
      ) as Promise<PublishOrderForNftSetMutation>;
    },
    publishOrderForTrait(
      variables: PublishOrderForTraitMutationVariables,
      options?: C,
    ): Promise<PublishOrderForTraitMutation> {
      return requester<PublishOrderForTraitMutation, PublishOrderForTraitMutationVariables>(
        PublishOrderForTraitDocument,
        variables,
        options,
      ) as Promise<PublishOrderForTraitMutation>;
    },
    publishSellAndRepayOrder(
      variables: PublishSellAndRepayOrderMutationVariables,
      options?: C,
    ): Promise<PublishSellAndRepayOrderMutation> {
      return requester<PublishSellAndRepayOrderMutation, PublishSellAndRepayOrderMutationVariables>(
        PublishSellAndRepayOrderDocument,
        variables,
        options,
      ) as Promise<PublishSellAndRepayOrderMutation>;
    },
    relistOpenSeaListings(
      variables: RelistOpenSeaListingsMutationVariables,
      options?: C,
    ): Promise<RelistOpenSeaListingsMutation> {
      return requester<RelistOpenSeaListingsMutation, RelistOpenSeaListingsMutationVariables>(
        RelistOpenSeaListingsDocument,
        variables,
        options,
      ) as Promise<RelistOpenSeaListingsMutation>;
    },
    showOrder(variables: ShowOrderMutationVariables, options?: C): Promise<ShowOrderMutation> {
      return requester<ShowOrderMutation, ShowOrderMutationVariables>(
        ShowOrderDocument,
        variables,
        options,
      ) as Promise<ShowOrderMutation>;
    },
    generateRenegotiationOfferHash(
      variables: GenerateRenegotiationOfferHashMutationVariables,
      options?: C,
    ): Promise<GenerateRenegotiationOfferHashMutation> {
      return requester<
        GenerateRenegotiationOfferHashMutation,
        GenerateRenegotiationOfferHashMutationVariables
      >(
        GenerateRenegotiationOfferHashDocument,
        variables,
        options,
      ) as Promise<GenerateRenegotiationOfferHashMutation>;
    },
    hideRenegotiationOffer(
      variables: HideRenegotiationOfferMutationVariables,
      options?: C,
    ): Promise<HideRenegotiationOfferMutation> {
      return requester<HideRenegotiationOfferMutation, HideRenegotiationOfferMutationVariables>(
        HideRenegotiationOfferDocument,
        variables,
        options,
      ) as Promise<HideRenegotiationOfferMutation>;
    },
    saveRenegotiationOffer(
      variables: SaveRenegotiationOfferMutationVariables,
      options?: C,
    ): Promise<SaveRenegotiationOfferMutation> {
      return requester<SaveRenegotiationOfferMutation, SaveRenegotiationOfferMutationVariables>(
        SaveRenegotiationOfferDocument,
        variables,
        options,
      ) as Promise<SaveRenegotiationOfferMutation>;
    },
    unhideRenegotiationOffer(
      variables: UnhideRenegotiationOfferMutationVariables,
      options?: C,
    ): Promise<UnhideRenegotiationOfferMutation> {
      return requester<UnhideRenegotiationOfferMutation, UnhideRenegotiationOfferMutationVariables>(
        UnhideRenegotiationOfferDocument,
        variables,
        options,
      ) as Promise<UnhideRenegotiationOfferMutation>;
    },
    collections(variables: CollectionsQueryVariables, options?: C): Promise<CollectionsQuery> {
      return requester<CollectionsQuery, CollectionsQueryVariables>(
        CollectionsDocument,
        variables,
        options,
      ) as Promise<CollectionsQuery>;
    },
    collectionByContractAddress(
      variables: CollectionByContractAddressQueryVariables,
      options?: C,
    ): Promise<CollectionByContractAddressQuery> {
      return requester<CollectionByContractAddressQuery, CollectionByContractAddressQueryVariables>(
        CollectionByContractAddressDocument,
        variables,
        options,
      ) as Promise<CollectionByContractAddressQuery>;
    },
    collectionsIdByContractAddress(
      variables: CollectionsIdByContractAddressQueryVariables,
      options?: C,
    ): Promise<CollectionsIdByContractAddressQuery> {
      return requester<
        CollectionsIdByContractAddressQuery,
        CollectionsIdByContractAddressQueryVariables
      >(
        CollectionsIdByContractAddressDocument,
        variables,
        options,
      ) as Promise<CollectionsIdByContractAddressQuery>;
    },
    collectionIdBySlug(
      variables: CollectionIdBySlugQueryVariables,
      options?: C,
    ): Promise<CollectionIdBySlugQuery> {
      return requester<CollectionIdBySlugQuery, CollectionIdBySlugQueryVariables>(
        CollectionIdBySlugDocument,
        variables,
        options,
      ) as Promise<CollectionIdBySlugQuery>;
    },
    collectionMarket(
      variables: CollectionMarketQueryVariables,
      options?: C,
    ): Promise<CollectionMarketQuery> {
      return requester<CollectionMarketQuery, CollectionMarketQueryVariables>(
        CollectionMarketDocument,
        variables,
        options,
      ) as Promise<CollectionMarketQuery>;
    },
    collectionStepsById(
      variables: CollectionStepsByIdQueryVariables,
      options?: C,
    ): Promise<CollectionStepsByIdQuery> {
      return requester<CollectionStepsByIdQuery, CollectionStepsByIdQueryVariables>(
        CollectionStepsByIdDocument,
        variables,
        options,
      ) as Promise<CollectionStepsByIdQuery>;
    },
    listListings(variables?: ListListingsQueryVariables, options?: C): Promise<ListListingsQuery> {
      return requester<ListListingsQuery, ListListingsQueryVariables>(
        ListListingsDocument,
        variables,
        options,
      ) as Promise<ListListingsQuery>;
    },
    listLoans(variables?: ListLoansQueryVariables, options?: C): Promise<ListLoansQuery> {
      return requester<ListLoansQuery, ListLoansQueryVariables>(
        ListLoansDocument,
        variables,
        options,
      ) as Promise<ListLoansQuery>;
    },
    nftFlaggedByContractAddressAndTokenId(
      variables: NftFlaggedByContractAddressAndTokenIdQueryVariables,
      options?: C,
    ): Promise<NftFlaggedByContractAddressAndTokenIdQuery> {
      return requester<
        NftFlaggedByContractAddressAndTokenIdQuery,
        NftFlaggedByContractAddressAndTokenIdQueryVariables
      >(
        NftFlaggedByContractAddressAndTokenIdDocument,
        variables,
        options,
      ) as Promise<NftFlaggedByContractAddressAndTokenIdQuery>;
    },
    nftIdByContractAddressAndTokenId(
      variables: NftIdByContractAddressAndTokenIdQueryVariables,
      options?: C,
    ): Promise<NftIdByContractAddressAndTokenIdQuery> {
      return requester<
        NftIdByContractAddressAndTokenIdQuery,
        NftIdByContractAddressAndTokenIdQueryVariables
      >(
        NftIdByContractAddressAndTokenIdDocument,
        variables,
        options,
      ) as Promise<NftIdByContractAddressAndTokenIdQuery>;
    },
    nftIdBySlugTokenId(
      variables: NftIdBySlugTokenIdQueryVariables,
      options?: C,
    ): Promise<NftIdBySlugTokenIdQuery> {
      return requester<NftIdBySlugTokenIdQuery, NftIdBySlugTokenIdQueryVariables>(
        NftIdBySlugTokenIdDocument,
        variables,
        options,
      ) as Promise<NftIdBySlugTokenIdQuery>;
    },
    ownedNfts(variables: OwnedNftsQueryVariables, options?: C): Promise<OwnedNftsQuery> {
      return requester<OwnedNftsQuery, OwnedNftsQueryVariables>(
        OwnedNftsDocument,
        variables,
        options,
      ) as Promise<OwnedNftsQuery>;
    },
    listOffers(variables: ListOffersQueryVariables, options?: C): Promise<ListOffersQuery> {
      return requester<ListOffersQuery, ListOffersQueryVariables>(
        ListOffersDocument,
        variables,
        options,
      ) as Promise<ListOffersQuery>;
    },
    buyWithLoanListing(
      variables: BuyWithLoanListingQueryVariables,
      options?: C,
    ): Promise<BuyWithLoanListingQuery> {
      return requester<BuyWithLoanListingQuery, BuyWithLoanListingQueryVariables>(
        BuyWithLoanListingDocument,
        variables,
        options,
      ) as Promise<BuyWithLoanListingQuery>;
    },
    getBidWithLoanFill(
      variables: GetBidWithLoanFillQueryVariables,
      options?: C,
    ): Promise<GetBidWithLoanFillQuery> {
      return requester<GetBidWithLoanFillQuery, GetBidWithLoanFillQueryVariables>(
        GetBidWithLoanFillDocument,
        variables,
        options,
      ) as Promise<GetBidWithLoanFillQuery>;
    },
    getCancelOrdersCalldata(
      variables: GetCancelOrdersCalldataQueryVariables,
      options?: C,
    ): Promise<GetCancelOrdersCalldataQuery> {
      return requester<GetCancelOrdersCalldataQuery, GetCancelOrdersCalldataQueryVariables>(
        GetCancelOrdersCalldataDocument,
        variables,
        options,
      ) as Promise<GetCancelOrdersCalldataQuery>;
    },
    getSaleCalldata(
      variables: GetSaleCalldataQueryVariables,
      options?: C,
    ): Promise<GetSaleCalldataQuery> {
      return requester<GetSaleCalldataQuery, GetSaleCalldataQueryVariables>(
        GetSaleCalldataDocument,
        variables,
        options,
      ) as Promise<GetSaleCalldataQuery>;
    },
    listBidsWithLoan(
      variables: ListBidsWithLoanQueryVariables,
      options?: C,
    ): Promise<ListBidsWithLoanQuery> {
      return requester<ListBidsWithLoanQuery, ListBidsWithLoanQueryVariables>(
        ListBidsWithLoanDocument,
        variables,
        options,
      ) as Promise<ListBidsWithLoanQuery>;
    },
    listOpenSeaListingResults(
      variables?: ListOpenSeaListingResultsQueryVariables,
      options?: C,
    ): Promise<ListOpenSeaListingResultsQuery> {
      return requester<ListOpenSeaListingResultsQuery, ListOpenSeaListingResultsQueryVariables>(
        ListOpenSeaListingResultsDocument,
        variables,
        options,
      ) as Promise<ListOpenSeaListingResultsQuery>;
    },
    listOrders(variables?: ListOrdersQueryVariables, options?: C): Promise<ListOrdersQuery> {
      return requester<ListOrdersQuery, ListOrdersQueryVariables>(
        ListOrdersDocument,
        variables,
        options,
      ) as Promise<ListOrdersQuery>;
    },
    previewItemLoanOfferCompetition(
      variables: PreviewItemLoanOfferCompetitionQueryVariables,
      options?: C,
    ): Promise<PreviewItemLoanOfferCompetitionQuery> {
      return requester<
        PreviewItemLoanOfferCompetitionQuery,
        PreviewItemLoanOfferCompetitionQueryVariables
      >(
        PreviewItemLoanOfferCompetitionDocument,
        variables,
        options,
      ) as Promise<PreviewItemLoanOfferCompetitionQuery>;
    },
    previewRenegotiationCompetition(
      variables: PreviewRenegotiationCompetitionQueryVariables,
      options?: C,
    ): Promise<PreviewRenegotiationCompetitionQuery> {
      return requester<
        PreviewRenegotiationCompetitionQuery,
        PreviewRenegotiationCompetitionQueryVariables
      >(
        PreviewRenegotiationCompetitionDocument,
        variables,
        options,
      ) as Promise<PreviewRenegotiationCompetitionQuery>;
    },
    activityListings(
      variables?: ActivityListingsSubscriptionVariables,
      options?: C,
    ): AsyncIterable<ActivityListingsSubscription> {
      return requester<ActivityListingsSubscription, ActivityListingsSubscriptionVariables>(
        ActivityListingsDocument,
        variables,
        options,
      ) as AsyncIterable<ActivityListingsSubscription>;
    },
    activityOffers(
      variables?: ActivityOffersSubscriptionVariables,
      options?: C,
    ): AsyncIterable<ActivityOffersSubscription> {
      return requester<ActivityOffersSubscription, ActivityOffersSubscriptionVariables>(
        ActivityOffersDocument,
        variables,
        options,
      ) as AsyncIterable<ActivityOffersSubscription>;
    },
    activitySales(
      variables?: ActivitySalesSubscriptionVariables,
      options?: C,
    ): AsyncIterable<ActivitySalesSubscription> {
      return requester<ActivitySalesSubscription, ActivitySalesSubscriptionVariables>(
        ActivitySalesDocument,
        variables,
        options,
      ) as AsyncIterable<ActivitySalesSubscription>;
    },
    nativeOrderUpdates(
      variables: NativeOrderUpdatesSubscriptionVariables,
      options?: C,
    ): AsyncIterable<NativeOrderUpdatesSubscription> {
      return requester<NativeOrderUpdatesSubscription, NativeOrderUpdatesSubscriptionVariables>(
        NativeOrderUpdatesDocument,
        variables,
        options,
      ) as AsyncIterable<NativeOrderUpdatesSubscription>;
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
