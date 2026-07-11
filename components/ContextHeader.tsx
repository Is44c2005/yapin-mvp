"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { usuarioDemo } from "@/lib/data";

export function ContextHeader({ title }: { title: string }) {
  return (
    <div className="h-[52px] flex items-center justify-between px-4 shrink-0 bg-bg">
      <span className="text-lg font-bold text-text-primary">{title}</span>
      <div className="flex items-center gap-3.5">
        <Link href="/notificaciones" aria-label="Notificaciones">
          <Bell size={20} className="text-text-primary" />
        </Link>
        <div className="w-7 h-7 rounded-full bg-border-default flex items-center justify-center text-[11px] text-text-primary">
          {usuarioDemo.iniciales}
        </div>
      </div>
    </div>
  );
}
