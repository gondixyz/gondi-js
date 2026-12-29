import { OperationVariables } from '@apollo/client/core/index.js';
import { Maybe } from 'graphql/jsutils/Maybe';
import {
  Account,
  Address,
  createPublicClient,
  createTransport,
  decodeFunctionData,
  erc20Abi,
  formatUnits,
  Hash,
  Hex,
  keccak256,
  parseEventLogs,
  TransactionReceipt,
  TypedDataDefinition,
} from 'viem';

import { addStepCallback } from '@/addStepCallback';
import {
  Auction,
  AuctionV8,
  BORROWER_SIGNATURE_LIFETIME,
  ExecutionDataV7,
  isNativeCurrency,
  zeroAddress,
  zeroHash,
  zeroHex,
} from '@/blockchain';
import { Api, OrderInput, Props as ApiProps } from '@/clients/api';
import { buildSiweMessage } from '@/clients/api/siwe';
import { Contracts, GondiPublicClient, Wallet } from '@/clients/contracts';
import { AllV8 } from '@/clients/contracts/AllV8';
import {
  CrossCurrencyRenegotiation,
  CrossCurrencyRenegotiationInput,
  CrossCurrencyRenegotiationQuote,
} from '@/clients/contracts/CrossCurrencyRenegotiation';
import { MslV6 } from '@/clients/contracts/MslV6';
import { PurchaseBundlerV1 } from '@/clients/contracts/PurchaseBundlerV1';
import { PurchaseBundlerV2 } from '@/clients/contracts/PurchaseBundlerV2';
import { getContracts } from '@/deploys';
import { FlaggedNftError, RelistOnOpenSeaError } from '@/errors';
import { seaportABI } from '@/generated/blockchain/seaport';
import { multiSourceLoanAbi } from '@/generated/blockchain/v7';
import {
  BnplOrderInput,
  BulkNftOrdersInput,
  CollectionSignedOfferInput,
  DealInput,
  GenerateCollectionOfferHashMutation,
  LoanOfferPublicationInput,
  MarketplaceEnum,
  NftOrderInput,
  OffersSortField,
  OfferValidatorInput,
  Ordering,
  OrderSortField,
  OrderStatusType,
  OwnedNftsQueryVariables,
  SingleNftOrderInput,
  SingleNftSignedOfferInput,
  TokenStandardType,
  TradeInStatus,
  TradeInTargetInput,
} from '@/generated/graphql';
import * as model from '@/model';
import { NftStandard } from '@/model';
import {
  BidWithLoanAcceptance,
  bidWithLoanAcceptance,
  BidWithLoanInput,
  fillBidWithLoan,
  makeBidWithLoan,
  validateBidWithLoanAsk,
} from '@/utils/bidWithLoan';
import {
  isEmptyCalldata,
  minedTransaction,
  waitForSucceededReceipt,
  withRetriedReceiptWait,
} from '@/utils/blockchain';
import {
  buyWithLoan,
  BuyWithLoanInput,
  BuyWithLoanQuote,
  quoteBuyWithLoan,
} from '@/utils/buyWithLoan';
import {
  assertCreditPurchaseExecution,
  assertCreditPurchaseRoute,
  CreditPurchaseInput,
  CreditPurchaseQuote,
  quoteCreditPurchase,
} from '@/utils/creditPurchase';
import { millisToSeconds } from '@/utils/dates';
import { LoanDelegation } from '@/utils/delegation';
import {
  BPS,
  isLoanVersion,
  loanToMslLoan,
  LoanToMslLoanType,
  renegotiationToMslRenegotiation,
} from '@/utils/loan';
import { max, mulDivUp } from '@/utils/number';
import { assertHideableOrder, isNative, isOpensea } from '@/utils/orders';
import { calculateProratedOriginationFee } from '@/utils/originationFee';
import { areSameAddress } from '@/utils/string';
import {
  fillTradeIn,
  signTradeIn,
  TradeInAskInput,
  TradeInRequestInput,
  withTradeInDefaults,
} from '@/utils/tradeIns';
import { isDefined, OptionalNullable } from '@/utils/types';

/** The most orders `cancelOrders` takes at once: the API's cancel calldata limit. */
const MAX_CANCEL_ORDERS = 100;

/**
 * Tracks the steps one API negotiation has answered: each signature key, and
 * the marketplace data refresh. The API asks for each step once, so a step it
 * asks for again throws instead of prompting the wallet or publishing forever,
 * however many steps a flow has.
 */
const negotiationSteps = () => {
  const answered = new Set<string>();
  return (step: string) => {
    if (answered.has(step)) throw new Error(`The API asked again for ${step}`);
    answered.add(step);
  };
};

/** The signature request key the API repeats once per OpenSea bid of a batch of several. */
const OPEN_SEA_CANCEL_SIGNATURES = 'openSeaCancelSignatures';

/** The error a negotiation throws for a response it has no step for, instead of publishing again. */
const unexpectedNegotiationResponse = (response: { __typename?: string }) =>
  new Error(`Unexpected API response ${response.__typename}`);

/** The members of the API response union `Response` whose `__typename` is one of `Typename`. */
type WithTypename<Response, Typename extends string> = Extract<Response, { __typename?: Typename }>;

/** Whether the API response's `__typename` is one of `typenames`. */
const hasTypename = <Response extends { __typename?: string }, Typename extends string>(
  response: Response,
  typenames: readonly Typename[],
): response is WithTypename<Response, Typename> =>
  typenames.some((typename) => typename === response.__typename);

/** A negotiation response asking the wallet to sign `typedData` into the input field `key`. */
type SignatureRequest<Response> = WithTypename<Response, 'SignatureRequest'> & {
  key: string;
  typedData: object;
};

/** The `__typename` of every order `makeOrder` can publish. */
const PUBLISHED_ORDER_TYPENAMES = [
  'SingleNFTOrder',
  'CollectionOrder',
  'TraitOrder',
  'MultipleTraitOrder',
  'SetBidOrder',
] as const;

/** An offer any NFT of a set, a collection or the NFTs carrying some traits, can borrow against. */
type MakeOfferInput = model.CollectionOfferInput | model.TraitOfferInput;

/** The fields `_makeOffer` fills in before asking the API for the offer to sign. */
type MakeOfferDefaults = {
  lenderAddress: Address;
  signerAddress: Address;
  borrowerAddress: Address;
  requiresLiquidation: boolean;
  lenderRefinanceDisabled: boolean;
  contractAddress: Address;
  offerValidators: OfferValidatorInput[];
};

/** The fields the lender's signature adds to a set offer before it is saved. */
type MakeOfferSignedFields = MakeOfferDefaults & {
  fee: bigint;
  offerHash: Hash;
  offerId: bigint;
  signature: Hex;
};

interface GondiProps {
  wallet: Wallet;
  /**
   * Dedicated public client for read operations: transaction simulations,
   * receipt polling and contract reads. Must be connected to the same chain as
   * `wallet`. When omitted, a public client is derived from the wallet's own
   * transport, so every read goes through the wallet provider's RPC.
   */
  publicClient?: GondiPublicClient;
  apiClient?: ApiProps['apiClient'];
  /**
   * A GONDI API key, sent on every API request so they count against the key's own rate limit
   * instead of the caller's IP. Ignored when `apiClient` is given.
   */
  apiKey?: ApiProps['apiKey'];
  onStepChange?: OnStepChange;
  /**
   * Skips the flagged-NFT lookup `emitLoan`, `emitLoans`, `revokeDelegationsAndEmitLoan`,
   * `refinanceFromOffers`, `efficientRefinanceFromOffers` and
   * `crossCurrencyRenegotiation` run before
   * sending, saving an API call. Only for callers that already keep flagged
   * NFTs out of those flows themselves, such as the GONDI web app.
   */
  skipFlaggedNftCheck?: boolean;
}

/** Fields every transaction step carries, whatever its status. */
type TransactionStepBase = {
  type: 'transaction';
  to: Address;
  functionNameOrSelector: string; // can be a function name or a function selector
  /** Chain the wallet used to submit this transaction. */
  chainId?: number;
};

/** A transaction step; narrowing on `status` tells which hashes it carries. */
type TransactionStep = TransactionStepBase &
  (
    | { status: 'waiting' }
    | {
        status: 'broadcasted';
        /** Hash the wallet broadcast. */
        transactionHash: Hash;
      }
    | {
        status: 'success';
        /** Hash of the mined receipt: a replacement's when the provider reports one. */
        transactionHash: Hash;
        /** Hash the wallet broadcast; equals `transactionHash` unless it was replaced. */
        originalTransactionHash: Hash;
      }
    | {
        /**
         * The wallet refused to send the transaction, or it was sent and then
         * reverted, was cancelled or was replaced by a different call.
         */
        status: 'error';
        /** Hash the wallet broadcast; absent when the wallet never sent it. */
        transactionHash?: Hash;
        /** What the SDK call rejects with. */
        error: unknown;
      }
  );

/** A step that failed; the SDK call rejects with `error` right after reporting it. */
type FailedStep = { status: 'error'; error: unknown };

type Step =
  | ({ type: 'signature'; primaryType: string } & ({ status: 'waiting' | 'success' } | FailedStep))
  | TransactionStep
  | ({
      type: 'api';
      mutationName: string;
      variables?: OperationVariables;
    } & ({ status: 'waiting' | 'success' } | FailedStep));

/**
 * Reports each signature, transaction and API mutation as it moves from
 * `waiting` to `success`, or to `error` when it fails. The SDK awaits every call.
 * An error the callback itself throws is not a failed step: the SDK call
 * rejects with it and no `error` step follows.
 */
// TODO: Add TS types for primaryType, functionNameOrSelector and mutationName
export type OnStepChange = (step: Step) => Promise<void>;

export class Gondi {
  private pendingSingleNftPublications = new Map<string, SingleNftSignedOfferInput>();
  private pendingCollectionPublications = new Map<string, CollectionSignedOfferInput>();

  private pendingRenegotiationPublications = new Map<
    string,
    { offer: Parameters<Api['saveRefinanceOffer']>[0]; fallback?: SingleNftSignedOfferInput }
  >();

  /** Retains bounded signed payloads while their API save is pending. */
  private rememberPublication<Value>(publications: Map<string, Value>, key: string, value: Value) {
    publications.set(key, value);
    if (publications.size > 256) publications.delete(publications.keys().next().value as string);
  }

  /**
   * Returns the signed payload still pending under `key`. Throws once
   * `expirationTime` (seconds, part of the signed terms and so of `key`) has
   * passed, dropping the payload: the same terms signed again would be expired
   * too, and the API saves an expired offer that nobody can accept.
   */
  private pendingPublication<Value>(
    publications: Map<string, Value>,
    key: string | undefined,
    expirationTime: bigint,
  ) {
    if (!key) return undefined;
    if (expirationTime > BigInt(millisToSeconds(Date.now()))) return publications.get(key);
    publications.delete(key);
    throw new Error('Offer expired');
  }

  /** Binds signed terms and contract; excludes unsigned predecessors. */
  private publicationKey(
    offer: object,
    contract: Address,
    publication?: LoanOfferPublicationInput,
  ) {
    return publication
      ? JSON.stringify({ offer, contract }, (_, value) =>
          typeof value === 'bigint' ? value.toString() : value,
        )
      : undefined;
  }

  contracts: Contracts;
  wallet: Wallet;
  account: Account;
  bcClient: GondiPublicClient;
  apiClient: Api;
  skipFlaggedNftCheck: boolean;

  constructor({
    wallet,
    publicClient,
    apiClient,
    apiKey,
    onStepChange,
    skipFlaggedNftCheck = false,
  }: GondiProps) {
    this.wallet = wallet;
    this.skipFlaggedNftCheck = skipFlaggedNftCheck;
    this.account = wallet.account;
    this.bcClient = withRetriedReceiptWait(
      publicClient ??
        createPublicClient({
          chain: wallet.chain,
          transport: () => createTransport(wallet.transport),
        }),
    );
    this.contracts = new Contracts(this.bcClient, wallet);
    this.apiClient = new Api({ wallet, apiClient, apiKey, onStepChange });
  }

  static create(
    props: GondiProps & {
      onStepChange: OnStepChange;
    },
  ) {
    const { wallet, publicClient, onStepChange } = props;
    const walletWithSteps = addStepCallback({
      wallet,
      publicClient,
      onStepChange,
    });
    return new Gondi({ ...props, wallet: walletWithSteps });
  }

  static calculateProratedOriginationFee = calculateProratedOriginationFee;
  static buildSiweMessage = buildSiweMessage;

  /**
   * Signs and saves an item offer.
   * A `lenderRefinanceDisabled` offer signs for MultiSourceLoan v3.2, the only version
   * that signs the flag; any other offer signs for v3.1.
   * @param publication Optional unsigned admission metadata. Previews before signing
   * and throws the backend rejection reason. Identical retries after failed saves
   * reuse the signature; a successful save clears it. Throws `Offer expired` once
   * `expirationTime` has passed, before asking for a signature.
   */
  async makeSingleNftOffer(
    offer: model.SingleNftOfferInput,
    publication?: LoanOfferPublicationInput,
  ) {
    return await this._makeSingleNftOffer(offer, undefined, false, publication);
  }

  /** @internal */
  _makeSingleNftOffer(
    offer: model.SingleNftOfferInput,
    mslContractAddress: Address,
    skipSave: true,
    publication?: LoanOfferPublicationInput,
  ): Promise<SingleNftSignedOfferInput>;

  /** @internal */
  _makeSingleNftOffer(
    offer: model.SingleNftOfferInput,
    mslContractAddress?: Address,
    skipSave?: false,
    publication?: LoanOfferPublicationInput,
  ): ReturnType<Api['saveSingleNftOffer']>;

