import { beforeEach, describe, expect, mock, test } from 'bun:test';
import { Address, Chain, encodeFunctionData, Hash, Hex, zeroHash } from 'viem';
import { ink, mainnet } from 'viem/chains';

import { stubGondi } from './utils/gondiStub';
import { getContracts, getCurrencies } from '@/deploys';
import { TradeInApprovalError } from '@/errors';
import { seaportABI } from '@/generated/blockchain/seaport';
import { seaportOperator } from '@/utils/tradeIns';

const SEAPORT = getContracts(mainnet).Seaport;
const { WETH_ADDRESS: WETH } = getCurrencies(mainnet);
const WALLET: Address = '0x0000000000000000000000000000000000000001';
const MAKER: Address = '0x0000000000000000000000000000000000000002';
const CREATOR: Address = '0x0000000000000000000000000000000000000003';
const GIVEN_COLLECTION: Address = '0x0000000000000000000000000000000000000004';
const WANTED_COLLECTION: Address = '0x0000000000000000000000000000000000000005';
const ZONE: Address = '0x0000000000000000000000000000000000000006';
const SIGNATURE: Hex = '0x1234';
const FEE = 25n;
const ROYALTY = 40n;
const GIVEN_WETH = 500n;
const WANTED_WETH = 100n;

/** OpenSea's conduit key and the conduit it names, as OpenSea publishes them. */
const OPEN_SEA_CONDUIT_KEY: Hash =
  '0x0000007b02230091a7ed01230072f7006a004d60a8d4e71d599b8104250f0000';
const OPEN_SEA_CONDUIT: Address = '0x1E0049783F008A0085193E00003D00cd54003c71';

/** GONDI's fee recipient on Ethereum, which the API pays a trade's fee to. */
const FEE_RECIPIENT: Address = '0x4169447a424ec645F8a24dCCFd8328f714Dd5562';

/** The wallet the API pays a trade's fee to on Ink. */
const INK_FEE_RECIPIENT: Address = '0xf9b6B3dD83f2d046Ef028CBB2c5E91B33aaf2cd3';

const EXPIRATION_TIME = new Date('2030-01-01T00:00:00Z');

/** A consideration item as Seaport takes it, paying `amount` of WETH to `recipient`. */
const wethPayment = (amount: bigint, recipient: Address) => ({
  itemType: 1,
  token: WETH,
  identifierOrCriteria: 0n,
  startAmount: amount,
  endAmount: amount,
  recipient,
});

/**
 * The order a trade request's maker signs: an NFT and WETH for any wanted NFT, WETH, a creator
 * royalty when `royalty` is set, and the fee.
 */
const requestOrder = ({
  offerer = WALLET,
  fee = FEE,
  royalty = 0n,
  feeRecipient = FEE_RECIPIENT,
}: {
  offerer?: Address;
  fee?: bigint;
  royalty?: bigint;
  feeRecipient?: Address;
}) => ({
  offerer,
  zone: ZONE,
  offer: [
    {
      itemType: 2,
      token: GIVEN_COLLECTION,
      identifierOrCriteria: 7n,
      startAmount: 1n,
      endAmount: 1n,
    },
    {
      itemType: 1,
      token: WETH,
      identifierOrCriteria: 0n,
      startAmount: GIVEN_WETH,
      endAmount: GIVEN_WETH,
    },
  ],
  consideration: [
    {
      itemType: 4,
      token: WANTED_COLLECTION,
      identifierOrCriteria: 0n,
      startAmount: 1n,
      endAmount: 1n,
      recipient: offerer,
    },
    wethPayment(WANTED_WETH, offerer),
    ...(royalty ? [wethPayment(royalty, CREATOR)] : []),
    ...(fee ? [wethPayment(fee, feeRecipient)] : []),
  ],
  orderType: 2,
  startTime: 1_000n,
  endTime: 2_000n,
  zoneHash: zeroHash,
  salt: 0n,
  conduitKey: zeroHash as Hash,
});

