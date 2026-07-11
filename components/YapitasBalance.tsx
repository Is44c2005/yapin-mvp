"use client";

import type { ReactNode } from "react";
import { Coins } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { YAPIN_PERSONAJE_URL } from "@/lib/data";

export function YapitasBalanceExpanded({ total }: { total: number }) {
  return (
    <div className="flex flex-col items-center gap-3 py-6">
      <ImagePlaceholder src={YAPIN_PERSONAJE_URL} alt="Yapín" variant="illustration" brand />
      <div className="flex flex-col items-center gap-1">
        <p className="text-3xl font-semibold text-yapin-solid-dark">{total} Yapitas</p>
        <p className="text-xs text-text-secondary">Acumuladas este semestre</p>
      </div>
    </div>
  );
}

export function YapitasBalanceMini({
  total,
  displayOverride,
}: {
  total: number;
  /** Reemplaza el número mostrado (ej. un contador animado) manteniendo el mismo estilo de pill. */
  displayOverride?: ReactNode;
}) {
  return (
    <div className="mx-auto w-fit pl-2.5 pr-3.5 py-1.5 rounded-pill bg-yapin-bg border-[0.5px] border-yapin-border flex items-center gap-1.5">
      <Coins size={15} className="text-yapin-solid-dark" strokeWidth={2} />
      <span className="text-[13px] text-text-secondary">
        Total: <span className="font-semibold text-yapin-solid-dark">{displayOverride ?? total} Yapitas</span>
      </span>
    </div>
  );
}
