"use client";

import { Check, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  active: boolean;
  onClick: () => void;
  fullWidth?: boolean;
  icon?: LucideIcon;
};

export function ChipSeleccion({ label, active, onClick, fullWidth, icon: Icon }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-12 rounded-pill px-4 flex items-center gap-2 text-sm transition",
        fullWidth ? "w-full justify-between" : "justify-center",
        active
          ? "bg-text-primary text-bg font-medium"
          : "bg-surface-card border-[0.5px] border-border-default text-text-primary"
      )}
    >
      <span className="flex items-center gap-2">
        {Icon && <Icon size={16} />}
        {label}
      </span>
      {active && <Check size={14} />}
    </button>
  );
}
