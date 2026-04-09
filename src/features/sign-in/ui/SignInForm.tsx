"use client";

import { Controller, type UseFormReturn } from "react-hook-form";
import { type SignInFormValues } from "../model/signin.schema";
import { Button } from "@/shared/ui/button";
import { EmailField, PasswordField } from "@/entities/auth";

interface Props {
  form: UseFormReturn<SignInFormValues>;
  loading: boolean;
  onSubmit: (values: SignInFormValues) => void;
}

export function SignInForm({ form, ...props }: Props) {
  return (
    <form noValidate onSubmit={form.handleSubmit(props.onSubmit)}>
      <div className="flex flex-col gap-6">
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

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <PasswordField
              {...field}
              invalid={fieldState.invalid}
              error={fieldState.error}
              label="Пароль"
              placeholder="Введите пароль"
            />
          )}
        />
      </div>

      <Button disabled={props.loading} type="submit" className="w-full mt-8">
        Войти
      </Button>
    </form>
  );
}
