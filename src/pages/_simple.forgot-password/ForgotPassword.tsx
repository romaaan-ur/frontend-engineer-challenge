import {
  ForgotPasswordForm,
  formSchema,
  type ForgotPasswordFormValues,
} from "@/features/forgot-password";
import { useForgotPasswordMutation } from "@/shared/api/graphql/generated/react";
import { paths } from "@/shared/lib/paths";
import { FieldDescription } from "@/shared/ui/field";
import { ArrowLeft } from "@/shared/ui/icon";
import { TypographyH1 } from "@/shared/ui/typography";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";

interface Props {
  onSendEmail: (token: string) => void;
}

export function ForgotPassword(props: Props) {
  const [mutate, { loading }] = useForgotPasswordMutation();

  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    const result = await mutate({ variables: values });

    if (!result.data?.requestPasswordReset.token) {
      return form.setError("email", {
        message: "Нет аккаунтов с таким e-mail",
      });
    }

    const token = result.data.requestPasswordReset.token;

    if (token) {
      props.onSendEmail(token);
    }
  }

  return (
    <div className="flex flex-col max-w-120 w-full gap-6">
      <div className="flex gap-2 items-center">
        <Link to={paths.signin}>
          <ArrowLeft className="fill-primary" />
        </Link>
        <TypographyH1>Восстановление пароля</TypographyH1>
      </div>
      <FieldDescription>
        Укажите адрес почты на который был зарегистрирован аккаунт
      </FieldDescription>
      <ForgotPasswordForm form={form} loading={loading} onSubmit={onSubmit} />
    </div>
  );
}
