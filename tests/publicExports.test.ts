import { expect, mock, test } from 'bun:test';

mock.module('@/clients/api/client', () => ({ apolloClient: () => ({}) }));
const { SeaDrop, SeaDropCloneFactory, SeaDropCollection, seaDropAllowListLeaf } = await import(
  '@/index'
);

test('the package entry point exports the SeaDrop clients and the allowlist leaf helper', () => {
  expect([SeaDrop, SeaDropCloneFactory, SeaDropCollection, seaDropAllowListLeaf]).toEqual([
    expect.any(Function),
    expect.any(Function),
    expect.any(Function),
    expect.any(Function),
  ]);
});
