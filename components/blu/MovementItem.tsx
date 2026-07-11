"use client";

import type { LucideIcon } from "lucide-react";

export function MovementItem({
  icon: Icon,
  titulo,
  subtitulo,
  monto,
}: {
  icon: LucideIcon;
  titulo: string;
  subtitulo: string;
  monto: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-blu-border">
      <div className="w-10 h-10 rounded-full bg-blu-bg flex items-center justify-center shrink-0">
        <Icon size={18} className="text-blu-navy" strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-blu-navy truncate">{titulo}</p>
        <p className="text-[12px] text-blu-gray truncate">{subtitulo}</p>
      </div>
      <span className="text-[15px] font-semibold text-blu-navy shrink-0">{monto}</span>
    </div>
  );
}
