import { Address, Chain, Hash, isAddress, zeroAddress } from 'viem';
import { hyperliquid, ink, mainnet, robinhood, sepolia } from 'viem/chains';

import { entries } from '@/utils/object';
import { areSameAddress } from '@/utils/string';

const ANVIL_DEFAULT_CHAIN_ID = 31337;

const anvilChainId = (): number => {
  const rawChainId = process.env.ANVIL_CHAIN_ID;
  if (!rawChainId) {
    return ANVIL_DEFAULT_CHAIN_ID;
  }
  const parsedChainId = Number(rawChainId);
  return Number.isNaN(parsedChainId) ? ANVIL_DEFAULT_CHAIN_ID : parsedChainId;
};

interface Contracts {
  MultiSourceLoan: {
    '1': Address;
    '2': Address;
    '3': Address;
    '3.1': Address;
    '3.2': Address;
  };
  AuctionLoanLiquidator: {
    '1': Address;
    '2': Address;
    '3': Address;
    '3.1': Address;
    '3.2': Address;
  };
  UserVault: {
    '2': Address;
    '3': Address;
  };
  PurchaseBundler: {
    '2': Address;
    '3': Address;
    '3.1': Address;
    '3.1_PB_V2': Address;
    '3.2': Address;
  };
  Seaport: Address;
  Aave: Address;
  PositionMigrator: Address;
  MigratorManager: Address;
  MethodManager: Address;
  UniversalRouter: Address;
  Permit2: Address;
  UniswapQuoterV2: Address;
  Cryptopunks: Address;
  Cryptopunks721: Address;
  WrappedPunks: Address;
  SeaDrop: Address;
  SeaDropCloneFactory: Address;
  /** The address GONDI's API pays GONDI's fees to, such as the fee item of a trade's order. */
  FeeRecipient: Address;
}

interface ApiKeys {
  infuraApiKey: string;
}

interface Currencies {
  WETH_ADDRESS: Address;
  ETH_ADDRESS: Address;
  USDC_ADDRESS: Address;
}

const ensureAddress = (value: string | undefined): Address | null => {
  if (!value || !isAddress(value)) {
    return null;
  }
  return value;
};

/**
 * OpenSea's SeaDrop v1 and the factory of its ERC-721 collections, deployed by OpenSea at the same
 * addresses on every chain that has them
 * (https://github.com/ProjectOpenSea/seadrop/blob/main/docs/Deployments.md).
 */
const SEA_DROP: Address = '0x00005EA00Ac477B1030CE78506496e8C2dE24bf5';
const SEA_DROP_CLONE_FACTORY: Address = '0x008EbCCaE39d001200c3003c3225ce0A00690066';

/** GONDI's fee recipient on Ethereum, which anvil shares as a fork of mainnet. */
const ETHEREUM_FEE_RECIPIENT: Address = '0x4169447a424ec645F8a24dCCFd8328f714Dd5562';

/** GONDI's fee recipient on Robinhood Chain, which takes Ink's fees too. */
const ROBINHOOD_FEE_RECIPIENT: Address = '0xf9b6B3dD83f2d046Ef028CBB2c5E91B33aaf2cd3';

export const MSL_V5_TX_HASH =
  '0xb6dfcbc1661d0c0bced9591d06e964f97d41a35984704ffe61f8e062e43919c8' as Hash;

/**
 * Built per call so the GONDI_* environment overrides and the ANVIL_CHAIN_ID
 * override are read when contracts are needed instead of being snapshotted at
 * module load, which runs before host apps can populate them. ANVIL_CHAIN_ID
 * lets multi-instance local dev environments run their anvil fork on a chain
 * id other than the default 31337.
 */
