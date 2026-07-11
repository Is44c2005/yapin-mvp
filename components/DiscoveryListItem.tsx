"use client";

import Link from "next/link";
import { Beneficio } from "@/lib/data";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { YapitasIndicator } from "./YapitasIndicator";

export function DiscoveryListItem({ beneficio }: { beneficio: Beneficio }) {
  return (
    <Link
      href={`/beneficio/${beneficio.id}`}
      className="flex items-center gap-3 py-3.5 border-b-[0.5px] border-border-subtle transition active:opacity-60"
    >
      <ImagePlaceholder src={beneficio.logoUrl} alt={`Logo de ${beneficio.comercio}`} variant="logo" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-text-primary truncate">{beneficio.comercio}</p>
        <div className="flex items-center gap-1.5 mt-1">
          <span
            className={`inline-block text-[10px] px-2 py-0.5 rounded-pill ${
              beneficio.tipoBadge === "yapitas"
                ? "bg-yapin-bg text-yapin-text border-[0.5px] border-yapin-border"
                : "bg-bg-subtle text-text-secondary"
            }`}
          >
            {beneficio.badge}
          </span>
          <p className="text-[11px] text-text-muted">{beneficio.categoria}</p>
        </div>
      </div>
      <YapitasIndicator yapitas={beneficio.yapitas} className="shrink-0" />
    </Link>
  );
}
