"use client";

import { Controller, type UseFormReturn } from "react-hook-form";

import { type SignUpFormValues } from "../model/signup.schema";

import { EmailField, PasswordField } from "@/entities/auth";
import { Button } from "@/shared/ui/button";

interface Props {
  form: UseFormReturn<SignUpFormValues>;
  loading: boolean;
  onSubmit: (values: SignUpFormValues) => void;
}

export function SignUpForm({ form, ...props }: Props) {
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
              label="Пароль"
              placeholder="Введите пароль"
              invalid={fieldState.invalid || form.formState.errors.confirmPassword?.type === "custom"}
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
              invalid={fieldState.invalid}
              error={fieldState.error}
            />
          )}
        />
      </div>

      <Button disabled={props.loading} type="submit" className="w-full mt-8">
        Зарегистрироваться
      </Button>
    </form>
  );
}
