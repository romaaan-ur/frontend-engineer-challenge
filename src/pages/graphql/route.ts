import { data } from "react-router";
import type { Route } from "./+types/route";
import { graphqlProxyRequest } from "@/shared/api/graphql-proxy-request";
import { authPrefs } from "@/cookies.server";

function passRefreshToken(
  refreshToken: string,
  variables: Record<string, string>,
) {
  if (refreshToken && "refreshToken" in variables) {
    return { ...variables, refreshToken };
  }

  return variables;
}

export async function loader() {
  return "invalid request body";
}

export async function action({ request }: Route.ActionArgs) {
  try {
    const cookie = request.headers.get("Cookie");
    const body = await request.json();

    const authorization = request.headers.get("Authorization") || undefined;

    const refreshToken = ((await authPrefs.parse(cookie)) as string) || "";

    const result = await graphqlProxyRequest({
      query: body.query,
      variables: passRefreshToken(refreshToken, body.variables),
      authorization,
    });

    const updatedRefreshToken =
      result.data?.login?.refreshToken ||
      result.data?.refreshToken?.refreshToken;

    const isLogout = result.data?.logout;
    

    const headers = new Headers();

    if (updatedRefreshToken) {
      headers.append(
        "Set-Cookie",
        await authPrefs.serialize(updatedRefreshToken),
      );
    }

    if(isLogout) {
      headers.append("Set-Cookie", await authPrefs.serialize(undefined, {maxAge: 0}))
    }

    return data(result, {
      headers,
    });
  } catch (error) {
    return error;
  }
}
