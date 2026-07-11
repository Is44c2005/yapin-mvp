"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useYapin } from "@/lib/store";

export function ExperienceSummary() {
  const { beneficiosReclamados } = useYapin();
  const n = beneficiosReclamados.length;

  const texto =
    n === 0
      ? "Aún no has descubierto beneficios este mes"
      : n === 1
      ? "Has descubierto 1 beneficio este mes"
      : `Has descubierto ${n} beneficios este mes`;

  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-[15px] font-bold text-text-primary">Mi experiencia</p>
      <Link href="/mi-experiencia">
        <div className="flex items-center justify-between px-4 py-3.5 rounded-md bg-bg-subtle transition active:scale-[0.98]">
          <p className="text-[13px] text-text-secondary leading-relaxed max-w-[220px]">{texto}</p>
          <ChevronRight size={18} className="text-text-primary shrink-0" />
        </div>
      </Link>
    </div>
  );
}