  /** @internal */
  async _makeSingleNftOffer(
    offer: model.SingleNftOfferInput,
    mslContractAddress?: Address,
    skipSave?: boolean,
    publication?: LoanOfferPublicationInput,
  ) {
    const contract = this.contracts.Msl(mslContractAddress ?? this.offerContractAddress(offer));
    const contractAddress = contract.address;

    const publicationKey = this.publicationKey(offer, contractAddress, publication);
    const pending = this.pendingPublication(
      this.pendingSingleNftPublications,
      publicationKey,
      offer.expirationTime,
    );
    if (pending && !skipSave && publicationKey) {
      const saved = await this.apiClient.saveSingleNftOffer(pending, publication);
      this.pendingSingleNftPublications.delete(publicationKey);
      return saved;
    }

    const offerInput = {
      ...offer,
      lenderAddress: offer.lenderAddress ? offer.lenderAddress : this.account.address,
      signerAddress: this.account.address,
      borrowerAddress: offer.borrowerAddress ?? zeroAddress,
      requiresLiquidation: !!offer.requiresLiquidation,
      lenderRefinanceDisabled: !!offer.lenderRefinanceDisabled,
      contractAddress,
      offerValidators: [], // This is ignored by the API but it was required in the mutation
    };

    if (publication && !skipSave) {
      await this.apiClient.previewSingleNftPublication(offerInput, publication);
    }
    const response = await this.apiClient.generateSingleNftOfferHash({ offerInput });

    const { offerHash, offerId, validators, lenderAddress, signerAddress, borrowerAddress, fee } =
      response.offer;
    const collateralAddress = response.offer.collateralAddress;

    if (!collateralAddress) throw new Error('Invalid nft');

    const structToSign = {
      ...offerInput,
      fee,
      lender: lenderAddress ?? offerInput.lenderAddress,
      signer: signerAddress ?? offerInput.signerAddress,
      borrower: borrowerAddress ?? offerInput.borrowerAddress,
      nftCollateralTokenId: response.offer.nft.tokenId,
      nftCollateralAddress: collateralAddress,
      validators,
      offerId,
    };

    const signature = await contract.signOffer({ structToSign });

    const signedOffer: SingleNftSignedOfferInput = {
      ...offerInput,
      fee,
      offerValidators: validators.map((validator) => ({
        arguments: validator.arguments,
        validator: validator.validator,
      })),
      offerHash: offerHash ?? zeroHash,
      offerId,
      signature,
    };

    if (skipSave) return signedOffer;
    if (publicationKey)
      this.rememberPublication(this.pendingSingleNftPublications, publicationKey, signedOffer);
    const saved = await this.apiClient.saveSingleNftOffer(signedOffer, publication);
    if (publicationKey) this.pendingSingleNftPublications.delete(publicationKey);
    return saved;
  }

  /**
   * Signs and saves a collection offer without an item preview.
   * A `lenderRefinanceDisabled` offer signs for MultiSourceLoan v3.2, the only version
   * that signs the flag; any other offer signs for v3.1.
   * @param publication Optional unsigned admission metadata. Identical retries after
   * failed saves reuse the signature; a successful save clears it. Throws `Offer expired`
   * once `expirationTime` has passed, before asking for a signature.
   * The backend evaluates collection offers independently for each item.
   */
  async makeCollectionOffer(
    offer: model.CollectionOfferInput,
    publication?: LoanOfferPublicationInput,
  ) {
    return await this._makeCollectionOffer(offer, undefined, publication);
  }

  /** @internal */
  async _makeCollectionOffer(
    offer: model.CollectionOfferInput,
    mslContractAddress?: Address,
    publication?: LoanOfferPublicationInput,
  ) {
    const contractAddress = this.contracts.Msl(
      mslContractAddress ?? this.offerContractAddress(offer),
    ).address;

    const publicationKey = this.publicationKey(offer, contractAddress, publication);
    const pending = this.pendingPublication(
      this.pendingCollectionPublications,
      publicationKey,
      offer.expirationTime,
    );
    if (pending && publicationKey) {
      const saved = await this.apiClient.saveCollectionOffer(pending, publication);
      this.pendingCollectionPublications.delete(publicationKey);
      return saved;
    }

    return await this._makeOffer({
      offer,
      mslContractAddress,
      generateOfferHash: (offerInput) => this.apiClient.generateCollectionOfferHash({ offerInput }),
      saveOffer: async (signedOffer) => {
        if (publicationKey)
          this.rememberPublication(this.pendingCollectionPublications, publicationKey, signedOffer);
        const saved = await this.apiClient.saveCollectionOffer(signedOffer, publication);
        if (publicationKey) this.pendingCollectionPublications.delete(publicationKey);
        return saved;
      },
    });
  }

  /**
   * A loan offer any NFT of the collection carrying every one of `offer.traitIds` can borrow against.
   * A `lenderRefinanceDisabled` offer signs for MultiSourceLoan v3.2, the only version
   * that signs the flag; any other offer signs for v3.1.
   */
  async makeTraitOffer(offer: model.TraitOfferInput) {
    return await this._makeTraitOffer(offer);
  }

  /** @internal */
  async _makeTraitOffer(offer: model.TraitOfferInput, mslContractAddress?: Address) {
    return await this._makeOffer({
      offer,
      mslContractAddress,
      generateOfferHash: (offerInput) => this.apiClient.generateTraitOfferHash({ offerInput }),
      saveOffer: (signedOffer) => this.apiClient.saveTraitOffer(signedOffer),
    });
  }

  /**
   * Signs and saves an offer any NFT of a set can borrow against, with
   * `nftCollateralTokenId` 0 in the signed struct. `generateOfferHash` and
   * `saveOffer` are the set type's two API calls; everything else, the struct
   * the contract verifies included, is shared by every set type.
   * @internal
   */
  async _makeOffer<TOffer extends MakeOfferInput, TSaved>({
    offer,
    mslContractAddress,
    generateOfferHash,
    saveOffer,
  }: {
    offer: TOffer;
    mslContractAddress?: Address;
    generateOfferHash: (
      offerInput: TOffer & MakeOfferDefaults,
    ) => Promise<{ offer: Omit<GenerateCollectionOfferHashMutation['offer'], '__typename'> }>;
    saveOffer: (signedOffer: TOffer & MakeOfferSignedFields) => Promise<TSaved>;
  }) {
    const contract = this.contracts.Msl(mslContractAddress ?? this.offerContractAddress(offer));

    const baseOffer: MakeOfferInput = offer;
    const defaults: MakeOfferDefaults = {
      lenderAddress: baseOffer.lenderAddress ? baseOffer.lenderAddress : this.account.address,
      signerAddress: this.account.address,
      borrowerAddress: baseOffer.borrowerAddress ?? zeroAddress,
      requiresLiquidation: !!baseOffer.requiresLiquidation,
      lenderRefinanceDisabled: !!baseOffer.lenderRefinanceDisabled,
      contractAddress: contract.address,
      // This is ignored by the API but it was required in the mutation
      offerValidators: [{ validator: zeroAddress, arguments: zeroHex }],
    };
    const offerInput = { ...offer, ...defaults };
    const response = await generateOfferHash(offerInput);
    const collateralAddress = response.offer.collateralAddress;

    if (!collateralAddress) throw new Error('Invalid collection');

    const { offerHash, offerId, validators, lenderAddress, signerAddress, borrowerAddress, fee } =
      response.offer;
    const structToSign = {
      ...baseOffer,
      ...defaults,
      fee,
      lender: lenderAddress ?? defaults.lenderAddress,
      signer: signerAddress ?? defaults.signerAddress,
      borrower: borrowerAddress ?? defaults.borrowerAddress,
      nftCollateralTokenId: 0n,
      nftCollateralAddress: collateralAddress,
      validators,
      offerId,
    };

    const signature = await contract.signOffer({ structToSign });

    const signedOffer = {
      ...offerInput,
      fee,
      offerValidators: validators.map((validator) => ({
        arguments: validator.arguments,
        validator: validator.validator,
      })),
      offerHash: offerHash ?? zeroHash,
      offerId,
      signature,
    };
    return await saveOffer(signedOffer);
  }

  /**
   * Publishes a bid or listing, signing the order when the API asks for it.
   *
   * The input picks the kind: `tokenId` for one NFT, `traitIds` for a trait bid,
   * `nftIds` for a set bid that fills with any of the listed NFTs of
   * `collectionId` (2 to 1,000), `condition.anyTraitIds` for an OR trait bid that
   * fills with any NFT of `collectionId` carrying one of those values of a trait
   * key, `condition.expression` for a condition bid that fills with any NFT of
   * `collectionId` an all/any/not tree of traits and NFTs matches, and
   * `collectionId` alone for a collection bid.
   * A trait, set or collection bid fills up to `maxExecutions` times.
   */
  async makeOrder(orderInput: OrderInput) {
    const response = await this.negotiate({
      publish: (input) => this.apiClient.publishOrder(input),
      input: orderInput,
      settled: PUBLISHED_ORDER_TYPENAMES,
    });
    return { ...response, ...orderInput };
  }

  async makeOrders(orders: SingleNftOrderInput[]) {
    const { orders: publishedOrders } = await this.publishBulkOrders({ orders });
    return publishedOrders;
  }

  /**
   * Publishes `orders` like `makeOrders` and lists each one on OpenSea too, under the same
   * signature. Public asks on Ethereum only; the owner must have approved OpenSea's conduit for
   * each collection. A refusal never touches the GONDI ask: `openSeaListings` holds one entry per
   * ask with its `status`. `PENDING` means the listing waits to be posted to OpenSea: follow it
   * with `openSeaListingResults`. `POSTED` carries its `orderHash`, and `FAILED` the `error`
   * saying why OpenSea did not take it, with a `failureReason` when the caller can act on it:
   * `relistOrdersOnOpenSea` signs a failed listing again. An order's `openSeaPrice`, at least its
   * `price`, prices its OpenSea listing on its own, so the seller can receive there what they do
   * on GONDI after OpenSea's higher fees. An ask's `openSeaPaysOptionalCreatorFees` makes its
   * OpenSea listing also pay the creator fees the collection asks without OpenSea enforcing them
   * (the API's `OpenSeaListingTerms.optionalCreatorFees`), out of what the seller receives there.
   *
   * Public WETH bids on ERC-721 items on Ethereum, up to 10 per call, bid on OpenSea too, each at
   * its `openSeaPrice` on OpenSea's 0.01 WETH steps. The wallet then signs the batch once and the
   * cancel of each OpenSea bid, which GONDI sends to OpenSea once that NFT reaches the bidder from
   * either venue or its GONDI bid is cancelled. Once either twin of a bid fills, GONDI stops
   * co-signing the other. The bidder must have approved WETH to OpenSea's conduit.
   */
  async makeOrdersOnOpenSea(orders: SingleNftOrderInput[]) {
    return this.publishBulkOrders({ orders, listOnOpenSea: true });
  }

  /**
   * Lists each of `orders` on OpenSea only, with no GONDI ask behind it: one signature covers the
   * OpenSea listings alone and no GONDI order is stored. Public asks on Ethereum only; the owner
   * must have approved OpenSea's conduit for each collection. Each listing comes back `PENDING`
   * with its own `id`: follow it with `openSeaListingResults([], ids)`, and sign a failed one again
   * with `relistOrdersOnOpenSea([], ids)`.
   *
   * IMPLEMENTATION NOTE: this is `publishBulkOrdersForNfts` with `listOnOpenSea` and
   * `onlyOnOpenSea` set, as the API's `BulkNFTOrdersInput.onlyOnOpenSea` documents it: the API
   * refuses a batch that holds a bid, a private ask or another chain.
   */
  async makeOrdersOnlyOnOpenSea(orders: SingleNftOrderInput[]) {
    const { openSeaListings } = await this.publishBulkOrders({
      orders,
      listOnOpenSea: true,
      onlyOnOpenSea: true,
    });
    return openSeaListings;
  }

  /**
   * Signs again the OpenSea listings of the wallet's asks `orderIds` that failed, for example
   * because OpenSea's fees for the collection changed after `makeOrdersOnOpenSea` signed them
   * (`failureReason: TERMS_CHANGED`). The GONDI asks are not touched: same orders, same ids. Each
   * listing is rebuilt on OpenSea's current terms at the OpenSea price it was first signed at,
   * and one signature covers them all.
   *
   * A listing that cannot be signed again, because its ask ended or OpenSea no longer lists the
   * collection, is left out of the signature and returned as `FAILED` with its `error`; when none
   * can be, the wallet is not asked to sign.
   *
   * @param orderIds The ids of the GONDI asks whose OpenSea listing is `FAILED`.
   * @param ids The ids of the failed listings signed by `makeOrdersOnlyOnOpenSea`, which have no
   * order id. `orderIds` and `ids` together are 1 to 50.
   * @returns One entry per order: `PENDING` once its newly signed listing waits to be posted to
   * OpenSea, or `FAILED` with the `error`. Follow the pending ones with `openSeaListingResults`.
   * @throws {RelistOnOpenSeaError} When the API refuses the whole call: an order has no failed
   * OpenSea listing (`NOT_FAILED`), or the signature did not match the current listings, usually
   * because the terms changed again while signing (`STALE_SIGNATURE`: call the method again, a
   * bounded number of times). Any other failure, such as the wallet rejecting the signature, is
   * thrown as it is.
   */
  async relistOrdersOnOpenSea(
    orderIds: number[],
    ids: number[] = [],
  ): Promise<model.OpenSeaListingResult[]> {
    try {
      let response = await this.apiClient.relistOpenSeaListings({ orderIds, ids });

      if (response.__typename === 'SignatureRequest') {
        const signature = await this.wallet.signTypedData(
          response.typedData as TypedDataDefinition,
        );
        response = await this.apiClient.relistOpenSeaListings({ orderIds, ids, signature });
      }

      if (response.__typename !== 'RelistOpenSeaListingsResult')
        throw new Error('This should never happen');

      return response.openSeaListings;
    } catch (error) {
      throw RelistOnOpenSeaError.from(error);
    }
  }

  /**
   * What became of OpenSea listings: those of the wallet's asks among `orderIds`, as signed by
   * `makeOrdersOnOpenSea` or `relistOrdersOnOpenSea`, and those among `ids`, the listings'
   * own ids, which also name one signed by `makeOrdersOnlyOnOpenSea`. `PENDING` until it is
   * `POSTED` to OpenSea or `FAILED`, then with its `error` and, when the caller can act on it, its
   * `failureReason`. One with no OpenSea listing has no entry.
   */
  async openSeaListingResults(
    orderIds: number[],
    ids: number[] = [],
  ): Promise<model.OpenSeaListingResult[]> {
    return this.apiClient.listOpenSeaListingResults({ orderIds, ids });
  }

