"use client";

import { Bell } from "lucide-react";
import { usuarioDemo } from "@/lib/data";

export function ContextHeader({ title }: { title: string }) {
  return (
    <div className="h-[52px] flex items-center justify-between px-4 shrink-0 bg-bg">
      <span className="text-lg font-medium text-text-primary">{title}</span>
      <div className="flex items-center gap-3.5">
        <Bell size={20} className="text-text-primary" />
        <div className="w-7 h-7 rounded-full bg-border-default flex items-center justify-center text-[11px] text-text-primary">
          {usuarioDemo.iniciales}
        </div>
      </div>
    </div>
  );
}
