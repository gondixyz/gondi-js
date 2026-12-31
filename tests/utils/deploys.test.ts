import { describe, expect, test } from 'bun:test';
import { zeroAddress } from 'viem';
import { hyperliquid, ink, mainnet, robinhood, sepolia } from 'viem/chains';

import { __RETH_ADDRESS, isNativeCurrency } from '@/blockchain';
import {
  getContracts,
  getCurrencies,
  getVersionFromMslAddress,
  getVersionFromPurchaseBundlerAddress,
  getVersionFromUserVaultAddress,
} from '@/deploys';

describe('version lookup by address', () => {
  test('resolves a deployed MSL address to its version', () => {
    const address = getContracts(mainnet).MultiSourceLoan['3.1'];

    expect(getVersionFromMslAddress(mainnet, address)).toBe('3.1');
  });

  test('the zero address never matches an undeployed msl slot', () => {
    // Mainnet's MultiSourceLoan '3.2' is a zeroAddress placeholder.
    expect(() => getVersionFromMslAddress(mainnet, zeroAddress)).toThrow('No version found');
  });

  test('the zero address never matches an undeployed slot', () => {
    // Mainnet keeps PurchaseBundler '3.1' as a zeroAddress placeholder; a
    // zeroAddress lookup used to silently resolve to that version.
    expect(() => getVersionFromPurchaseBundlerAddress(mainnet, zeroAddress)).toThrow(
      'No version found',
    );
  });

  test('the zero address never matches an undeployed user vault slot', () => {
    expect(() => getVersionFromUserVaultAddress(hyperliquid, zeroAddress)).toThrow(
      'No version found',
    );
  });

  test('deployed hyperliquid purchase bundler still resolves', () => {
    const address = getContracts(hyperliquid).PurchaseBundler['3.1'];

    expect(getVersionFromPurchaseBundlerAddress(hyperliquid, address)).toBe('3.1');
  });
});

describe('robinhood chain support', () => {
  test('getContracts knows the chain', () => {
    expect(getContracts(robinhood).Seaport).toBe('0x0000000000000068F116a894984e2DB1123eB395');
  });

  test('deployed msl resolves to 3.1', () => {
    const address = getContracts(robinhood).MultiSourceLoan['3.1'];

    expect(getVersionFromMslAddress(robinhood, address)).toBe('3.1');
  });

  test('deployed purchase bundler resolves to the PB_V2 version', () => {
    const address = getContracts(robinhood).PurchaseBundler['3.1_PB_V2'];

    expect(getVersionFromPurchaseBundlerAddress(robinhood, address)).toBe('3.1_PB_V2');
  });

  test('deployed user vault resolves to 3', () => {
    const address = getContracts(robinhood).UserVault['3'];

    expect(getVersionFromUserVaultAddress(robinhood, address)).toBe('3');
  });

  test('the zero address never matches an undeployed purchase bundler slot', () => {
    expect(() => getVersionFromPurchaseBundlerAddress(robinhood, zeroAddress)).toThrow(
      'No version found',
    );
  });

  test('native sentinel is recognized', () => {
    expect(isNativeCurrency(__RETH_ADDRESS)).toBe(true);
  });

  test('currencies resolve per chain', () => {
    expect(getCurrencies(robinhood).WETH_ADDRESS).toBe(
      '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73',
    );
  });

  test('currencies default to mainnet for backwards compatibility', () => {
    expect(getCurrencies().USDC_ADDRESS).toBe('0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48');
  });

  test('an unknown chain has no currencies', () => {
    expect(() => getCurrencies({ id: 424242 })).toThrow('No currencies found');
  });
});

describe('ink chain support', () => {
  test('currencies are the bridged WETH and native USDC', () => {
    expect(getCurrencies(ink)).toEqual({
      WETH_ADDRESS: '0x4200000000000000000000000000000000000006',
      ETH_ADDRESS: zeroAddress,
      USDC_ADDRESS: '0x2D270e6886d130D724215A266106e6832161EAEd',
    });
  });

  test('trades go through the canonical Seaport', () => {
    expect(getContracts(ink).Seaport).toBe('0x0000000000000068F116a894984e2DB1123eB395');
  });

  test('asking for an undeployed contract says so', () => {
    expect(() => getVersionFromMslAddress(ink, getContracts(ink).MultiSourceLoan['3.2'])).toThrow(
      'MultiSourceLoan is not deployed on chain 57073',
    );
    expect(() =>
      getVersionFromPurchaseBundlerAddress(ink, getContracts(ink).PurchaseBundler['3.2']),
    ).toThrow('PurchaseBundler is not deployed on chain 57073');
    expect(() => getVersionFromUserVaultAddress(ink, getContracts(ink).UserVault['3'])).toThrow(
      'UserVault is not deployed on chain 57073',
    );
  });
});

describe('cross-currency deployments', () => {
  test('unsupported chains have no activated cross-currency infrastructure', () => {
    for (const chain of [hyperliquid, robinhood, ink]) {
      const contracts = getContracts(chain);
      expect(contracts.PositionMigrator).toBe(zeroAddress);
      expect(contracts.MigratorManager).toBe(zeroAddress);
      expect(contracts.UniversalRouter).toBe(zeroAddress);
      expect(contracts.Permit2).toBe(zeroAddress);
      expect(contracts.UniswapQuoterV2).toBe(zeroAddress);
    }
  });
  test('local deployment overrides are read on each call', () => {
    const previous = process.env.GONDI_POSITION_MIGRATOR;
    try {
      process.env.GONDI_POSITION_MIGRATOR = '0x0000000000000000000000000000000000001234';
      expect(getContracts({ id: 31337 }).PositionMigrator).toBe(
        process.env.GONDI_POSITION_MIGRATOR,
      );
    } finally {
      if (previous === undefined) delete process.env.GONDI_POSITION_MIGRATOR;
      else process.env.GONDI_POSITION_MIGRATOR = previous;
    }
  });
});

test('keeps the credit method manager in the chain deployment registry', () => {
  expect(getContracts(mainnet).MethodManager).toBe('0x4eCC15Ded6E2EB38cCE6B0bD0bb0E417813F8f09');
  expect(getContracts(hyperliquid).MethodManager).toBe(zeroAddress);
  expect(getContracts(robinhood).MethodManager).toBe(zeroAddress);
});

describe('SeaDrop deployments', () => {
  test.each([
    ['mainnet', mainnet],
    ['sepolia', sepolia],
    ['a local mainnet fork', { id: 31337 }],
  ])('%s carries SeaDrop and its clone factory', (_name, chain) => {
    const contracts = getContracts(chain);

    expect(contracts.SeaDrop).toBe('0x00005EA00Ac477B1030CE78506496e8C2dE24bf5');
    expect(contracts.SeaDropCloneFactory).toBe('0x008EbCCaE39d001200c3003c3225ce0A00690066');
  });

  test('chains without SeaDrop v1 carry no address', () => {
    for (const chain of [hyperliquid, robinhood]) {
      const contracts = getContracts(chain);
      expect(contracts.SeaDrop).toBe(zeroAddress);
      expect(contracts.SeaDropCloneFactory).toBe(zeroAddress);
    }
  });

  test('sepolia carries no lending deployment', () => {
    expect(() => getVersionFromMslAddress(sepolia, zeroAddress)).toThrow(
      'MultiSourceLoan is not deployed on chain 11155111',
    );
  });
});
