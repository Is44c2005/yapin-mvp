"use client";

import { Coins } from "lucide-react";
import { cn } from "@/lib/utils";

type Size = "sm" | "md";

const sizeClasses: Record<Size, string> = {
  sm: "h-5 pl-1 pr-1.5 text-[10px] gap-0.5",
  md: "h-6 pl-1.5 pr-2 text-[11px] gap-1",
};

const iconSizes: Record<Size, number> = {
  sm: 11,
  md: 13,
};

export function YapitasIndicator({
  yapitas,
  size = "sm",
  className,
}: {
  yapitas: number;
  size?: Size;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill bg-yapin-bg text-yapin-text font-medium border-[0.5px] border-yapin-border",
        sizeClasses[size],
        className
      )}
    >
      <Coins size={iconSizes[size]} className="text-yapin-solid-dark" strokeWidth={2} />
      +{yapitas}
    </span>
  );
}
