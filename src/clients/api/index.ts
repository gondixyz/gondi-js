import { ApolloClient, NormalizedCacheObject } from '@apollo/client';
import { Address, getAddress } from 'viem';

import { zeroAddress } from '@/blockchain';
import { apolloClient } from '@/clients/api/client';
import { getSdkApollo } from '@/clients/api/sdk';
import { Wallet } from '@/clients/contracts';
import {
  BidWithLoanOrderInput,
  BnplOrderInput,
  BulkNftOrdersInput,
  CollectionOrderInput,
  CollectionSignedOfferInput,
  DealInput,
  ListListingsQueryVariables,
  ListLoansQueryVariables,
  ListOffersQueryVariables,
  ListOpenSeaListingResultsQueryVariables,
  ListOrdersQueryVariables,
  ListTradeInAsksQueryVariables,
  ListTradeInMatchesQueryVariables,
  ListTradeInRequestsQueryVariables,
  LoanOfferPublicationInput,
  NftOrderInput,
  NftSetOrderInput,
  PreviewItemLoanOfferCompetitionQuery,
  RelistOpenSeaListingsInput,
  RenegotiationOfferInput,
  SingleNftOfferInput,
  SingleNftOrderInput,
  SingleNftSignedOfferInput,
  TradeInAskInput,
  TradeInAskReachQueryVariables,
  TradeInRequestInput,
  TradeInTargetInput,
  TraitOrderInput,
  TraitSignedOfferInput,
} from '@/generated/graphql';
import { OnStepChange } from '@/gondi';
import { RenegotiationOffer } from '@/model';
import { isDefined } from '@/utils/types';

export type Props = {
  apiClient?: ApolloClient<NormalizedCacheObject>;
  /**
   * A GONDI API key, sent on every request so they count against the key's own rate limit
   * instead of the caller's IP. Ignored when `apiClient` is given.
   */
  apiKey?: string;
  wallet: Wallet;
  onStepChange?: OnStepChange;
};

/** A bid or listing `publishOrder` accepts: one NFT, a collection, some traits or a set of NFTs. */
export type OrderInput =
  | SingleNftOrderInput
  | CollectionOrderInput
  | TraitOrderInput
  | NftSetOrderInput;

type PageInfo = { endCursor?: string | null; hasNextPage: boolean };

const mapPageInfo = ({ endCursor, hasNextPage }: PageInfo) =>
  hasNextPage
    ? // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      { hasNextPage, cursor: endCursor! }
    : { hasNextPage, cursor: null };

/**
 * Returns a competition preview only when it qualifies, so a quote that cannot
 * be published never reaches the wallet for a signature.
 *
 * @throws Error with the preview's `reason`, or `INSUFFICIENT_IMPROVEMENT`
 * when it gives none, if the preview is incomplete or does not qualify.
 */
const qualifyingPreview = (preview: PreviewItemLoanOfferCompetitionQuery['preview']) => {
  if (!preview.complete || !preview.qualifies)
    throw new Error(preview.reason ?? 'INSUFFICIENT_IMPROVEMENT');
  return preview;
};

export class Api {
  api: ReturnType<typeof getSdkApollo>;
  getSaleCalldata;
  generateSingleNftOfferHash;
  generateCollectionOfferHash;
  generateTraitOfferHash;
  generateRenegotiationOfferHash;
  nftIdBySlugTokenId;
  nftIdByContractAddressAndTokenId;
  nftFlaggedByContractAddressAndTokenId;
  collections;
  collectionIdBySlug;
  collectionsIdByContractAddress;
  collectionByContractAddress;
  listNft;
  unlistNft;
  ownedNfts;
  hideOffer;
  hideOffers;
  hideRenegotiationOffer;
  unhideOffer;
  unhideRenegotiationOffer;
  hideOrder;
  showOrder;
  cancelTradeOrders;
  getCancelOrdersCalldata;
  collectionStepsById;
  getTradeInSaleCalldata;
  getTradeInCancelCalldata;

