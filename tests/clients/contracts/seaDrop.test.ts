import { describe, expect, test } from 'bun:test';
import {
  AbiEvent,
  Address,
  createWalletClient,
  custom,
  encodeAbiParameters,
  encodeEventTopics,
  getAbiItem,
  Hex,
  Log,
  zeroAddress,
  zeroHash,
} from 'viem';
import { mainnet } from 'viem/chains';

import { SeaDrop } from '@/clients/contracts/SeaDrop';
import { SeaDropCloneFactory } from '@/clients/contracts/SeaDropCloneFactory';
import { SeaDropCollection } from '@/clients/contracts/SeaDropCollection';
import { erc721SeaDropCloneableAbi, seaDropAbi } from '@/generated/blockchain/seaDrop';

import {
  ALLOW_LIST_DATA,
  CALLDATA,
  COLLECTION,
  FEE_RECIPIENT,
  MINT_PARAMS,
  MINTER,
  PAYER,
  PAYOUT,
  PROVENANCE_HASH,
  PUBLIC_DROP,
  SALT,
  SEA_DROP,
} from './fixtures/seaDrop';

const FACTORY = '0x008EbCCaE39d001200c3003c3225ce0A00690066';
const TX_HASH = `0x${'ab'.repeat(32)}` as const;

type SentTransaction = { to: Address; data: Hex; value?: Hex };
type Receipt = { status: 'success' | 'reverted'; logs: Log[] };

/** A log `address` would emit for `eventName` of `abi` with `args`, indexed fields as topics. */
const logOf = (
  address: Address,
  abi: typeof seaDropAbi | typeof erc721SeaDropCloneableAbi,
  eventName: string,
  args: Record<string, unknown> = {},
) => {
  const event = getAbiItem({ abi, name: eventName } as never) as AbiEvent;
  const data = event.inputs.filter((input) => !input.indexed);
  return {
    address,
    topics: encodeEventTopics({ abi: [event], eventName, args } as never),
    data: encodeAbiParameters(
      data,
      data.map((input) => args[input.name as string]),
    ),
  } as unknown as Log;
};

/**
 * A viem wallet over a stub JSON-RPC transport, so `sent` holds the transactions viem asks the
 * wallet to broadcast, and a public client whose simulation echoes its parameters back as the
 * request, the way viem does, and whose mined receipt is `receipt`.
 */
const clients = (receipt: Receipt = { status: 'success', logs: [] }) => {
  const sent: SentTransaction[] = [];
  const transport = custom({
    request: async ({ method, params }: { method: string; params: [SentTransaction] }) => {
      switch (method) {
        case 'eth_chainId':
          return '0x1';
        case 'eth_sendTransaction':
          sent.push(params[0]);
          return TX_HASH;
        default:
          throw new Error(`Unexpected request ${method}`);
      }
    },
  });
  const walletClient = createWalletClient({ account: MINTER, chain: mainnet, transport });
  const publicClient = {
    simulateContract: async (parameters: unknown) => ({ request: parameters }),
    waitForTransactionReceipt: async () => ({ ...receipt, transactionHash: TX_HASH }),
  } as unknown as NonNullable<ConstructorParameters<typeof SeaDrop>[0]['publicClient']>;
  return { walletClient, publicClient, sent };
};

const mintReceipt = (tokenIds: bigint[]): Receipt => ({
  status: 'success',
  logs: [
    ...tokenIds.map((tokenId) =>
      logOf(COLLECTION, erc721SeaDropCloneableAbi, 'Transfer', {
        from: zeroAddress,
        to: MINTER,
        tokenId,
      }),
    ),
    logOf(SEA_DROP, seaDropAbi, 'SeaDropMint', {
      nftContract: COLLECTION,
      minter: MINTER,
      feeRecipient: FEE_RECIPIENT,
      payer: MINTER,
      quantityMinted: BigInt(tokenIds.length),
      unitMintPrice: MINT_PARAMS.mintPrice,
      feeBps: 500n,
      dropStageIndex: 1n,
    }),
  ],
});

