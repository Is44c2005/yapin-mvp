"use client";

import { Award } from "lucide-react";
import { insignias } from "@/lib/data";

export function InsigniaGrid() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {insignias.map((ins) => (
        <div key={ins.id} className="flex flex-col items-center gap-1.5">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center ${
              ins.desbloqueada ? "bg-teal-bg" : "bg-surface-card opacity-40"
            }`}
          >
            <Award size={22} className={ins.desbloqueada ? "text-teal-text" : "text-border-default"} />
          </div>
          <span className="text-[10px] text-text-secondary text-center leading-tight">
            {ins.nombre}
          </span>
        </div>
      ))}
    </div>
  );
}
