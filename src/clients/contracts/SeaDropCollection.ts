import { Address, Hash, PublicClient, zeroAddress, zeroHash } from 'viem';

import { Wallet } from '@/clients/contracts';
import { getContracts } from '@/deploys';
import { erc721SeaDropCloneableAbi } from '@/generated/blockchain/seaDrop';
import { minedTransaction } from '@/utils/blockchain';
import {
  SeaDropAllowListData,
  SeaDropConfiguration,
  SeaDropMultiConfigureStruct,
  SeaDropPublicDrop,
  SeaDropRoyaltyInfo,
} from '@/utils/seaDrop';

import { BaseContract } from './BaseContract';

/**
 * The value of each `MultiConfigureStruct` field that `multiConfigure` skips.
 *
 * IMPLEMENTATION NOTE: the deployed `multiConfigure` applies a field only when it is not zero: a
 * positive number, a non-empty string or array, a non-zero address or hash, and for `publicDrop`
 * a non-zero `startTime` or `endTime` (`multiConfigure` in the verified source of
 * `0x09a26fC8FCEF18192E267D7A6da9dFb4be81Dd6A`).
 */
const UNCHANGED: Omit<SeaDropMultiConfigureStruct, 'seaDropImpl'> = {
  maxSupply: 0n,
  baseURI: '',
  contractURI: '',
  publicDrop: {
    mintPrice: 0n,
    startTime: 0,
    endTime: 0,
    maxTotalMintableByWallet: 0,
    feeBps: 0,
    restrictFeeRecipients: false,
  },
  dropURI: '',
  allowListData: { merkleRoot: zeroHash, publicKeyURIs: [], allowListURI: '' },
  creatorPayoutAddress: zeroAddress,
  provenanceHash: zeroHash,
  allowedFeeRecipients: [],
  disallowedFeeRecipients: [],
  allowedPayers: [],
  disallowedPayers: [],
  tokenGatedAllowedNftTokens: [],
  tokenGatedDropStages: [],
  disallowedTokenGatedAllowedNftTokens: [],
  signers: [],
  signedMintValidationParams: [],
  disallowedSigners: [],
};

/**
 * A SeaDrop v1 ERC-721 collection (`ERC721SeaDropCloneable`), as `SeaDropCloneFactory.createClone`
 * creates them. Every write is the owner's; the settings SeaDrop holds for the collection (stages,
 * allowlist, payout, fee recipients, payers) are set through the collection, which forwards them.
 */
export class SeaDropCollection extends BaseContract<typeof erc721SeaDropCloneableAbi> {
  /** The SeaDrop contract the collection's sale settings are written to. */
  seaDrop: Address;

  constructor({
    walletClient,
    address,
    publicClient,
  }: {
    walletClient: Wallet;
    address: Address;
    publicClient?: PublicClient;
  }) {
    super({
      walletClient,
      address,
      abi: erc721SeaDropCloneableAbi,
      publicClient,
    });
    this.seaDrop = getContracts(walletClient.chain).SeaDrop;
  }

  /**
   * Applies several settings in one transaction. A setting left out, or given as zero or empty,
   * is not changed: use its own setter to clear one. Royalties are not part of the deployed
   * struct; they go through `setRoyaltyInfo`.
   */
  async multiConfigure(configuration: SeaDropConfiguration) {
    return this.#mined(
      this.safeContractWrite.multiConfigure([
        { ...UNCHANGED, ...configuration, seaDropImpl: this.seaDrop },
      ]),
    );
  }

  /** Sets the most tokens the collection can ever hold. */
  async setMaxSupply(maxSupply: bigint) {
    return this.#mined(this.safeContractWrite.setMaxSupply([maxSupply]));
  }

  /**
   * Sets the base URI, which is how a collection is revealed: a base URI ending in `/` resolves
   * token `id` to `<baseURI><id>`, any other is returned as is for every token.
   */
  async setBaseURI(baseURI: string) {
    return this.#mined(this.safeContractWrite.setBaseURI([baseURI]));
  }

  /** Sets the ERC-2981 royalty receiver and rate, in basis points. */
  async setRoyaltyInfo(royaltyInfo: SeaDropRoyaltyInfo) {
    return this.#mined(this.safeContractWrite.setRoyaltyInfo([royaltyInfo]));
  }

  /** Replaces the public stage. */
  async updatePublicDrop(publicDrop: SeaDropPublicDrop) {
    return this.#mined(this.safeContractWrite.updatePublicDrop([this.seaDrop, publicDrop]));
  }

  /** Replaces the allowlist root; the zero hash closes every allowlist stage. */
  async updateAllowList(allowListData: SeaDropAllowListData) {
    return this.#mined(this.safeContractWrite.updateAllowList([this.seaDrop, allowListData]));
  }

  /** Sets the address that receives the creator's share of each mint. */
  async updateCreatorPayoutAddress(payoutAddress: Address) {
    return this.#mined(
      this.safeContractWrite.updateCreatorPayoutAddress([this.seaDrop, payoutAddress]),
    );
  }

  /** Allows or removes a fee recipient for the stages that restrict them. */
  async updateAllowedFeeRecipient({
    feeRecipient,
    allowed,
  }: {
    feeRecipient: Address;
    allowed: boolean;
  }) {
    return this.#mined(
      this.safeContractWrite.updateAllowedFeeRecipient([this.seaDrop, feeRecipient, allowed]),
    );
  }

  /** Allows or removes a payer: an address that may pay for mints another wallet receives. */
  async updatePayer({ payer, allowed }: { payer: Address; allowed: boolean }) {
    return this.#mined(this.safeContractWrite.updatePayer([this.seaDrop, payer, allowed]));
  }

  /** The sent transaction of `write`, whose `waitTxInBlock` rejects when it reverts. */
  async #mined(write: Promise<Hash>) {
    return minedTransaction(this.bcClient, await write);
  }
}
