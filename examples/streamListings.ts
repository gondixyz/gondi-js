import { GondiStreamClient } from 'gondi/stream';

const stream = new GondiStreamClient({
  onConnected: ({ reconnected }) => console.log(reconnected ? 'reconnected' : 'connected'),
});

stream.onListing({}, (listing) => {
  const price = Number(listing.price) / 10 ** listing.currency.decimals;
  console.log(`listed ${listing.nft.url} for ${price} ${listing.currency.symbol}`);
});

stream.onSale({}, (sale) => {
  console.log(`sold ${sale.nft.url} to ${sale.buyer} (tx ${sale.txHash})`);
});
