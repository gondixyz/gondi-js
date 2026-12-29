import { withScalars } from 'apollo-link-scalars';
import { buildSchema } from 'graphql';

import lendingSchemaText from '@/generated/graphql/lending-schema.graphql';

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

/** Reads the API's custom scalars into `Date`, `bigint` and `number`, and writes them back in variables. */
export const schemaScalarsLink = withScalars({
  schema: buildSchema(lendingSchemaText),
  typesMap,
});
