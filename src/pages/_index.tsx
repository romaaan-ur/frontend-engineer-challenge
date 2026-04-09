/* eslint-disable react-refresh/only-export-components */
import { paths } from "@/shared/lib/paths";
import { redirect } from "react-router";

export async function loader() {
  throw redirect(paths.dashboard);
}

export default function IndexRoute() {
  return null;
}