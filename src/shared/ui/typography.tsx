"use client";

import type { PropsWithChildren } from "react";
import { cn } from "../lib/ui/utils";

interface Props extends PropsWithChildren {
  className?: string;
}

function TypographyH1(props: Props) {
  return (
    <h1 className={cn("text-h1 text-balance tracking-normal", props.className)}>
      {props.children}
    </h1>
  );
}

function Subtitle(props: Props) {
  return (
    <h6 className={cn("text-subtitle", props.className)}>{props.children}</h6>
  );
}

function TypographyP(props: Props) {
  return <p className={cn("text-mid", props.className)}>{props.children}</p>
}

export { TypographyH1, Subtitle, TypographyP };
