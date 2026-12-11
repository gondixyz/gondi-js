import { describe, expect, mock, test } from 'bun:test';

mock.module('@/clients/api/client', () => ({ apolloClient: () => ({}) }));
const { Api } = await import('@/clients/api');

import { loanToMslLoan } from '@/utils/loan';

const LENDER = '0x2940Aec2Db0706b0f8b24eEC2241bD98A57cC244';
const COLLECTION = '0xB8Ea78fcaCEf50d41375E44E6814ebbA36Bb33c4';

const START_TIME = 1_800_000_000;
const CONTRACT_START_TIME = START_TIME + 1_000;

const source = (fields: object) => ({
  lenderAddress: LENDER.toLowerCase(),
  accruedInterest: 0n,
  aprBps: 500n,
  startTime: new Date(START_TIME * 1_000),
  ...fields,
});

/** A loan as the API answers it: renegotiated, so the contract restarted it, with two tranches. */
const LOAN_NODE = {
  __typename: 'MultiSourceLoan',
  address: '0xE365fF3cad44d19cb7aBa81df8ffd6818A66Ac0a',
  loanId: 8,
  borrowerAddress: '0xbC820aA15ac023898048D2088Ab5269F295Ce384',
  startTime: new Date(START_TIME * 1_000),
  contractStartTime: new Date(CONTRACT_START_TIME * 1_000),
  duration: 5_000n,
  principalAmount: 130n,
  protocolFee: 1_500n,
  lenderRefinanceDisabled: false,
  nft: { tokenId: 1n, collection: { contractData: { contractAddress: COLLECTION } } },
  sources: [
    source({ loanId: '7', principalAmount: 100n, seniorPrincipalAmount: 0n }),
    source({ loanId: '8', principalAmount: 30n, seniorPrincipalAmount: 100n }),
  ],
};

/** The loan `listLoans` returns for `node`, without running the `Api` constructor. */
const listedLoan = async (node: object) => {
  const api = Object.assign(Object.create(Api.prototype), {
    api: {
      listLoans: async () => ({
        loans: { edges: [{ node }], pageInfo: { hasNextPage: false, endCursor: null } },
      }),
    },
  }) as InstanceType<typeof Api>;
  return (await api.listLoans({})).loans[0];
};

describe('listLoans', () => {
  test('a listed loan converts to the struct the contract hashed', async () => {
    const mslLoan = loanToMslLoan(await listedLoan(LOAN_NODE));

    expect(mslLoan.startTime).toBe(BigInt(CONTRACT_START_TIME));
    expect(mslLoan.duration).toBe(4_000n);
    expect(
      mslLoan.tranche.map(({ loanId, floor, principalAmount, lender, startTime }) => ({
        loanId,
        floor,
        principalAmount,
        lender,
        startTime,
      })),
    ).toEqual([
      {
        loanId: 7n,
        floor: 0n,
        principalAmount: 100n,
        lender: LENDER,
        startTime: BigInt(START_TIME),
      },
      {
        loanId: 8n,
        floor: 100n,
        principalAmount: 30n,
        lender: LENDER,
        startTime: BigInt(START_TIME),
      },
    ]);
  });

  test('a source the API has no senior principal for gets a zero floor', async () => {
    const sources = [source({ loanId: '7', principalAmount: 100n, seniorPrincipalAmount: null })];
    const mslLoan = loanToMslLoan(await listedLoan({ ...LOAN_NODE, sources }));

    expect(mslLoan.tranche.map(({ floor }) => floor)).toEqual([0n]);
  });
});
