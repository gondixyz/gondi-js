import { Hash, parseEventLogs, PublicClient, toHex } from 'viem';

import { Wallet } from '@/clients/contracts';
import { getContracts } from '@/deploys';
import {
  erc721SeaDropCloneableAbi,
  erc721SeaDropCloneFactoryAbi,
} from '@/generated/blockchain/seaDrop';
import { waitForSucceededReceipt } from '@/utils/blockchain';

import { BaseContract } from './BaseContract';

const randomSalt = (): Hash => toHex(crypto.getRandomValues(new Uint8Array(32)));

/**
 * OpenSea's `ERC721SeaDropCloneFactory`: creates SeaDrop v1 ERC-721 collections as minimal-proxy
 * clones of its `seaDropCloneableUpgradeableImplementation()`.
 */
export class SeaDropCloneFactory extends BaseContract<typeof erc721SeaDropCloneFactoryAbi> {
  constructor({
    walletClient,
    publicClient,
  }: {
    walletClient: Wallet;
    publicClient?: PublicClient;
  }) {
    super({
      walletClient,
      address: getContracts(walletClient.chain).SeaDropCloneFactory,
      abi: erc721SeaDropCloneFactoryAbi,
      publicClient,
    });
  }

  /**
   * Creates a collection the sender owns, with SeaDrop already allowed to mint it. Its
   * `waitTxInBlock` resolves with the new collection's address.
   *
   * IMPLEMENTATION NOTE: the factory derives the clone's address from `salt` alone, not from the
   * sender, and reverts when that address is taken, so a salt works once per chain; the default is
   * 32 random bytes. It emits no event of its own: the clone emits `SeaDropTokenDeployed` from its
   * initializer, so that log's address is the collection (`createClone` and `initialize` in the
   * verified source of `0x008EbCCaE39d001200c3003c3225ce0A00690066`).
   */
  async createClone({
    name,
    symbol,
    salt = randomSalt(),
  }: {
    name: string;
    symbol: string;
    salt?: Hash;
  }) {
    const txHash = await this.safeContractWrite.createClone([name, symbol, salt]);
    return {
      txHash,
      waitTxInBlock: async () => {
        const receipt = await waitForSucceededReceipt(this.bcClient, txHash);
        const deployments = parseEventLogs({
          abi: erc721SeaDropCloneableAbi,
          eventName: 'SeaDropTokenDeployed',
          logs: receipt.logs,
        });
        if (deployments.length !== 1) throw new Error('Collection not created');
        return { collectionContractAddress: deployments[0].address, ...receipt };
      },
    };
  }
}
