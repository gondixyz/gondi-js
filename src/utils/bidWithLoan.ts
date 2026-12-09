import {
  Address,
  decodeFunctionData,
  encodeAbiParameters,
  hashTypedData,
  Hex,
  TypedDataDefinition,
  zeroAddress,
} from 'viem';
import { mainnet } from 'viem/chains';

import { ExecutionDataV7 } from '@/blockchain';
import { MslV6 } from '@/clients/contracts/MslV6';
import { PurchaseBundlerV2 } from '@/clients/contracts/PurchaseBundlerV2';
import { getContracts, getCurrencies } from '@/deploys';
import { multiSourceLoanAbi } from '@/generated/blockchain/v7';
import { BidWithLoanOrderInput, GetBidWithLoanFillQuery } from '@/generated/graphql';
import type { Gondi } from '@/gondi';
import { parametersAbi, seaportABI } from '@/utils/purchaseMarketplace';
import { areSameAddress } from '@/utils/string';

type Context = Pick<Gondi, 'wallet' | 'apiClient' | 'contracts'>;
type Offers = Parameters<Gondi['buyNowPayLater']>[0]['offers'];
type Nft = { contractAddress: Address; tokenId: bigint };
type Fill = GetBidWithLoanFillQuery['result'];
type Item = { itemType: number; token: Address; startAmount: bigint; endAmount: bigint };
type Ask = {
  parameters: {
    offer: readonly (Item & { identifierOrCriteria: bigint })[];
    consideration: readonly Item[];
  };
  signature: Hex;
};

const ERC721_ITEM = 2;
const ERC20_ITEM = 1;

/** A bid on one NFT that a loan pays for when its owner accepts. */
export type BidWithLoanInput = Nft & {
  /** What the owner is asked to list the NFT for, fees and royalties included. */
  price: bigint;
  /** The most the purchase bundler may pull from the bidder when the bid fills. */
  maxDownPayment: bigint;
  loanDuration: bigint;
  /** The signed loan offers backing the bid, in execution order, with the amount taken of each. */
  offers: Offers;
  amounts: bigint[];
  /** When the bid and the signed loan execution expire, in seconds. */
  expirationTime: bigint;
  /** When the bid starts, in seconds; now when omitted. */
  startTime?: bigint;
};

declare const checkedAcceptance: unique symbol;

/**
 * The two transactions that accept a bid with loan, checked against what the owner expects. Only
 * `bidWithLoanAcceptance` produces one, so the calls that send them cannot be handed an unchecked
 * API answer.
 */
export type BidWithLoanAcceptance = Fill & {
  orderId: number;
  readonly [checkedAcceptance]: true;
};

/**
 * Whether a Seaport item is worth the same from the order's start to its end. Seaport prices an
 * item linearly between `startAmount` and `endAmount`, so only a fixed one pays what it states.
 */
const isFixedAmount = (item: { startAmount: bigint; endAmount: bigint }) =>
  item.startAmount === item.endAmount;

/** Whether a Seaport item pays in `currency`, the ERC20 a bid with loan settles in. */
const isPayment = (item: Item, currency: Address) =>
  item.itemType === ERC20_ITEM && areSameAddress(item.token, currency);

/**
 * Whether a Seaport ask is the unsigned one a bid with loan dictates: it offers `nft` alone at a
 * fixed amount and asks only fixed payments in `currency`. Placing and accepting a bid both require
 * it; each adds its own checks on price, times, offerer and proceeds.
 */
const isDictatedAsk = (ask: Ask, nft: Nft, currency: Address) => {
  const [item] = ask.parameters.offer;
  return (
    ask.signature === '0x' &&
    ask.parameters.offer.length === 1 &&
    item.itemType === ERC721_ITEM &&
    areSameAddress(item.token, nft.contractAddress) &&
    item.identifierOrCriteria === nft.tokenId &&
    isFixedAmount(item) &&
    ask.parameters.consideration.every(
      (payment) => isPayment(payment, currency) && isFixedAmount(payment),
    )
  );
};

