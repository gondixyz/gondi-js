import {
  ApolloClient,
  MutationOptions,
  OperationVariables,
  QueryOptions,
} from '@apollo/client/core/index.js';
import { type DocumentNode } from 'graphql';

import { getSdk, Requester } from '@/generated/graphql';
import { OnStepChange } from '@/gondi';
import { withStepError } from '@/utils/steps';

export type ApolloRequesterOptions<V, R> =
  | Omit<QueryOptions<V>, 'variables' | 'query'>
  | Omit<MutationOptions<R, V>, 'variables' | 'mutation'>;

const validDocDefOps = ['mutation', 'query', 'subscription'];

/**
 * The generated SDK over `client`, which may be the caller's own. No request reads or writes that
 * client's cache, whatever its defaults: the SDK signs and sends what it reads, and sale calldata
 * expires in minutes, so an earlier answer can no longer be sent.
 */
// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export function getSdkApollo<C>(client: ApolloClient<C>, onStepChange?: OnStepChange) {
  const requester: Requester = async <R, V>(
    doc: DocumentNode,
    variables?: V,
    options?: ApolloRequesterOptions<OperationVariables, R>,
  ): Promise<R> => {
    options = {
      ...options,
      context: {
        ...options?.context,
        clientName: 'lending',
      },
    };
    const apolloVariables = variables as unknown as OperationVariables;
    // Valid document should contain *single* query or mutation unless it's has a fragment
    if (
      doc.definitions.filter(
        (d) => d.kind === 'OperationDefinition' && validDocDefOps.includes(d.operation),
      ).length !== 1
    ) {
      throw new Error('DocumentNode passed to Apollo Client must contain single query or mutation');
    }

    const definition = doc.definitions[0];

    // Valid document should contain *OperationDefinition*
    if (definition.kind !== 'OperationDefinition') {
      throw new Error('DocumentNode passed to Apollo Client must contain single query or mutation');
    }

    switch (definition.operation) {
      case 'mutation': {
        const step = {
          type: 'api',
          mutationName: definition.name?.value ?? '',
          variables: apolloVariables,
        } as const;
        await onStepChange?.({ ...step, status: 'waiting' });
        const data = await withStepError(
          async () => {
            const response = await client.mutate({
              mutation: doc,
              variables: apolloVariables,
              ...options,
              fetchPolicy: 'no-cache',
            });

            if (response.errors) {
              throw new Error(JSON.stringify(response.errors));
            }

            if (response.data === undefined || response.data === null) {
              throw new Error('No data presented in the GraphQL response');
            }

            return response.data;
          },
          async (error) => onStepChange?.({ ...step, status: 'error', error }),
        );
        await onStepChange?.({ ...step, status: 'success' });
        return data;
      }
      case 'query': {
        const response = await client.query({
          query: doc,
          variables: apolloVariables,
          ...options,
          fetchPolicy: 'no-cache',
        });

        if (response.errors) {
          throw new Error(JSON.stringify(response.errors));
        }

        if (response.data === undefined || response.data === null) {
          throw new Error('No data presented in the GraphQL response');
        }

        return response.data;
      }
      case 'subscription': {
        throw new Error('Subscription requests through SDK interface are not supported');
      }
      default:
        throw new Error('Operation not supported');
    }
  };

  return getSdk(requester);
}

export type Sdk = ReturnType<typeof getSdkApollo>;
