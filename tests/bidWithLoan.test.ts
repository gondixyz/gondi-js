import { beforeEach, expect, mock, test } from 'bun:test';
import { Address, encodeAbiParameters, encodeFunctionData, Hex, zeroAddress, zeroHash } from 'viem';
import { mainnet, sepolia } from 'viem/chains';

import { stubGondi } from './utils/gondiStub';
import { MslV6 } from '@/clients/contracts/MslV6';
import { PurchaseBundlerV2 } from '@/clients/contracts/PurchaseBundlerV2';
import { getContracts, getCurrencies } from '@/deploys';
import { multiSourceLoanAbi } from '@/generated/blockchain/v7';
import type { BidWithLoanInput } from '@/utils/bidWithLoan';
import { seaportABI } from '@/utils/purchaseMarketplace';

const deployments = getContracts(mainnet);
const { WETH_ADDRESS } = getCurrencies(mainnet);
const bundler = deployments.PurchaseBundler['3.1_PB_V2'];
const bidder: Address = '0x0000000000000000000000000000000000000001';
const owner: Address = '0x0000000000000000000000000000000000000002';
const lender: Address = '0x0000000000000000000000000000000000000003';
const feeRecipient: Address = '0x0000000000000000000000000000000000000004';
const collection: Address = '0x0000000000000000000000000000000000000005';
const PRICE = 1000n;
const FEE = 25n;
const PRINCIPAL = 600n;
const DOWN_PAYMENT = 410n;

const bid: BidWithLoanInput = {
  contractAddress: collection,
  tokenId: 77n,
  price: PRICE,
  maxDownPayment: DOWN_PAYMENT,
  loanDuration: 100n,
  offers: [
    {
      id: 'offer-1',
      offerId: 1n,
      lenderAddress: lender,
      fee: 0n,
      capacity: 0n,
      nftCollateralAddress: collection,
      nftCollateralTokenId: 77n,
      principalAddress: WETH_ADDRESS,
      principalAmount: PRINCIPAL,
      aprBps: 500n,
      expirationTime: 9000n,
      duration: 100n,
      maxSeniorRepayment: 0n,
      offerValidators: [],
      signature: '0x12',
    },
  ] as never,
  amounts: [PRINCIPAL],
  startTime: 1000n,
  expirationTime: 5000n,
};

/** The ask the API dictates for the owner, with every field a test can vary. */
const askParameters = ({
  tokenId = bid.tokenId,
  sellerAmount = PRICE - FEE,
  sellerEndAmount = sellerAmount,
  offerer = owner,
}: {
  tokenId?: bigint;
  sellerAmount?: bigint;
  sellerEndAmount?: bigint;
  offerer?: Address;
} = {}) => ({
  offerer,
  zone: zeroAddress,
  offer: [
    {
      itemType: 2,
      token: collection,
      identifierOrCriteria: tokenId,
      startAmount: 1n,
      endAmount: 1n,
    },
  ],
  consideration: [
    {
      itemType: 1,
      token: WETH_ADDRESS,
      identifierOrCriteria: 0n,
      startAmount: sellerAmount,
      endAmount: sellerEndAmount,
      recipient: offerer,
    },
    {
      itemType: 1,
      token: WETH_ADDRESS,
      identifierOrCriteria: 0n,
      startAmount: FEE,
      endAmount: FEE,
      recipient: feeRecipient,
    },
  ],
  orderType: 0,
  startTime: 1000n,
  endTime: 5000n,
  zoneHash: zeroHash,
  salt: 0n,
  conduitKey: zeroHash,
  totalOriginalConsiderationItems: 2n,
});

const counterBidParameters = {
  offerer: bundler,
  zone: zeroAddress,
  offer: [
    {
      itemType: 1,
      token: WETH_ADDRESS,
      identifierOrCriteria: 0n,
      startAmount: PRICE,
      endAmount: PRICE,
    },
  ],
  consideration: [
    {
      itemType: 2,
      token: collection,
      identifierOrCriteria: bid.tokenId,
      startAmount: 1n,
      endAmount: 1n,
      recipient: bundler,
    },
  ],
  orderType: 0,
  startTime: 1000n,
  endTime: 5000n,
  zoneHash: zeroHash,
  salt: 0n,
  conduitKey: zeroHash,
  totalOriginalConsiderationItems: 1n,
};

