import {
  ApolloClient,
  ApolloLink,
  createHttpLink,
  InMemoryCache,
} from '@apollo/client/core/index.js';
import { setContext } from '@apollo/client/link/context/index.js';
import { withScalars } from 'apollo-link-scalars';
import { buildSchema } from 'graphql';

import { apiKeyLink } from '@/clients/api/apiKeyLink';
import { Credential, SessionToken } from '@/clients/api/auth';
import { apiDomain } from '@/clients/api/domain';
import { Wallet } from '@/clients/contracts';
import lendingSchemaText from '@/generated/graphql/lending-schema.graphql';

const apiUrl = () => `${apiDomain()}/lending/graphql`;
const lendingSchema = buildSchema(lendingSchemaText);

Object.assign(BigInt.prototype, {
  toJSON() {
    return this.toString();
  },
});

const typesMap = {
  datetime: {
    serialize: (parsed: unknown) => {
      if (parsed instanceof Date) return parsed.toISOString();
      return null;
    },
    parseValue: (raw: unknown) => {
      if (typeof raw === 'string') return new Date(raw);
      if (raw instanceof Date) return raw;
      return null;
    },
  },
  BigInt: {
    serialize: (parsed: unknown) => {
      if (typeof parsed === 'bigint') return String(parsed);
      return null;
    },
    parseValue: (raw: unknown) => {
      if (typeof raw === 'string') return BigInt(raw);
      return null;
    },
  },
  // Note: this parse supports up to 2**53 - 1
  Int64: {
    serialize: (parsed: unknown) => {
      return Number(parsed);
    },
    parseValue: (raw: unknown) => {
      return Number(raw);
    },
  },
  DateTime: {
    serialize: (parsed: unknown) => {
      if (parsed instanceof Date) return parsed.toISOString();
      return null;
    },
    parseValue: (raw: unknown) => {
      if (typeof raw === 'string') return new Date(raw);
      if (raw instanceof Date) return raw;
      return null;
    },
  },
};

const authLink = (credential: Credential) =>
  setContext(async (request) => {
    return await credential.authorizeRequest(request);
  });

const link = ApolloLink.from([
  withScalars({ schema: lendingSchema, typesMap }),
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
