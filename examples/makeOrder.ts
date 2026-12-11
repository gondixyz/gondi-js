import { parseEther } from 'viem';

import {
  approveNFT,
  approveToken,
  OPENSEA_CONDUIT_ADDRESS,
  SEAPORT_CONTRACT_ADDRESS,
  testCurrency,
  testNftCollateralAddress,
  testTokenId,
  users,
} from './common';

const SECONDS_PER_DAY = 86_400n;

/**
 * Publishes a bid on an NFT from one wallet and a listing of it from the wallet
 * that holds it. Seaport takes the bid's currency, and the OpenSea conduit the
 * listed NFT, so each gets its own approval. Like the other examples,
 * `TEST_PRINCIPAL_CURRENCY` is an 18-decimal token such as WETH.
 */
async function main() {
  const [bidder, seller] = users;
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

  await approveNFT(seller, OPENSEA_CONDUIT_ADDRESS, testNftCollateralAddress, 'ERC721');
  const listing = await seller.makeOrder({
    contractAddress: testNftCollateralAddress,
    tokenId: testTokenId,
    currencyAddress: testCurrency,
    price: parseEther('2'),
    startTime: now,
    expirationTime: now + SECONDS_PER_DAY,
    isAsk: true,
  });
  console.log(`listing ${listing.id} published`);
}

main();
