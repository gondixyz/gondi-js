import {
  Address,
  Chain,
  decodeFunctionData,
  getContractAddress,
  Hash,
  parseEventLogs,
  TypedDataDefinition,
} from 'viem';

import { getContracts, getCurrencies } from '@/deploys';
import { TradeInApprovalError } from '@/errors';
import { seaportABI } from '@/generated/blockchain/seaport';
import {
  ListTradeInMatchesQuery,
  TradeInAskInfoFragment,
  TradeInAskInput as ApiTradeInAskInput,
  TradeInRequestInfoFragment,
  TradeInRequestInput as ApiTradeInRequestInput,
} from '@/generated/graphql';
import type { Gondi } from '@/gondi';
import { NftStandard } from '@/model';
import { waitForSucceededReceipt } from '@/utils/blockchain';
import { millisToSeconds } from '@/utils/dates';
import { areSameAddress } from '@/utils/string';
import { Optional } from '@/utils/types';

type Context = Pick<
  Gondi,
  'wallet' | 'bcClient' | 'apiClient' | 'contracts' | 'isApprovedNFTForAll' | 'isApprovedToken'
>;

/**
 * A trade request: the wallet gives the NFTs `giveNftIds` plus `amount` WETH for any one NFT of
 * `collectionId` that carries `wantTraits` (one of each key's values), or is one of `wantNftIds`,
 * never one of `excludedNftIds`, plus `wantAmount` WETH from the owner who fills it. NFTs are named
 * by their GONDI ids, amounts in WETH as decimals (`0.5` is half a WETH), and `expirationTime` must
 * be in the future.
 *
 * `startTime` (seconds) defaults to now, and the API refuses one more than 5 minutes away from now.
 * `currencyAddress` defaults to the chain's WETH, the only currency a trade takes.
 */
export type TradeInRequestInput = Optional<
  Omit<ApiTradeInRequestInput, 'fee' | 'signature'>,
  'currencyAddress' | 'startTime'
>;

/**
 * A Trade Ask: the wallet opens its NFT `nftId` to any other NFT of its collection plus
 * `amount` WETH, as a decimal, from the owner who fills it. Defaults as in `TradeInRequestInput`.
 * It replaces the wallet's open ask on the NFT.
 */
export type TradeInAskInput = Optional<
  Omit<ApiTradeInAskInput, 'fee' | 'signature'>,
  'currencyAddress' | 'startTime'
>;

/**
 * A trade request as the API returns it. `amount`, `wantAmount` and `fee` are in WETH as
 * decimals; the owner who fills it gives one NFT it wants plus `wantAmount` (null when it asks for
 * nothing) and pays GONDI's `fee`. `matchCount`, `walletCount` and `notifiedItemCount` are its reach
 * when it was sent.
 */
export type TradeInRequest = TradeInRequestInfoFragment;

/** A Trade Ask as the API returns it: the owner who fills it gives another NFT of its collection plus `amount`, and pays GONDI's `fee`. */
export type TradeInAsk = TradeInAskInfoFragment;

/** An open trade request that would take `nft`, an NFT someone other than its maker holds. */
export type TradeInMatch = ListTradeInMatchesQuery['result']['edges'][number]['node'];

/** Seaport's item types (`ItemType` in Seaport's `ConsiderationEnums.sol`) a trade can move. */
const ERC20_ITEM = 1;
const NFT_ITEM_STANDARDS: Record<number, NftStandard> = {
  2: 'ERC721',
  3: 'ERC1155',
  4: 'ERC721',
  5: 'ERC1155',
};

/** Seaport's ConduitController and the hash of the code it deploys every conduit with. */
const CONDUIT_CONTROLLER: Address = '0x00000000F9490004C11Cef243f5400493c00Ad63';
const CONDUIT_CREATION_CODE_HASH: Hash =
  '0x023d904f2503c37127200ca07b976c3a53cc562623f67023115bf311f5805059';

/** A Seaport item, as far as the approvals and the fee read it. */
type SeaportItem = { itemType: number; token: Address; startAmount: bigint };

/** The Seaport order a trade's maker signs, as far as the SDK checks it. */
type TradeInOrder = {
  offerer: Address;
  offer: readonly SeaportItem[];
  consideration: readonly (SeaportItem & { recipient: Address })[];
  conduitKey: Hash;
};

/** A Seaport item in the API's typed data, whose integers are decimal strings. */
type TypedSeaportItem = { itemType: string; token: Address; startAmount: string };