/** Every integer of `value` as a decimal string, as the API sends typed data. */
const asTypedDataValue = (value: unknown): unknown => {
  if (typeof value === 'bigint' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return value.map(asTypedDataValue);
  if (typeof value === 'object' && value !== null)
    return Object.fromEntries(
      Object.entries(value).map(([key, field]) => [key, asTypedDataValue(field)]),
    );
  return value;
};

/** The API's request to sign `order` for `verifyingContract`. */
const signatureRequest = (
  order: ReturnType<typeof requestOrder>,
  { conduitKey = zeroHash as Hash, verifyingContract = SEAPORT } = {},
) => ({
  __typename: 'SignatureRequest',
  key: 'signature',
  typedData: {
    types: {},
    primaryType: 'OrderComponents',
    domain: { name: 'Seaport', version: '1.6', chainId: 1, verifyingContract },
    message: asTypedDataValue({ ...order, conduitKey, counter: 0n }),
  },
});

const PUBLISHED_REQUEST = { __typename: 'TradeInRequest', id: '12' };
const PUBLISHED_ASK = { __typename: 'TradeInAsk', id: '13' };

const publishTradeInRequest = mock();
const publishTradeInAsk = mock();
const cancelTradeIn = mock();
const getTradeInCancelCalldata = mock();
const getTradeInSaleCalldata = mock();
const listTradeInRequests = mock();
const listTradeInMatches = mock();
const signTypedData = mock(async () => SIGNATURE);
const isApprovedNFTForAll = mock(async () => true);
const isApprovedToken = mock(async () => true);
const sendTransactionData = mock();
const GenericContract = mock(() => ({ sendTransactionData }));
const waitForTransactionReceipt = mock();

const dependencies = {
  apiClient: {
    publishTradeInRequest,
    publishTradeInAsk,
    cancelTradeIn,
    getTradeInCancelCalldata,
    getTradeInSaleCalldata,
    listTradeInRequests,
    listTradeInMatches,
  },
  contracts: { GenericContract },
  bcClient: { waitForTransactionReceipt },
  isApprovedNFTForAll,
  isApprovedToken,
};

/** A client whose wallet is on `chain`. */
const gondiOn = (chain: Chain) =>
  stubGondi({
    wallet: { chain, account: { address: WALLET }, signTypedData },
    ...dependencies,
  });

const gondi = gondiOn(mainnet);

/**
 * Has `publish` answer `responses` in turn, and returns a copy of the input of each call: the SDK
 * sends one input object through the whole negotiation, so a call's own argument shows its end.
 */
const answerWith = (publish: ReturnType<typeof mock>, ...responses: object[]) => {
  const inputs: Record<string, unknown>[] = [];
  publish.mockImplementation(async (input: Record<string, unknown>) => {
    inputs.push({ ...input });
    return responses[inputs.length - 1];
  });
  return inputs;
};

const REQUEST_INPUT = {
  collectionId: 3,
  giveNftIds: [11],
  amount: 0.5,
  wantAmount: 0.1,
  expirationTime: EXPIRATION_TIME,
};

beforeEach(() => {
  for (const fn of [
    publishTradeInRequest,
    publishTradeInAsk,
    cancelTradeIn,
    getTradeInCancelCalldata,
    getTradeInSaleCalldata,
    listTradeInRequests,
    listTradeInMatches,
    sendTransactionData,
    waitForTransactionReceipt,
  ])
    fn.mockReset();
  for (const fn of [signTypedData, isApprovedNFTForAll, isApprovedToken, GenericContract])
    fn.mockClear();
  isApprovedNFTForAll.mockImplementation(async () => true);
  isApprovedToken.mockImplementation(async () => true);
  sendTransactionData.mockResolvedValue({ txHash: '0xtx', waitTxInBlock: mock() });
});

describe('makeTradeInRequest', () => {
  test('signs the order the API returns and sends it back with the fee it carries', async () => {
    const request = signatureRequest(requestOrder({}));
    const inputs = answerWith(publishTradeInRequest, request, PUBLISHED_REQUEST);
    const now = BigInt(Math.floor(Date.now() / 1_000));

    const published = await gondi.makeTradeInRequest(REQUEST_INPUT);

    expect(published).toEqual(PUBLISHED_REQUEST as never);
    expect(inputs[0]).toMatchObject({ ...REQUEST_INPUT, currencyAddress: WETH });
    expect(inputs[0]).not.toHaveProperty('signature');
    expect(inputs[0].startTime as bigint).toBeGreaterThanOrEqual(now);
    expect(signTypedData).toHaveBeenCalledWith(request.typedData);
    expect(inputs[1]).toEqual({ ...inputs[0], signature: SIGNATURE, fee: FEE });
  });

  test("sends the fee paid to GONDI's wallet on Ink", async () => {
    const inputs = answerWith(
      publishTradeInRequest,
      signatureRequest(requestOrder({ feeRecipient: INK_FEE_RECIPIENT })),
      PUBLISHED_REQUEST,
    );

    await gondiOn(ink).makeTradeInRequest(REQUEST_INPUT);

    expect(inputs[1].fee).toBe(FEE);
  });

  test('sends the fee paid to GONDI, not a creator royalty the order also pays', async () => {
    const inputs = answerWith(
      publishTradeInRequest,
      signatureRequest(requestOrder({ royalty: ROYALTY })),
      PUBLISHED_REQUEST,
    );

    await gondi.makeTradeInRequest(REQUEST_INPUT);

    expect(inputs[1].fee).toBe(FEE);
  });

  test.each([
    ['without a royalty', 0n],
    ['with a creator royalty', ROYALTY],
  ])('sends a zero fee when the order carries no fee item, %s', async (_, royalty) => {
    const inputs = answerWith(
      publishTradeInRequest,
      signatureRequest(requestOrder({ fee: 0n, royalty })),
      PUBLISHED_REQUEST,
    );

    await gondi.makeTradeInRequest(REQUEST_INPUT);

    expect(inputs[1].fee).toBe(0n);
  });

  test('checks the approvals to the conduit the order names before the wallet signs', async () => {
    answerWith(
      publishTradeInRequest,
      signatureRequest(requestOrder({}), { conduitKey: OPEN_SEA_CONDUIT_KEY }),
    );
    isApprovedNFTForAll.mockImplementation(async () => false);
    isApprovedToken.mockImplementation(async () => false);

    const error = await gondi.makeTradeInRequest(REQUEST_INPUT).catch((thrown) => thrown);

    expect(error).toBeInstanceOf(TradeInApprovalError);
    expect({ nfts: error.nfts, tokens: error.tokens }).toEqual({
      nfts: [{ nftAddress: GIVEN_COLLECTION, standard: 'ERC721', to: OPEN_SEA_CONDUIT }],
      tokens: [{ tokenAddress: WETH, amount: GIVEN_WETH, to: OPEN_SEA_CONDUIT }],
    });
    expect(signTypedData).not.toHaveBeenCalled();
    expect(publishTradeInRequest).toHaveBeenCalledTimes(1);
  });

  test('lists only the approvals that are missing', async () => {
    answerWith(publishTradeInRequest, signatureRequest(requestOrder({})));
    isApprovedToken.mockImplementation(async () => false);

    const error = await gondi.makeTradeInRequest(REQUEST_INPUT).catch((thrown) => thrown);

    expect({ nfts: error.nfts, tokens: error.tokens }).toEqual({
      nfts: [],
      tokens: [{ tokenAddress: WETH, amount: GIVEN_WETH, to: SEAPORT }],
    });
  });

  test.each([
    ['another offerer', signatureRequest(requestOrder({ offerer: MAKER }))],
    ['another contract', signatureRequest(requestOrder({}), { verifyingContract: ZONE })],
  ])('refuses to sign an order for %s', async (_, request) => {
    answerWith(publishTradeInRequest, request);

    await expect(gondi.makeTradeInRequest(REQUEST_INPUT)).rejects.toThrow(
      "not the wallet's Seaport order",
    );
    expect(signTypedData).not.toHaveBeenCalled();
  });

  test('stops when the API asks for the signature again', async () => {
    const request = signatureRequest(requestOrder({}));
    answerWith(publishTradeInRequest, request, request);

    await expect(gondi.makeTradeInRequest(REQUEST_INPUT)).rejects.toThrow(
      'The API asked again for signature',
    );
    expect(signTypedData).toHaveBeenCalledTimes(1);
  });
});

describe('makeTradeInAsk', () => {
  test('signs the ask the API returns, keeping the start time and currency given', async () => {
    const inputs = answerWith(publishTradeInAsk, signatureRequest(requestOrder({})), PUBLISHED_ASK);
    const ask = { nftId: 11, amount: 0.1, expirationTime: EXPIRATION_TIME, startTime: 1_000n };

    const published = await gondi.makeTradeInAsk({ ...ask, currencyAddress: WETH });

    expect(published).toEqual(PUBLISHED_ASK as never);
    expect(inputs[0]).toEqual({ ...ask, currencyAddress: WETH });
    expect(inputs[1]).toEqual({ ...ask, currencyAddress: WETH, signature: SIGNATURE, fee: FEE });
  });
});

/** The `fulfillAdvancedOrder` calldata the API returns to fill a request that pays a royalty. */
const fillCalldata = ({ recipient = WALLET }: { recipient?: Address } = {}) => {
  const order = requestOrder({ offerer: MAKER, royalty: ROYALTY });
  return encodeFunctionData({
    abi: seaportABI,
    functionName: 'fulfillAdvancedOrder',
    args: [
      {
        parameters: {
          ...order,
          totalOriginalConsiderationItems: BigInt(order.consideration.length),
        },
        numerator: 1n,
        denominator: 1n,
        signature: '0x12',
        extraData: '0x34',
      },
      [{ orderIndex: 0n, side: 1, index: 0n, identifier: 9n, criteriaProof: [] }],
      OPEN_SEA_CONDUIT_KEY,
      recipient,
    ],
  });
};

describe('fillTradeIn', () => {
  test('sends the API calldata to Seaport once the wallet approved what it pays', async () => {
    const calldata = fillCalldata();
    getTradeInSaleCalldata.mockResolvedValue({ saleCalldata: calldata });

    const { txHash } = await gondi.fillTradeIn({ id: '12', nftId: 34 });

    expect(getTradeInSaleCalldata).toHaveBeenCalledWith({ id: 12, nftId: 34, taker: WALLET });
    expect(isApprovedNFTForAll).toHaveBeenCalledWith({
      nftAddress: WANTED_COLLECTION,
      standard: 'ERC721',
      to: OPEN_SEA_CONDUIT,
    });
    expect(isApprovedToken).toHaveBeenCalledWith({
      tokenAddress: WETH,
      amount: WANTED_WETH + ROYALTY + FEE,
      to: OPEN_SEA_CONDUIT,
    });
    expect(GenericContract).toHaveBeenCalledWith(SEAPORT);
    expect(sendTransactionData).toHaveBeenCalledWith(calldata, 0n);
    expect(txHash).toBe('0xtx' as Hash);
  });

  test('sends nothing while the wallet has not approved the WETH it pays', async () => {
    getTradeInSaleCalldata.mockResolvedValue({ saleCalldata: fillCalldata() });
    isApprovedToken.mockImplementation(async () => false);

    await expect(gondi.fillTradeIn({ id: '12', nftId: 34 })).rejects.toBeInstanceOf(
      TradeInApprovalError,
    );
    expect(sendTransactionData).not.toHaveBeenCalled();
  });

  test('refuses calldata that delivers the items to another wallet', async () => {
    getTradeInSaleCalldata.mockResolvedValue({ saleCalldata: fillCalldata({ recipient: MAKER }) });

    await expect(gondi.fillTradeIn({ id: '12', nftId: 34 })).rejects.toThrow(
      'sends the items to another wallet',
    );
    expect(sendTransactionData).not.toHaveBeenCalled();
  });

  test('waits for the order to fill, not only for the transaction to succeed', async () => {
    getTradeInSaleCalldata.mockResolvedValue({ saleCalldata: fillCalldata() });
    waitForTransactionReceipt.mockResolvedValue({ status: 'success', logs: [] });

    const { waitTxInBlock } = await gondi.fillTradeIn({ id: '12', nftId: 34 });

    await expect(waitTxInBlock()).rejects.toThrow('Trade not filled');
    expect(waitForTransactionReceipt).toHaveBeenCalledWith({ hash: '0xtx' });
  });
});

describe('cancelTradeIn', () => {
  test('cancels off-chain by default, with no transaction', async () => {
    cancelTradeIn.mockResolvedValue(true);

    const result = await gondi.cancelTradeIn({ id: '12' });

    expect(cancelTradeIn).toHaveBeenCalledWith('12');
    expect(sendTransactionData).not.toHaveBeenCalled();
    expect(result).toEqual({ transaction: null });
  });

  test('sends the Seaport cancel when asked to cancel on-chain', async () => {
    getTradeInCancelCalldata.mockResolvedValue({ cancelCalldata: '0xcancel' });

    const { transaction } = await gondi.cancelTradeIn({ id: '12', onChain: true });

    expect(cancelTradeIn).not.toHaveBeenCalled();
    expect(getTradeInCancelCalldata).toHaveBeenCalledWith({ id: 12 });
    expect(GenericContract).toHaveBeenCalledWith(SEAPORT);
    expect(sendTransactionData).toHaveBeenCalledWith('0xcancel');
    expect(transaction?.txHash).toBe('0xtx' as Hash);
  });
});

describe('trade lists', () => {
  test('page with limit and cursor', async () => {
    await gondi.tradeInRequests({ collectionId: 3, limit: 5, cursor: 'next' });
    await gondi.tradeInMatches({ owners: [WALLET] });

    expect(listTradeInRequests).toHaveBeenCalledWith({
      collectionId: 3,
      makers: undefined,
      statuses: undefined,
      first: 5,
      after: 'next',
    });
    expect(listTradeInMatches).toHaveBeenCalledWith({
      owners: [WALLET],
      nftId: undefined,
      first: 20,
      after: undefined,
    });
  });
});

describe('seaportOperator', () => {
  test('is Seaport itself for the zero conduit key', () => {
    expect(seaportOperator(zeroHash, SEAPORT)).toBe(SEAPORT);
  });

  test("derives a conduit's address from its key", () => {
    expect(seaportOperator(OPEN_SEA_CONDUIT_KEY, SEAPORT)).toBe(OPEN_SEA_CONDUIT);
  });
});
