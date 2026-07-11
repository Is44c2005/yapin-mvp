"use client";

import Link from "next/link";
import { Beneficio } from "@/lib/data";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { Coins } from "lucide-react";

export function DiscoveryCardMini({ beneficio, faded }: { beneficio: Beneficio; faded?: boolean }) {
  return (
    <Link href={`/beneficio/${beneficio.id}`}>
      <div className={`w-24 shrink-0 text-center ${faded ? "opacity-45" : ""}`}>
        <div className="relative w-24 h-24 rounded-sm bg-surface-card border-[0.5px] border-yapin-border/60 flex flex-col items-center justify-center gap-1.5 px-1 transition active:scale-[0.96]">
          <span className="absolute top-1 right-1 flex items-center gap-0.5 rounded-pill bg-yapin-bg border-[0.5px] border-yapin-border px-1 py-0.5 text-[9px] font-medium text-yapin-text">
            <Coins size={9} className="text-yapin-solid-dark" strokeWidth={2} />
            {beneficio.yapitas}
          </span>
          <ImagePlaceholder src={beneficio.logoUrl} alt={`Logo de ${beneficio.comercio}`} variant="logo" />
          <span className="text-[11px] text-text-secondary text-center leading-tight">
            {beneficio.comercio}
          </span>
        </div>
        <span
          className={`inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-pill ${
            beneficio.tipoBadge === "yapitas"
              ? "bg-yapin-bg text-yapin-text border-[0.5px] border-yapin-border"
              : "bg-bg-subtle text-text-secondary"
          }`}
        >
          {beneficio.badge}
        </span>
      </div>
    </Link>
  );
}