const buildContractsByChain = (): Record<number, Contracts> => ({
  [anvilChainId()]: {
    PositionMigrator: ensureAddress(process.env.GONDI_POSITION_MIGRATOR) ?? zeroAddress,
    MigratorManager: ensureAddress(process.env.GONDI_MIGRATOR_MANAGER) ?? zeroAddress,
    MethodManager: ensureAddress(process.env.GONDI_METHOD_MANAGER) ?? zeroAddress,
    UniversalRouter: ensureAddress(process.env.GONDI_UNIVERSAL_ROUTER) ?? zeroAddress,
    Permit2: ensureAddress(process.env.GONDI_PERMIT2) ?? zeroAddress,
    UniswapQuoterV2: ensureAddress(process.env.GONDI_UNISWAP_QUOTER_V2) ?? zeroAddress,
    MultiSourceLoan: {
      '1':
        ensureAddress(process.env.GONDI_MULTI_SOURCE_LOAN_V4) ??
        '0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9',
      '2':
        ensureAddress(process.env.GONDI_MULTI_SOURCE_LOAN_V5) ??
        '0x610178dA211FEF7D417bC0e6FeD39F05609AD788',
      '3':
        ensureAddress(process.env.GONDI_MULTI_SOURCE_LOAN_V6) ??
        '0x4ed7c70F96B99c776995fB64377f0d4aB3B0e1C1',
      '3.1':
        ensureAddress(process.env.GONDI_MULTI_SOURCE_LOAN_V7) ??
        '0x95401dc811bb5740090279Ba06cfA8fcF6113778',
      '3.2':
        ensureAddress(process.env.GONDI_MULTI_SOURCE_LOAN_V8) ??
        '0x1429859428C0aBc9C2C47C8Ee9FBaf82cFA0F20f',
    },
    AuctionLoanLiquidator: {
      '1':
        ensureAddress(process.env.GONDI_AUCTION_LOAN_LIQUIDATOR_V4) ??
        '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
      '2':
        ensureAddress(process.env.GONDI_AUCTION_LOAN_LIQUIDATOR_V5) ??
        '0x8A791620dd6260079BF849Dc5567aDC3F2FdC318',
      '3':
        ensureAddress(process.env.GONDI_AUCTION_LOAN_LIQUIDATOR_V6) ??
        '0x59b670e9fA9D0A427751Af201D676719a970857b',
      '3.1':
        ensureAddress(process.env.GONDI_AUCTION_LOAN_LIQUIDATOR_V7) ??
        '0xf5059a5D33d5853360D16C683c16e67980206f36',
      '3.2':
        ensureAddress(process.env.GONDI_AUCTION_LOAN_LIQUIDATOR_V8) ??
        '0xcbEAF3BDe82155F56486Fb5a1072cb8baAf547cc',
    },
    UserVault: {
      '2':
        ensureAddress(process.env.GONDI_USER_VAULT_V5) ??
        '0x0DCd1Bf9A1b36cE34237eEaFef220932846BCD82',
      '3':
        ensureAddress(process.env.GONDI_USER_VAULT_V6) ??
        '0x09635F643e140090A9A8Dcd712eD6285858ceBef',
    },
    PurchaseBundler: {
      '2':
        ensureAddress(process.env.GONDI_PURCHASE_BUNDLER_V5) ??
        '0xE6E340D132b5f46d1e472DebcD681B2aBc16e57E',
      '3':
        ensureAddress(process.env.GONDI_PURCHASE_BUNDLER_V6) ??
        '0x7a2088a1bFc9d81c55368AE168C2C02570cB814F',
      '3.1':
        ensureAddress(process.env.GONDI_PURCHASE_BUNDLER_V7) ??
        '0x70e0bA845a1A0F2DA3359C97E0285013525FFC49',
      '3.1_PB_V2':
        ensureAddress(process.env.GONDI_PURCHASE_BUNDLER_V7_PB_V2) ??
        '0x1291Be112d480055DaFd8a610b7d1e203891C274',
      '3.2':
        ensureAddress(process.env.GONDI_PURCHASE_BUNDLER_V8) ??
        '0x1fA02b2d6A771842690194Cf62D91bdd92BfE28d',
    },
    Seaport:
      ensureAddress(process.env.GONDI_SEAPORT) ?? '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: ensureAddress(process.env.GONDI_AAVE) ?? '0x87870bca3f3fd6335c3f4ce8392d69350b4fa4e2',
    Cryptopunks:
      ensureAddress(process.env.CRYPTOPUNKS) ?? '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb',
    Cryptopunks721:
      ensureAddress(process.env.CRYPTOPUNKS_721) ?? '0x000000000000003607fce1ac9e043a86675c5c2f',
    WrappedPunks:
      ensureAddress(process.env.WRAPPED_PUNKS) ?? '0xb7f7f6c52f2e2fdb1963eab30438024864c313f6',
    SeaDrop: ensureAddress(process.env.GONDI_SEA_DROP) ?? SEA_DROP,
    SeaDropCloneFactory:
      ensureAddress(process.env.GONDI_SEA_DROP_CLONE_FACTORY) ?? SEA_DROP_CLONE_FACTORY,
    FeeRecipient: ensureAddress(process.env.GONDI_FEE_RECIPIENT) ?? ETHEREUM_FEE_RECIPIENT,
  },
  [mainnet.id]: {
    PositionMigrator: '0xDCd85fEe491De4B1fc11CbC0Ba0e78537732f5b8',
    MigratorManager: '0x8FB98cC4999de00f6ACe797A195381C0b90C1487',
    MethodManager: '0x4eCC15Ded6E2EB38cCE6B0bD0bb0E417813F8f09',
    UniversalRouter: '0x66a9893cc07d91d95644aedd05d03f95e1dba8af',
    Permit2: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
    UniswapQuoterV2: '0x61fFE014bA17989E743c5F6cB21bF9697530B21e',
    MultiSourceLoan: {
      '1': '0xCa5a494Ca20483e21ec1E41FE1D9461Da77595Bd',
      '2': '0x478f6F994C6fb3cf3e444a489b3AD9edB8cCaE16',
      '3': '0xf65b99ce6dc5f6c556172bcc0ff27d3665a7d9a8',
      '3.1': '0xf41B389E0C1950dc0B16C9498eaE77131CC08A56',
      '3.2': '0xE365fF3cad44d19cb7aBa81df8ffd6818A66Ac0a',
    },
    AuctionLoanLiquidator: {
      '1': '0x237e4421C742d843Fdd96D22294D338507e17091',
      '2': '0x97d34635b605c2f1630d6b4c6c5d222b8a2ca47d',
      '3': '0x2995ae7233fa89b314b5a707465b57a582f440f0',
      '3.1': '0x2995ae7233fa89b314b5a707465b57a582f440f0',
      '3.2': '0xe6Ef33216348dDb2303a19Bb970e83d6508FabA5',
    },
    UserVault: {
      '2': '0x14a6Dcebb2Bb73aae1b199CCAadA75247b81976D',
      '3': '0x823dE2c44369e94CAc3DA789Ad4b6493e27e4Bfe',
    },
    PurchaseBundler: {
      '2': '0x3b59bffe109e0f33f20887343759a98b48ecdf5f',
      '3': '0xcea7eea12c6fc82d0318704b9d35a4192c2d260a',
      '3.1': zeroAddress, // This is not used in favour of 3.1_PB_V2
      '3.1_PB_V2': '0xf46a58cada29ff34cf62f72357d2b37815506feb',
      '3.2': '0x2B5E66c44B223b9D3B192e697F58795febCd6C10',
    },
    Seaport: '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: '0x87870bca3f3fd6335c3f4ce8392d69350b4fa4e2',
    Cryptopunks: '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb',
    Cryptopunks721: '0x000000000000003607fce1ac9e043a86675c5c2f',
    WrappedPunks: '0xb7f7f6c52f2e2fdb1963eab30438024864c313f6',
    SeaDrop: SEA_DROP,
    SeaDropCloneFactory: SEA_DROP_CLONE_FACTORY,
    FeeRecipient: ETHEREUM_FEE_RECIPIENT,
  },
  [hyperliquid.id]: {
    PositionMigrator: zeroAddress,
    MigratorManager: zeroAddress,
    MethodManager: zeroAddress,
    UniversalRouter: zeroAddress,
    Permit2: zeroAddress,
    UniswapQuoterV2: zeroAddress,
    MultiSourceLoan: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': '0x6ad675624ec8320e5806858cd5db101a0b927fd9',
      '3.2': zeroAddress,
    },
    AuctionLoanLiquidator: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': '0xb166ec953fef89c6ee2e39e60fbd49b19cf4c6ad',
      '3.2': zeroAddress,
    },
    UserVault: {
      '2': zeroAddress,
      '3': '0x3f26ff30061d5a6777a01d7843b5f2b81f60a7ee',
    },
    PurchaseBundler: {
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': '0xfaaff69da43b8195e5b0945c4fea4476e4264157',
      '3.1_PB_V2': zeroAddress, // Hyperevm does not support PurchaseBundlerV2
      '3.2': zeroAddress,
    },
    Seaport: '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: zeroAddress,
    Cryptopunks: zeroAddress,
    Cryptopunks721: zeroAddress,
    WrappedPunks: zeroAddress,
    SeaDrop: zeroAddress,
    SeaDropCloneFactory: zeroAddress,
    FeeRecipient: '0xBc0b9C63dC0581278d4b554AF56858298BF2a9eC',
  },
  [robinhood.id]: {
    PositionMigrator: zeroAddress,
    MigratorManager: zeroAddress,
    MethodManager: zeroAddress,
    UniversalRouter: zeroAddress,
    Permit2: zeroAddress,
    UniswapQuoterV2: zeroAddress,
    MultiSourceLoan: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': '0x0e79e08e9E35388382b7FebB26Bc73F80465e2fB',
      '3.2': zeroAddress,
    },
    AuctionLoanLiquidator: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': '0xF4b2c5735247c74F40D7505EF2B5bA368651A5C8',
      '3.2': zeroAddress,
    },
    UserVault: {
      '2': zeroAddress,
      '3': '0xcf0DF26aE14D132084E95EE8a9426d53eb027cb7',
    },
    PurchaseBundler: {
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress, // This is not used in favour of 3.1_PB_V2
      '3.1_PB_V2': '0xfa13dfde6fdf37A2CB4151195f95940285F70754',
      '3.2': zeroAddress,
    },
    Seaport: '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: zeroAddress,
    Cryptopunks: zeroAddress,
    Cryptopunks721: zeroAddress,
    WrappedPunks: zeroAddress,
    SeaDrop: zeroAddress,
    SeaDropCloneFactory: zeroAddress,
    FeeRecipient: ROBINHOOD_FEE_RECIPIENT,
  },
  // GONDI's contracts are not deployed on Ink yet.
  [ink.id]: {
    PositionMigrator: zeroAddress,
    MigratorManager: zeroAddress,
    MethodManager: zeroAddress,
    UniversalRouter: zeroAddress,
    Permit2: zeroAddress,
    UniswapQuoterV2: zeroAddress,
    MultiSourceLoan: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.2': zeroAddress,
    },
    AuctionLoanLiquidator: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.2': zeroAddress,
    },
    UserVault: {
      '2': zeroAddress,
      '3': zeroAddress,
    },
    PurchaseBundler: {
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.1_PB_V2': zeroAddress,
      '3.2': zeroAddress,
    },
    Seaport: '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: '0x2816cf15F6d2A220E789aA011D5EE4eB6c47FEbA',
    Cryptopunks: zeroAddress,
    Cryptopunks721: zeroAddress,
    WrappedPunks: zeroAddress,
    SeaDrop: zeroAddress,
    SeaDropCloneFactory: zeroAddress,
    FeeRecipient: ROBINHOOD_FEE_RECIPIENT,
  },
  // Sepolia has no GONDI deployment: it is listed for SeaDrop, which artist drops are tried on.
  [sepolia.id]: {
    PositionMigrator: zeroAddress,
    MigratorManager: zeroAddress,
    MethodManager: zeroAddress,
    UniversalRouter: zeroAddress,
    Permit2: zeroAddress,
    UniswapQuoterV2: zeroAddress,
    MultiSourceLoan: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.2': zeroAddress,
    },
    AuctionLoanLiquidator: {
      '1': zeroAddress,
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.2': zeroAddress,
    },
    UserVault: {
      '2': zeroAddress,
      '3': zeroAddress,
    },
    PurchaseBundler: {
      '2': zeroAddress,
      '3': zeroAddress,
      '3.1': zeroAddress,
      '3.1_PB_V2': zeroAddress,
      '3.2': zeroAddress,
    },
    Seaport: '0x0000000000000068F116a894984e2DB1123eB395',
    Aave: zeroAddress,
    Cryptopunks: zeroAddress,
    Cryptopunks721: zeroAddress,
    WrappedPunks: zeroAddress,
    SeaDrop: SEA_DROP,
    SeaDropCloneFactory: SEA_DROP_CLONE_FACTORY,
    FeeRecipient: zeroAddress,
  },
});

