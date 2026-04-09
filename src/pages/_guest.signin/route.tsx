import { Link, useNavigate } from "react-router";

import { SignInForm } from "@/features/sign-in";

import { Subtitle, TypographyH1 } from "@/shared/ui/typography";
import { Button } from "@/shared/ui/button";
import { useSignInMutation } from "@/shared/api/graphql/generated/react";
import type { SignInFormValues } from "@/features/sign-in";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "@/features/sign-in/model/signin.schema";
import { parseApiErrors } from "@/shared/api/graphql/handleError";
import { useAuthStore } from "@/entities/auth";
import { paths } from "@/shared/lib/paths";

export default function SignInPage() {
  const navigate = useNavigate();

  const authStore = useAuthStore((state) => state);

  const [mutate, { loading }] = useSignInMutation();

  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  function onInvalidCredentials() {
    form.setError("email", { message: "" });
    form.setError("password", { message: "Введены неверные данные" });
  }

  async function onSubmit(values: SignInFormValues) {
    const result = await mutate({ variables: values });

    const errors = parseApiErrors(result.error);

    if (errors?.includes("invalid credentials")) {
      return onInvalidCredentials();
    }

    const accessToken = result.data?.login.accessToken;

    if (accessToken) {
      authStore.setAccessToken(accessToken);
      return navigate(paths.dashboard);
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-100 w-full">
          <TypographyH1 className="mb-6">Войти в систему</TypographyH1>
          <SignInForm form={form} loading={loading} onSubmit={onSubmit} />
          <Link to={paths["forgot-password"]}>
            <Button className="w-full mt-3" variant="link">
              Забыли пароль?
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center gap-1 py-8 border-t-1 border-stroke">
        <Subtitle className="text-secondary">Еще не зарегистрированы?</Subtitle>
        <Link to={paths.signup} className="text-button text-accent">
          Регистрация
        </Link>
      </div>
    </div>
  );
}