  /**
   * Publishes the batch, signing each typed data the API asks for into the input field its key
   * names: the batch's `signature`, then, for item bids that also bid on OpenSea, the cancels
   * GONDI sends to OpenSea once each bid closes: `openSeaCancelSignature` for one bid, and one
   * `openSeaCancelSignatures` request per bid for several, each appended in the bids' order.
   */
  private async publishBulkOrders(bulkInput: BulkNftOrdersInput) {
    const input: BulkNftOrdersInput = { ...bulkInput };
    return this.negotiate({
      publish: (current) => this.apiClient.publishBulkOrders({ ...current }),
      input,
      settled: ['BulkNFTOrdersResult'] as const,
      repeatable: [OPEN_SEA_CANCEL_SIGNATURES],
      sign: async (request) => {
        const cancels = input.openSeaCancelSignatures ?? [];
        if (request.key === OPEN_SEA_CANCEL_SIGNATURES && cancels.length >= input.orders.length)
          throw new Error(`The API asked again for ${OPEN_SEA_CANCEL_SIGNATURES}`);
        const signature = await this.wallet.signTypedData(request.typedData as TypedDataDefinition);
        if (request.key === OPEN_SEA_CANCEL_SIGNATURES)
          input.openSeaCancelSignatures = [...cancels, signature];
        else Object.assign(input, { [request.key]: signature });
      },
    });
  }

  /**
   * Publishes `input` until the API answers with one of the `settled` types, answering each step
   * it asks for in between: `onExtraSeaportData` copies refreshed marketplace data into the input,
   * and `sign` answers a signature request, by default writing the wallet's signature of the typed
   * data into the input field the request names. `beforeSign` gets that typed data first, and
   * nothing is signed or published after it throws or rejects. A step asked for twice, unless its
   * key is `repeatable`, or a response that is neither settled nor a step the caller answers,
   * throws instead of publishing again.
   */
  private async negotiate<
    Input extends object,
    Response extends { __typename?: string },
    Settled extends NonNullable<Response['__typename']>,
  >({
    publish,
    input,
    settled,
    onExtraSeaportData,
    repeatable = [],
    beforeSign,
    sign = async (request) => {
      const signature = await this.wallet.signTypedData(request.typedData as TypedDataDefinition);
      Object.assign(input, { [request.key]: signature });
    },
  }: {
    publish: (input: Input) => Promise<Response>;
    input: Input;
    settled: readonly Settled[];
    onExtraSeaportData?: (response: WithTypename<Response, 'ExtraSeaportData'>) => void;
    repeatable?: readonly (keyof Input & string)[];
    beforeSign?: (typedData: TypedDataDefinition) => void | Promise<void>;
    sign?: (request: SignatureRequest<Response>) => Promise<void>;
  }): Promise<WithTypename<Response, Settled>> {
    const answer = negotiationSteps();
    let response = await publish(input);
    while (!hasTypename(response, settled)) {
      if (onExtraSeaportData && hasTypename(response, ['ExtraSeaportData'])) {
        answer('extraSeaportData');
        onExtraSeaportData(response);
      } else if (hasTypename(response, ['SignatureRequest'])) {
        const request = response as SignatureRequest<Response>;
        if (!(repeatable as readonly string[]).includes(request.key)) answer(request.key);
        await beforeSign?.(request.typedData as TypedDataDefinition);
        await sign(request);
      } else throw unexpectedNegotiationResponse(response);
      response = await publish(input);
    }
    return response;
  }

  /**
   * Publishes a deal, a private trade offered to one wallet: the maker's NFTs and tokens for the
   * taker's. The API answers with the Seaport order to sign, and the wallet's signature publishes
   * it.
   *
   * @param options.checkOrder - Gets the EIP-712 typed data of that order just before the wallet
   * signs it. Throw, or reject, when it is not the order you meant to sign: the wallet is then not
   * asked, nothing is published, and `makeDeal` rejects with that error.
   */
  async makeDeal(
    dealInput: DealInput,
    { checkOrder }: { checkOrder?: (typedData: TypedDataDefinition) => void | Promise<void> } = {},
  ) {
    const response = await this.negotiate({
      publish: (input) => this.apiClient.publishDeal(input),
      input: dealInput,
      settled: ['Deal'],
      beforeSign: checkOrder,
    });
    return { ...response, ...dealInput };
  }

  /**
   * Publishes a trade request, a public trade: the wallet gives the NFTs `giveNftIds` plus
   * `amount` WETH for any one NFT of a set (a collection, NFTs carrying some traits, or picked
   * NFTs, minus exclusions) plus `wantAmount` WETH from the owner who fills it, who also pays
   * GONDI's fee. Any owner of a wanted NFT can fill it with `fillTradeIn` until it expires or the
   * wallet cancels it with `cancelTradeIn`. `tradeInReach` counts who it would reach first.
   *
   * The API answers with the Seaport order to sign. The SDK checks that the order is the wallet's
   * and that the wallet approved its NFTs and WETH to the contract Seaport moves them through, asks
   * the wallet to sign, and sends the signature back with the fee the order carries: the amount of
   * its consideration item paid to GONDI's fee recipient, or zero when it has none. The API checks
   * those approvals and the WETH balance again before it saves the request.
   *
   * @throws {TradeInApprovalError} Before the wallet signs, when an approval is missing.
   */
  async makeTradeInRequest(request: TradeInRequestInput) {
    return this.publishTradeIn(
      (input) => this.apiClient.publishTradeInRequest(input),
      withTradeInDefaults(this.wallet.chain, request),
      'TradeInRequest',
    );
  }

  /**
   * Publishes a Trade Ask: the wallet opens its NFT `nftId` to any other NFT of its collection
   * plus `amount` WETH from the owner who fills it, who also pays GONDI's fee. It replaces the
   * wallet's open ask on the NFT, which the API refuses while that ask is too young to cancel
   * off-chain (see `cancelTradeIn`). `tradeInAskReach` counts who it would reach first. Signed as
   * `makeTradeInRequest` signs.
   *
   * @throws {TradeInApprovalError} Before the wallet signs, when an approval is missing.
   */
  async makeTradeInAsk(ask: TradeInAskInput) {
    return this.publishTradeIn(
      (input) => this.apiClient.publishTradeInAsk(input),
      withTradeInDefaults(this.wallet.chain, ask),
      'TradeInAsk',
    );
  }

  /** Publishes a trade in the API's two calls, answering its signature request with `signTradeIn`. */
  private async publishTradeIn<
    Input extends object,
    Response extends { __typename?: string },
    Settled extends NonNullable<Response['__typename']>,
  >(publish: (input: Input) => Promise<Response>, input: Input, settled: Settled) {
    return this.negotiate({
      publish,
      input,
      settled: [settled],
      sign: async (request) => {
        Object.assign(input, await signTradeIn(this, request));
      },
    });
  }

  /**
   * Fills trade `id`, a request or an ask, with the wallet's NFT `nftId` (its GONDI id), one the
   * trade wants: the wallet gives that NFT plus the trade's WETH amount, GONDI's fee and any
   * creator royalty the order carries, and receives what the maker gives. Find the requests the
   * wallet's NFTs can fill with `tradeInMatches`.
   *
   * The API returns the Seaport calldata, signed by GONDI's zone for this wallet only. Before
   * sending it, the SDK checks that it delivers to the wallet and that the wallet approved the NFT
   * and the WETH it pays to the contract Seaport pulls them through.
   *
   * @returns The transaction; its `waitTxInBlock` resolves with the receipt once the trade fills.
   * @throws {TradeInApprovalError} Before anything is sent, when an approval is missing.
   */
  async fillTradeIn(fill: { id: string; nftId: number }) {
    return fillTradeIn(this, fill);
  }

  /**
   * Cancels the wallet's open trade `id`, a request or an ask. By default off-chain, with no
   * transaction: GONDI's zone stops signing fills of it, final once the last fill signature it
   * issued expires, a few minutes at most. The API refuses that in the trade's first 10 minutes;
   * pass `onChain: true` to cancel it on Seaport instead, final once the transaction is mined.
   *
   * @returns `transaction`, the on-chain cancel with its `waitTxInBlock`, or null off-chain.
   */
  async cancelTradeIn({ id, onChain = false }: { id: string; onChain?: boolean }) {
    if (!onChain) {
      await this.apiClient.cancelTradeIn(id);
      return { transaction: null };
    }
    const { cancelCalldata } = await this.apiClient.getTradeInCancelCalldata({ id: Number(id) });
    const transaction = await this.cancelOrder({
      cancelCalldata,
      marketPlaceAddress: getContracts(this.wallet.chain).Seaport,
    });
    return { transaction };
  }

  /**
   * Who a trade request would reach before it is published: the `matchCount` NFTs it wants
   * that someone other than the wallet holds, their `walletCount` owners, and `notifiedItemCount`,
   * those of the NFTs whose top offer plus `wantAmount` is at most what the request gives (the
   * wallet's NFTs at their top offers plus `amount`). Their owners are notified of the request.
   */
  async tradeInReach(target: TradeInTargetInput) {
    return this.apiClient.tradeInReach(target);
  }

  /**
   * Who a Trade Ask on the wallet's NFT `nftId`, asking `amount` WETH, would reach before it is
   * published: the `itemCount` other NFTs of its collection that someone else holds, their
   * `holderCount` owners, and the `notifiedItemCount` of those NFTs whose owners it notifies.
   */
  async tradeInAskReach({ nftId, amount }: { nftId: number; amount: number }) {
    return this.apiClient.tradeInAskReach({ nftId, amount });
  }

  /**
   * Lists trade requests, newest first, one page at a time: those wanting an NFT of
   * `collectionId`, those `makers` sent, or both. Requests are public.
   *
   * @param props.statuses Defaults to every status.
   * @param props.cursor The previous page's `cursor`; omit it for the first page.
   */
  async tradeInRequests({
    collectionId,
    makers,
    statuses,
    limit = 20,
    cursor,
  }: {
    collectionId?: number;
    makers?: Address[];
    statuses?: TradeInStatus[];
    limit?: number;
    cursor?: string | null;
  } = {}) {
    return this.apiClient.listTradeInRequests({
      collectionId,
      makers,
      statuses,
      first: limit,
      after: cursor,
    });
  }

  /**
   * Lists Trade Asks, newest first, one page at a time: those `makers` sent, those giving one of
   * `nftIds`, or both. Asks are public. An NFT's open ask is the `OPEN` one among `nftIds: [id]`.
   *
   * @param props.statuses Defaults to every status.
   * @param props.cursor The previous page's `cursor`; omit it for the first page.
   */
  async tradeInAsks({
    makers,
    nftIds,
    statuses,
    limit = 20,
    cursor,
  }: {
    makers?: Address[];
    nftIds?: number[];
    statuses?: TradeInStatus[];
    limit?: number;
    cursor?: string | null;
  } = {}) {
    return this.apiClient.listTradeInAsks({
      makers,
      nftIds,
      statuses,
      first: limit,
      after: cursor,
    });
  }

  /**
   * Lists the open trade requests that would take an NFT `owners` hold, or NFT `nftId`, one page
   * at a time: one match per request and NFT, newest request first. Fill one with
   * `fillTradeIn({ id: match.request.id, nftId: Number(match.nft.id) })`. The API needs `owners`
   * or `nftId`.
   *
   * @param props.cursor The previous page's `cursor`; omit it for the first page.
   */
  async tradeInMatches({
    owners,
    nftId,
    limit = 20,
    cursor,
  }: {
    owners?: Address[];
    nftId?: number;
    limit?: number;
    cursor?: string | null;
  }) {
    return this.apiClient.listTradeInMatches({ owners, nftId, first: limit, after: cursor });
  }

  async makeSellAndRepayOrder(sellAndRepayOrderInput: NftOrderInput) {
    sellAndRepayOrderInput.orderToFillInt64 =
      sellAndRepayOrderInput.orderToFillInt64 ?? sellAndRepayOrderInput.orderToFill;
    sellAndRepayOrderInput.replaceOrderIdInt64 =
      sellAndRepayOrderInput.replaceOrderIdInt64 ?? sellAndRepayOrderInput.replaceOrderId;
    sellAndRepayOrderInput.orderToFill = undefined;
    sellAndRepayOrderInput.replaceOrderId = undefined;
    const response = await this.negotiate({
      publish: (input) => this.apiClient.publishSellAndRepayOrder(input),
      input: sellAndRepayOrderInput,
      settled: ['SellAndRepayOrder'],
      onExtraSeaportData: ({ extraData, criteriaProof }) => {
        sellAndRepayOrderInput.extraSeaportData = extraData;
        sellAndRepayOrderInput.criteriaProof = criteriaProof;
      },
    });
    return { ...response, ...sellAndRepayOrderInput };
  }

  /**
   * Publishes a bid on one NFT that a loan pays for when its owner accepts it. The bidder signs
   * the loan execution up front and only brings `maxDownPayment` at most; the wallet must have
   * approved that amount of WETH to the purchase bundler and the collection to the loan contract.
   * Ethereum, WETH and signed loan offers only.
   */
  async makeBidWithLoan(bid: BidWithLoanInput) {
    return makeBidWithLoan(this, bid);
  }

  /** The bids with loan on an NFT that the wallet made or can accept; nobody else sees one. */
  async listBidsWithLoan(nftId: number) {
    return this.apiClient.listBidsWithLoan(nftId);
  }

  /**
   * Fetches and checks the two transactions that accept a bid with loan, for the NFT's owner:
   * send `validateBidWithLoanAsk`, wait for it, then `fillBidWithLoan`. Between the two the
   * validated listing can be filled by anyone at the same price.
   */
  async prepareBidWithLoanAcceptance(
    acceptance: Parameters<typeof bidWithLoanAcceptance>[1],
  ): Promise<BidWithLoanAcceptance> {
    return bidWithLoanAcceptance(this, acceptance);
  }

  /** First acceptance transaction: validates the listing the bid dictated, with no signature. */
  async validateBidWithLoanAsk(acceptance: BidWithLoanAcceptance) {
    return validateBidWithLoanAsk(this, acceptance);
  }

  /** Second acceptance transaction: emits the bidder's loan, which buys the validated listing. */
  async fillBidWithLoan(acceptance: BidWithLoanAcceptance) {
    return fillBidWithLoan(this, acceptance);
  }