export const getContracts = (chain: Pick<Chain, 'id'>): Contracts => {
  const contracts = buildContractsByChain()[chain.id];
  if (!contracts) {
    throw new Error(`No contracts found for chain ${chain.id}`);
  }
  return contracts;
};

const isDeployed = (address: Address) => !areSameAddress(address, zeroAddress);

/**
 * The version of a contract among its `deployments` on the chain.
 *
 * @throws When the chain has no deployment of the contract, or none of them is at `address`
 */
const getDeployedVersion = <Version extends string>(
  chain: Pick<Chain, 'id'>,
  name: string,
  deployments: Record<Version, Address>,
  address: Address,
) => {
  const deployed = entries(deployments).filter(([_, versionAddress]) => isDeployed(versionAddress));
  if (!deployed.length) {
    throw new Error(`${name} is not deployed on chain ${chain.id}`);
  }
  const version = deployed.find(([_, versionAddress]) =>
    areSameAddress(versionAddress, address),
  )?.[0];
  if (!version) {
    throw new Error(`No version found for ${name} contract ${address}`);
  }
  return version;
};

export const getVersionFromMslAddress = (chain: Pick<Chain, 'id'>, address: Address) =>
  getDeployedVersion(chain, 'MultiSourceLoan', getContracts(chain).MultiSourceLoan, address);

