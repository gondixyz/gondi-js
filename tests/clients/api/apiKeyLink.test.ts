import { ApolloLink, execute, Observable } from '@apollo/client/core/index.js';
import { setContext } from '@apollo/client/link/context/index.js';
import { describe, expect, test } from 'bun:test';
import { gql } from 'graphql-tag';

import { apiKeyLink } from '@/clients/api/apiKeyLink';

const QUERY = gql`
  query Ping {
    ping
  }
`;

/** The headers a request leaves `links` with, read by a terminating link in place of the network. */
const sentHeaders = (links: ApolloLink[]) =>
  new Promise<Record<string, string>>((resolve, reject) => {
    const network = new ApolloLink((operation) => {
      resolve(operation.getContext().headers);
      return Observable.of({ data: { ping: true } });
    });
    execute(ApolloLink.from([...links, network]), { query: QUERY }).subscribe({ error: reject });
  });

describe('apiKeyLink', () => {
  test('sends the key in x-api-key and keeps the headers set before it', async () => {
    const authLink = setContext(() => ({ headers: { authorization: 'Bearer token' } }));

    const headers = await sentHeaders([authLink, apiKeyLink('gondi_key')]);

    expect(headers).toEqual({ authorization: 'Bearer token', 'x-api-key': 'gondi_key' });
  });
});
