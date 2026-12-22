import { Address, Hash, parseEventLogs, PublicClient, zeroAddress } from 'viem';

import { Wallet } from '@/clients/contracts';
import { getContracts } from '@/deploys';
import { erc721SeaDropCloneableAbi, seaDropAbi } from '@/generated/blockchain/seaDrop';
import { waitForSucceededReceipt } from '@/utils/blockchain';
import { SeaDropMintParams } from '@/utils/seaDrop';
import { areSameAddress } from '@/utils/string';

import { BaseContract } from './BaseContract';

interface MintArgs {
  /** The SeaDrop collection to mint from. */
  collectionContractAddress: Address;
  /** Receives the stage's fee; it must be one the collection allows while the stage restricts them. */
  feeRecipient: Address;
  /**
   * The wallet that receives the tokens and whose limits count, when it is not the sender. The
   * collection's owner must have allowed the sender as a payer.
   */
  minter?: Address;
  quantity: bigint;
}

/**
 * OpenSea's SeaDrop v1: the contract a collection's primary sale runs on. It holds each
 * collection's stages, checks a mint against them, mints through the collection and splits the
 * payment between the creator and the fee recipient in the same transaction.
 */
export class SeaDrop extends BaseContract<typeof seaDropAbi> {
  constructor({
    walletClient,
    publicClient,
  }: {
    walletClient: Wallet;
    publicClient?: PublicClient;
  }) {
    super({
      walletClient,
      address: getContracts(walletClient.chain).SeaDrop,
      abi: seaDropAbi,
      publicClient,
    });
  }

  /**
   * Mints `quantity` tokens in the collection's public stage, paying `quantity * mintPrice`:
   * SeaDrop refuses any other amount, so `mintPrice` is the stage's current one
   * (`contract.read.getPublicDrop`).
   */
  async mintPublic({
    collectionContractAddress,
    feeRecipient,
    minter = zeroAddress,
    quantity,
    mintPrice,
  }: MintArgs & { mintPrice: bigint }) {
    const txHash = await this.safeContractWrite.mintPublic(
      [collectionContractAddress, feeRecipient, minter, quantity],
      { value: quantity * mintPrice },
    );
    return this.#mint(txHash, collectionContractAddress);
  }

  /**
   * Mints `quantity` tokens under an allowlist leaf, paying `quantity * mintParams.mintPrice`.
   * `mintParams` and `proof` are the leaf's own: SeaDrop rebuilds the leaf from the minter and
   * `mintParams` (`seaDropAllowListLeaf`) and verifies `proof` against the collection's root.
   */
  async mintAllowList({
    collectionContractAddress,
    feeRecipient,
    minter = zeroAddress,
    quantity,
    mintParams,
    proof,
  }: MintArgs & { mintParams: SeaDropMintParams; proof: Hash[] }) {
    const txHash = await this.safeContractWrite.mintAllowList(
      [collectionContractAddress, feeRecipient, minter, quantity, mintParams, proof],
      { value: quantity * mintParams.mintPrice },
    );
    return this.#mint(txHash, collectionContractAddress);
  }

  /**
   * A sent mint whose `waitTxInBlock` resolves with the minter and the token ids it received.
   *
   * IMPLEMENTATION NOTE: SeaDrop emits one `SeaDropMint` per mint, and the collection (ERC721A)
   * one ERC-721 `Transfer` from the zero address per token, in the same transaction
   * (`_mintAndPay` in the verified source of `0x00005EA00Ac477B1030CE78506496e8C2dE24bf5`).
   */
  #mint(txHash: Hash, collectionContractAddress: Address) {
    return {
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitForSucceededReceipt(this.bcClient, txHash);
        const mints = this.parseEventLogs('SeaDropMint', receipt.logs).filter(({ args }) =>
          areSameAddress(args.nftContract, collectionContractAddress),
        );
        if (mints.length !== 1) throw new Error('Mint not executed');
        const tokenIds = parseEventLogs({
          abi: erc721SeaDropCloneableAbi,
          eventName: 'Transfer',
          logs: receipt.logs,
        })
          .filter(
            ({ address, args }) =>
              areSameAddress(address, collectionContractAddress) &&
              areSameAddress(args.from, zeroAddress),
          )
          .map(({ args }) => args.tokenId);
        return { minter: mints[0].args.minter, tokenIds, ...receipt };
      },
    };
  }
}