export const getVersionFromPurchaseBundlerAddress = (chain: Pick<Chain, 'id'>, address: Address) =>
  getDeployedVersion(chain, 'PurchaseBundler', getContracts(chain).PurchaseBundler, address);

/**
 * The bundler that settles loans of an MSL version when the caller names none. For v3.1 it is the
 * v2 bundler where the chain has it, the one GONDI's API builds its calldata for, else the v1.
 */
export const getDefaultPurchaseBundlerAddress = (
  chain: Pick<Chain, 'id'>,
  mslVersion: Exclude<keyof Contracts['MultiSourceLoan'], '1'>,
) => {
  const bundlers = getContracts(chain).PurchaseBundler;
  return mslVersion === '3.1' && isDeployed(bundlers['3.1_PB_V2'])
    ? bundlers['3.1_PB_V2']
    : bundlers[mslVersion];
};

export const getVersionFromUserVaultAddress = (chain: Pick<Chain, 'id'>, address: Address) =>
  getDeployedVersion(chain, 'UserVault', getContracts(chain).UserVault, address);

/**
 * The loan contract an ordinary offer signs for: v3.1 where the chain has it, else v3.2.
 *
 * @throws When the chain has neither, so nobody approves or signs for the zero address
 */
export const getDefaultMslAddress = (chain: Pick<Chain, 'id'>) => {
  const { '3.1': msl, '3.2': protectedMsl } = getContracts(chain).MultiSourceLoan;
  const defaultMsl = [msl, protectedMsl].find(isDeployed);
  if (!defaultMsl) {
    throw new Error(`MultiSourceLoan is not deployed on chain ${chain.id}`);
  }
  return defaultMsl;
};

