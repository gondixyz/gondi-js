import { describe, expect, test } from 'bun:test';

import { seaDropAllowListLeaf } from '@/utils/seaDrop';

import { ALLOW_LIST_LEAF, MINT_PARAMS, MINTER, PAYER } from '../clients/contracts/fixtures/seaDrop';

describe('seaDropAllowListLeaf', () => {
  test('hashes the minter with its mint parameters the way the deployed SeaDrop does', () => {
    expect(seaDropAllowListLeaf(MINTER, MINT_PARAMS)).toBe(ALLOW_LIST_LEAF);
  });

  test('gives the same leaf whatever the case of the minter address', () => {
    expect(seaDropAllowListLeaf(MINTER.toLowerCase() as typeof MINTER, MINT_PARAMS)).toBe(
      ALLOW_LIST_LEAF,
    );
  });

  test('gives another leaf to another minter', () => {
    expect(seaDropAllowListLeaf(PAYER, MINT_PARAMS)).not.toBe(ALLOW_LIST_LEAF);
  });

  test('gives another leaf when one mint parameter changes', () => {
    expect(seaDropAllowListLeaf(MINTER, { ...MINT_PARAMS, feeBps: 0n })).not.toBe(ALLOW_LIST_LEAF);
  });
});
