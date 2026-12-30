import { expect, test } from 'bun:test';
import { type Chain, createPublicClient, createWalletClient, custom, zeroAddress } from 'viem';
import { hyperliquid, mainnet, robinhood } from 'viem/chains';

import { Contracts } from '@/clients/contracts';
import { PurchaseBundlerV1 } from '@/clients/contracts/PurchaseBundlerV1';
import { PurchaseBundlerV2 } from '@/clients/contracts/PurchaseBundlerV2';
import { getContracts } from '@/deploys';

const contractsOn = (chain: Chain) => {
  const transport = custom({ request: async () => null });
  return new Contracts(
    createPublicClient({ chain, transport }),
    createWalletClient({ account: zeroAddress, chain, transport }),
  );
};

test.each([
  ['mainnet v3.1', mainnet, '3.1', '3.1_PB_V2', PurchaseBundlerV2],
  ['robinhood v3.1', robinhood, '3.1', '3.1_PB_V2', PurchaseBundlerV2],
  ['hyperliquid v3.1', hyperliquid, '3.1', '3.1', PurchaseBundlerV1],
  ['mainnet v3.2', mainnet, '3.2', '3.2', PurchaseBundlerV2],
] as const)(
  '%s loans use their deployed bundler when none is named',
  (_name, chain, mslVersion, bundlerVersion, bundlerClass) => {
    const { MultiSourceLoan, PurchaseBundler } = getContracts(chain);

    const bundler = contractsOn(chain).PurchaseBundler(undefined, MultiSourceLoan[mslVersion]);

    expect(bundler).toBeInstanceOf(bundlerClass);
    expect(bundler.address).toBe(PurchaseBundler[bundlerVersion]);
  },
);
