import { initGraphQLTada } from "gql.tada";
import type { introspection } from "./graphql-env.d.js";

export const graphql = initGraphQLTada<{
  introspection: introspection;
  disableMasking: true;
  scalars: {
    DateTime: string;
    QueryArgument: string | number;
    Array: unknown[];
  };
}>();

export type { FragmentOf, ResultOf, TadaDocumentNode, VariablesOf } from "gql.tada";
export { readFragment } from "gql.tada";
