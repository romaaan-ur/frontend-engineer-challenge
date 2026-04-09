import { ResetPasswordForm } from "@/features/reset-password";
import { formSchema } from "@/features/reset-password/model/reset-password.schema";

import { FieldDescription } from "@/shared/ui/field";
import { TypographyH1 } from "@/shared/ui/typography";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface Props {
  onResetPassword: () => void;
}

export function ResetPassword(props: Props) {

  const form = useForm({ resolver: zodResolver(formSchema) });

  return (
    <div className="flex flex-col max-w-120 w-full gap-6">
      <TypographyH1>Задайте пароль</TypographyH1>
      <FieldDescription>
        Напишите новый пароль, который будете использовать для входа
      </FieldDescription>
      <ResetPasswordForm form={form} onSubmit={props.onResetPassword} />
    </div>
  );
}