  async buyNowPayLater({
    amounts,
    purchaseBundlerAddress,
    contractAddress,
    loanDuration,
    offers,
    tokenId,
    repaymentCalldata,
    sellAndRepaySwapData,
    repayFlashLoanSwapParams,
    creditPurchaseQuote,
    buyWithLoanQuote,
  }: {
    amounts: bigint[];
    purchaseBundlerAddress?: Address;
    contractAddress: Address;
    loanDuration: bigint;
    offers: OfferFromExecutionOffer[];
    tokenId: bigint;
    creditPurchaseQuote?: CreditPurchaseQuote;
    buyWithLoanQuote?: BuyWithLoanQuote;
    repaymentCalldata?: Hex | null | undefined;
    sellAndRepaySwapData?: Maybe<Hex>;
    repayFlashLoanSwapParams?: Maybe<{
      inputCurrency: Address;
      inputAmount: bigint;
      swapData: Hex;
    }>;
  }) {
    if (creditPurchaseQuote && buyWithLoanQuote) throw new Error('Choose one purchase quote API');
    if (buyWithLoanQuote)
      return buyWithLoan(this, {
        amounts,
        contractAddress,
        loanDuration,
        offers,
        tokenId,
        buyWithLoanQuote,
      });
    if (creditPurchaseQuote) {
      return this._buyWithCreditPurchase({
        amounts,
        contractAddress,
        loanDuration,
        offers,
        tokenId,
        repaymentCalldata,
        creditPurchaseQuote,
      });
    }
    const orderInput: BnplOrderInput = {
      amounts,
      contractAddress,
      loanDuration,
      offerIds: offers.map((offer) => offer.id),
      tokenId,
      emitExpirationTime: BigInt(millisToSeconds(Date.now())) + BORROWER_SIGNATURE_LIFETIME,
    };

    const borrowed = amounts.reduce((acc, amount, index) => {
      const fee = mulDivUp(offers[index].fee, amount, offers[index].principalAmount);
      return acc + amount - fee;
    }, 0n);

    const response = await this.negotiate({
      publish: (input) => this.apiClient.publishBuyNowPayLaterOrder(input),
      input: orderInput,
      settled: ['BuyNowPayLaterOrder'],
      onExtraSeaportData: ({ extraData }) => {
        orderInput.extraSeaportData = extraData;
      },
    });

    if (isDefined(repaymentCalldata)) {
      const pb = this.contracts.PurchaseBundler(purchaseBundlerAddress, offers[0].contractAddress);
      if (sellAndRepaySwapData !== undefined && pb instanceof PurchaseBundlerV1) {
        throw new Error('Swap data is not supported for PurchaseBundler v1');
      }
      return pb.executeSellWithLoan({
        initialPayment: max(
          0n,
          response.price - borrowed + (response.price * PurchaseBundlerV2.AAVE_PREMIUM_BPS) / BPS,
        ),
        emitCalldata: response.emitCalldata,
        price: response.price,
        repaymentCalldata,
        executeSellSwapData: sellAndRepaySwapData,
        repayFlashLoanSwapParams,
      });
    }

    return this.contracts.PurchaseBundler(purchaseBundlerAddress, offers[0].contractAddress).buy({
      emitCalldata: response.emitCalldata,
      value: isNativeCurrency(response.currencyAddress) ? max(0n, response.price - borrowed) : 0n,
    });
  }

  /** Verifies the confirmed nested purchase independently from legacy BNPL signing. */
  private async _buyWithCreditPurchase({
    amounts,
    contractAddress,
    loanDuration,
    offers,
    tokenId,
    repaymentCalldata,
    creditPurchaseQuote,
  }: Parameters<Gondi['buyNowPayLater']>[0] & { creditPurchaseQuote: CreditPurchaseQuote }) {
    const orderInput: BnplOrderInput = {
      amounts,
      contractAddress,
      loanDuration,
      offerIds: offers.map((offer) => offer.id),
      tokenId,
    };

    if (
      amounts.length !== offers.length ||
      !offers.length ||
      amounts.some((amount) => amount <= 0n)
    )
      throw new Error('Offer amounts must match the selected buyer offers');
    const borrowed = amounts.reduce((acc, amount, index) => {
      const fee = mulDivUp(offers[index].fee, amount, offers[index].principalAmount);
      return acc + amount - fee;
    }, 0n);

    const quote = creditPurchaseQuote;
    const deployments = getContracts(this.wallet.chain);
    if (
      this.wallet.chain.id !== 1 ||
      offers.some(
        (offer) => !areSameAddress(offer.contractAddress, deployments.MultiSourceLoan['3.1']),
      )
    )
      throw new Error('Nested purchase requires homogeneous v3.1 buyer offers');
    if (
      borrowed !== quote.netPrincipal ||
      offers.some((offer) => !areSameAddress(offer.principalAddress, quote.loanCurrency))
    )
      throw new Error('Buyer funding changed; confirm a new quote');
    if (
      !repaymentCalldata ||
      keccak256(repaymentCalldata) !== quote.repaymentHash ||
      !areSameAddress(quote.buyer, this.wallet.account.address) ||
      !areSameAddress(quote.buyerBundler, deployments.PurchaseBundler['3.1_PB_V2']) ||
      !areSameAddress(quote.sellerContract, deployments.MultiSourceLoan['3.2']) ||
      !areSameAddress(quote.sellerBundler, deployments.PurchaseBundler['3.2'])
    )
      throw new Error('The purchase quote does not match this buyer and seller route');
    if (!areSameAddress(contractAddress, quote.nftCollateralAddress) || tokenId !== quote.tokenId)
      throw new Error('Purchase collateral changed; confirm a new quote');
    const block = await this.bcClient.getBlock();
    if (block.timestamp >= quote.deadline)
      throw new Error('Purchase quote expired; refresh and confirm again');
    const seller = this.contracts.Msl(quote.sellerContract);
    if (!(seller instanceof MslV6)) throw new Error('Unsupported seller contract');
    if ((await seller.contract.read.getLoanHash([quote.loanId])) !== quote.loanHash)
      throw new Error('Seller loan changed; confirm a new quote');
    await assertCreditPurchaseRoute(this.bcClient, quote);
    if (!isNativeCurrency(quote.purchaseCurrency)) {
      const allowance = await this.bcClient.readContract({
        address: quote.purchaseCurrency,
        abi: erc20Abi,
        functionName: 'allowance',
        args: [quote.buyer, quote.buyerBundler],
      });
      if (allowance !== quote.initialPayment)
        throw new Error('Approve exactly the quoted initial payment to the buyer bundler');
    }
    orderInput.creditPurchaseExecution = {
      orderId: quote.orderId,
      price: quote.price,
      initialPayment: quote.initialPayment,
      loanSwapData: quote.loanSwapData,
      repaymentSwapData: quote.repaymentSwapData,
      expirationTime: quote.deadline,
    };
    const confirmedExecution: ExecutionDataV7 = {
      offerExecution: offers.map((offer, index) => {
        if (!offer.signature || !offer.lenderAddress)
          throw new Error('Signed buyer offer required');
        return {
          offer: {
            ...offer,
            lender: offer.lenderAddress,
            validators: offer.offerValidators,
            maxSeniorRepayment: offer.maxSeniorRepayment ?? 0n,
          },
          amount: amounts[index],
          lenderOfferSignature: offer.signature,
        };
      }),
      loanId: 0n,
      nftCollateralAddress: contractAddress,
      tokenId,
      duration: loanDuration,
      expirationTime: quote.deadline,
      principalReceiver: quote.buyerBundler,
      callbackData: quote.callbackData,
    };
    const response = await this.negotiate({
      publish: (input) => this.apiClient.publishBuyNowPayLaterOrder(input),
      input: orderInput,
      settled: ['BuyNowPayLaterOrder'],
      onExtraSeaportData: ({ extraData }) => {
        orderInput.extraSeaportData = extraData;
      },
      sign: async (request) => {
        if (request.key !== 'emitSignature')
          throw new Error('API execution differs from the confirmed purchase quote');
        const typed = request.typedData as TypedDataDefinition;
        assertCreditPurchaseExecution(confirmedExecution, typed.message);
        await assertCreditPurchaseRoute(this.bcClient, creditPurchaseQuote);
        const buyerMsl = this.contracts.Msl(offers[0].contractAddress);
        if (!(buyerMsl instanceof MslV6)) throw new Error('Unsupported buyer contract');
        orderInput.emitSignature = await buyerMsl.signExecutionData({
          structToSign: confirmedExecution,
        });
      },
    });
    const decoded = decodeFunctionData({ abi: multiSourceLoanAbi, data: response.emitCalldata });
    if (decoded.functionName !== 'emitLoan') throw new Error('Unexpected buyer execution');
    const execution = decoded.args[0];
    if (
      response.price !== creditPurchaseQuote.price ||
      !areSameAddress(response.currencyAddress, creditPurchaseQuote.purchaseCurrency) ||
      !areSameAddress(execution.borrower, creditPurchaseQuote.buyer) ||
      !areSameAddress(
        execution.executionData.principalReceiver,
        creditPurchaseQuote.buyerBundler,
      ) ||
      execution.executionData.callbackData !== creditPurchaseQuote.callbackData ||
      execution.executionData.expirationTime !== creditPurchaseQuote.deadline
    )
      throw new Error('Published execution differs from the confirmed purchase quote');
    assertCreditPurchaseExecution(confirmedExecution, execution.executionData);
    await assertCreditPurchaseRoute(this.bcClient, creditPurchaseQuote);
    return this.contracts
      .PurchaseBundler(creditPurchaseQuote.buyerBundler, offers[0].contractAddress)
      .buy({
        emitCalldata: response.emitCalldata,
        value: isNativeCurrency(creditPurchaseQuote.purchaseCurrency)
          ? creditPurchaseQuote.initialPayment
          : 0n,
      });
  }

  /** Quotes ordinary, v3.1 flash and v3.2 nested purchases without signing or publishing an active order. */
  async quoteBuyWithLoan(input: BuyWithLoanInput): Promise<BuyWithLoanQuote> {
    return quoteBuyWithLoan(this, input);
  }

  /** Quotes capped buyer funding for v3.1 credit against an Ethereum v3.2 seller. */
  async quoteCreditPurchase(input: CreditPurchaseInput): Promise<CreditPurchaseQuote> {
    const sellerMsl = this.contracts.Msl(input.sellerContract);
    if (!(sellerMsl instanceof MslV6)) throw new Error('Unsupported seller contract');
    return quoteCreditPurchase({ input, wallet: this.wallet, client: this.bcClient, sellerMsl });
  }

  async cancelOrder(order: { cancelCalldata: Hex; marketPlaceAddress: Address }) {
    return this.contracts
      .GenericContract(order.marketPlaceAddress)
      .sendTransactionData(order.cancelCalldata);
  }

  /**
   * Cancels the wallet's trade orders by id, at most 100 per call, with one API call. Every order
   * ends up unfillable: the default only skips the transaction for the bids no one can fill
   * without the API, and cancels every other order on-chain.
   *
   * `cancelTradeOrders` cancels the bids that `cancelsOffChain` (restricted to the GONDI signed
   * zone, so they only fill with a signature the API issues) without a transaction, and returns
   * the Seaport cancel calldata of the rest. Each calldata entry is sent as its own transaction,
   * one after another: usually one per marketplace, and more when the API splits a marketplace's
   * cancel because it would not fit in one transaction. So the number of transactions is only
   * known from the result, and a later one can fail after an earlier one was sent.
   *
   * An off-chain cancel is final once the last fill signature already issued for the bid expires,
   * a few minutes at most. Pass `onChain: true` to cancel every order on-chain instead, final as
   * soon as the transaction is mined.
   *
   * @returns The ids cancelled off-chain, and one `{ txHash, waitTxInBlock }` per transaction
   * sent, in the order they were sent.
   */
  async cancelOrders({ orderIds, onChain = false }: { orderIds: number[]; onChain?: boolean }) {
    if (orderIds.length === 0 || orderIds.length > MAX_CANCEL_ORDERS) {
      throw new Error(`Between 1 and ${MAX_CANCEL_ORDERS} orders can be cancelled at once`);
    }
    const { offChainOrderIds, cancelOrdersCalldata } = onChain
      ? {
          offChainOrderIds: [],
          ...(await this.apiClient.getCancelOrdersCalldata({
            maker: this.wallet.account.address,
            orderIds,
          })),
        }
      : await this.cancelOrdersOffChain(orderIds);
    const transactions = [];
    for (const { calldata, marketPlaceAddress } of cancelOrdersCalldata) {
      transactions.push(await this.cancelOrder({ cancelCalldata: calldata, marketPlaceAddress }));
    }
    return { offChainOrderIds, transactions };
  }

  private async cancelOrdersOffChain(orderIds: number[]) {
    const {
      cancelTradeOrders: { cancelledOrders, cancelOrdersCalldata },
    } = await this.apiClient.cancelTradeOrders({ orderIds });
    return {
      offChainOrderIds: cancelledOrders.map(({ id }) => Number(id)),
      cancelOrdersCalldata,
    };
  }

  async cancelOffer({ id, contractAddress }: { id: bigint; contractAddress: Address }) {
    return this.contracts.Msl(contractAddress).cancelOffer({
      id,
    });
  }

  async cancelOffers({ ids, contractAddress }: { ids: bigint[]; contractAddress: Address }) {
    return this.contracts.Msl(contractAddress).cancelOffers({ ids });
  }

  async cancelAllOffers({ minId, contractAddress }: { minId: bigint; contractAddress: Address }) {
    return this.contracts.Msl(contractAddress).cancelAllOffers({
      minId,
    });
  }

  /**
   * Hides a loan offer from the GONDI API's listings. Off-chain only: the lender's signature stays
   * valid, so anyone already holding it can still start a loan with the offer. Use
   * {@link Gondi.cancelOffer} to make it unexecutable on-chain.
   */
  async hideOffer({ id, contractAddress }: { id: bigint; contractAddress: Address }) {
    return this.apiClient.hideOffer({ contract: contractAddress, id: id.toString() });
  }

  /**
   * Hides several loan offers from the GONDI API's listings. Off-chain only, like
   * {@link Gondi.hideOffer}: use {@link Gondi.cancelOffers} to make them unexecutable on-chain.
   */
  async hideOffers({ ids, contractAddress }: { ids: bigint[]; contractAddress: Address }) {
    return this.apiClient.hideOffers({
      contract: contractAddress,
      ids: ids.map((id) => id.toString()),
    });
  }

  /** Lists a loan offer hidden with {@link Gondi.hideOffer} in the GONDI API again. */
  async unhideOffer({ id, contractAddress }: { id: bigint; contractAddress: Address }) {
    return this.apiClient.unhideOffer({
      contract: contractAddress,
      id: id.toString(),
    });
  }

