import { beforeEach, describe, expect, mock, test } from 'bun:test';
import { Address, zeroAddress } from 'viem';
import { hyperliquid } from 'viem/chains';

import { stubGondi } from './utils/gondiStub';
import { getContracts } from '@/deploys';

const TX_HASH = `0x${'cd'.repeat(32)}` as const;
const WALLET = '0x0000000000000000000000000000000000000001';
const PROXY = '0x0000000000000000000000000000000000000006';
const STRANGER = '0x0000000000000000000000000000000000000009';
const TOKEN_ID = 7n;
const { WrappedPunks: WRAPPER } = getContracts({ id: 1 });

const punkIndexToAddress = mock(async (): Promise<Address> => WALLET);
const proxyInfo = mock(async (): Promise<Address> => PROXY);
const ownerOf = mock(async (): Promise<Address> => WALLET);
const transferPunk = mock(async () => TX_HASH);
const registerProxy = mock(async () => TX_HASH);
const mint = mock(async () => TX_HASH);
const burn = mock(async () => TX_HASH);
const waitForTransactionReceipt = mock(async () => ({
  status: 'success',
  transactionHash: TX_HASH,
}));

const gondi = stubGondi({
  wallet: { chain: { id: 1 }, account: { address: WALLET } },
  bcClient: { waitForTransactionReceipt },
  contracts: {
    Cryptopunks: () => ({
      contract: { read: { punkIndexToAddress } },
      safeContractWrite: { transferPunk },
    }),
    WrappedPunks: () => ({
      contract: { read: { proxyInfo, ownerOf } },
      safeContractWrite: { registerProxy, mint, burn },
    }),
  },
});

/** Makes the punks market report `holder` as the punk's owner. */
const heldBy = (holder: Address) => punkIndexToAddress.mockImplementation(async () => holder);
/** Makes the wrapper report the wallet has no proxy yet. */
const withoutProxy = () => proxyInfo.mockImplementation(async () => zeroAddress);

beforeEach(() => {
  [transferPunk, registerProxy, mint, burn, waitForTransactionReceipt].forEach((write) =>
    write.mockClear(),
  );
  proxyInfo.mockImplementation(async () => PROXY);
  ownerOf.mockImplementation(async () => WALLET);
  heldBy(WALLET);
});

describe('wrappedPunkState', () => {
  test.each([
    ['wallet', 'the wallet', WALLET],
    ['proxy', 'its proxy', PROXY],
    ['wrapped', 'the wrapper contract', WRAPPER],
    ['other', 'a stranger', STRANGER],
  ] as const)('is %s when %s holds the punk', async (state, _holderName, holder) => {
    heldBy(holder);

    expect(await gondi.wrappedPunkState({ tokenId: TOKEN_ID })).toBe(state);
  });

  test('is other when the wrapped token belongs to someone else', async () => {
    heldBy(WRAPPER);
    ownerOf.mockImplementation(async () => STRANGER);

    expect(await gondi.wrappedPunkState({ tokenId: TOKEN_ID })).toBe('other');
  });
});

describe('registerWrappedPunkProxy', () => {
  test('registers the proxy of a wallet without one', async () => {
    withoutProxy();

    expect(await gondi.hasWrappedPunkProxy()).toBe(false);
    await gondi.registerWrappedPunkProxy();

    expect(registerProxy).toHaveBeenCalledTimes(1);
  });

  test('refuses a wallet that already has one', async () => {
    expect(await gondi.hasWrappedPunkProxy()).toBe(true);
    await expect(gondi.registerWrappedPunkProxy()).rejects.toThrow('already has');
    expect(registerProxy).not.toHaveBeenCalled();
  });
});

describe('transferPunkToWrappedPunkProxy', () => {
  test('moves a punk the wallet holds into its proxy', async () => {
    await gondi.transferPunkToWrappedPunkProxy({ tokenId: TOKEN_ID });

    expect(transferPunk).toHaveBeenCalledWith([PROXY, TOKEN_ID]);
  });

  test('refuses a wallet without a proxy, which would send the punk to the zero address', async () => {
    withoutProxy();

    await expect(gondi.transferPunkToWrappedPunkProxy({ tokenId: TOKEN_ID })).rejects.toThrow(
      'no Wrapped CryptoPunks proxy',
    );
    expect(transferPunk).not.toHaveBeenCalled();
  });

  test('refuses a punk already in the proxy', async () => {
    heldBy(PROXY);

    await expect(gondi.transferPunkToWrappedPunkProxy({ tokenId: TOKEN_ID })).rejects.toThrow(
      '(proxy)',
    );
  });
});

describe('mintWrappedPunk', () => {
  test('wraps a punk waiting in the proxy', async () => {
    heldBy(PROXY);

    await gondi.mintWrappedPunk({ tokenId: TOKEN_ID });

    expect(mint).toHaveBeenCalledWith([TOKEN_ID]);
  });

  test('refuses a punk the wallet still holds', async () => {
    await expect(gondi.mintWrappedPunk({ tokenId: TOKEN_ID })).rejects.toThrow('(wallet)');
  });
});

describe('burnWrappedPunk', () => {
  test('unwraps a punk whose wrapped token the wallet holds', async () => {
    heldBy(WRAPPER);

    await gondi.burnWrappedPunk({ tokenId: TOKEN_ID });

    expect(burn).toHaveBeenCalledWith([TOKEN_ID]);
  });

  test('refuses a wrapped token held by someone else, such as a loan contract', async () => {
    heldBy(WRAPPER);
    ownerOf.mockImplementation(async () => STRANGER);

    await expect(gondi.burnWrappedPunk({ tokenId: TOKEN_ID })).rejects.toThrow('(other)');
    expect(burn).not.toHaveBeenCalled();
  });

  test('waitTxInBlock rejects with the hash when the burn reverts', async () => {
    heldBy(WRAPPER);
    waitForTransactionReceipt.mockImplementationOnce(async () => ({
      status: 'reverted',
      transactionHash: TX_HASH,
    }));

    const { waitTxInBlock } = await gondi.burnWrappedPunk({ tokenId: TOKEN_ID });

    await expect(waitTxInBlock()).rejects.toThrow(TX_HASH);
  });
});

test('the legacy wrapper has no address on a chain without punks', () => {
  expect(getContracts(hyperliquid).WrappedPunks).toBe(zeroAddress);
});
