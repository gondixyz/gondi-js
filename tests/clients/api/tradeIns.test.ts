import { describe, expect, mock, test } from 'bun:test';
import type { FieldNode, OperationDefinitionNode } from 'graphql';

import { GetTradeInCancelCalldataDocument, OrderModel } from '@/generated/graphql';

mock.module('@/clients/api/client', () => ({ apolloClient: () => ({}) }));
const { Api } = await import('@/clients/api');

/** An `Api` whose generated client answers with `responses`, without running its constructor. */
const apiAnswering = (responses: Record<string, object>) =>
  Object.assign(Object.create(Api.prototype), {
    api: Object.fromEntries(
      Object.entries(responses).map(([operation, response]) => [operation, async () => response]),
    ),
  }) as InstanceType<typeof Api>;

/** A page of `nodes` as the API answers a trade list. */
const page = (nodes: object[], endCursor: string | null) => ({
  result: {
    edges: nodes.map((node) => ({ node })),
    pageInfo: { hasNextPage: endCursor !== null, endCursor },
  },
});

describe('trade API client', () => {
  test('lists each kind of trade as a page with the next cursor', async () => {
    const api = apiAnswering({
      listTradeInRequests: page([{ id: '1' }], 'next'),
      listTradeInAsks: page([{ id: '2' }], null),
      listTradeInMatches: page([{ id: '1:3' }], 'after'),
    });

    expect(await api.listTradeInRequests({ first: 1 })).toEqual({
      hasNextPage: true,
      cursor: 'next',
      tradeInRequests: [{ id: '1' }],
    } as never);
    expect(await api.listTradeInAsks({ first: 1 })).toEqual({
      hasNextPage: false,
      cursor: null,
      tradeInAsks: [{ id: '2' }],
    } as never);
    expect(await api.listTradeInMatches({ first: 1, nftId: 3 })).toEqual({
      hasNextPage: true,
      cursor: 'after',
      tradeInMatches: [{ id: '1:3' }],
    } as never);
  });

  test('unwraps what the publish, cancel and reach calls answer', async () => {
    const api = apiAnswering({
      publishTradeInRequest: { result: { __typename: 'TradeInRequest', id: '1' } },
      cancelTradeIn: { cancelled: true },
      tradeInReach: { reach: { matchCount: 4, walletCount: 2, notifiedItemCount: 1 } },
    });

    expect(await api.publishTradeInRequest({} as never)).toEqual({
      __typename: 'TradeInRequest',
      id: '1',
    } as never);
    expect(await api.cancelTradeIn('1')).toBe(true);
    expect(await api.tradeInReach({ collectionId: 1, amount: 0 })).toEqual({
      matchCount: 4,
      walletCount: 2,
      notifiedItemCount: 1,
    });
  });

  test("asks for a trade's cancel calldata as a TRADE_IN, the model its fill uses", () => {
    const [operation] = GetTradeInCancelCalldataDocument.definitions as OperationDefinitionNode[];
    const [field] = operation.selectionSet.selections as FieldNode[];
    const model = field.arguments?.find((argument) => argument.name.value === 'model');

    expect(model?.value).toMatchObject({ kind: 'EnumValue', value: OrderModel.TradeIn });
  });
});
