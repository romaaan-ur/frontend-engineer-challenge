import { ResetPasswordForm } from "@/features/reset-password";

import { FieldDescription } from "@/shared/ui/field";
import { TypographyH1 } from "@/shared/ui/typography";

interface Props {
  onResetPassword: () => void;
}

export function ResetPassword(props: Props) {
  return (
    <div className="flex flex-col max-w-120 w-full gap-6">
      <TypographyH1>Задайте пароль</TypographyH1>
      <FieldDescription>
        Напишите новый пароль, который будете использовать для входа
      </FieldDescription>
      <ResetPasswordForm onSubmit={props.onResetPassword} />
    </div>
  );
}
