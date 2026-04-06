"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, type SignInFormValues } from "../model/signin.schema";
import { Button } from "@/shared/ui/button";
import { EmailField, PasswordField } from "@/entities/auth";

export function SignInForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: SignInFormValues) {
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
              invalid={fieldState.invalid}
              error={fieldState.error}
              label="Пароль"
              placeholder="Введите пароль"
            />
          )}
        />
      </div>

      <Button type="submit" className="w-full mt-8">
        Войти
      </Button>
    </form>
  );
}
