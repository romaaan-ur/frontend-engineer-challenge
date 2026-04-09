"use client";

import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { EyeClose, EyeOpen } from "@/shared/ui/icon";
import { Input } from "@/shared/ui/input";
import { InputGroup, InputGroupAddon } from "@/shared/ui/input-group";
import { useState, type ReactNode } from "react";
import type { FieldError as IFieldError } from "react-hook-form";

interface Props extends React.ComponentProps<"input"> {
  invalid?: boolean;
  error?: IFieldError;
  label: ReactNode;
}

export function PasswordField({invalid, ...props}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  function onShowPassword() {
    setShowPassword((prev) => !prev);
  }

  return (
    <FieldGroup>
      <Field data-invalid={invalid} variant="infold">
        <InputGroup>
          <FieldLabel htmlFor={props.name}>{props.label}</FieldLabel>
          <Input
            {...props}
            aria-invalid={invalid}
            id={props.name}
            type={showPassword ? "text" : "password"}
          />
        </InputGroup>
        <InputGroupAddon
          align="inline-end"
          className="cursor-pointer"
          onClick={onShowPassword}
        >
          {showPassword ? (
            <EyeClose className="fill-tertiary size-6" />
          ) : (
            <EyeOpen className="fill-tertiary size-6" />
          )}
        </InputGroupAddon>
      </Field>
      {invalid && <FieldError errors={[props.error]} />}
    </FieldGroup>
  );
}
