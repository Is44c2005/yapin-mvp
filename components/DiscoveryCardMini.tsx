"use client";

import Link from "next/link";
import { Beneficio } from "@/lib/data";

export function DiscoveryCardMini({ beneficio, faded }: { beneficio: Beneficio; faded?: boolean }) {
  return (
    <Link href={`/beneficio/${beneficio.id}`}>
      <div className={`w-24 shrink-0 text-center ${faded ? "opacity-45" : ""}`}>
        <div className="w-24 h-24 rounded-sm bg-surface-card border-[0.5px] border-border-default flex items-center justify-center text-[11px] text-text-secondary px-1 text-center leading-tight">
          {beneficio.comercio}
        </div>
        <span className="inline-block mt-1.5 bg-teal-bg text-teal-text text-[10px] px-2 py-0.5 rounded-pill">
          {beneficio.badge}
        </span>
      </div>
    </Link>
  );
}