const seaportItem = ({ itemType, token, startAmount }: TypedSeaportItem): SeaportItem => ({
  itemType: Number(itemType),
  token,
  startAmount: BigInt(startAmount),
});

/**
 * The Seaport order the API asks a trade's maker to sign, read from its typed data.
 *
 * IMPLEMENTATION NOTE: the API's `SignatureRequest.typedData` for a trade is Seaport's EIP-712
 * `OrderComponents` (primary type `OrderComponents`), with every integer as a decimal string
 * (https://github.com/ProjectOpenSea/seaport/blob/main/docs/SeaportDocumentation.md#order).
 */
const tradeInOrder = (typedData: TypedDataDefinition): TradeInOrder => {
  if (typedData.primaryType !== 'OrderComponents')
    throw new Error(`Unexpected trade order ${typedData.primaryType}`);
  const message = typedData.message as {
    offerer: Address;
    offer: TypedSeaportItem[];
    consideration: (TypedSeaportItem & { recipient: Address })[];
    conduitKey: Hash;
  };
  return {
    offerer: message.offerer,
    offer: message.offer.map(seaportItem),
    consideration: message.consideration.map((item) => ({
      ...seaportItem(item),
      recipient: item.recipient,
    })),
    conduitKey: message.conduitKey,
  };
};

/**
 * The fee a trade's order charges the owner who fills it, which the API's second publish call
 * takes: the amount of its one consideration item paid to GONDI's fee recipient, the item whose
 * recipient is not the maker, or zero when it has none. An order whose fee is zero carries no fee
 * item, so its last item is then one the maker receives, never the fee.
 */
export const tradeInFee = (order: Pick<TradeInOrder, 'offerer' | 'consideration'>) => {
  const fees = order.consideration.filter((item) => !areSameAddress(item.recipient, order.offerer));
  if (fees.length > 1) throw new Error('The trade order pays more than one fee');
  return fees[0]?.startAmount ?? 0n;
};

/**
 * The contract Seaport moves an order's items through, which their owner approves: the conduit
 * `conduitKey` names, or `seaport` itself for the zero key.
 *
 * IMPLEMENTATION NOTE: Seaport's ConduitController deploys each conduit with CREATE2, salted by its
 * conduit key, so its address is `keccak256(0xff ++ controller ++ conduitKey ++ creationCodeHash)`
 * (`_deriveConduit` in
 * https://github.com/ProjectOpenSea/seaport-core/blob/main/src/conduit/ConduitController.sol), and
 * the controller sits at the same address on every chain Seaport is deployed to
 * (https://github.com/ProjectOpenSea/seaport#deployments). viem's `getContractAddress` with
 * `opcode: 'CREATE2'` computes that address
 * (https://viem.sh/docs/utilities/getContractAddress#create2).
 */
export const seaportOperator = (conduitKey: Hash, seaport: Address) =>
  BigInt(conduitKey) === 0n
    ? seaport
    : getContractAddress({
        opcode: 'CREATE2',
        from: CONDUIT_CONTROLLER,
        salt: conduitKey,
        bytecodeHash: CONDUIT_CREATION_CODE_HASH,
      });

/**
 * What the wallet approves `operator` for so Seaport can move `items` from it: each NFT contract
 * once, and each ERC20 for the sum of its items.
 */
const tradeInApprovals = (items: readonly SeaportItem[], operator: Address) => {
  const nfts = new Map<string, TradeInApprovalError['nfts'][number]>();
  const tokens = new Map<string, TradeInApprovalError['tokens'][number]>();
  for (const item of items) {
    const key = item.token.toLowerCase();
    const standard = NFT_ITEM_STANDARDS[item.itemType];
    if (standard) nfts.set(key, { nftAddress: item.token, standard, to: operator });
    else if (item.itemType === ERC20_ITEM)
      tokens.set(key, {
        tokenAddress: item.token,
        amount: (tokens.get(key)?.amount ?? 0n) + item.startAmount,
        to: operator,
      });
    else throw new Error(`Unexpected item type ${item.itemType} in the trade order`);
  }
  return { nfts: [...nfts.values()], tokens: [...tokens.values()] };
};

/**
 * Throws `TradeInApprovalError` with what is missing unless the wallet approved `operator` for
 * every NFT contract and each ERC20 total among `items`.
 */