  constructor({ apiClient, apiKey, wallet, onStepChange }: Props) {
    const gqlClient = apiClient ?? apolloClient(wallet, apiKey);
    this.api = getSdkApollo(gqlClient, onStepChange);

    this.getSaleCalldata = this.api.getSaleCalldata;
    this.generateSingleNftOfferHash = this.api.generateSingleNftOfferHash;
    this.generateCollectionOfferHash = this.api.generateCollectionOfferHash;
    this.generateTraitOfferHash = this.api.generateTraitOfferHash;
    this.generateRenegotiationOfferHash = this.api.generateRenegotiationOfferHash;
    this.nftIdBySlugTokenId = this.api.nftIdBySlugTokenId;
    this.nftIdByContractAddressAndTokenId = this.api.nftIdByContractAddressAndTokenId;
    this.nftFlaggedByContractAddressAndTokenId = this.api.nftFlaggedByContractAddressAndTokenId;
    this.collectionIdBySlug = this.api.collectionIdBySlug;
    this.collectionsIdByContractAddress = this.api.collectionsIdByContractAddress;
    this.collections = this.api.collections;
    this.collectionByContractAddress = this.api.collectionByContractAddress;
    this.listNft = this.api.listNft;
    this.unlistNft = this.api.unlistNft;
    this.ownedNfts = this.api.ownedNfts;
    this.hideOffer = this.api.hideOffer;
    this.hideOffers = this.api.hideOffers;
    this.hideRenegotiationOffer = this.api.hideRenegotiationOffer;
    this.unhideOffer = this.api.unhideOffer;
    this.unhideRenegotiationOffer = this.api.unhideRenegotiationOffer;
    this.hideOrder = this.api.hideOrder;
    this.showOrder = this.api.showOrder;
    this.cancelTradeOrders = this.api.cancelTradeOrders;
    this.getCancelOrdersCalldata = this.api.getCancelOrdersCalldata;
    this.collectionStepsById = this.api.collectionStepsById;
    this.getTradeInSaleCalldata = this.api.getTradeInSaleCalldata;
    this.getTradeInCancelCalldata = this.api.getTradeInCancelCalldata;
  }

  /** Check competition before asking the wallet to sign; saving rechecks atomically. */
  async previewSingleNftPublication(
    offerInput: SingleNftOfferInput,
    publication: LoanOfferPublicationInput,
  ) {
    const { preview } = await this.api.previewItemLoanOfferCompetition({
      offerInput,
      replacementIds: publication.replacementIds,
    });
    return qualifyingPreview(preview);
  }

  async previewRenegotiationPublication(
    renegotiationInput: RenegotiationOfferInput,
    publication: LoanOfferPublicationInput,
  ) {
    const { preview } = await this.api.previewRenegotiationCompetition({
      renegotiationInput,
      replacementIds: publication.replacementIds,
    });
    return qualifyingPreview(preview);
  }

  async saveSingleNftOffer(
    offerInput: SingleNftSignedOfferInput,
    publication?: LoanOfferPublicationInput,
  ) {
    const offer = {
      ...offerInput,
      borrowerAddress: offerInput.borrowerAddress || zeroAddress,
    };
    const response = await this.api.saveSingleNftOffer({ offer, publication });
    const nftCollateralAddress =
      response.offer.nft.collection?.contractData?.contractAddress || zeroAddress;
    return {
      id: response.offer.id,
      nftCollateralAddress,
      nftCollateralTokenId: response.offer.nft.tokenId,
      ...offerInput,
    };
  }

  async publishOrder(orderInput: OrderInput) {
    if ('traitIds' in orderInput) {
      const response = await this.api.publishOrderForTrait({ orderInput });
      return response.result;
    }
    if ('tokenId' in orderInput) {
      const response = await this.api.publishOrderForNft({ orderInput });
      return response.result;
    }
    if ('nftIds' in orderInput || 'condition' in orderInput) {
      const response = await this.api.publishOrderForNftSet({ orderInput });
      return response.result;
    }
    if ('collectionId' in orderInput) {
      const response = await this.api.publishOrderForCollection({ orderInput });
      return response.result;
    }
    throw new Error('Invalid order input');
  }

