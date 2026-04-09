interface GraphQLErrorItem {
  message?: string;
  locations?: Array<{ line: number; column: number }>;
  path?: string[];
}

export class GraphQLProxyError extends Error {
  public errors: GraphQLErrorItem[];
  public data: null;

  constructor(
    errors: GraphQLErrorItem[],
    fallbackMessage = "GraphQL request failed",
  ) {
    super(
      errors
        .map((item) => item.message)
        .filter(Boolean)
        .join(", ") || fallbackMessage,
    );
    this.data = null;
    this.errors = errors;
  }
}

interface Params {
  query: string;
  variables: Record<string, unknown>;
  authorization?: string;
}

const uri = import.meta.env.VITE_GRAPHQL_URL;

export async function graphqlProxyRequest({
  query,
  variables,
  authorization,
}: Params) {
  const response = await fetch(uri, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authorization && { Authorization: authorization }),
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await response.json();

  if (!response.ok || json.errors) {
    throw new GraphQLProxyError(json.errors ?? []);
  }

  return { data: json.data };
}
