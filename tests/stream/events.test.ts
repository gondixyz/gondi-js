import { describe, expect, it } from 'bun:test';

import { parseListing, parseOffer, parseSale } from '@/stream/events';

const NFT = {
  tokenId: '215000660',
  collection: {
    slug: 'archetype-by-kjetil-golid',
    contractData: {
      contractAddress: '0xa7d8d9ef8d8ce8992df33d8b8cf4aebabd5bd270',
      blockchain: 'ethereum',
    },
  },
} as const;

const SELL_AND_REPAY = {
  __typename: 'SellAndRepayOrder',
  id: '1',
  expiration: '2027-01-01T00:00:00Z',
  createdDate: '2026-12-11T14:13:44+00:00',
  price: '3000000000000000000',
  currency: { address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2', symbol: 'WETH', decimals: 18 },
  maker: '0x8bc91eb8bd53fe5dc540ae943774908cd6e928b1',
  marketPlace: 'MarketPlace.Native',
  nft: NFT,
} as const;

describe('parseListing', () => {
  it('marks a sell-and-repay listing as in a loan', () => {
    expect(parseListing({ activityUpdates: { event: SELL_AND_REPAY } } as never)).toMatchObject({
      inLoan: true,
      price: 3000000000000000000n,
      nft: { tokenId: 215000660n },
    });
  });

  it('ignores an order that is not a one-NFT ask', () => {
    const event = { ...SELL_AND_REPAY, __typename: 'CollectionOrder' };
    expect(parseListing({ activityUpdates: { event } } as never)).toBeNull();
  });

  it('fails on an NFT without a collection', () => {
    const event = { ...SELL_AND_REPAY, nft: { ...NFT, collection: null } };
    expect(() => parseListing({ activityUpdates: { event } } as never)).toThrow(
      'NFT 215000660 has no collection',
    );
  });
});

const OFFER = {
  id: '2',
  maker: '0x8bc91eb8bd53fe5dc540ae943774908cd6e928b1',
  price: '1500000000000000000',
  currencyAddress: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
  expiration: '2027-01-01T00:00:00Z',
  maxExecutions: 4,
} as const;

describe('parseOffer', () => {
  it.each([
    [
      { __typename: 'SingleNFTOrder', nftId: 7334 },
      { kind: 'NFT', nftId: 7334 },
    ],
    [
      { __typename: 'CollectionOrder', collectionId: 2487 },
      { kind: 'COLLECTION', collectionId: 2487 },
    ],
    [
      { __typename: 'TraitOrder', collectionId: 2487, traitId: 51 },
      { kind: 'TRAITS', collectionId: 2487, traitIds: ['51'] },
    ],
    [
      {
        __typename: 'MultipleTraitOrder',
        collectionId: 2487,
        traits: [{ id: '51' }, { id: '52' }],
      },
      { kind: 'TRAITS', collectionId: 2487, traitIds: ['51', '52'] },
    ],
  ])('parses the target of %j', (order, target) => {
    const event = { ...OFFER, ...order };
    expect(parseOffer({ activityUpdates: { event } } as never)).toEqual({
      ...OFFER,
      price: 1500000000000000000n,
      expiration: new Date('2027-01-01T00:00:00Z'),
      target,
    } as never);
  });

  it('ignores an event that is not an offer', () => {
    const event = { ...OFFER, __typename: 'Sale' };
    expect(parseOffer({ activityUpdates: { event } } as never)).toBeNull();
  });
});

describe('parseSale', () => {
  it('ignores an event that is not a sale', () => {
    expect(parseSale({ activityUpdates: { event: { __typename: 'Transfer' } } })).toBeNull();
  });
});