  /**
   * Signs and saves a refinance offer, optionally with a matching fallback.
   * @param props.publication Optional unsigned admission metadata. Previews before
   * signing and throws the backend rejection reason. Identical retries after failed
   * saves reuse both signatures; a successful save clears them. Throws `Offer expired`
   * once `expirationTime` has passed, before asking for a signature.
   * @param props.private Shows the offer only to the loan's borrower and to the lender.
   * The API accepts it only for a principal worth at least the private minimum in USD
   * ($50k). It is not part of the signed struct. With `withFallbackOffer`, the fallback
   * is signed for `props.borrowerAddress`, the loan's borrower, so it stays private too.
   */
  async makeRefinanceOffer({
    renegotiation,
    contractAddress,
    publication,
    ...props
  }: MakeRefinanceOfferProps) {
    const { isV1, isV2 } = isLoanVersion(contractAddress, this.wallet.chain.id);
    if (props.skipSignature && props.withFallbackOffer) {
      throw new Error('skipSignature and withFallbackOffer cannot be true at the same time');
    }
    if (props.withFallbackOffer && (isV1 || isV2)) {
      throw new Error('Unsupported contract address for withFallbackOffer argument');
    }
    if (props.private && props.withFallbackOffer && !props.borrowerAddress) {
      throw new Error('A private offer with withFallbackOffer needs the borrowerAddress');
    }

    const renegotiationInput = {
      lenderAddress: this.account.address,
      signerAddress: this.account.address,
      ...renegotiation,
      targetPrincipal: renegotiation.targetPrincipal ?? [],
      trancheIndex: renegotiation.trancheIndex ?? [],
    };
    const publicationKey = this.publicationKey(
      { renegotiationInput, props },
      contractAddress,
      publication,
    );
    const pending = this.pendingPublication(
      this.pendingRenegotiationPublications,
      publicationKey,
      renegotiationInput.expirationTime,
    );
    if (pending && publicationKey) {
      const saved = await this.apiClient.saveRefinanceOffer(
        pending.offer,
        pending.fallback,
        publication,
      );
      this.pendingRenegotiationPublications.delete(publicationKey);
      return saved;
    }
    if (publication) {
      await this.apiClient.previewRenegotiationPublication(renegotiationInput, publication);
    }
    const response = await this.apiClient.generateRenegotiationOfferHash({
      renegotiationInput,
    });

    const { renegotiationId, offerHash, loanId, lenderAddress, signerAddress } = response.offer;

    if (props.skipSignature) {
      return {
        ...renegotiationInput,
        offerHash: offerHash ?? zeroHash,
        signature: zeroHash,
        renegotiationId,
      };
    }

    const structToSign = {
      ...renegotiationInput,
      fee: renegotiationInput.feeAmount,
      lender: lenderAddress ?? renegotiationInput.lenderAddress,
      signer: signerAddress ?? renegotiationInput.signerAddress ?? zeroAddress,
      strictImprovement: false,
      loanId,
      renegotiationId,
    };

    const contract = this.contracts.Msl(contractAddress);
    const signature = await contract.signRenegotiationOffer({ structToSign });

    const renegotiationOffer = {
      ...renegotiationInput,
      signature,
      offerHash: offerHash ?? zeroHash,
      renegotiationId,
      private: props.private ?? false,
    };

    if (props.withFallbackOffer) {
      const {
        aprBps,
        duration,
        expirationTime,
        principalAmount,
        feeAmount: fee,
      } = renegotiationInput;
      const offerInput: model.SingleNftOfferInput = {
        nftId: props.nftId,
        principalAddress: props.principalAddress,
        principalAmount,
        aprBps,
        duration,
        expirationTime,
        fee,
        maxSeniorRepayment: props.maxSeniorRepayment ?? 0n,
        capacity: 0n,
        borrowerAddress: props.private ? props.borrowerAddress : undefined,
      };
      const fallbackOffer = await this._makeSingleNftOffer(offerInput, contractAddress, true);
      if (publicationKey)
        this.rememberPublication(this.pendingRenegotiationPublications, publicationKey, {
          offer: renegotiationOffer,
          fallback: fallbackOffer,
        });
      const saved = await this.apiClient.saveRefinanceOffer(
        renegotiationOffer,
        fallbackOffer,
        publication,
      );
      if (publicationKey) this.pendingRenegotiationPublications.delete(publicationKey);
      return saved;
    }

    if (publicationKey)
      this.rememberPublication(this.pendingRenegotiationPublications, publicationKey, {
        offer: renegotiationOffer,
      });
    const saved = await this.apiClient.saveRefinanceOffer(
      renegotiationOffer,
      undefined,
      publication,
    );
    if (publicationKey) this.pendingRenegotiationPublications.delete(publicationKey);
    return saved;
  }

  async cancelRefinanceOffer({ id, contractAddress }: { id: bigint; contractAddress: Address }) {
    return this.contracts.Msl(contractAddress).cancelRefinanceOffer({
      id,
    });
  }

  /**
   * Hides a renegotiation offer from the GONDI API's listings. Off-chain only: the lender's
   * signature stays valid, so anyone already holding it can still refinance with the offer. Use
   * {@link Gondi.cancelRefinanceOffer} to make it unexecutable on-chain.
   */
  async hideRenegotiationOffer({ id, contractAddress }: { id: bigint; contractAddress: Address }) {
    return this.apiClient.hideRenegotiationOffer({
      id: id.toString(),
      contractAddress,
    });
  }

  /** Lists a renegotiation offer hidden with {@link Gondi.hideRenegotiationOffer} again. */
  async unhideRenegotiationOffer({
    id,
    contractAddress,
  }: {
    id: bigint;
    contractAddress: Address;
  }) {
    return this.apiClient.unhideRenegotiationOffer({
      id: id.toString(),
      contractAddress,
    });
  }

  /**
   * Hides a bid. `isAsk` is required so a listing is rejected here rather than
   * by the API, which refuses it either way.
   *
   * @deprecated Listings can no longer be hidden — cancel one on-chain instead.
   * Still hides bids.
   */
  async hideOrder({ id, isAsk }: { id: number; isAsk: boolean }) {
    assertHideableOrder(isAsk);
    return this.apiClient.hideOrder({ id });
  }

  /**
   * Unhides a bid. `isAsk` is required so a listing is rejected here rather than
   * by the API, which refuses it either way.
   *
   * @deprecated Listings can no longer be hidden — a listing hidden before that
   * change stays hidden and is cancelled on-chain. Still unhides bids.
   */
  async showOrder({ id, isAsk }: { id: number; isAsk: boolean }) {
    assertHideableOrder(isAsk);
    return this.apiClient.showOrder({ id });
  }

  async cancelAllRenegotiations({
    minId,
    contractAddress,
  }: {
    minId: bigint;
    contractAddress: Address;
  }) {
    return this.contracts.Msl(contractAddress).cancelAllRenegotiations({
      minId,
    });
  }

  offerExecutionFromOffers(
    offers: OfferFromExecutionOffer[],
    amounts?: bigint[],
  ): EmitLoanArgs['offerExecution'] {
    return offers.map((offer, idx) => {
      const { signature, lenderAddress, borrowerAddress, offerHash } = offer;
      if (!(signature && lenderAddress && borrowerAddress && offerHash))
        throw new Error('Misisng required field for offer');
      return {
        offer: {
          ...offer,
          offerHash,
          lenderAddress,
          lender: lenderAddress,
          borrowerAddress,
          borrower: borrowerAddress,
          signature,
          maxSeniorRepayment: offer.maxSeniorRepayment ?? 0n,
        },
        amount: amounts?.[idx] ?? offer.principalAmount,
        lenderOfferSignature: signature,
      };
    });
  }

  /**
   * Throws `FlaggedNftError` when the API flags the collateral NFT or an NFT it wraps.
   * An NFT the API does not know throws `NOT_FOUND`, and an API that does not answer
   * throws its own error: a loan is only sent once the API confirms the NFT is not flagged.
   */
  private async assertNftNotFlagged({
    nftCollateralAddress,
    tokenId,
  }: Pick<EmitLoanArgs, 'nftCollateralAddress' | 'tokenId'>) {
    if (this.skipFlaggedNftCheck) return;
    const { nft } = await this.apiClient.nftFlaggedByContractAddressAndTokenId({
      contractAddress: nftCollateralAddress,
      tokenId,
    });
    if (!nft) {
      throw new Error(`NFT ${nftCollateralAddress} #${tokenId} not found`);
    }
    if (nft.isFlagged || nft.wrapsNfts?.some((wrappedNft) => wrappedNft.isFlagged)) {
      throw new FlaggedNftError({ nftCollateralAddress, tokenId });
    }
  }

  async emitLoan(args: EmitLoanArgs) {
    await this.assertNftNotFlagged(args);
    const contractAddress = args.offerExecution[0].offer.contractAddress;
    return this.contracts.Msl(contractAddress).emitLoan(args);
  }

  /**
   * Emits several loans in one transaction: either every loan is emitted or none is.
   *
   * Every offer of every loan must belong to the same MultiSourceLoan contract, of version 3 or
   * later, and each NFT goes through the flagged-NFT check `emitLoan` runs before anything is sent.
   * `waitTxInBlock` resolves to `loans`, one per item and in the same order, each shaped as
   * `emitLoan` returns it.
   *
   * IMPLEMENTATION NOTE: each loan is an encoded `emitLoan` call inside the contract's
   * `multicall(bytes[])`, which `MultiSourceLoan` inherits from `Multicall`
   * (florida-contracts `src/lib/loans/MultiSourceLoan.sol`, `src/lib/Multicall.sol`). It
   * delegatecalls the calls in order, so `msg.sender` stays the borrower, and reverts the whole
   * transaction with `MulticallFailed(index, reason)` as soon as one of them fails.
   */
  async emitLoans(loans: EmitLoanArgs[]) {
    if (loans.length === 0) throw new Error('At least one loan must be emitted');
    const contractAddress = loans[0].offerExecution[0].offer.contractAddress;
    const offers = loans.flatMap(({ offerExecution }) => offerExecution);
    if (!offers.every(({ offer }) => areSameAddress(offer.contractAddress, contractAddress))) {
      throw new Error('Every loan must use offers of the same MultiSourceLoan contract');
    }

    const msl = this.contracts.Msl(contractAddress);
    if (!(msl instanceof MslV6)) {
      throw new Error('emitLoans needs a MultiSourceLoan contract of version 3 or later');
    }

    await Promise.all(loans.map((loan) => this.assertNftNotFlagged(loan)));
    return msl.emitLoans(loans);
  }

  async refinanceFromOffers({
    loan,
    loanId,
    executionData,
  }: {
    loan: LoanToMslLoanType;
    loanId: bigint;
    executionData: EmitLoanArgs;
  }) {
    await this.assertNftNotFlagged(executionData);
    return this.contracts.Msl(loan.contractAddress).refinanceFromOffers({
      loan: loanToMslLoan(loan),
      loanId,
      executionData,
    });
  }

  /**
   * Repays `loan` and emits its replacement from `executionData` in one flash-loan backed
   * transaction. The borrower signs the expiring execution data first and the repayment data,
   * which carries no nonce or expiry, last, so declining an earlier prompt never leaves a
   * repayment signature behind. Every read, the migrator nonce included, finishes before the
   * first prompt, so a failed read cannot strand a signature either.
   */
  async efficientRefinanceFromOffers({
    contractAddress,
    loan,
    loanId,
    executionData,
  }: {
    contractAddress: Address;
    loan: LoanToMslLoanType;
    loanId: bigint;
    executionData: EmitLoanArgs;
  }) {
    await this.assertNftNotFlagged(executionData);
    const previousMsl = this.contracts.Msl(loan.contractAddress);
    const nextMsl = this.contracts.Msl(
      executionData.offerExecution[0]?.offer?.contractAddress ?? zeroAddress,
    );

    if (previousMsl.version === '1') {
      throw new Error('Unsupported contract address for capital efficient refinance');
    }

    if (nextMsl.version === '1' || nextMsl.version === '2' || nextMsl.version === '3') {
      throw new Error('Unsupported contract address for capital efficient refinance');
    }

    const positionMigrator = this.contracts.PositionMigrator(contractAddress, nextMsl);
    const [currentBalance, nonce] = await Promise.all([
      this.currencyBalance({ tokenAddress: loan.principalAddress }),
      positionMigrator.contract.read.getNonce([this.wallet.account.address]),
    ]);

    const emitCalldata = await nextMsl.encodeEmitLoan({
      emitArgs: executionData,
      withSignature: true,
    });

    const repaymentCalldata = await previousMsl.encodeRepayLoan({
      repayArgs: {
        signableRepaymentData: {
          loanId,
          callbackData: '0x',
          shouldDelegate: false,
        },
        loan: loanToMslLoan(loan),
      },
      withSignature: true,
    });

    return positionMigrator.smartRenegotiation({
      currentBalance,
      nonce,
      previousMsl,
      repaymentCalldata,
      emitCalldata,
    });
  }

  /** Quotes atomic USDC/WETH loan replacement, including capped borrower spending. */
  async quoteCrossCurrencyRenegotiation(input: CrossCurrencyRenegotiationInput) {
    return this._crossCurrencyRenegotiationClient(input).quote(input);
  }

  /**
   * Prepare old-currency repayment and NFT approvals before obtaining the final quote.
   * Approve its exact maximumFlashRepayment, then execute that same quote before expiry.
   */
  async crossCurrencyRenegotiation(
    input: CrossCurrencyRenegotiationInput & {
      quote: CrossCurrencyRenegotiationQuote;
    },
  ) {
    await this.assertNftNotFlagged(input.executionData);
    return this._crossCurrencyRenegotiationClient(input).execute(input);
  }

  private _crossCurrencyRenegotiationClient(input: CrossCurrencyRenegotiationInput) {
    const previousMsl = this.contracts.Msl(input.loan.contractAddress);
    const offer = input.executionData.offerExecution[0]?.offer;
    if (!offer) throw new Error('At least one replacement offer is required');
    const msl = this.contracts.Msl(offer.contractAddress);
    if (!(previousMsl instanceof MslV6) || !(msl instanceof MslV6)) {
      throw new Error('Cross-currency replacement supports Ethereum v3.1/v3.2 loans only');
    }
    return new CrossCurrencyRenegotiation({
      previousMsl,
      msl,
      walletClient: this.wallet,
      publicClient: this.bcClient,
    });
  }

  async repayLoan({
    loan,
    loanId,
    nftReceiver,
  }: {
    loan: LoanToMslLoanType;
    loanId: bigint;
    nftReceiver?: Address;
  }) {
    return this.contracts.Msl(loan.contractAddress).repayLoan({
      loan: loanToMslLoan(loan),
      nftReceiver,
      loanId,
    });
  }

