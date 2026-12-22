import {
  AbiParametersToPrimitiveTypes,
  ExtractAbiFunction,
  ExtractAbiFunctionNames,
} from 'abitype';
import { Address, encodeAbiParameters, getAbiItem, Hash, keccak256 } from 'viem';

import { erc721SeaDropCloneableAbi, seaDropAbi } from '@/generated/blockchain/seaDrop';

type SeaDropInputs<TFunctionName extends ExtractAbiFunctionNames<typeof seaDropAbi>> =
  AbiParametersToPrimitiveTypes<ExtractAbiFunction<typeof seaDropAbi, TFunctionName>['inputs']>;
type SeaDropCollectionInputs<
  TFunctionName extends ExtractAbiFunctionNames<typeof erc721SeaDropCloneableAbi>,
> = AbiParametersToPrimitiveTypes<
  ExtractAbiFunction<typeof erc721SeaDropCloneableAbi, TFunctionName>['inputs']
>;

/** SeaDrop's `MintParams`: the terms one allowlist leaf grants its minter. */
export type SeaDropMintParams = SeaDropInputs<'mintAllowList'>[4];

/** SeaDrop's `PublicDrop`: the public stage of a collection. Times are in seconds. */
export type SeaDropPublicDrop = SeaDropInputs<'updatePublicDrop'>[0];

/** SeaDrop's `AllowListData`: the Merkle root every allowlist stage of a collection shares. */
export type SeaDropAllowListData = SeaDropInputs<'updateAllowList'>[0];

/** The collection's ERC-2981 `RoyaltyInfo`. */
export type SeaDropRoyaltyInfo = SeaDropCollectionInputs<'setRoyaltyInfo'>[0];

/** The collection's `MultiConfigureStruct`, as `multiConfigure` takes it. */
export type SeaDropMultiConfigureStruct = SeaDropCollectionInputs<'multiConfigure'>[0];

/**
 * The settings `SeaDropCollection.multiConfigure` changes: any subset of the deployed
 * `MultiConfigureStruct`, without the SeaDrop address the client fills in.
 */
export type SeaDropConfiguration = Partial<Omit<SeaDropMultiConfigureStruct, 'seaDropImpl'>>;

const MINT_PARAMS_PARAMETER = getAbiItem({ abi: seaDropAbi, name: 'mintAllowList' }).inputs[4];

/**
 * The allowlist leaf that lets `minter` mint under `mintParams`. A collection's allowlist is the
 * Merkle root of these leaves; `mintAllowList` takes the leaf's parameters with its proof.
 *
 * IMPLEMENTATION NOTE: SeaDrop v1 verifies `keccak256(abi.encode(minter, mintParams))` against the
 * collection's root with OpenZeppelin's `MerkleProof.verify`, whose pairs are hashed in sorted
 * order (`mintAllowList` in the verified source of
 * `0x00005EA00Ac477B1030CE78506496e8C2dE24bf5`,
 * https://github.com/ProjectOpenSea/seadrop/blob/main/docs/SeaDropV1.md). The tuple is encoded
 * from the deployed ABI's own `MintParams` parameter.
 */
export const seaDropAllowListLeaf = (minter: Address, mintParams: SeaDropMintParams): Hash =>
  keccak256(
    encodeAbiParameters([{ type: 'address' }, MINT_PARAMS_PARAMETER], [minter, mintParams]),
  );
