import { ApolloLink, execute, type FetchResult, Observable } from '@apollo/client/core/index.js';
import { expect, test } from 'bun:test';
import { gql } from 'graphql-tag';

import { scalarsLink } from '@/clients/api/scalarsLink';

const QUERY = gql`
  query Results($since: DateTime, $tokenId: BigInt!) {
    results: listRecentOpenSeaListingResults(since: $since) {
      id
      tokenId
      createdDate
    }
    nft: getNftBySlugAndTokenId(slug: "punks", tokenId: $tokenId) {
      id
    }
  }
`;

test('sends the variables as the API writes its scalars and parses those of the answer', async () => {
  const createdDate = '2026-01-02T03:04:05.000Z';
  const tokenId = 2n ** 200n;
  const sentVariables: unknown[] = [];
  const network = new ApolloLink((operation) => {
    sentVariables.push(operation.variables);
    return Observable.of({
      data: { results: [{ id: '7', tokenId: `${tokenId}`, createdDate }], nft: { id: '1' } },
    });
  });

  const { data } = await new Promise<FetchResult>((resolve, reject) => {
    execute(ApolloLink.from([scalarsLink, network]), {
      query: QUERY,
      variables: { since: new Date(createdDate), tokenId },
    }).subscribe({ next: resolve, error: reject });
  });

  expect(sentVariables).toEqual([{ since: createdDate, tokenId: `${tokenId}` }]);
  expect(data).toEqual({
    results: [{ id: 7, tokenId, createdDate: new Date(createdDate) }],
    nft: { id: '1' },
  });
});

/**
 * Runs in a process of its own, since this one keeps the modules and mocks of other test files.
 *
 * IMPLEMENTATION NOTE: Bun's `require.cache` holds the ES modules it has loaded too
 * (https://bun.com/blog/bun-v0.6.4).
 */
test('importing the SDK leaves the API schema for the first request', () => {
  const script = `await import('@/index'); console.log(Object.keys(require.cache).join('\\n'))`;

  const { exitCode, stdout, stderr } = Bun.spawnSync([process.execPath, '-e', script]);
  const loadedModules = stdout.toString();

  expect(exitCode, stderr.toString()).toBe(0);
  expect(loadedModules).toContain('src/clients/api/client.ts');
  expect(loadedModules).not.toContain('lending-schema.graphql');
});