describe('SeaDrop', () => {
  const setup = (receipt?: Receipt) => {
    const { sent, ...stubs } = clients(receipt);
    return { seaDrop: new SeaDrop(stubs), sent };
  };

  test('mintPublic sends the deployed calldata to SeaDrop and pays quantity times the price', async () => {
    const { seaDrop, sent } = setup();

    await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 2n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    expect(sent).toEqual([
      expect.objectContaining({
        to: SEA_DROP,
        data: CALLDATA.mintPublic,
        value: '0x2c68af0bb140000',
      }),
    ]);
  });

  test('mintPublic names the minter when the wallet pays for another one', async () => {
    const { seaDrop, sent } = setup();

    await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      minter: MINTER,
      quantity: 2n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    expect(sent[0].data).toBe(CALLDATA.mintPublicFor);
  });

  test('mintAllowList sends the leaf parameters with their proof and pays their price', async () => {
    const { seaDrop, sent } = setup();

    await seaDrop.mintAllowList({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 2n,
      mintParams: MINT_PARAMS,
      proof: [PROVENANCE_HASH],
    });

    expect(sent).toEqual([
      expect.objectContaining({
        to: SEA_DROP,
        data: CALLDATA.mintAllowList,
        value: '0x2386f26fc100000',
      }),
    ]);
  });

  test('a mined mint returns the minter and the token ids the collection minted', async () => {
    const { seaDrop } = setup(mintReceipt([7n, 8n]));

    const { waitTxInBlock } = await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 2n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    expect(await waitTxInBlock()).toMatchObject({
      minter: MINTER,
      tokenIds: [7n, 8n],
      transactionHash: TX_HASH,
    });
  });

  test('a mined mint ignores the mints of another collection in the same transaction', async () => {
    const other = '0x0000000000000000000000000000000000000c02';
    const receipt = mintReceipt([7n]);
    receipt.logs.unshift(
      logOf(other, erc721SeaDropCloneableAbi, 'Transfer', {
        from: zeroAddress,
        to: MINTER,
        tokenId: 99n,
      }),
    );
    const { seaDrop } = setup(receipt);

    const { waitTxInBlock } = await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 1n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    expect((await waitTxInBlock()).tokenIds).toEqual([7n]);
  });

  test('a mined transaction without a SeaDropMint for the collection throws', async () => {
    const { seaDrop } = setup({ status: 'success', logs: [] });

    const { waitTxInBlock } = await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 1n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    await expect(waitTxInBlock()).rejects.toThrow('Mint not executed');
  });

  test('a reverted mint rejects with the transaction hash', async () => {
    const { seaDrop } = setup({ status: 'reverted', logs: [] });

    const { waitTxInBlock } = await seaDrop.mintPublic({
      collectionContractAddress: COLLECTION,
      feeRecipient: FEE_RECIPIENT,
      quantity: 1n,
      mintPrice: PUBLIC_DROP.mintPrice,
    });

    await expect(waitTxInBlock()).rejects.toThrow(TX_HASH);
  });
});

describe('SeaDropCloneFactory', () => {
  const setup = (receipt?: Receipt) => {
    const { sent, ...stubs } = clients(receipt);
    return { factory: new SeaDropCloneFactory(stubs), sent };
  };

  test('createClone sends the deployed calldata to the factory', async () => {
    const { factory, sent } = setup();

    await factory.createClone({ name: 'Fork Drop', symbol: 'FORK', salt: SALT });

    expect(sent).toEqual([expect.objectContaining({ to: FACTORY, data: CALLDATA.createClone })]);
  });

  test('createClone draws a new salt for each collection when none is given', async () => {
    const { factory, sent } = setup();

    await factory.createClone({ name: 'Fork Drop', symbol: 'FORK' });
    await factory.createClone({ name: 'Fork Drop', symbol: 'FORK' });

    const salts = sent.map(({ data }) => data.slice(138, 202));
    expect(salts[0]).not.toBe(salts[1]);
    expect(salts).not.toContain(zeroHash.slice(2));
  });

  test('a mined creation returns the address of the collection that announced itself', async () => {
    const { factory } = setup({
      status: 'success',
      logs: [logOf(COLLECTION, erc721SeaDropCloneableAbi, 'SeaDropTokenDeployed')],
    });

    const { waitTxInBlock } = await factory.createClone({ name: 'Fork Drop', symbol: 'FORK' });

    expect(await waitTxInBlock()).toMatchObject({
      collectionContractAddress: COLLECTION,
      transactionHash: TX_HASH,
    });
  });

  test('a mined transaction that deployed no collection throws', async () => {
    const { factory } = setup({ status: 'success', logs: [] });

    const { waitTxInBlock } = await factory.createClone({ name: 'Fork Drop', symbol: 'FORK' });

    await expect(waitTxInBlock()).rejects.toThrow('Collection not created');
  });
});

