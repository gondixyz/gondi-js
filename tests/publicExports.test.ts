import { expect, mock, test } from 'bun:test';

mock.module('@/clients/api/client', () => ({ apolloClient: () => ({}) }));
const {
  SeaDrop,
  SeaDropCloneFactory,
  SeaDropCollection,
  seaDropAllowListLeaf,
  TradeInApprovalError,
  TradeInStatus,
} = await import('@/index');

test('the package entry point exports the SeaDrop clients and the allowlist leaf helper', () => {
  expect([SeaDrop, SeaDropCloneFactory, SeaDropCollection, seaDropAllowListLeaf]).toEqual([
    expect.any(Function),
    expect.any(Function),
    expect.any(Function),
    expect.any(Function),
  ]);
});

test('the package entry point exports the trade approval error and statuses', () => {
  expect(TradeInApprovalError).toEqual(expect.any(Function));
  expect(TradeInStatus.Open).toBe('OPEN' as never);
});
