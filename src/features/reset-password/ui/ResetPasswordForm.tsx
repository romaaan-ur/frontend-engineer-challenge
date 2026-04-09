import { Controller, type UseFormReturn } from "react-hook-form";

import { type ResetPasswordFormValues } from "../model/reset-password.schema";

import { FormGroup } from "@/shared/ui/field";
import { Button } from "@/shared/ui/button";
import { PasswordField } from "@/entities/auth";

interface Props {
  form: UseFormReturn<ResetPasswordFormValues>;
  onSubmit: (values: ResetPasswordFormValues) => void;
}

export function ResetPasswordForm({ form, ...props }: Props) {
  return (
    <form noValidate onSubmit={form.handleSubmit(props.onSubmit)}>
      <FormGroup className="gap-6">
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <PasswordField
              {...field}
              label="Пароль"
              placeholder="Введите пароль"
              invalid={fieldState.invalid}
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <PasswordField
              {...field}
              label="Повторите пароль"
              placeholder="Повторите пароль"
              invalid={
                fieldState.invalid ||
                form.formState.errors.confirmPassword?.type === "custom"
              }
              error={fieldState.error}
            />
          )}
        />
      </FormGroup>
      <Button className="w-full mt-8">Изменить пароль</Button>
    </form>
  );
}