describe('SeaDropCollection', () => {
  const setup = (receipt?: Receipt) => {
    const { sent, ...stubs } = clients(receipt);
    return { collection: new SeaDropCollection({ ...stubs, address: COLLECTION }), sent };
  };

  test('multiConfigure fills the deployed struct, with SeaDrop as the implementation', async () => {
    const { collection, sent } = setup();

    await collection.multiConfigure({
      maxSupply: 1000n,
      baseURI: 'ipfs://placeholder',
      publicDrop: PUBLIC_DROP,
      allowListData: ALLOW_LIST_DATA,
      creatorPayoutAddress: PAYOUT,
      provenanceHash: PROVENANCE_HASH,
      allowedFeeRecipients: [FEE_RECIPIENT],
    });

    expect(sent).toEqual([
      expect.objectContaining({ to: COLLECTION, data: CALLDATA.multiConfigure }),
    ]);
  });

  test('multiConfigure leaves every setting it is not given at the value the contract skips', async () => {
    const { collection, sent } = setup();

    await collection.multiConfigure({ disallowedPayers: [PAYER] });

    expect(sent[0].data).toBe(CALLDATA.multiConfigureEmpty);
  });

  test.each([
    [
      'setMaxSupply',
      (collection: SeaDropCollection) => collection.setMaxSupply(1000n),
      CALLDATA.setMaxSupply,
    ],
    [
      'setBaseURI',
      (collection: SeaDropCollection) => collection.setBaseURI('ipfs://revealed/'),
      CALLDATA.setBaseURI,
    ],
    [
      'setRoyaltyInfo',
      (collection: SeaDropCollection) =>
        collection.setRoyaltyInfo({ royaltyAddress: PAYOUT, royaltyBps: 750n }),
      CALLDATA.setRoyaltyInfo,
    ],
    [
      'updatePublicDrop',
      (collection: SeaDropCollection) => collection.updatePublicDrop(PUBLIC_DROP),
      CALLDATA.updatePublicDrop,
    ],
    [
      'updateAllowList',
      (collection: SeaDropCollection) => collection.updateAllowList(ALLOW_LIST_DATA),
      CALLDATA.updateAllowList,
    ],
    [
      'updateCreatorPayoutAddress',
      (collection: SeaDropCollection) => collection.updateCreatorPayoutAddress(PAYOUT),
      CALLDATA.updateCreatorPayoutAddress,
    ],
    [
      'updateAllowedFeeRecipient allowing',
      (collection: SeaDropCollection) =>
        collection.updateAllowedFeeRecipient({ feeRecipient: FEE_RECIPIENT, allowed: true }),
      CALLDATA.allowFeeRecipient,
    ],
    [
      'updateAllowedFeeRecipient removing',
      (collection: SeaDropCollection) =>
        collection.updateAllowedFeeRecipient({ feeRecipient: FEE_RECIPIENT, allowed: false }),
      CALLDATA.disallowFeeRecipient,
    ],
    [
      'updatePayer allowing',
      (collection: SeaDropCollection) => collection.updatePayer({ payer: PAYER, allowed: true }),
      CALLDATA.allowPayer,
    ],
    [
      'updatePayer removing',
      (collection: SeaDropCollection) => collection.updatePayer({ payer: PAYER, allowed: false }),
      CALLDATA.disallowPayer,
    ],
  ])('%s sends the deployed calldata to the collection', async (_name, send, calldata) => {
    const { collection, sent } = setup();

    await send(collection);

    expect(sent).toEqual([expect.objectContaining({ to: COLLECTION, data: calldata })]);
  });

  test('a reverted setter rejects with the transaction hash', async () => {
    const { collection } = setup({ status: 'reverted', logs: [] });

    const { waitTxInBlock } = await collection.setBaseURI('ipfs://revealed/');

    await expect(waitTxInBlock()).rejects.toThrow(TX_HASH);
  });
});
