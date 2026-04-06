import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  formSchema,
  type ForgotPasswordFormValues,
} from "../model/forgot-password.schema";

import { Button } from "@/shared/ui/button";
import { EmailField } from "@/entities/auth";

interface Props {
  onSubmit: () => void;
}

export function ForgotPasswordForm(props: Props) {
  const form = useForm({ resolver: zodResolver(formSchema) });

  function onSubmit(values: ForgotPasswordFormValues) {
    console.log("onSubmit:", { values });
    props.onSubmit();
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <EmailField
            {...field}
            label="E-mail"
            placeholder="Введите e-mail"
            invalid={fieldState.invalid}
            error={fieldState.error}
          />
        )}
      />
      <Button variant="secondary-main" className="w-full mt-8">
        Восстановить пароль
      </Button>
    </form>
  );
}
