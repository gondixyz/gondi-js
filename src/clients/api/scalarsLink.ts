import { ApolloLink, fromPromise, Observable } from '@apollo/client/core/index.js';

/**
 * Hands each request to `schemaScalarsLink`, which it loads with the first one. That link carries the
 * API's whole schema and parses it as it loads, which takes a browser several times as long as the
 * rest of the SDK, and an app that gives `Gondi` its own `apiClient` never sends a request through
 * here.
 *
 * IMPLEMENTATION NOTE: esbuild writes a module reached only through `import()` to a file of its own,
 * loaded when the expression runs, while `splitting` is on (https://esbuild.github.io/api/#splitting).
 * `fromPromise` is Apollo's `Observable` of a promise, which fails when the promise rejects
 * (https://github.com/apollographql/apollo-client/blob/v3.9.11/src/link/utils/fromPromise.ts).
 */
export const scalarsLink = new ApolloLink((operation, forward) =>
  fromPromise(import('@/clients/api/schemaScalarsLink')).flatMap(
    ({ schemaScalarsLink }) => schemaScalarsLink.request(operation, forward) ?? Observable.of(),
  ),
);