  async offers({
    limit = 20,
    cursor,
    sortBy = { field: OffersSortField.CreatedDate, order: Ordering.Desc },
    filterBy = {},
  }: model.ListOffersProps) {
    const { status, nft, collection, borrower, contractAddresses, ...fields } = filterBy;
    return await this.apiClient.listOffers({
      first: limit,
      after: cursor,
      sortBy,
      statuses: status,
      nfts: nft ? [nft] : [],
      collections: collection ? [collection] : [],
      borrowerAddress: borrower,
      contractAddresses: contractAddresses ?? [],
      ...fields,
    });
  }

  async loans({ limit = 20, cursor, ...rest }: model.ListLoansProps) {
    return await this.apiClient.listLoans({
      first: limit,
      after: cursor,
      ...rest,
      loansCurrencyAddresses: rest.loansCurrencyAddress ? [rest.loansCurrencyAddress] : undefined,
    });
  }

  async list({ nft }: { nft: number }) {
    return await this.apiClient.listNft({ nftId: nft });
  }

  async unlist({ nft }: { nft: number }) {
    return await this.apiClient.unlistNft({ nftId: nft });
  }

  async listings({
    collections,
    user,
    marketPlaces = [MarketplaceEnum.Gondi],
    limit = 20,
    cursor,
  }: model.ListListingsProps) {
    return await this.apiClient.listListings({
      collections,
      userFilter: user,
      marketplaceNames: marketPlaces,
      after: cursor,
      first: limit,
    });
  }

  async nftId(
    props: (
      | { slug: string; contractAddress?: never }
      | { slug?: never; contractAddress: Address }
    ) & { tokenId: bigint },
  ) {
    let result;
    if (props.slug) result = await this.apiClient.nftIdBySlugTokenId(props);
    if (props.contractAddress)
      result = await this.apiClient.nftIdByContractAddressAndTokenId(props);
    if (!result?.nft) {
      throw new Error(`invalid nft ${props}`);
    }
    return Number(result.nft.id);
  }

  /**
   * Lists collections, one page at a time, with their statistics; loan volumes are in
   * `statsCurrency` (native ETH when omitted).
   *
   * `statistics.bestOffer` is the collection's highest bid, its net amount in whole units of its
   * currency, or `null` when it has no active bid.
   *
   * @returns The page's collections and its `pageInfo`.
   */
  async collections(props: {
    statsCurrency?: Address;
    standards?: TokenStandardType[];
    collections?: number[];
    cursor?: string;
  }) {
    const { statsCurrency: currency = zeroAddress, collections, standards, cursor } = props;
    const {
      collections: { edges, pageInfo },
    } = await this.apiClient.collections({ currency, collections, standards, after: cursor });
    return {
      collections: edges.map(({ node }) => {
        const { highestBid, ...statistics } = node.statistics;
        const bestOffer = highestBid
          ? {
              amount: Number(formatUnits(highestBid.netAmount, highestBid.currency.decimals)),
              currency: highestBid.currency,
            }
          : null;
        return { ...node, statistics: { ...statistics, bestOffer } };
      }),
      pageInfo,
    };
  }

  async collectionId(props: { slug: string; contractAddress?: never }): Promise<number>;
  async collectionId(props: { slug?: never; contractAddress: Address }): Promise<number[]>;
  async collectionId(
    props:
      | {
          slug: string;
          contractAddress?: never;
        }
      | {
          slug?: never;
          contractAddress: Address;
        },
  ) {
    let result;
    if (props.slug) {
      result = await this.apiClient.collectionIdBySlug(props);
      if (!result?.collection) {
        throw new Error(`invalid collection ${props}`);
      }
      return Number(result.collection.id);
    }
    if (props.contractAddress) {
      result = await this.apiClient.collectionsIdByContractAddress(props);
      if (!result?.collections) {
        throw new Error(`invalid collection ${props}`);
      }
      return result.collections.map((collection) => Number(collection.id));
    }
  }

  /**
   * Lists trade orders — bids and listings — across the marketplaces GONDI indexes, newest first
   * unless `sortBy` says otherwise. Only active orders unless `statuses` is given.
   *
   * At least one of `collections`, `slugs`, `traits`, `nfts` or `makers` is required: the API refuses a
   * read of orders that nothing scopes, since it would sort every order GONDI indexes.
   *
   * The API answers this read without a session, but like every call on `Gondi` it signs the
   * wallet in first. The GONDI market maker reads the same data through its own sign-in-free client.
   *
   * @returns One page of orders, with the cursor of the next one.
   * @throws Error when none of `collections`, `slugs`, `traits`, `nfts` or `makers` is given.
   */
  async orders({
    side,
    collections,
    slugs,
    traits,
    nfts,
    makers,
    excludeMakers,
    currencies,
    statuses = [OrderStatusType.Active],
    matchMode,
    orderTypes,
    sortBy = [{ field: OrderSortField.CreatedDate, order: Ordering.Desc }],
    limit = 20,
    cursor,
  }: model.ListOrdersProps) {
    if (![collections, slugs, traits, nfts, makers].some((scope) => scope?.length)) {
      throw new Error('orders needs collections, slugs, traits, nfts or makers');
    }
    return this.apiClient.listOrders({
      side,
      collectionIds: collections,
      slugs,
      traitIds: traits,
      nfts,
      maker: makers,
      excludeMaker: excludeMakers,
      currencyAddresses: currencies,
      statuses,
      matchMode,
      orderTypes,
      sortBy,
      first: limit,
      after: cursor,
    });
  }

  /**
   * Reads what pricing and placing a bid or a listing on a collection needs: its id and contract
   * address, the Seaport conduit key its listings are approved through (zero for Seaport itself),
   * its floor (the cheapest active listing in `currencies`, any currency when omitted), its highest
   * bid that any item can fill, and its royalties (`required` ones must be paid as listing fees).
   *
   * Looks the collection up by slug, the lookup the API answers fastest.
   *
   * The API answers this read without a session, but like every call on `Gondi` it signs the
   * wallet in first. The GONDI market maker reads the same data through its own sign-in-free client.
   *
   * @throws Error when no collection has `slug`.
   */
  async collectionMarket({ slug, currencies }: { slug: string; currencies?: Address[] }) {
    const collection = await this.apiClient.collectionMarket({
      slug,
      currencyAddresses: currencies,
    });
    if (!collection) throw new Error(`invalid collection ${slug}`);
    return {
      collectionId: Number(collection.id),
      contractAddress: collection.contractData.contractAddress,
      seaportConduitKey: collection.seaportConduitKey,
      floorPrice: collection.statistics.minAskPrice ?? null,
      highestBid: collection.statistics.highestApplicableBid ?? null,
      royalties: collection.royalties,
    };
  }

  async collectionStepsById(props: { collectionId: number }) {
    const result = await this.apiClient.collectionStepsById(props);
    return result.steps;
  }

  /**
   * Lists the NFTs the wallet holds, one page at a time.
   *
   * @param args.after - The `pageInfo.endCursor` of the previous page; omit it for the first page.
   * @param args.includeInLoans - Also list the NFTs the wallet borrowed against in an active loan. Defaults to false.
   * @param args.includeInStash - Also list the NFTs the wallet holds in an old ERC721 wrapper stash. Defaults to false.
   * @param args.standards - The token standards to list. Defaults to ERC721 only.
   * @returns The page's NFTs, newest NFT id first, and its `pageInfo`.
   */
  async ownedNfts({
    after,
    includeInLoans,
    includeInStash,
    standards,
  }: OptionalNullable<
    Omit<OwnedNftsQueryVariables, 'owner'>,
    'includeInLoans' | 'includeInStash' | 'standards'
  > = {}) {
    const result = await this.apiClient.ownedNfts({
      owner: this.account.address,
      after,
      includeInLoans: includeInLoans ?? false,
      includeInStash: includeInStash ?? false,
      standards: standards ?? [TokenStandardType.Erc721],
    });
    const { edges: ownedNfts, pageInfo } = result.ownedNfts;
    return { ownedNfts: ownedNfts.map((edge) => edge.node), pageInfo };
  }

  async getRemainingLockupSeconds({ loan }: { loan: LoanToMslLoanType }) {
    return this.contracts.Msl(loan.contractAddress).getRemainingLockupSeconds({
      loan: loanToMslLoan(loan),
    });
  }

  async isEndLockedUp({
    loan,
  }: {
    loan: LoanToMslLoanType & { durationFromRenegotiationOrStart: bigint };
  }) {
    return this.contracts.Msl(loan.contractAddress).isEndLockedUp({
      loan,
    });
  }

  /**
   * The MultiSourceLoan address `makeSingleNftOffer`, `makeCollectionOffer` and
   * `makeTraitOffer` sign for on the wallet's chain when the caller names none:
   * the `to` a lender approves the principal for before publishing those offers.
   * v3.2 is the only version whose signed `LoanOffer` carries
   * `lenderRefinanceDisabled`, so a flagged offer signs for it and throws on a
   * chain without a v3.2 deployment; any other offer, or no offer, signs for the
   * default contract.
   */
  offerContractAddress({
    lenderRefinanceDisabled,
  }: {
    lenderRefinanceDisabled?: boolean | null;
  } = {}) {
    if (!lenderRefinanceDisabled) return this.getDefaults().Msl;
    const protectedMsl = getContracts(this.wallet.chain).MultiSourceLoan['3.2'];
    if (areSameAddress(protectedMsl, zeroAddress)) {
      throw new Error(
        `lenderRefinanceDisabled offers need MultiSourceLoan v3.2, not deployed on chain ${this.wallet.chain.id}`,
      );
    }
    return protectedMsl;
  }

  private getDefaults() {
    const contracts = getContracts(this.wallet.chain);
    return {
      // Ordinary offers stay on 3.1 by design; offerContractAddress routes lenderRefinanceDisabled offers to 3.2.
      Msl: contracts.MultiSourceLoan['3.1'],
      UserVault: contracts.UserVault['3'],
    };
  }

  async refinanceFullLoan({
    offer,
    loan,
    loanId,
  }: {
    offer: model.RenegotiationOffer;
    loan: LoanToMslLoanType;
    loanId: bigint;
  }) {
    return this.contracts.Msl(loan.contractAddress).refinanceFullLoan({
      offer: renegotiationToMslRenegotiation(offer, loanId),
      loan: loanToMslLoan(loan),
      signature: offer.signature,
    });
  }

  async refinancePartialLoan({
    offer,
    loan,
    loanId,
  }: {
    offer: model.RenegotiationOffer;
    loan: LoanToMslLoanType;
    loanId: bigint;
  }) {
    return this.contracts.Msl(loan.contractAddress).refinancePartialLoan({
      offer: renegotiationToMslRenegotiation(offer, loanId),
      loan: loanToMslLoan(loan),
    });
  }

  async addTranche({
    offer,
    loan,
    loanId,
  }: {
    offer: model.RenegotiationOffer;
    loan: LoanToMslLoanType;
    loanId: bigint;
  }) {
    return this.contracts.Msl(loan.contractAddress).addTranche({
      offer: renegotiationToMslRenegotiation(offer, loanId),
      loan: loanToMslLoan(loan),
      signature: offer.signature,
    });
  }

  /**
   * Delegate Multicall should be used when token is used as collateral for an active loan.
   * Multicall will be performed to the contract address of the first delegation.
   */
  async delegateMulticall(delegations: Parameters<Gondi['delegate']>[0][]) {
    const contractAddress = delegations[0].loan.contractAddress;
    return this.contracts.Msl(contractAddress).delegateMulticall(
      delegations.map((delegation) => ({
        ...delegation,
        loan: loanToMslLoan(delegation.loan),
      })),
    );
  }

  /** Delegate should be used when token is used as collateral for an active loan. */
  async delegate({
    loan,
    loanId,
    to,
    enable,
    rights,
  }: {
    loan: LoanToMslLoanType;
    loanId: bigint;
    to: Address;
    enable: boolean;
    rights?: Hash;
  }) {
    return this.contracts.Msl(loan.contractAddress).delegate({
      loan: loanToMslLoan(loan),
      loanId,
      to,
      rights,
      enable,
    });
  }

  /** RevokeDelegate should be used when token is not being used as collateral. */
  async revokeDelegate({
    to,
    collection,
    tokenId,
    contract: externalContract,
  }: {
    to: Address;
    collection: Address;
    tokenId: bigint;
    contract?: Address;
  }) {
    const contract = externalContract ?? this.getDefaults().Msl;
    return this.contracts.Msl(contract).revokeDelegate({ to, collection, tokenId });
  }

  /**
   * RevokeDelegationsAndEmitLoan should be used when token has been delegated without being revoked,
   * and a new loan wants to be emitted, erasing the delegations provided as argument in the same
   * transaction as the emit.
   *
   * @param delegations The token's delegations, as the API's `Delegation.delegateTo` and
   * `Delegation.rights` report them: each `{ to, rights }` is revoked with every rights value it
   * lists, and a bare address with the full-rights `zeroHash`.
   */
  async revokeDelegationsAndEmitLoan({
    delegations,
    emit,
  }: {
    delegations: readonly LoanDelegation[];
    emit: Parameters<Gondi['emitLoan']>[0];
  }) {
    await this.assertNftNotFlagged(emit);
    const contractAddress = emit.offerExecution[0].offer.contractAddress;
    return this.contracts.Msl(contractAddress).revokeDelegationsAndEmitLoan({ delegations, emit });
  }

  async liquidateLoan({ loan, loanId }: { loan: LoanToMslLoanType; loanId: bigint }) {
    return this.contracts
      .Msl(loan.contractAddress)
      .liquidateLoan({ loanId, loan: loanToMslLoan(loan) });
  }

  async placeBid({
    collectionContractAddress,
    tokenId,
    bid,
    auction,
  }: {
    collectionContractAddress: Address;
    tokenId: bigint;
    bid: bigint;
    auction: Auction;
  }) {
    const liquidator = await this.auctionLiquidator({
      auction,
      collectionContractAddress,
      tokenId,
    });
    return liquidator.placeBid({ collectionContractAddress, tokenId, bid, auction });
  }

  async settleAuction({ loan, auction }: { loan: LoanToMslLoanType; auction: Auction }) {
    const mslLoan = loanToMslLoan(loan);
    const liquidator = await this.auctionLiquidator({
      auction,
      collectionContractAddress: mslLoan.nftCollateralAddress,
      tokenId: mslLoan.nftCollateralTokenId,
    });
    return liquidator.settleAuction({ auction, loan: mslLoan });
  }

  async settleAuctionWithBuyout({ loan, auction }: { loan: LoanToMslLoanType; auction: Auction }) {
    const mslLoan = loanToMslLoan(loan);
    const liquidator = await this.auctionLiquidator({
      auction,
      collectionContractAddress: mslLoan.nftCollateralAddress,
      tokenId: mslLoan.nftCollateralTokenId,
    });
    return liquidator.settleAuctionWithBuyout({ auction, loan: mslLoan });
  }