/** The signed callback: the ask, unsigned, matched against the bundler's counter-bid. */
const callbackData = ({
  ask = askParameters(),
  counterBid = counterBidParameters,
  amount = DOWN_PAYMENT,
}: {
  ask?: ReturnType<typeof askParameters>;
  counterBid?: typeof counterBidParameters;
  amount?: bigint;
} = {}): Hex =>
  encodeAbiParameters([PurchaseBundlerV2.EXECUTION_INFO], [
    {
      reservoirExecutionInfo: {
        module: deployments.Seaport,
        data: encodeFunctionData({
          abi: seaportABI,
          functionName: 'matchAdvancedOrders',
          args: [
            [
              { parameters: ask, numerator: 1n, denominator: 1n, signature: '0x', extraData: '0x' },
              {
                parameters: counterBid,
                numerator: 1n,
                denominator: 1n,
                signature: '0x',
                extraData: '0x',
              },
            ],
            [],
            [],
            zeroAddress,
          ],
        }),
        value: 0n,
      },
      contractMustBeOwner: true,
      purchaseCurrency: WETH_ADDRESS,
      amount,
      swapData: '0x',
      swapValue: 0n,
      maxSlippage: 0n,
    },
  ] as never);

/** A stand-in for the loan contract's typed data, over the fields the tests vary. */
const typedData = (message: { duration: bigint; callbackData: Hex }) => ({
  domain: { name: 'GONDI_MULTI_SOURCE_LOAN', chainId: 1, verifyingContract: zeroAddress },
  primaryType: 'ExecutionData' as const,
  types: {
    ExecutionData: [
      { name: 'duration', type: 'uint256' },
      { name: 'callbackData', type: 'bytes' },
    ],
  },
  message,
});

const signExecutionData = mock(async () => '0xsigned');
const msl = Object.assign(Object.create(MslV6.prototype), {
  getExecutionTypedData: typedData,
  signExecutionData,
});
const publish = mock();
const getFill = mock();
const sendTransactionData = mock(async () => ({ txHash: '0xvalidate' }));
const buy = mock(async () => ({ txHash: '0xbuy' }));
const GenericContract = mock(() => ({ sendTransactionData }));
const PurchaseBundler = mock(() => ({ buy }));
const gondiAs = (address: Address, chain: typeof mainnet | typeof sepolia = mainnet) =>
  stubGondi({
    wallet: { account: { address }, chain },
    apiClient: { publishBidWithLoanOrder: publish, getBidWithLoanFill: getFill },
    contracts: { Msl: () => msl, GenericContract, PurchaseBundler },
  });

/** Answers the first publish with the execution to sign and the second with the stored bid. */
const apiAnswers = (message: { duration: bigint; callbackData: Hex }) => {
  publish.mockResolvedValueOnce({
    __typename: 'SignatureRequest',
    key: 'emitSignature',
    typedData: typedData(message),
  });
  publish.mockResolvedValueOnce({ __typename: 'BidWithLoanOrder', downPayment: DOWN_PAYMENT });
};

const validateCalldata = (ask = askParameters()) =>
  encodeFunctionData({
    abi: seaportABI,
    functionName: 'validate',
    args: [[{ parameters: ask, signature: '0x' }]],
  });

const emitCalldata = (callback = callbackData()) =>
  encodeFunctionData({
    abi: multiSourceLoanAbi,
    functionName: 'emitLoan',
    args: [
      {
        executionData: {
          offerExecution: [],
          loanId: 0n,
          nftCollateralAddress: collection,
          tokenId: bid.tokenId,
          duration: bid.loanDuration,
          expirationTime: bid.expirationTime,
          principalReceiver: bundler,
          callbackData: callback,
        },
        borrower: bidder,
        borrowerOfferSignature: '0x12',
      },
    ],
  } as never);

const fill = (overrides: object = {}) => ({
  seaportAddress: deployments.Seaport,
  validateCalldata: validateCalldata(),
  purchaseBundlerAddress: bundler,
  emitCalldata: emitCalldata(),
  ...overrides,
});

const acceptance = { orderId: 9, nft: { contractAddress: collection, tokenId: bid.tokenId } };

beforeEach(() => {
  for (const stub of [publish, getFill, signExecutionData, sendTransactionData, buy])
    stub.mockClear();
  publish.mockReset();
});

test('signs the loan execution and publishes it when the API terms match the bid', async () => {
  apiAnswers({ duration: bid.loanDuration, callbackData: callbackData() });

  await gondiAs(bidder).makeBidWithLoan(bid);

  expect(publish.mock.calls[1][0].emitSignature).toBe('0xsigned');
});

test('refuses a callback that pulls more than the confirmed down payment', async () => {
  apiAnswers({
    duration: bid.loanDuration,
    callbackData: callbackData({ amount: DOWN_PAYMENT + 1n }),
  });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('spending limits');
});

test('refuses a dictated listing for another token', async () => {
  apiAnswers({
    duration: bid.loanDuration,
    callbackData: callbackData({ ask: askParameters({ tokenId: 78n }) }),
  });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('Dictated listing');
});