/** The chain's deployments a bid with loan runs on, refusing every chain but Ethereum. */
const route = (context: Context) => {
  if (context.wallet.chain.id !== mainnet.id)
    throw new Error('Bids with loan are only supported on Ethereum');
  const deployments = getContracts(context.wallet.chain);
  const msl = context.contracts.Msl(deployments.MultiSourceLoan['3.1']);
  if (!(msl instanceof MslV6)) throw new Error('Unsupported loan contract');
  return {
    msl,
    loanContract: deployments.MultiSourceLoan['3.1'],
    bundler: deployments.PurchaseBundler['3.1_PB_V2'],
    seaport: deployments.Seaport,
    currency: getCurrencies(context.wallet.chain).WETH_ADDRESS,
  };
};

type Route = ReturnType<typeof route>;

/** The ask and the bundler's counter-bid a signed callback matches on Seaport. */
const matchedOrders = (data: Hex) => {
  const decoded = decodeFunctionData({ abi: seaportABI, data });
  if (decoded.functionName !== 'matchAdvancedOrders')
    throw new Error('Unexpected marketplace execution');
  const [orders, criteria, , recipient] = decoded.args;
  if (orders.length !== 2 || criteria.length || !areSameAddress(recipient, zeroAddress))
    throw new Error('Unexpected marketplace order count or recipient');
  return { ask: orders[0], counterBid: orders[1] };
};

/**
 * Refuses a callback that would spend more than the bidder allowed, buy another NFT, or pay the
 * owner another price: the checks the bidder cannot leave to the API, since the callback is part
 * of what they sign.
 */
const assertBidWithLoanCallback = (
  { bundler, seaport, currency }: Route,
  input: BidWithLoanInput,
  callbackData: Hex,
) => {
  const callback = PurchaseBundlerV2.decodePurchaseCallback(callbackData);
  if (
    !areSameAddress(callback.reservoirExecutionInfo.module, seaport) ||
    !areSameAddress(callback.purchaseCurrency, currency) ||
    callback.reservoirExecutionInfo.value !== 0n ||
    callback.swapValue !== 0n ||
    callback.amount > input.maxDownPayment
  )
    throw new Error('Bid execution differs from the confirmed spending limits');
  const { ask, counterBid } = matchedOrders(callback.reservoirExecutionInfo.data);
  if (
    !isDictatedAsk(ask, input, currency) ||
    ask.parameters.consideration.reduce((sum, item) => sum + item.startAmount, 0n) !==
      input.price ||
    ask.parameters.startTime !== input.startTime ||
    ask.parameters.endTime !== input.expirationTime
  )
    throw new Error('Dictated listing differs from the confirmed bid');
  const payment = counterBid.parameters.offer;
  if (
    counterBid.signature !== '0x' ||
    !areSameAddress(counterBid.parameters.offerer, bundler) ||
    payment.length !== 1 ||
    !isPayment(payment[0], currency) ||
    !isFixedAmount(payment[0]) ||
    payment[0].startAmount < input.price
  )
    throw new Error('Counter-bid differs from the confirmed bid');
};

/** Rebuilds every loan field the bidder chose, around the callback the API built. */
const bidWithLoanExecution = (
  { bundler }: Route,
  input: BidWithLoanInput,
  callbackData: Hex,
): ExecutionDataV7 => ({
  offerExecution: input.offers.map((offer, index) => {
    if (!offer.signature || !offer.lenderAddress) throw new Error('Signed loan offer required');
    return {
      offer: {
        ...offer,
        lender: offer.lenderAddress,
        validators: offer.offerValidators,
        maxSeniorRepayment: offer.maxSeniorRepayment ?? 0n,
      },
      amount: input.amounts[index],
      lenderOfferSignature: offer.signature,
    };
  }),
  loanId: 0n,
  nftCollateralAddress: input.contractAddress,
  tokenId: input.tokenId,
  duration: input.loanDuration,
  expirationTime: input.expirationTime,
  principalReceiver: bundler,
  callbackData,
});

/**
 * Publishes a bid with loan: asks the API for the loan execution to sign, checks its callback
 * against the bid, rebuilds the rest locally, and signs only when the two agree.
 */
