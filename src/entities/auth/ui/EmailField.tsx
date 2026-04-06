import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { InputGroup } from "@/shared/ui/input-group";
import type { ReactNode } from "react";
import type { FieldError as IFieldError } from "react-hook-form";

interface Props extends React.ComponentProps<"input"> {
  invalid?: boolean;
  error?: IFieldError;
  label: ReactNode;
}

export function EmailField(props: Props) {
  return (
    <FieldGroup>
      <Field data-invalid={props.invalid} variant="infold">
        <InputGroup>
          <FieldLabel htmlFor={props.name}>{props.label}</FieldLabel>
          <Input {...props} aria-invalid={props.invalid} />
        </InputGroup>
      </Field>
      {props.invalid && <FieldError errors={[props.error]} />}
    </FieldGroup>
  );
}
