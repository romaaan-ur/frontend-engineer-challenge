import { Controller, type UseFormReturn } from "react-hook-form";

import { type ForgotPasswordFormValues } from "../model/forgot-password.schema";

import { Button } from "@/shared/ui/button";
import { EmailField } from "@/entities/auth";

interface Props {
  form: UseFormReturn<ForgotPasswordFormValues>;
  loading: boolean;
  onSubmit: (values: ForgotPasswordFormValues) => void;
}

export function ForgotPasswordForm({ form, ...props }: Props) {
  return (
    <form noValidate onSubmit={form.handleSubmit(props.onSubmit)}>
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
      <Button
        disabled={props.loading}
        variant="secondary-main"
        className="w-full mt-8"
      >
        Восстановить пароль
      </Button>
    </form>
  );
}
