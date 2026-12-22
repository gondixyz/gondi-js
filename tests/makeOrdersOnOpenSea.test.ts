import { beforeEach, describe, expect, mock, test } from 'bun:test';

import { SingleNftOrderInput } from '@/generated/graphql';

import { stubGondi } from './utils/gondiStub';

const publishBulkOrders = mock();
const signTypedData = mock();

const gondi = stubGondi({
  wallet: { signTypedData },
  apiClient: { publishBulkOrders },
});

const ORDERS = [{ tokenId: 1n }] as unknown as SingleNftOrderInput[];
const SIGNATURE = '0xsigned';
const SIGNATURE_REQUEST = {
  __typename: 'SignatureRequest',
  key: 'signature',
  typedData: { primaryType: 'BulkOrder' },
};
const CANCEL_SIGNATURE = '0xcancel';
const CANCEL_SIGNATURE_REQUEST = {
  __typename: 'SignatureRequest',
  key: 'openSeaCancelSignature',
  typedData: { primaryType: 'OrderHash' },
};
const PUBLISHED_ORDERS = [{ id: '1' }];
const OPEN_SEA_LISTINGS = [{ tokenId: 1n, orderHash: '0xhash', error: null }];
const PUBLISHED = {
  __typename: 'BulkNFTOrdersResult',
  orders: PUBLISHED_ORDERS,
  openSeaListings: OPEN_SEA_LISTINGS,
};

beforeEach(() => {
  publishBulkOrders.mockReset();
  signTypedData.mockReset();
  signTypedData.mockResolvedValue(SIGNATURE);
  publishBulkOrders.mockResolvedValueOnce(SIGNATURE_REQUEST).mockResolvedValueOnce(PUBLISHED);
});

describe('makeOrdersOnOpenSea', () => {
  test('asks for OpenSea on both calls, since the API rebuilds the signed tree from the input', async () => {
    await gondi.makeOrdersOnOpenSea(ORDERS);

    expect(publishBulkOrders.mock.calls).toEqual([
      [{ orders: ORDERS, listOnOpenSea: true }],
      [{ orders: ORDERS, listOnOpenSea: true, signature: SIGNATURE }],
    ]);
  });

  test('returns what became of each OpenSea listing beside the orders', async () => {
    expect(await gondi.makeOrdersOnOpenSea(ORDERS)).toMatchObject({
      orders: PUBLISHED_ORDERS,
      openSeaListings: OPEN_SEA_LISTINGS,
    });
  });
});

describe('makeOrdersOnOpenSea for an item bid', () => {
  beforeEach(() => {
    publishBulkOrders
      .mockReset()
      .mockResolvedValueOnce(SIGNATURE_REQUEST)
      .mockResolvedValueOnce(CANCEL_SIGNATURE_REQUEST)
      .mockResolvedValueOnce(PUBLISHED);
    signTypedData
      .mockReset()
      .mockResolvedValueOnce(SIGNATURE)
      .mockResolvedValueOnce(CANCEL_SIGNATURE);
  });

  test('signs the OpenSea bid cancel the API asks for after the batch', async () => {
    await gondi.makeOrdersOnOpenSea(ORDERS);

    expect(publishBulkOrders.mock.calls[2]).toEqual([
      {
        orders: ORDERS,
        listOnOpenSea: true,
        signature: SIGNATURE,
        openSeaCancelSignature: CANCEL_SIGNATURE,
      },
    ]);
  });
});

describe('makeOrders', () => {
  test('still returns the orders alone and leaves OpenSea out', async () => {
    expect(await gondi.makeOrders(ORDERS)).toEqual(PUBLISHED_ORDERS as never);
    expect(publishBulkOrders.mock.calls[0]).toEqual([{ orders: ORDERS }]);
  });
});

describe('makeOrdersOnlyOnOpenSea', () => {
  test('asks for OpenSea only on both calls, so no GONDI ask is stored', async () => {
    await gondi.makeOrdersOnlyOnOpenSea(ORDERS);

    expect(publishBulkOrders.mock.calls).toEqual([
      [{ orders: ORDERS, listOnOpenSea: true, onlyOnOpenSea: true }],
      [{ orders: ORDERS, listOnOpenSea: true, onlyOnOpenSea: true, signature: SIGNATURE }],
    ]);
  });

  test('returns the OpenSea listings, the only thing it publishes', async () => {
    expect(await gondi.makeOrdersOnlyOnOpenSea(ORDERS)).toEqual(OPEN_SEA_LISTINGS);
  });
});

describe('makeOrdersOnOpenSea for several item bids', () => {
  const BIDS = [{ tokenId: 1n }, { tokenId: 2n }] as unknown as SingleNftOrderInput[];
  const CANCELS_REQUEST = { ...CANCEL_SIGNATURE_REQUEST, key: 'openSeaCancelSignatures' };

  beforeEach(() => {
    publishBulkOrders
      .mockReset()
      .mockResolvedValueOnce(SIGNATURE_REQUEST)
      .mockResolvedValueOnce(CANCELS_REQUEST)
      .mockResolvedValueOnce(CANCELS_REQUEST)
      .mockResolvedValueOnce(PUBLISHED);
    signTypedData
      .mockReset()
      .mockResolvedValueOnce(SIGNATURE)
      .mockResolvedValueOnce('0xcancel1')
      .mockResolvedValueOnce('0xcancel2');
  });

  test('appends one cancel signature per bid, in the order the API asks for them', async () => {
    await gondi.makeOrdersOnOpenSea(BIDS);

    expect(publishBulkOrders.mock.calls[3]).toEqual([
      {
        orders: BIDS,
        listOnOpenSea: true,
        signature: SIGNATURE,
        openSeaCancelSignatures: ['0xcancel1', '0xcancel2'],
      },
    ]);
  });

  test('refuses to sign more cancels than there are bids', async () => {
    publishBulkOrders.mockReset().mockResolvedValue(CANCELS_REQUEST);

    await expect(gondi.makeOrdersOnOpenSea(BIDS)).rejects.toThrow('openSeaCancelSignatures');
    expect(signTypedData).toHaveBeenCalledTimes(BIDS.length);
  });
});
