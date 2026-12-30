import { describe, expect, it, mock } from 'bun:test';
import type { Address } from 'viem';
import { zeroAddress } from 'viem';
import { hyperliquid, ink, mainnet, robinhood } from 'viem/chains';
import { getContracts } from '../src/deploys';
import { gondiWith, SINGLE_NFT_OFFER_HASH, stubGondi } from './utils/gondiStub';

const SINGLE_NFT_OFFER = {
  nftId: 6,
  principalAmount: 100n,
  aprBps: 2400n,
  duration: 2592000n,
  expirationTime: 9000000000n,
  fee: 0n,
  capacity: 0n,
  principalAddress: zeroAddress,
  maxSeniorRepayment: 0n,
};

describe('offerContractAddress', () => {
  it.each([mainnet, hyperliquid, robinhood])(
    'is the MultiSourceLoan 3.1 that makeSingleNftOffer signs for on $name',
    async (chain) => {
      const signedFor: Address[] = [];
      const gondi = gondiWith({
        contracts: {
          Msl: (address: Address) => {
            signedFor.push(address);
            return { address, signOffer: async () => '0x1234' };
          },
        },
        apiClient: {
          generateSingleNftOfferHash: async () => SINGLE_NFT_OFFER_HASH,
          saveSingleNftOffer: mock(async () => ({ id: 'saved' })),
        },
      });
      Object.assign(gondi, { wallet: { chain, account: { address: zeroAddress } } });

      await gondi.makeSingleNftOffer(SINGLE_NFT_OFFER);

      expect(gondi.offerContractAddress()).toBe(getContracts(chain).MultiSourceLoan['3.1']);
      expect(signedFor).toEqual([gondi.offerContractAddress()]);
    },
  );

  it('is the MultiSourceLoan 3.2 for every offer on a chain without 3.1', () => {
    const previous = process.env.GONDI_MULTI_SOURCE_LOAN_V7;
    process.env.GONDI_MULTI_SOURCE_LOAN_V7 = zeroAddress;
    try {
      const chain = { id: 31337 };
      const gondi = stubGondi({ wallet: { chain } });
      const { '3.2': protectedMsl } = getContracts(chain).MultiSourceLoan;

      expect(gondi.offerContractAddress()).toBe(protectedMsl);
      expect(gondi.offerContractAddress({ lenderRefinanceDisabled: true })).toBe(protectedMsl);
    } finally {
      if (previous === undefined) delete process.env.GONDI_MULTI_SOURCE_LOAN_V7;
      else process.env.GONDI_MULTI_SOURCE_LOAN_V7 = previous;
    }
  });

  it('refuses an offer before signing on a chain without a loan contract', async () => {
    const generateSingleNftOfferHash = mock(async () => SINGLE_NFT_OFFER_HASH);
    const gondi = gondiWith({ contracts: {}, apiClient: { generateSingleNftOfferHash } });
    Object.assign(gondi, { wallet: { chain: ink, account: { address: zeroAddress } } });

    await expect(gondi.makeSingleNftOffer(SINGLE_NFT_OFFER)).rejects.toThrow(
      'MultiSourceLoan is not deployed on chain 57073',
    );
    expect(generateSingleNftOfferHash).not.toHaveBeenCalled();
  });
});
