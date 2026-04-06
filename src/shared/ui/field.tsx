"use client";

import { useMemo } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { Label } from "./label";

import { cn } from "../lib/ui/utils";

function FormGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="form-group"
      className={cn(
        "group/form-group @container/form-group flex flex-col w-full",
        className,
      )}
      {...props}
    ></div>
  );
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex flex-col w-full gap-2",
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva(
  "group/field flex w-full gap-2 border-stroke hover:border-stroke-2 has-[[data-slot=input]:focus-visible]:border-accent has-[[data-slot][aria-invalid=true]]:border-invalid",
  {
    variants: {
      variant: {
        default: "border rounded-lg p-3",
        infold: cn(
          "border-b-1 pb-2",
          "has-[[data-slot=input]]:[&_[data-slot=field-label]]:opacity-0",
          "has-[[data-slot=input]:focus-visible,[data-slot=input]:active,[data-slot=input][aria-invalid=true],[data-slot=input]:not(:placeholder-shown)]:[&_[data-slot=field-label]]:opacity-100",
          // "[&_[data-slot=input-group-addon]]:opacity-0"
          "has-[[data-slot=input]:placeholder-shown]:[&_[data-slot=input-group-addon]]:opacity-0",
        ),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Field({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      role="group"
      data-slot="field"
      className={cn(fieldVariants({ variant }), className)}
      {...props}
    />
  );
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "flex w-fit text-caption text-secondary font-normal",
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-mid text-secondary", className)}
      {...props}
    />
  );
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>;
}) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-caption text-invalid", className)}
      {...props}
    >
      {content}
    </div>
  );
}

export { FormGroup, FieldGroup, Field, FieldLabel, FieldDescription, FieldError };
