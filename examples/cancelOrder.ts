import { parseEther } from 'viem';

import {
  approveToken,
  SEAPORT_CONTRACT_ADDRESS,
  testCurrency,
  testNftCollateralAddress,
  testTokenId,
  users,
} from './common';

const SECONDS_PER_DAY = 86_400n;

/**
 * Publishes a bid and cancels it. `cancelOrders` cancels without a transaction
 * the orders it can, and sends one onchain for the rest, such as listings.
 */
async function main() {
  const bidder = users[0];
  const now = BigInt(Math.floor(Date.now() / 1_000));

  await approveToken(bidder, SEAPORT_CONTRACT_ADDRESS);
  const bid = await bidder.makeOrder({
    contractAddress: testNftCollateralAddress,
    tokenId: testTokenId,
    currencyAddress: testCurrency,
    price: parseEther('1'),
    startTime: now,
    expirationTime: now + SECONDS_PER_DAY,
    isAsk: false,
  });
  console.log(`bid ${bid.id} published`);

  const { offChainOrderIds, transactions } = await bidder.cancelOrders({
    orderIds: [Number(bid.id)],
  });
  for (const transaction of transactions) await transaction.waitTxInBlock();
  console.log(
    `${offChainOrderIds.length} orders cancelled without gas, ${transactions.length} cancel transactions mined`,
  );
}

main();