  async publishDeal(dealInput: DealInput) {
    const response = await this.api.publishDeal({ dealInput });
    return response.result;
  }

  async publishTradeInRequest(input: TradeInRequestInput) {
    const response = await this.api.publishTradeInRequest({ input });
    return response.result;
  }

  async publishTradeInAsk(input: TradeInAskInput) {
    const response = await this.api.publishTradeInAsk({ input });
    return response.result;
  }

  /** Whether the API cancelled the trade off-chain; it throws rather than answer `false`. */
  async cancelTradeIn(id: string) {
    const { cancelled } = await this.api.cancelTradeIn({ id });
    return cancelled;
  }

  async tradeInReach(input: TradeInTargetInput) {
    const response = await this.api.tradeInReach({ input });
    return response.reach;
  }

  async tradeInAskReach(variables: TradeInAskReachQueryVariables) {
    const response = await this.api.tradeInAskReach(variables);
    return response.reach;
  }

  async listTradeInRequests(variables: ListTradeInRequestsQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listTradeInRequests(variables);
    return {
      ...mapPageInfo(pageInfo),
      tradeInRequests: edges.map((edge) => edge.node),
    };
  }

  async listTradeInAsks(variables: ListTradeInAsksQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listTradeInAsks(variables);
    return {
      ...mapPageInfo(pageInfo),
      tradeInAsks: edges.map((edge) => edge.node),
    };
  }

  async listTradeInMatches(variables: ListTradeInMatchesQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listTradeInMatches(variables);
    return {
      ...mapPageInfo(pageInfo),
      tradeInMatches: edges.map((edge) => edge.node),
    };
  }

  async publishSellAndRepayOrder(orderInput: NftOrderInput) {
    orderInput.orderToFillInt64 = orderInput.orderToFillInt64 ?? orderInput.orderToFill;
    orderInput.replaceOrderIdInt64 = orderInput.replaceOrderIdInt64 ?? orderInput.replaceOrderId;
    orderInput.orderToFill = undefined;
    orderInput.replaceOrderId = undefined;
    const response = await this.api.publishSellAndRepayOrder({ orderInput });
    return response.result;
  }

  async publishBuyNowPayLaterOrder(orderInput: BnplOrderInput) {
    const response = await this.api.publishBuyNowPayLaterOrder({ orderInput });
    return response.result;
  }

  async publishBidWithLoanOrder(orderInput: BidWithLoanOrderInput) {
    const response = await this.api.publishBidWithLoanOrder({ orderInput });
    return response.result;
  }

  async getBidWithLoanFill(orderId: number) {
    const response = await this.api.getBidWithLoanFill({ orderId });
    return response.result;
  }

  async listBidsWithLoan(nftId: number) {
    const response = await this.api.listBidsWithLoan({ nftId });
    return response.result;
  }

  async publishBulkOrders(bulkInput: BulkNftOrdersInput) {
    const response = await this.api.publishBulkOrders({ bulkInput });
    return response.result;
  }

  async relistOpenSeaListings(relistInput: RelistOpenSeaListingsInput) {
    const response = await this.api.relistOpenSeaListings({ relistInput });
    return response.result;
  }

  async listOpenSeaListingResults(variables: ListOpenSeaListingResultsQueryVariables) {
    const response = await this.api.listOpenSeaListingResults(variables);
    return response.result;
  }

  async saveCollectionOffer(
    offerInput: CollectionSignedOfferInput,
    publication?: LoanOfferPublicationInput,
  ) {
    const offer = {
      ...offerInput,
      borrowerAddress: offerInput.borrowerAddress || zeroAddress,
    };
    const response = await this.api.saveCollectionOffer({ offer, publication });
    const nftCollateralAddress =
      response.offer.collection?.contractData?.contractAddress || zeroAddress;
    return {
      id: response.offer.id,
      nftCollateralAddress,
      nftCollateralTokenId: 0n,
      ...offerInput,
    };
  }

