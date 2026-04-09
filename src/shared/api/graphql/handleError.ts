import { CombinedGraphQLErrors } from "@apollo/client";

export type ParsedGraphQLError = {
  message: string;
  path?: string;
  code?: string;
};

export function parseApiErrors(error?: unknown) {
  if (CombinedGraphQLErrors.is(error)) {
    return error.errors.map(error => error.message);
  }

  return undefined;
}