const assertTradeInApprovals = async (
  context: Context,
  items: readonly SeaportItem[],
  operator: Address,
) => {
  const { nfts, tokens } = tradeInApprovals(items, operator);
  const [approvedNfts, approvedTokens] = await Promise.all([
    Promise.all(nfts.map((nft) => context.isApprovedNFTForAll(nft))),
    Promise.all(tokens.map((token) => context.isApprovedToken(token))),
  ]);
  const missing = {
    nfts: nfts.filter((_, index) => !approvedNfts[index]),
    tokens: tokens.filter((_, index) => !approvedTokens[index]),
  };
  if (missing.nfts.length || missing.tokens.length) throw new TradeInApprovalError(missing);
};

/** The API input of a trade, starting now and in the chain's WETH unless the caller says otherwise. */
export const withTradeInDefaults = <
  Input extends { currencyAddress?: Address; startTime?: bigint },
>(
  chain: Pick<Chain, 'id'>,
  input: Input,
) => ({
  ...input,
  currencyAddress: input.currencyAddress ?? getCurrencies(chain).WETH_ADDRESS,
  startTime: input.startTime ?? BigInt(millisToSeconds(Date.now())),
});

/**
 * Answers the API's request to sign a trade's order: refuses an order that is not the wallet's
 * or not for the chain's Seaport, checks that the wallet approved what the order gives to the
 * contract Seaport pulls it through, then signs it. Returns the `signature` and the `fee` the signed
 * order carries, the two fields the API's second call takes.
 *
 * @throws {TradeInApprovalError} Before the wallet signs, when an approval is missing.
 */
export const signTradeIn = async (
  context: Context,
  request: { key: string; typedData: object },
) => {
  if (request.key !== 'signature') throw new Error(`Unexpected signature request ${request.key}`);
  const typedData = request.typedData as TypedDataDefinition;
  const order = tradeInOrder(typedData);
  const { Seaport } = getContracts(context.wallet.chain);
  if (
    !areSameAddress(order.offerer, context.wallet.account.address) ||
    !areSameAddress(typedData.domain?.verifyingContract, Seaport)
  )
    throw new Error("The trade order to sign is not the wallet's Seaport order");
  await assertTradeInApprovals(context, order.offer, seaportOperator(order.conduitKey, Seaport));
  return { signature: await context.wallet.signTypedData(typedData), fee: tradeInFee(order) };
};

/**
 * Fills trade `id` with the wallet's NFT `nftId`. The API returns Seaport `fulfillAdvancedOrder`
 * calldata carrying GONDI's zone signature for this wallet; before sending it, the SDK checks that
 * it delivers the maker's items to the wallet and that the wallet approved what it pays (the NFT
 * and the WETH of the amount and fee) to the contract Seaport pulls them through.
 *
 * IMPLEMENTATION NOTE: `fulfillAdvancedOrder(advancedOrder, criteriaResolvers,
 * fulfillerConduitKey, recipient)` pulls the order's consideration items from the caller through
 * the operator `fulfillerConduitKey` names, sends its offer items to `recipient`, and emits
 * `OrderFulfilled`
 * (https://github.com/ProjectOpenSea/seaport/blob/main/docs/SeaportDocumentation.md#fulfill-advanced-order).
 *
 * @throws {TradeInApprovalError} Before anything is sent, when an approval is missing.
 */
export const fillTradeIn = async (
  context: Context,
  { id, nftId }: { id: string; nftId: number },
) => {
  const taker = context.wallet.account.address;
  const { Seaport } = getContracts(context.wallet.chain);
  const { saleCalldata } = await context.apiClient.getTradeInSaleCalldata({
    id: Number(id),
    nftId,
    taker,
  });
  const fill = decodeFunctionData({ abi: seaportABI, data: saleCalldata });
  if (fill.functionName !== 'fulfillAdvancedOrder') throw new Error('Unexpected trade fill');
  const [{ parameters }, , fulfillerConduitKey, recipient] = fill.args;
  if (!areSameAddress(recipient, taker))
    throw new Error('The trade fill sends the items to another wallet');
  await assertTradeInApprovals(
    context,
    parameters.consideration,
    seaportOperator(fulfillerConduitKey, Seaport),
  );
  const { txHash } = await context.contracts
    .GenericContract(Seaport)
    .sendTransactionData(saleCalldata, 0n);
  return {
    txHash,
    waitTxInBlock: async () => {
      const receipt = await waitForSucceededReceipt(context.bcClient, txHash);
      const events = parseEventLogs({
        abi: seaportABI,
        eventName: 'OrderFulfilled',
        logs: receipt.logs,
      });
      if (events.length === 0) throw new Error('Trade not filled');
      return receipt;
    },
  };
};
