"use client";

import Link from "next/link";
import { Beneficio } from "@/lib/data";
import { useYapin } from "@/lib/store";

export function HeroRecommendationCard({ beneficio }: { beneficio: Beneficio }) {
  const { beneficiosReclamados } = useYapin();
  const reclamado = beneficiosReclamados.includes(beneficio.id);

  return (
    <Link href={`/beneficio/${beneficio.id}`}>
      <div className="rounded-lg overflow-hidden bg-text-primary">
        <div className="h-[120px] bg-gradient-to-b from-[#20304f] to-text-primary flex items-end p-3">
          <span className="bg-teal-solid text-[#04342C] text-[11px] font-medium px-2.5 py-1 rounded-pill">
            Para ti hoy
          </span>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div>
            <p className="text-bg text-base font-medium mb-1">
              {beneficio.badge} en {beneficio.comercio}
            </p>
            <p className="text-[#C9D2E3] text-[13px]">{beneficio.razonPersonalizacion}</p>
          </div>
          <div className="w-full h-12 rounded-pill bg-bg text-text-primary text-sm font-medium flex items-center justify-center">
            {reclamado ? "Ya lo reclamaste hoy" : "Descubrir beneficio"}
          </div>
        </div>
      </div>
    </Link>
  );
}
