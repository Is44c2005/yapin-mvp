"use client";

import React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "success";
};

export function Boton({ variant = "primary", className, disabled, children, ...rest }: Props) {
  if (variant === "secondary") {
    return (
      <button
        disabled={disabled}
        className={cn(
          "w-full h-12 rounded-pill border-[0.5px] border-text-primary text-text-primary text-sm font-semibold transition active:scale-[0.98]",
          disabled && "opacity-40",
          className
        )}
        {...rest}
      >
        {children}
      </button>
    );
  }
  if (variant === "success") {
    return (
      <button
        disabled={disabled}
        className={cn(
          "w-full h-12 rounded-pill bg-yapin-bg text-yapin-text border-[0.5px] border-yapin-border text-sm font-semibold transition active:scale-[0.98]",
          className
        )}
        {...rest}
      >
        {children}
      </button>
    );
  }
  return (
    <button
      disabled={disabled}
      className={cn(
        "w-full h-12 rounded-pill text-sm font-semibold transition active:scale-[0.98]",
        disabled
          ? "bg-disabled-bg text-disabled-text"
          : "bg-text-primary text-bg",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
