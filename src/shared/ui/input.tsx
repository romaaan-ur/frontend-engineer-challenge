import * as React from "react";
import { cn } from "../lib/ui/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      {...props}
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-w-0 outline-none text-large placeholder:text-primary/30",
        className,
      )}
      value={props.value || ""}
    />
  );
}

export { Input };