  /** The liquidator contract running `auction` for the collateral `tokenId` of `collectionContractAddress`. */
  private auctionLiquidator({
    auction,
    collectionContractAddress,
    tokenId,
  }: {
    auction: Pick<Auction, 'loanAddress'>;
    collectionContractAddress: Address;
    tokenId: bigint;
  }) {
    return this.contracts.AllForCollateral({
      mslContractAddress: auction.loanAddress,
      collectionContractAddress,
      tokenId,
    });
  }

  async getAuctionRemainingLockupSeconds({
    auction,
  }: {
    auction: Pick<Auction, 'startTime' | 'loanAddress' | 'loanId'> &
      Partial<Pick<AuctionV8, 'buyoutWindow'>>;
  }) {
    return this.contracts.All(auction.loanAddress).getRemainingLockupSeconds({ auction });
  }

  /**
   * The bid refund in `token` that the auction liquidator of the loan contract at `loanAddress`
   * holds for `bidder` (the wallet by default) because returning it on an outbid failed.
   * Only contract version 3.2 holds refunds; older versions always read 0.
   */
  async getAuctionPendingRefund({
    loanAddress,
    token,
    bidder = this.account.address,
  }: {
    loanAddress: Address;
    token: Address;
    bidder?: Address;
  }) {
    const liquidator = this.contracts.All(loanAddress);
    if (!(liquidator instanceof AllV8)) return 0n;
    return liquidator.getPendingRefund({ bidder, token });
  }

  /**
   * Claims the wallet's bid refund in `token` from the auction liquidator of the loan contract at
   * `loanAddress`. Only contract version 3.2 holds refunds.
   */
  async claimAuctionRefund({ loanAddress, token }: { loanAddress: Address; token: Address }) {
    const liquidator = this.contracts.All(loanAddress);
    if (!(liquidator instanceof AllV8)) {
      throw new Error('Auction refunds are only held by contract version 3.2');
    }
    return liquidator.claimRefund({ token });
  }

  /**
   * Get the owner of an ERC 721 token.
   */
  async getOwner({ nftAddress, tokenId }: { nftAddress: Address; tokenId: bigint }) {
    const erc721 = this.contracts.ERC721(nftAddress);
    return erc721.contract.read.ownerOf([tokenId]);
  }

  /**
   * Get the balance of an ERC 1155 token id.
   */
  async balanceOf({ nftAddress, tokenId }: { nftAddress: Address; tokenId: bigint }) {
    const erc1155 = this.contracts.ERC1155(nftAddress);
    return erc1155.contract.read.balanceOf([this.wallet.account.address, tokenId]);
  }

  /** Whether the wallet has approved `to` as operator for every NFT of `nftAddress`. */
  async isApprovedNFTForAll({
    nftAddress,
    standard,
    to,
  }: {
    nftAddress: Address;
    standard: Parameters<Contracts['Nft']>[1];
    to: Address;
  }) {
    const nft = this.contracts.Nft(nftAddress, standard);
    return nft.contract.read.isApprovedForAll([this.account.address, to]);
  }

  /** Approves `to`, the contract that will pull the NFT, as operator for all of `nftAddress`. */
  async approveNFTForAll({
    nftAddress,
    standard,
    to,
  }: {
    nftAddress: Address;
    standard: Parameters<Contracts['Nft']>[1];
    to: Address;
  }) {
    const nft = this.contracts.Nft(nftAddress, standard);
    const txHash = await nft.safeContractWrite.setApprovalForAll([to, true]);

    return {
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitForSucceededReceipt(this.bcClient, txHash);
        const events = nft.parseEventLogs('ApprovalForAll', receipt.logs);
        if (events.length === 0) throw new Error(`${standard} approval for all not set`);
        return { ...events[0].args, ...receipt };
      },
    };
  }

  /**
   * Transfer an NFT to another wallet. The sender is the connected wallet account.
   * Supports ERC721 (default), ERC1155, naked CryptoPunks and old (pre-ERC721) collections.
   * `amount` only applies to ERC1155 transfers.
   */
  async transferNFT({
    to,
    nftAddress,
    tokenId,
    standard = 'ERC721',
    amount = 1n,
  }: {
    to: Address;
    nftAddress: Address;
    tokenId: bigint;
    standard?: model.TransferNftStandard;
    amount?: bigint;
  }) {
    const from = this.wallet.account.address;
    const buildTransferResult = <TEventArgs extends object>(
      txHash: Hash,
      getTransferEvents: (logs: TransactionReceipt['logs']) => { args: TEventArgs }[],
    ) => ({
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitForSucceededReceipt(this.bcClient, txHash);
        const events = getTransferEvents(receipt.logs);
        if (events.length === 0) throw new Error(`${standard} transfer failed`);
        return { ...events[0].args, ...receipt };
      },
    });

    if (standard === 'ERC1155') {
      const nft = this.contracts.ERC1155(nftAddress);
      const txHash = await nft.safeContractWrite.safeTransferFrom([
        from,
        to,
        tokenId,
        amount,
        zeroHex,
      ]);
      return buildTransferResult(txHash, (logs) => nft.parseEventLogs('TransferSingle', logs));
    }
    if (standard === 'CryptoPunks') {
      const cryptopunks = this.contracts.Cryptopunks(nftAddress);
      const txHash = await cryptopunks.safeContractWrite.transferPunk([to, tokenId]);
      return buildTransferResult(txHash, (logs) =>
        cryptopunks.parseEventLogs('PunkTransfer', logs),
      );
    }
    if (standard === 'OldERC721') {
      const nft = this.contracts.OldERC721(nftAddress);
      const txHash = await nft.safeContractWrite.transfer([to, tokenId]);
      return buildTransferResult(txHash, (logs) => nft.parseEventLogs('Transfer', logs));
    }
    const nft = this.contracts.ERC721(nftAddress);
    const txHash = await nft.safeContractWrite.safeTransferFrom([from, to, tokenId]);
    return buildTransferResult(txHash, (logs) => nft.parseEventLogs('Transfer', logs));
  }

  /** Whether the wallet's allowance of `tokenAddress` to `to` covers `amount`. */
  async isApprovedToken({
    tokenAddress,
    amount,
    to,
  }: {
    tokenAddress: Address;
    amount: bigint;
    to: Address;
  }) {
    const erc20 = this.contracts.ERC20(tokenAddress);
    return (await erc20.contract.read.allowance([this.account.address, to])) >= amount;
  }

  /** Approves `to`, the contract that will pull it, to spend `amount` (default unlimited). */
  async approveToken({
    tokenAddress,
    amount = model.MAX_NUMBER,
    to,
  }: {
    tokenAddress: Address;
    amount?: bigint;
    to: Address;
  }) {
    const erc20 = this.contracts.ERC20(tokenAddress);
    const txHash = await erc20.safeContractWrite.approve([to, amount]);

    return {
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitForSucceededReceipt(this.bcClient, txHash);
        const events = erc20.parseEventLogs('Approval', receipt.logs);
        if (events.length === 0) throw new Error('ERC20 approval not set');
        return { ...events[0].args, ...receipt };
      },
    };
  }

  /** The wallet's allowance of `tokenAddress` to `to`. */
  async currencyAllowance({ tokenAddress, to }: { tokenAddress: Address; to: Address }) {
    const erc20 = this.contracts.ERC20(tokenAddress);
    return await erc20.contract.read.allowance([this.account.address, to]);
  }

  async currencyBalance({ tokenAddress }: { tokenAddress: Address }) {
    const erc20 = this.contracts.ERC20(tokenAddress);
    return await erc20.contract.read.balanceOf([this.account.address]);
  }

  async createUserVault({
    nfts,
    currencies = [],
  }: {
    nfts: CreateVaultNfts;
    currencies?: CreateVaultCurrencies;
  }) {
    return this._createUserVault({ nfts, currencies });
  }
  async _createUserVault({
    nfts,
    currencies = [],
    userVaultAddress,
  }: {
    nfts: CreateVaultNfts;
    currencies?: CreateVaultCurrencies;
    userVaultAddress?: Address;
  }) {
    const userVault = userVaultAddress ?? this.getDefaults().UserVault;
    return this.contracts.UserVault(userVault).createVault(nfts, currencies);
  }

  async depositUserVaultERC721s({
    userVaultAddress,
    ...data
  }: { userVaultAddress?: Address } & DepositERC721sArgs) {
    const userVault = userVaultAddress ?? this.getDefaults().UserVault;
    return this.contracts.UserVault(userVault).depositERC721s(data);
  }

  async depositUserVaultERC1155s({
    userVaultAddress,
    ...data
  }: { userVaultAddress?: Address } & DepositERC1155sArgs) {
    const userVault = userVaultAddress ?? this.getDefaults().UserVault;
    return this.contracts.UserVault(userVault).depositERC1155s(data);
  }

  async depositUserVaultERC20({
    userVaultAddress,
    ...data
  }: { userVaultAddress?: Address } & DepositERC20Args) {
    const userVault = userVaultAddress ?? this.getDefaults().UserVault;
    return this.contracts.UserVault(userVault).depositERC20(data);
  }

  async burnUserVaultAndWithdraw({
    userVaultAddress,
    ...data
  }: { userVaultAddress?: Address } & BurnAndWithdrawArgs) {
    const userVault = userVaultAddress ?? this.getDefaults().UserVault;
    return this.contracts.UserVault(userVault).burnAndWithdraw(data);
  }

  async wrapOldERC721({ collection, tokenId }: wrapOldERC721Args) {
    const wrapperAddress = await this.apiClient.getWrapperAddress(collection);
    const wrapper = this.contracts.OldERC721Wrapper(wrapperAddress);
    const naked = this.contracts.OldERC721(collection.contractData.contractAddress);
    const stashAddress = await wrapper.contract.read.stashAddress([this.wallet.account.address]);
    const currentOwner = await naked.contract.read.ownerOf([tokenId]);
    if (areSameAddress(currentOwner, this.wallet.account.address)) {
      const txTransfer = await naked.safeContractWrite.transfer([stashAddress, tokenId]);
      await minedTransaction(this.bcClient, txTransfer).waitTxInBlock();
    } else if (!areSameAddress(currentOwner, stashAddress)) {
      throw new Error('NFT not owned');
    }
    return await wrapper.wrapOldERC721({ tokenId });
  }

  async unwrapOldERC721({ collection, tokenId }: wrapOldERC721Args) {
    const wrapperAddress = await this.apiClient.getWrapperAddress(collection);
    const wrapper = this.contracts.OldERC721Wrapper(wrapperAddress);

    return await wrapper.unwrap(tokenId);
  }

  /**
   * Where the wallet's CryptoPunk `tokenId` stands on its way into CryptoPunks 721, read from
   * chain: `'wallet'` while the wallet holds it naked, `'stash'` once it sits in the wallet's
   * Stash waiting for {@link wrapPunk721}, `'wrapped'` once the wallet holds its 721 token, and
   * `'other'` when none of these holds.
   *
   * IMPLEMENTATION NOTE: the punks market's `punkIndexToAddress` names the punk's holder and
   * `CryptoPunks721.punkProxyForUser` the wallet's Stash, deployed or not yet; a wrapped punk is
   * held by the 721 contract, which mints its token to the wallet
   * (https://721.cryptopunks.app, https://etherscan.io/address/0x000000000000003607fce1ac9e043a86675c5c2f#code).
   */
  async punk721WrapState({ tokenId }: { tokenId: bigint }): Promise<Punk721WrapState> {
    return (await this._punk721Holding(tokenId)).state;
  }

  /**
   * Moves the wallet's naked CryptoPunk `tokenId` into its Stash, the first of the two
   * transactions that wrap it into CryptoPunks 721. Refuses a punk the wallet does not hold.
   */
  async transferPunkToStash721({ tokenId }: { tokenId: bigint }) {
    const { state, stash, punksAddress } = await this._punk721Holding(tokenId);
    return this._writeInState(
      { state, expected: 'wallet', refusal: `Punk ${tokenId} is not held by the wallet` },
      () =>
        this.contracts.Cryptopunks(punksAddress).safeContractWrite.transferPunk([stash, tokenId]),
    );
  }

  /**
   * Wraps the CryptoPunk `tokenId` waiting in the wallet's Stash into CryptoPunks 721, minting
   * its 721 token to the wallet. Refuses a punk that is not in the Stash: move it there first
   * with {@link transferPunkToStash721}.
   */
  async wrapPunk721({ tokenId }: { tokenId: bigint }) {
    const { state, wrapperAddress } = await this._punk721Holding(tokenId);
    return this._writeInState(
      { state, expected: 'stash', refusal: `Punk ${tokenId} is not in the wallet's Stash` },
      () => this.contracts.Cryptopunks721(wrapperAddress).safeContractWrite.wrapPunk([tokenId]),
    );
  }

  /**
   * Unwraps the wallet's CryptoPunks 721 token `tokenId` back into a naked CryptoPunk: the 721
   * contract burns the token and hands the punk to the wallet, in one transaction with no
   * approval. Refuses unless the wallet holds the 721 token, so a token held by a loan, a vault
   * or someone else is never sent.
   */
  async unwrapPunk721({ tokenId }: { tokenId: bigint }) {
    const { state, wrapperAddress } = await this._punk721Holding(tokenId);
    return this._writeInState(
      { state, expected: 'wrapped', refusal: `Punk ${tokenId} is not wrapped in the wallet` },
      () => this.contracts.Cryptopunks721(wrapperAddress).safeContractWrite.unwrapPunk([tokenId]),
    );
  }

  /**
   * Where the wallet's CryptoPunk `tokenId` stands on its way into the legacy Wrapped CryptoPunks
   * contract, read from chain: `'wallet'` while the wallet holds it naked, `'proxy'` once it sits
   * in the wallet's registered proxy waiting for {@link mintWrappedPunk}, `'wrapped'` once the
   * wallet holds its Wrapped CryptoPunks token, and `'other'` when none of these holds.
   *
   * IMPLEMENTATION NOTE: the punks market's `punkIndexToAddress` names the punk's holder and
   * `WrappedPunk.proxyInfo` the wallet's proxy (the zero address until `registerProxy`); a
   * wrapped punk is held by the wrapper contract, which mints its token to the wallet
   * (https://www.wrappedpunks.com/about,
   * https://etherscan.io/address/0xb7f7f6c52f2e2fdb1963eab30438024864c313f6#code).
   */
  async wrappedPunkState({ tokenId }: { tokenId: bigint }): Promise<WrappedPunkState> {
    return (await this._wrappedPunkHolding(tokenId)).state;
  }

  /**
   * Whether the wallet has registered its Wrapped CryptoPunks proxy, which wrapping a punk into
   * that contract needs once per wallet ({@link registerWrappedPunkProxy}).
   */
  async hasWrappedPunkProxy() {
    const { WrappedPunks: wrapperAddress } = getContracts(this.wallet.chain);
    const proxy = await this.contracts
      .WrappedPunks(wrapperAddress)
      .contract.read.proxyInfo([this.wallet.account.address]);
    return !areSameAddress(proxy, zeroAddress);
  }

  /**
   * Registers the wallet's Wrapped CryptoPunks proxy, the one-time transaction before any punk can
   * be moved into it. Refuses a wallet that already has one: the contract would revert.
   */
  async registerWrappedPunkProxy() {
    if (await this.hasWrappedPunkProxy()) {
      throw new Error('The wallet already has a Wrapped CryptoPunks proxy');
    }
    const { WrappedPunks: wrapperAddress } = getContracts(this.wallet.chain);
    const txHash = await this.contracts
      .WrappedPunks(wrapperAddress)
      .safeContractWrite.registerProxy([]);
    return minedTransaction(this.bcClient, txHash);
  }

  /**
   * Moves the wallet's naked CryptoPunk `tokenId` into its Wrapped CryptoPunks proxy, the step
   * before {@link mintWrappedPunk}. Refuses a punk the wallet does not hold, and a wallet with no
   * proxy, which would send the punk to the zero address.
   */
  async transferPunkToWrappedPunkProxy({ tokenId }: { tokenId: bigint }) {
    const { state, proxy, punksAddress } = await this._wrappedPunkHolding(tokenId);
    return this._writeInState(
      { state, expected: 'wallet', refusal: `Punk ${tokenId} is not held by the wallet` },
      () => {
        if (areSameAddress(proxy, zeroAddress)) {
          throw new Error('The wallet has no Wrapped CryptoPunks proxy');
        }
        return this.contracts
          .Cryptopunks(punksAddress)
          .safeContractWrite.transferPunk([proxy, tokenId]);
      },
    );
  }

  /**
   * Wraps the CryptoPunk `tokenId` waiting in the wallet's proxy into Wrapped CryptoPunks, minting
   * its token to the wallet. Refuses a punk that is not in the proxy.
   */
  async mintWrappedPunk({ tokenId }: { tokenId: bigint }) {
    const { state, wrapperAddress } = await this._wrappedPunkHolding(tokenId);
    return this._writeInState(
      {
        state,
        expected: 'proxy',
        refusal: `Punk ${tokenId} is not in the wallet's Wrapped CryptoPunks proxy`,
      },
      () => this.contracts.WrappedPunks(wrapperAddress).safeContractWrite.mint([tokenId]),
    );
  }

  /**
   * Unwraps the wallet's Wrapped CryptoPunks token `tokenId` back into a naked CryptoPunk: the
   * contract burns the token and hands the punk to the wallet, in one transaction. Refuses unless
   * the wallet holds the token, so one held by a loan, a vault or someone else is never sent.
   */
  async burnWrappedPunk({ tokenId }: { tokenId: bigint }) {
    const { state, wrapperAddress } = await this._wrappedPunkHolding(tokenId);
    return this._writeInState(
      { state, expected: 'wrapped', refusal: `Punk ${tokenId} is not wrapped in the wallet` },
      () => this.contracts.WrappedPunks(wrapperAddress).safeContractWrite.burn([tokenId]),
    );
  }

  /** The punk's legacy wrap state with the addresses its wrap and unwrap transactions need. */
  private async _wrappedPunkHolding(tokenId: bigint) {
    const { WrappedPunks: wrapperAddress } = getContracts(this.wallet.chain);
    const wrapper = this.contracts.WrappedPunks(wrapperAddress);
    const { holding, proxy, punksAddress } = await this._punkHolding(tokenId, {
      wrapperAddress,
      readProxy: () => wrapper.contract.read.proxyInfo([this.wallet.account.address]),
      readOwner: () => wrapper.contract.read.ownerOf([tokenId]),
    });
    return { state: holding, proxy, punksAddress, wrapperAddress };
  }

  /** The punk's wrap state with the addresses the wrap and unwrap transactions need. */
  private async _punk721Holding(tokenId: bigint) {
    const { Cryptopunks721: wrapperAddress } = getContracts(this.wallet.chain);
    const wrapper = this.contracts.Cryptopunks721(wrapperAddress);
    const { holding, proxy, punksAddress } = await this._punkHolding(tokenId, {
      wrapperAddress,
      readProxy: () => wrapper.contract.read.punkProxyForUser([this.wallet.account.address]),
      readOwner: () => wrapper.contract.read.ownerOf([tokenId]),
    });
    return { state: PUNK_721_WRAP_STATES[holding], stash: proxy, punksAddress, wrapperAddress };
  }

  /**
   * Where the wallet's CryptoPunk `tokenId` sits relative to the wrapper at `wrapperAddress`, read
   * from chain, with the wallet's proxy for that wrapper (`readProxy`, the zero address when it
   * has none) and the punks market address. `readOwner` reads the wrapped token's owner, and is
   * only called when the wrapper holds the punk.
   */
  private async _punkHolding(
    tokenId: bigint,
    {
      wrapperAddress,
      readProxy,
      readOwner,
    }: {
      wrapperAddress: Address;
      readProxy: () => Promise<Address>;
      readOwner: () => Promise<Address>;
    },
  ) {
    const { Cryptopunks: punksAddress } = getContracts(this.wallet.chain);
    const account = this.wallet.account.address;
    const [holder, proxy] = await Promise.all([
      this.contracts.Cryptopunks(punksAddress).contract.read.punkIndexToAddress([tokenId]),
      readProxy(),
    ]);
    const holdingOf = async (): Promise<WrappedPunkState> => {
      if (areSameAddress(holder, account)) return 'wallet';
      if (!areSameAddress(proxy, zeroAddress) && areSameAddress(holder, proxy)) return 'proxy';
      const isWrapped =
        areSameAddress(holder, wrapperAddress) && areSameAddress(await readOwner(), account);
      return isWrapped ? 'wrapped' : 'other';
    };
    return { holding: await holdingOf(), proxy, punksAddress };
  }

  /**
   * Broadcasts `write` once the punk is in the `expected` state and returns the transaction to
   * wait on; refuses otherwise with `refusal` and the state the punk is in.
   */
  private async _writeInState<State extends string>(
    { state, expected, refusal }: { state: State; expected: State; refusal: string },
    write: () => Promise<Hash>,
  ) {
    if (state !== expected) {
      throw new Error(`${refusal} (${state})`);
    }
    return minedTransaction(this.bcClient, await write());
  }

  async buyWithSellAndRepay({
    repaymentCalldata,
    purchaseBundlerAddress,
    mslContractAddress,
    price,
    swapData,
  }: {
    repaymentCalldata: Hex;
    purchaseBundlerAddress?: Address;
    mslContractAddress: Address;
    price: bigint;
    swapData?: Maybe<Hex>;
  }) {
    const pb = this.contracts.PurchaseBundler(purchaseBundlerAddress, mslContractAddress);
    if (swapData && pb instanceof PurchaseBundlerV1) {
      throw new Error('Swap data is not supported for PurchaseBundler v1');
    }
    return await pb.executeSell({
      repaymentCalldata,
      price,
      swapData,
    });
  }

  async sellAndRepay({
    purchaseBundlerAddress,
    mslContractAddress,
    repaymentCalldata,
    swapData,
  }: {
    purchaseBundlerAddress?: Address;
    mslContractAddress: Address;
    repaymentCalldata: Hex;
    swapData?: Hex;
  }) {
    const pb = this.contracts.PurchaseBundler(purchaseBundlerAddress, mslContractAddress);
    if (swapData && pb instanceof PurchaseBundlerV1) {
      throw new Error('Swap data is not supported for PurchaseBundler v1');
    }
    return await pb.sell({
      repaymentCalldata,
      swapData,
    });
  }

  /**
   * Sells `nft` into `order`, a Native or OpenSea bid. The Gondi API builds the
   * sale calldata for both marketplaces, so OpenSea bids need no client-side
   * OpenSea credentials and no approval beyond the collateral's.
   *
   * With `useFeeFreeTicket`, the sale spends one of the seller's Gondi Tickets. The sale itself
   * still pays GONDI's fee, and GONDI pays that fee back to the seller with a weekly payout, after
   * reviewing the sale. When the bid takes no ticket, the API refuses with
   * `FEE_FREE_TICKET_NOT_USABLE` and nothing is sold.
   */
  async sellNft({
    order,
    nft,
    useFeeFreeTicket = false,
  }: {
    order: {
      id: string;
      /**
       * The order's currency as reported by the Gondi API. A native-currency order carries the
       * zero address on Ethereum, but a synthetic sentinel on other chains (`__HYPE_ADDRESS` on
       * HyperEVM, `__RETH_ADDRESS` on Robinhood) — check it with `isNativeCurrency`.
       */
      currencyAddress: Address;
      originalId: string;
      marketPlace: string;
      marketPlaceAddress: Address;
      price: bigint;
    };
    nft: {
      id: string;
      tokenId: bigint;
      collectionAddress: Address;
    };
    /** Spend one of the seller's Gondi Tickets, so GONDI pays its fee back after the sale. */
    useFeeFreeTicket?: boolean;
  }) {
    if (!isNative(order.marketPlace) && !isOpensea(order.marketPlace)) {
      throw new Error(`Sell not supported for marketplace ${order.marketPlace}`);
    }

    const { saleCalldata } = await this.apiClient.getSaleCalldata({
      orderId: Number(order.id),
      nftId: Number(nft.id),
      taker: this.wallet.account.address,
      useFeeFreeTicket,
    });

    if (!saleCalldata || isEmptyCalldata(saleCalldata))
      throw new Error(`No sale calldata available for order ${order.id}`);

    const value = isNativeCurrency(order.currencyAddress) ? order.price : 0n;
    const { txHash, waitTxInBlock } = await this.contracts
      .GenericContract(order.marketPlaceAddress)
      .sendTransactionData(saleCalldata, value);

    return {
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitTxInBlock();
        const events = parseEventLogs({
          abi: seaportABI,
          eventName: 'OrderFulfilled',
          logs: receipt.logs,
        });
        if (events.length === 0) {
          throw new Error('Sale not executed');
        }
        return receipt;
      },
    };
  }

  async getProtocolFee({ mslContractAddress }: { mslContractAddress: Address }) {
    return this.contracts.Msl(mslContractAddress).getProtocolFee();
  }
}