export const getApiKeys = (): ApiKeys => ({
  infuraApiKey: '9b7006cb0b0b42f1813ae9418741fbb5',
});

const buildCurrenciesByChain = (): Record<number, Currencies> => ({
  // Anvil forks mainnet, so it shares mainnet's currencies.
  [anvilChainId()]: {
    WETH_ADDRESS: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    ETH_ADDRESS: zeroAddress,
    USDC_ADDRESS: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  },
  [mainnet.id]: {
    WETH_ADDRESS: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    ETH_ADDRESS: zeroAddress,
    USDC_ADDRESS: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  },
  [hyperliquid.id]: {
    WETH_ADDRESS: '0x5555555555555555555555555555555555555555',
    ETH_ADDRESS: zeroAddress,
    USDC_ADDRESS: '0xb88339CB7199b77E23DB6E890353E22632Ba630f',
  },
  [robinhood.id]: {
    WETH_ADDRESS: '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73',
    ETH_ADDRESS: zeroAddress,
    USDC_ADDRESS: '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168', // It's USDG
  },
  [ink.id]: {
    WETH_ADDRESS: '0x4200000000000000000000000000000000000006',
    ETH_ADDRESS: zeroAddress,
    USDC_ADDRESS: '0x2D270e6886d130D724215A266106e6832161EAEd',
  },
});

/**
 * Well-known currency addresses for a chain. Defaults to mainnet for
 * backwards compatibility. `USDC_ADDRESS` carries the chain's dollar stable
 * (USDG on Robinhood Chain, where no viable USDC exists).
 */
export const getCurrencies = (chain: Pick<Chain, 'id'> = mainnet): Currencies => {
  const currencies = buildCurrenciesByChain()[chain.id];
  if (!currencies) {
    throw new Error(`No currencies found for chain ${chain.id}`);
  }
  return currencies;
};
