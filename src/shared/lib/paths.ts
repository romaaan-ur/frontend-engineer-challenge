const routes = {
  dashboard: "/dashboard",
  signin: "/signin",
  signup: "/signup",
  "forgot-password": "/forgot-password",
  "reset-password": (token: string) => `/${token}/reset-password`,
} as const;

export const paths = routes;
