"use client";

import type { LucideIcon } from "lucide-react";

type Variant = "default" | "solid" | "deuna";

export function ShortcutButton({
  icon: Icon,
  label,
  variant = "default",
}: {
  icon?: LucideIcon;
  label: string;
  variant?: Variant;
}) {
  return (
    <div className="flex flex-col items-center gap-2 w-16">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${
          variant === "solid"
            ? "bg-blu-navy"
            : "bg-white shadow-sm border border-blu-border"
        }`}
      >
        {variant === "deuna" ? (
          <span className="text-blu-deuna font-extrabold text-lg italic">d!</span>
        ) : Icon ? (
          <Icon size={22} className={variant === "solid" ? "text-white" : "text-blu-navy"} strokeWidth={1.75} />
        ) : null}
      </div>
      <span className="text-[11px] text-blu-navy text-center leading-tight">{label}</span>
    </div>
  );
}
