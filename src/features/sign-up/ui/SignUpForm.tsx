"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { formSchema, type SignUpFormValues } from "../model/signup.schema";

import { EmailField, PasswordField } from "@/entities/auth";
import { Button } from "@/shared/ui/button";

export function SignUpForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: SignUpFormValues) {
    console.log("values", { values });
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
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
              invalid={fieldState.invalid}
              error={fieldState.error}
            />
          )}
        />
      </div>

      <Button type="submit" className="w-full mt-8">
        Зарегистрироваться
      </Button>
    </form>
  );
}
