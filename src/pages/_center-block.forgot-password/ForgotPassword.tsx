import { ForgotPasswordForm } from "@/features/forgot-password";
import { FieldDescription } from "@/shared/ui/field";
import { ArrowLeft } from "@/shared/ui/icon";
import { TypographyH1 } from "@/shared/ui/typography";
import { Link } from "react-router";

interface Props {
  onSendEmail: () => void;
}

export function ForgotPassword(props: Props) {
  return (
    <div className="flex flex-col max-w-120 w-full gap-6">
      <div className="flex gap-2 items-center">
        <Link to="/signin">
          <ArrowLeft className="fill-primary" />
        </Link>
        <TypographyH1>Восстановление пароля</TypographyH1>
      </div>
      <FieldDescription>
        Укажите адрес почты на который был зарегистрирован аккаунт
      </FieldDescription>
      <ForgotPasswordForm onSubmit={props.onSendEmail} />
    </div>
  );
}
