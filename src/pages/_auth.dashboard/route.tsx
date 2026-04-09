import { Badge } from "@/shared/ui/badge";
import { Clock } from "@/shared/ui/icon/Clock";
import { Sidebar } from "./Sidebar";
import { Button } from "@/shared/ui/button";
import {
  useLogoutMutation,
  useMeQuery,
} from "@/shared/api/graphql/generated/react";
import { useAuthStore } from "@/entities/auth";
import { useApolloClient } from "@apollo/client/react";
import { useNavigate } from "react-router";
import { paths } from "@/shared/lib/paths";

export default function DashboardPage() {
  const navigate = useNavigate();
  const authStore = useAuthStore((state) => state);

  const apollo = useApolloClient();

  const { data } = useMeQuery({ skip: !authStore.accessToken });

  const [trigger, { loading }] = useLogoutMutation();

  async function onLogout() {
    const result = await trigger({ variables: { refreshToken: "" } });

    if (result.data?.logout) {
      await apollo.clearStore();
      authStore.setAccessToken(undefined);
      navigate(paths.signin);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-[240px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <div className="flex justify-between items-center h-18 px-4">
          <div>
            <Badge className="rounded-lg">
              <Clock data-icon="inline-start" className="size-6 fill-accent" />
              Обновлено только что
            </Badge>
          </div>
          <div>
            <Badge className="h-10 px-4">Pro-версия</Badge>
          </div>
        </div>
        <div className="flex flex-col px-4 gap-4">
          <div className="bg-white p-4 rounded-lg flex flex-col">
            <div className="flex gap-2">
              <label>Id:</label>
              <b>{data?.me.id}</b>
            </div>
            <div className="flex gap-2">
              <label>Email:</label>
              <b>{data?.me.email}</b>
            </div>
            <div className="flex gap-2">
              <label>Status:</label>
              <b>{data?.me.status}</b>
            </div>
          </div>
          <div className="flex justify-end">
            <Button className="px-4" disabled={loading} onClick={onLogout}>
              Выйти
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
