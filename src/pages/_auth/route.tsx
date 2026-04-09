/* eslint-disable react-refresh/only-export-components */
import { data, Outlet, redirect } from "react-router";

import { authPrefs } from "@/cookies.server";
import { graphqlProxyRequest } from "@/shared/api/graphql-proxy-request";
import {
  RefreshTokenDocument,
  type RefreshTokenMutationResult,
} from "@/shared/api/graphql/generated/react";
import { print } from "graphql";
import type { Route } from "../_auth/+types/route";
import { useAuthStore } from "@/entities/auth";
import { useEffect } from "react";
import { paths } from "@/shared/lib/paths";

// Disable revalidation
export function shouldRevalidate() {
  return false;
}

async function redirectToSignin() {
  throw redirect(paths.signin, {
    headers: {
      "Set-Cookie": await authPrefs.serialize(undefined, { maxAge: 0 }),
    },
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  const cookie = request.headers.get("Cookie");

  const refreshToken = ((await authPrefs.parse(cookie)) as string) || "";

  if (!refreshToken) {
    await redirectToSignin();
  }

  try {
    const result = await graphqlProxyRequest({
      query: print(RefreshTokenDocument),
      variables: { refreshToken },
    });

    const updatedRefreshToken = result?.data?.refreshToken?.refreshToken;

    if (updatedRefreshToken) {
      const headers = new Headers();

      headers.append(
        "Set-Cookie",
        await authPrefs.serialize(updatedRefreshToken),
      );

      return data<RefreshTokenMutationResult["data"]>(result.data, { headers });
    }
  } catch {
    await redirectToSignin();
  }
}

export default function Auth({ loaderData }: Route.ComponentProps) {
  const accessToken = loaderData?.refreshToken.accessToken;

  const authStore = useAuthStore((state) => state);

  function handleAccessToken(accessToken: string | undefined) {
    authStore.setAccessToken(accessToken);
  }

  useEffect(() => handleAccessToken(accessToken), [accessToken]);

  return <Outlet />;
}