export const makeBidWithLoan = async (context: Context, bid: BidWithLoanInput) => {
  const deployments = route(context);
  const { msl, currency } = deployments;
  const input = { ...bid, startTime: bid.startTime ?? BigInt(Math.floor(Date.now() / 1000)) };
  const orderInput: BidWithLoanOrderInput = {
    contractAddress: input.contractAddress,
    tokenId: input.tokenId,
    price: input.price,
    currencyAddress: currency,
    loanDuration: input.loanDuration,
    offerIds: input.offers.map((offer) => offer.id),
    amounts: input.amounts,
    startTime: input.startTime,
    expirationTime: input.expirationTime,
  };
  const request = await context.apiClient.publishBidWithLoanOrder(orderInput);
  if (request.__typename !== 'SignatureRequest' || request.key !== 'emitSignature')
    throw new Error('Expected the loan execution to sign');
  const received = request.typedData as TypedDataDefinition;
  const callbackData = (received.message as { callbackData: Hex }).callbackData;
  assertBidWithLoanCallback(deployments, input, callbackData);
  const execution = bidWithLoanExecution(deployments, input, callbackData);
  if (hashTypedData(msl.getExecutionTypedData(execution)) !== hashTypedData(received))
    throw new Error('API authorization differs from the confirmed bid');
  orderInput.emitSignature = await msl.signExecutionData({ structToSign: execution });
  const order = await context.apiClient.publishBidWithLoanOrder(orderInput);
  if (order.__typename !== 'BidWithLoanOrder')
    throw new Error(`Unexpected API response ${order.__typename}`);
  return order;
};

/**
 * Fetches what the owner sends to accept bid with loan `orderId` and checks it before anything
 * is broadcast: the ask to validate is theirs, sells this NFT at fixed amounts and pays them at
 * least `minProceeds`, and the signed loan execution fills that same ask through the known bundler.
 */
export const bidWithLoanAcceptance = async (
  context: Context,
  { orderId, nft, minProceeds }: { orderId: number; nft: Nft; minProceeds: bigint },
): Promise<BidWithLoanAcceptance> => {
  const { bundler, seaport, currency } = route(context);
  const owner = context.wallet.account.address;
  const fill = await context.apiClient.getBidWithLoanFill(orderId);
  if (
    !areSameAddress(fill.seaportAddress, seaport) ||
    !areSameAddress(fill.purchaseBundlerAddress, bundler)
  )
    throw new Error('Unexpected marketplace or purchase bundler');
  const validate = decodeFunctionData({ abi: seaportABI, data: fill.validateCalldata });
  if (validate.functionName !== 'validate' || validate.args[0].length !== 1)
    throw new Error('Unexpected listing validation');
  const [listing] = validate.args[0];
  const { parameters } = listing;
  const proceeds = parameters.consideration
    .filter((payment) => areSameAddress(payment.recipient, owner))
    .reduce((sum, payment) => sum + payment.startAmount, 0n);
  if (
    !isDictatedAsk(listing, nft, currency) ||
    !areSameAddress(parameters.offerer, owner) ||
    proceeds < minProceeds
  )
    throw new Error('Listing to validate differs from the accepted bid');
  const emit = decodeFunctionData({ abi: multiSourceLoanAbi, data: fill.emitCalldata });
  if (emit.functionName !== 'emitLoan') throw new Error('Unexpected loan execution');
  const callback = PurchaseBundlerV2.decodePurchaseCallback(
    emit.args[0].executionData.callbackData,
  );
  const { ask } = matchedOrders(callback.reservoirExecutionInfo.data);
  if (
    !areSameAddress(callback.reservoirExecutionInfo.module, seaport) ||
    encodeAbiParameters([parametersAbi], [ask.parameters]) !==
      encodeAbiParameters([parametersAbi], [parameters])
  )
    throw new Error('Loan execution fills another listing');
  return { ...fill, orderId } as BidWithLoanAcceptance;
};

/** Sends the first acceptance transaction: the owner validates the dictated ask on Seaport. */
export const validateBidWithLoanAsk = (context: Context, acceptance: BidWithLoanAcceptance) =>
  context.contracts
    .GenericContract(acceptance.seaportAddress)
    .sendTransactionData(acceptance.validateCalldata, 0n);

/** Sends the second acceptance transaction: the bundler emits the bidder's loan and buys the NFT. */
export const fillBidWithLoan = (context: Context, acceptance: BidWithLoanAcceptance) =>
  context.contracts
    .PurchaseBundler(acceptance.purchaseBundlerAddress, route(context).loanContract)
    .buy({ emitCalldata: acceptance.emitCalldata, value: 0n });
