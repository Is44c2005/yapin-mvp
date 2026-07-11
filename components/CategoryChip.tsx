"use client";

import { cn } from "@/lib/utils";

export function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-9 px-3.5 rounded-pill text-[13px] whitespace-nowrap shrink-0 transition active:scale-[0.96]",
        active
          ? "bg-text-primary text-bg font-medium"
          : "border-[0.5px] border-border-default text-text-primary"
      )}
    >
      {label}
    </button>
  );
}