type MakeOfferType =
  | Omit<Awaited<ReturnType<Gondi['makeSingleNftOffer']>>, 'nftId'>
  | Omit<Awaited<ReturnType<Gondi['makeCollectionOffer']>>, 'collectionId'>
  | Omit<Awaited<ReturnType<Gondi['makeTraitOffer']>>, 'traitIds'>;

type OfferFromExecutionOffer = OptionalNullable<
  MakeOfferType,
  'borrowerAddress' | 'lenderAddress' | 'offerHash' | 'signature'
>;

type MakeRefinanceOfferProps = {
  publication?: LoanOfferPublicationInput;
  renegotiation: model.RenegotiationInput;
  contractAddress: Address;
} & (
  | {
      skipSignature?: never;
      withFallbackOffer?: never;
      principalAddress?: never;
      nftId?: never;
      maxSeniorRepayment?: never;
      private?: boolean;
    }
  | {
      skipSignature: true;
      withFallbackOffer?: never;
      principalAddress?: never;
      nftId?: never;
      maxSeniorRepayment?: never;
      private?: boolean;
    }
  | {
      skipSignature?: never;
      withFallbackOffer: true;
      principalAddress: Address;
      nftId: number;
      maxSeniorRepayment?: bigint;
      private?: false;
      borrowerAddress?: never;
    }
  | {
      skipSignature?: never;
      withFallbackOffer: true;
      principalAddress: Address;
      nftId: number;
      maxSeniorRepayment?: bigint;
      private: true;
      /** The loan's borrower: the private fallback is signed for this address only. */
      borrowerAddress: Address;
    }
);

export type CreateVaultNfts = {
  collection: Address;
  tokenIds: bigint[];
  amounts: bigint[];
  standard: NftStandard;
}[];
export type CreateVaultCurrencies = { address: Address; amount: bigint }[];

export type DepositERC1155sArgs = {
  vaultId: bigint;
  collection: Address;
  tokenIds: bigint[];
  amounts: bigint[];
};
export type DepositERC721sArgs = Omit<DepositERC1155sArgs, 'amounts'>;
export type DepositERC20Args = {
  vaultId: bigint;
  tokenAddress: Address;
  amount: bigint;
};
export type BurnAndWithdrawArgs = {
  vaultId: bigint;
  collections: Address[];
  tokenIds: bigint[];
  tokens?: Address[]; // erc20 tokens
  erc1155Collections?: Address[];
  erc1155TokenIds?: bigint[];
};

/** Where a CryptoPunk stands on its way into CryptoPunks 721; see `Gondi.punk721WrapState`. */
export type Punk721WrapState = 'wallet' | 'stash' | 'wrapped' | 'other';

/** Where a CryptoPunk stands on its way into Wrapped CryptoPunks; see `Gondi.wrappedPunkState`. */
export type WrappedPunkState = 'wallet' | 'proxy' | 'wrapped' | 'other';

/** CryptoPunks 721 calls the wallet's proxy its Stash. */
const PUNK_721_WRAP_STATES: Record<WrappedPunkState, Punk721WrapState> = {
  wallet: 'wallet',
  proxy: 'stash',
  wrapped: 'wrapped',
  other: 'other',
};

type wrapOldERC721Args = {
  collection: {
    contractData: { contractAddress: Address };
    wrapperCollections?: { contractData: { contractAddress: Address } }[];
  };
  tokenId: bigint;
};

export interface EmitLoanArgs {
  offerExecution: {
    offer: Omit<model.SingleNftOffer | model.CollectionOffer, 'nftId'>;
    amount?: bigint;
    lenderOfferSignature: Hash;
  }[];
  nftCollateralAddress: Address;
  tokenId: bigint;
  duration: bigint;
  principalReceiver?: Address;
  expirationTime?: bigint;
  callbackData?: Hex;
}