test('refuses a dictated listing at another price', async () => {
  apiAnswers({
    duration: bid.loanDuration,
    callbackData: callbackData({ ask: askParameters({ sellerAmount: PRICE }) }),
  });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('Dictated listing');
});

test('refuses a dictated listing whose price decays', async () => {
  apiAnswers({
    duration: bid.loanDuration,
    callbackData: callbackData({ ask: askParameters({ sellerEndAmount: 0n }) }),
  });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('Dictated listing');
});

test('refuses a counter-bid whose payment decays', async () => {
  const [payment] = counterBidParameters.offer;
  apiAnswers({
    duration: bid.loanDuration,
    callbackData: callbackData({
      counterBid: { ...counterBidParameters, offer: [{ ...payment, endAmount: 0n }] },
    }),
  });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('Counter-bid');
});

test('refuses loan terms that differ from the ones rebuilt locally', async () => {
  apiAnswers({ duration: bid.loanDuration + 1n, callbackData: callbackData() });

  await expect(gondiAs(bidder).makeBidWithLoan(bid)).rejects.toThrow('API authorization');
});

test('does not sign when a check fails', async () => {
  apiAnswers({ duration: bid.loanDuration + 1n, callbackData: callbackData() });

  await gondiAs(bidder)
    .makeBidWithLoan(bid)
    .catch(() => undefined);

  expect(signExecutionData).not.toHaveBeenCalled();
});

test('refuses another chain than Ethereum', async () => {
  await expect(gondiAs(bidder, sepolia).makeBidWithLoan(bid)).rejects.toThrow('only supported');
});

test('returns the acceptance when the fill sells the owner’s NFT for enough', async () => {
  getFill.mockResolvedValueOnce(fill());

  const prepared = await gondiAs(owner).prepareBidWithLoanAcceptance({
    ...acceptance,
    minProceeds: PRICE - FEE,
  });

  expect(prepared.orderId).toBe(9);
});

test('refuses a listing to validate that another wallet offers', async () => {
  getFill.mockResolvedValueOnce(fill());

  await expect(
    gondiAs(bidder).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n }),
  ).rejects.toThrow('Listing to validate');
});

test('refuses a listing that pays the owner less than expected', async () => {
  getFill.mockResolvedValueOnce(fill());

  await expect(
    gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: PRICE }),
  ).rejects.toThrow('Listing to validate');
});

test('refuses a listing whose payment to the owner decays', async () => {
  const decaying = askParameters({ sellerEndAmount: 0n });
  getFill.mockResolvedValueOnce(
    fill({
      validateCalldata: validateCalldata(decaying),
      emitCalldata: emitCalldata(callbackData({ ask: decaying })),
    }),
  );

  await expect(
    gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n }),
  ).rejects.toThrow('Listing to validate');
});

test('refuses a listing to validate for another token', async () => {
  const otherToken = askParameters({ tokenId: 78n });
  getFill.mockResolvedValueOnce(
    fill({
      validateCalldata: validateCalldata(otherToken),
      emitCalldata: emitCalldata(callbackData({ ask: otherToken })),
    }),
  );

  await expect(
    gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n }),
  ).rejects.toThrow('Listing to validate');
});

test('refuses a loan execution that fills another listing', async () => {
  getFill.mockResolvedValueOnce(
    fill({
      emitCalldata: emitCalldata(callbackData({ ask: askParameters({ sellerAmount: 1n }) })),
    }),
  );

  await expect(
    gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n }),
  ).rejects.toThrow('another listing');
});

test('refuses an unknown purchase bundler', async () => {
  getFill.mockResolvedValueOnce(fill({ purchaseBundlerAddress: feeRecipient }));

  await expect(
    gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n }),
  ).rejects.toThrow('Unexpected marketplace');
});

/** An acceptance as the owner gets it: only the checked call produces one. */
const prepare = async () => {
  getFill.mockResolvedValueOnce(fill());
  return gondiAs(owner).prepareBidWithLoanAcceptance({ ...acceptance, minProceeds: 0n });
};

test('validating sends the listing calldata to Seaport', async () => {
  const prepared = await prepare();

  await gondiAs(owner).validateBidWithLoanAsk(prepared);

  expect(sendTransactionData.mock.calls[0]).toEqual([prepared.validateCalldata, 0n] as never);
});

test('filling buys through the bundler with the signed loan execution', async () => {
  const prepared = await prepare();

  await gondiAs(owner).fillBidWithLoan(prepared);

  expect(buy.mock.calls[0]).toEqual([{ emitCalldata: prepared.emitCalldata, value: 0n }] as never);
});
