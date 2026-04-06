import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  formSchema,
  type ResetPasswordFormValues,
} from "../model/reset-password.schema";

import { FormGroup } from "@/shared/ui/field";
import { Button } from "@/shared/ui/button";
import { PasswordField } from "@/entities/auth";

interface Props {
  onSubmit: () => void;
}

export function ResetPasswordForm(props: Props) {
  const form = useForm({ resolver: zodResolver(formSchema) });

  function onSubmit(values: ResetPasswordFormValues) {
    console.log("onSubmit:", { values });
    props.onSubmit();
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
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
              invalid={fieldState.invalid}
              error={fieldState.error}
            />
          )}
        />
      </FormGroup>
      <Button className="w-full mt-8">Изменить пароль</Button>
    </form>
  );
}
