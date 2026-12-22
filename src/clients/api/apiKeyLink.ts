import { setContext } from '@apollo/client/link/context/index.js';

const API_KEY_HEADER = 'x-api-key';

/**
 * Sends `apiKey` on every request, so the API counts them against the key's own rate-limit
 * budget instead of the caller's IP. Sits after `authLink`, whose headers it keeps.
 *
 * IMPLEMENTATION NOTE: `setContext` calls its function with the operation and the context the
 * previous links set, and merges the object it returns into that context
 * (https://www.apollographql.com/docs/react/api/link/apollo-link-context); the HTTP link sends
 * `context.headers` as the request's headers
 * (https://www.apollographql.com/docs/react/api/link/apollo-link-http#context). The API reads
 * the key from `x-api-key` and answers 401 to one it does not know or has revoked.
 */
export const apiKeyLink = (apiKey: string) =>
  setContext((_operation, { headers }) => ({
    headers: { ...headers, [API_KEY_HEADER]: apiKey },
  }));
