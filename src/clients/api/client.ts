import {
  ApolloClient,
  ApolloLink,
  createHttpLink,
  InMemoryCache,
} from '@apollo/client/core/index.js';
import { setContext } from '@apollo/client/link/context/index.js';

import { apiKeyLink } from '@/clients/api/apiKeyLink';
import { Credential, SessionToken } from '@/clients/api/auth';
import { apiDomain } from '@/clients/api/domain';
import { scalarsLink } from '@/clients/api/scalarsLink';
import { Wallet } from '@/clients/contracts';

const apiUrl = () => `${apiDomain()}/lending/graphql`;

Object.assign(BigInt.prototype, {
  toJSON() {
    return this.toString();
  },
});

const authLink = (credential: Credential) =>
  setContext(async (request) => {
    return await credential.authorizeRequest(request);
  });

const link = ApolloLink.from([
  scalarsLink,
  createHttpLink({
    uri: ({ operationName }) => `${apiUrl()}?operation=${encodeURIComponent(operationName)}`,
  }),
]);

/** The SDK's API client, signed in as `wallet`, sending `apiKey` on every request when given. */
export const apolloClient = (wallet: Wallet, apiKey?: string) => {
  const credential = new SessionToken({ wallet });
  return new ApolloClient({
    link: ApolloLink.from([authLink(credential), ...(apiKey ? [apiKeyLink(apiKey)] : []), link]),
    defaultOptions: {
      query: {
        errorPolicy: 'all',
        fetchPolicy: 'no-cache',
      },
      mutate: {
        errorPolicy: 'all',
        fetchPolicy: 'no-cache',
      },
      watchQuery: {
        fetchPolicy: 'no-cache',
        nextFetchPolicy: 'no-cache',
        errorPolicy: 'ignore',
      },
    },
    cache: new InMemoryCache({}),
  });
};
