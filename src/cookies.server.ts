import { createCookie } from "react-router";

// 7 days
const REFRESH_TOKEN_EXPIRE = 60 * 60 * 24 * 7;

export const authPrefs = createCookie("refreshToken", {
  path: "/",
  sameSite: "lax",
  httpOnly: true,
  maxAge: REFRESH_TOKEN_EXPIRE,
});
