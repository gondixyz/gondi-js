import { AbiParametersToPrimitiveTypes, ExtractAbiFunction } from 'abitype';
import { Address, Hash, zeroAddress as zeroAddressViem } from 'viem';

import type { multiSourceLoanABI as multiSourceLoanABIV4 } from '@/generated/blockchain/v4';
import type {
  auctionLoanLiquidatorABI as auctionLoanLiquidatorABIV5,
  multiSourceLoanABI as multiSourceLoanABIV5,
} from '@/generated/blockchain/v5';
import type {
  auctionLoanLiquidatorAbi as auctionLoanLiquidatorABIV6,
  multiSourceLoanAbi as multiSourceLoanABIV6,
} from '@/generated/blockchain/v6';
import type { multiSourceLoanAbi as multiSourceLoanABIV7 } from '@/generated/blockchain/v7';
import type {
  auctionWithBuyoutLoanLiquidatorAbi as auctionLoanLiquidatorABIV8,
  multiSourceLoanAbi as multiSourceLoanABIV8,
} from '@/generated/blockchain/v8';
import { areSameAddress } from '@/utils/string';

type RepayAbiTypeV4 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV4, 'repayLoan'>['inputs']
>;
type RepayAbiTypeV5 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV5, 'repayLoan'>['inputs']
>;
type RepayAbiTypeV6 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV6, 'repayLoan'>['inputs']
>;

type EmitAbiTypeV4 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV4, 'emitLoan'>['inputs']
>;
type EmitAbiTypeV5 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV5, 'emitLoan'>['inputs']
>;
type EmitAbiTypeV6 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV6, 'emitLoan'>['inputs']
>;
type EmitAbiTypeV7 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV7, 'emitLoan'>['inputs']
>;
type EmitAbiTypeV8 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV8, 'emitLoan'>['inputs']
>;
type RepayAbiTypeV8 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV8, 'repayLoan'>['inputs']
>;

type RefiAbiTypeV4 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV4, 'refinanceFull'>['inputs']
>;
type RefiAbiTypeV5 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV5, 'refinanceFull'>['inputs']
>;
type RefiAbiTypeV6 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof multiSourceLoanABIV6, 'refinanceFull'>['inputs']
>;

type PlaceBidAbiTypeV5 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof auctionLoanLiquidatorABIV5, 'placeBid'>['inputs']
>;
type PlaceBidAbiTypeV6 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof auctionLoanLiquidatorABIV6, 'placeBid'>['inputs']
>;
type PlaceBidAbiTypeV8 = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof auctionLoanLiquidatorABIV8, 'placeBid'>['inputs']
>;

export type LoanV4 = RepayAbiTypeV4[2] & { contractAddress: Address };
export type LoanV5 = RepayAbiTypeV5[0]['loan'] & {
  contractAddress: Address;
  startTime: Date | bigint;
};
export type LoanV6 = RepayAbiTypeV6[0]['loan'] & {
  contractAddress: Address;
  startTime: Date | bigint;
  contractStartTime: Date | bigint;
};
export type LoanV8 = RepayAbiTypeV8[0]['loan'] & {
  contractAddress: Address;
  startTime: Date | bigint;
  contractStartTime: Date | bigint;
};
export type Loan = LoanV4 | LoanV5 | LoanV6 | LoanV8;

export type OfferV4 = EmitAbiTypeV4[0];
export type OfferV5 = EmitAbiTypeV5[0]['executionData']['offer'];
export type OfferV6 = EmitAbiTypeV6[0]['executionData']['offerExecution'][number]['offer'];
export type OfferV8 = EmitAbiTypeV8[0]['executionData']['offerExecution'][number]['offer'];

export type RenegotiationV4 = RefiAbiTypeV4[0];
export type RenegotiationV5 = RefiAbiTypeV5[0];
export type RenegotiationV6 = RefiAbiTypeV6[0];

export type SignableRepaymentDataV5 = RepayAbiTypeV5[0]['data'];

export type SignableRepaymentDataV6 = RepayAbiTypeV6[0]['data'];

export type ExecutionDataV6 = EmitAbiTypeV6[0]['executionData'];
export type ExecutionDataV7 = EmitAbiTypeV7[0]['executionData'];
export type ExecutionDataV8 = EmitAbiTypeV8[0]['executionData'];

type AuctionV5 = PlaceBidAbiTypeV5[2];
type AuctionV6 = PlaceBidAbiTypeV6[2];
/** A contract version 3.2 auction, which also carries `loanHash` and `buyoutWindow`. */
export type AuctionV8 = PlaceBidAbiTypeV8[2];
export type Auction = AuctionV5 | AuctionV6 | AuctionV8;

export type HexString = `0x${string}`;
export type Signature = HexString;

export const zeroAddress: Address = zeroAddressViem;
export const zeroHash: Hash = `0x${'0'.repeat(64)}`;
export const zeroHex: HexString = `0x0`;

export const REORG_SAFETY_BUFFER = 5n * 60n;

/** How long a borrower's signed loan execution data stays valid once it is sent on-chain. */
export const BORROWER_SIGNATURE_LIFETIME = 5n * 60n;

/** Native ETH marker on Ethereum mainnet: the zero address. */
export const __ETH_ADDRESS = zeroAddress;
/** Synthetic sentinel the Gondi API uses for native HYPE on HyperEVM. */
export const __HYPE_ADDRESS = '0x0000000000000000000000000000000000000999';
/** Synthetic sentinel the Gondi API uses for native ETH on the Robinhood chain. */
export const __RETH_ADDRESS = '0x0000000000000000000000000000000000004663';
/** Synthetic sentinel the Gondi API uses for native ETH on Ink. */
export const __IETH_ADDRESS = '0x0000000000000000000000000000000000057073';

/**
 * Whether a currency address returned by the Gondi API represents a chain's native currency.
 *
 * The zero address only marks native ETH on Ethereum; orders on other chains carry the
 * synthetic sentinels above instead, so never compare a currency address against the zero
 * address to decide native-ness.
 */
export const isNativeCurrency = (address: Address) =>
  [__ETH_ADDRESS, __HYPE_ADDRESS, __RETH_ADDRESS, __IETH_ADDRESS].some((nativeAddress) =>
    areSameAddress(address, nativeAddress),
  );