  async saveTraitOffer(offerInput: TraitSignedOfferInput) {
    const offer = {
      ...offerInput,
      borrowerAddress: offerInput.borrowerAddress || zeroAddress,
    };
    const response = await this.api.saveTraitOffer({ offer });
    const nftCollateralAddress =
      response.offer.collection?.contractData?.contractAddress || zeroAddress;
    return {
      id: response.offer.id,
      nftCollateralAddress,
      nftCollateralTokenId: 0n,
      ...offerInput,
    };
  }

  async saveRefinanceOffer(
    renegotiation: RenegotiationOffer,
    fallbackOffer?: SingleNftSignedOfferInput,
    publication?: LoanOfferPublicationInput,
  ) {
    const response = await this.api.saveRenegotiationOffer({
      renegotiation,
      fallbackOffer,
      publication,
    });
    return { ...renegotiation, id: response.renegotiation.id };
  }

  async listOffers(props: ListOffersQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listOffers(props);
    const offers = edges
      .map((edge) => {
        const { __typename, ...node } = edge.node;
        const nftCollateralAddress =
          'collection' in node
            ? node.collection.contractData?.contractAddress
            : node.nft.collection?.contractData?.contractAddress;
        const nftCollateralTokenId = 'collection' in node ? 0n : node.nft.tokenId;
        if (!isDefined(nftCollateralAddress)) return undefined;
        return {
          ...node,
          type: __typename,
          lender: node.lenderAddress,
          borrower: node.borrowerAddress,
          signer: node.signerAddress,
          offerValidators: node.validators,
          nftCollateralAddress,
          nftCollateralTokenId,
        };
      })
      .filter(isDefined);
    return {
      ...mapPageInfo(pageInfo),
      offers,
    };
  }

  async listLoans(props: ListLoansQueryVariables) {
    const {
      loans: { edges, pageInfo },
    } = await this.api.listLoans(props);
    const loans = edges.map((edge) => {
      const { __typename, ...node } = edge.node;
      return {
        ...node,
        type: __typename,
        contractAddress: node.address,
        nftCollateralTokenId: node.nft.tokenId,
        nftCollateralAddress: node.nft.collection?.contractData?.contractAddress,
        borrower: node.borrowerAddress,
        startTime: BigInt(Math.floor(node.startTime.getTime() / 1_000)),
        contractStartTime: BigInt(Math.floor(node.contractStartTime.getTime() / 1_000)),
        source: node.sources.map((source) => ({
          ...source,
          lender: getAddress(source.lenderAddress),
          loanId: BigInt(source.loanId),
          startTime: BigInt(Math.floor(source.startTime.getTime() / 1_000)),
          floor: source.seniorPrincipalAmount ?? 0n,
        })),
      };
    });
    return {
      ...mapPageInfo(pageInfo),
      loans,
    };
  }

  async listListings(props: ListListingsQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listListings(props);
    const listings = edges.map((edge) => edge.node);
    return {
      ...mapPageInfo(pageInfo),
      listings,
    };
  }

  async listOrders(props: ListOrdersQueryVariables) {
    const {
      result: { edges, pageInfo },
    } = await this.api.listOrders(props);
    return {
      ...mapPageInfo(pageInfo),
      orders: edges.map((edge) => edge.node),
    };
  }

  /** The collection's market, or `null` when no collection has that slug. */
  async collectionMarket(props: { slug: string; currencyAddresses?: Address[] }) {
    const { collection } = await this.api.collectionMarket(props);
    return collection ?? null;
  }

  async getWrapperAddress(collection: {
    contractData: { contractAddress: `0x${string}` };
    wrapperCollections?: { contractData: { contractAddress: `0x${string}` } }[];
  }) {
    if (collection.wrapperCollections)
      return collection.wrapperCollections[0]?.contractData?.contractAddress;
    const { collection: collections } = await this.api.collectionByContractAddress({
      contractAddress: collection.contractData.contractAddress,
    });
    const wrapperAddress = collections[0]?.wrapperCollections[0]?.contractData?.contractAddress;
    if (!wrapperAddress) throw Error('Collection has no associated wrappers');
    return wrapperAddress;
  }
}
