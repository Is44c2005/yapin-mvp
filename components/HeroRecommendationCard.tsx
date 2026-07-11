"use client";

import Link from "next/link";
import { Beneficio } from "@/lib/data";
import { useYapin } from "@/lib/store";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { YapitasIndicator } from "./YapitasIndicator";

export function HeroRecommendationCard({ beneficio }: { beneficio: Beneficio }) {
  const { beneficiosReclamados } = useYapin();
  const reclamado = beneficiosReclamados.includes(beneficio.id);

  return (
    <Link href={`/beneficio/${beneficio.id}`}>
      <div className="rounded-lg overflow-hidden bg-text-primary border border-yapin-border/70 shadow-[0_0_16px_-4px_rgba(232,163,61,0.35)] transition active:scale-[0.98]">
        <div className="relative h-[120px]">
          <ImagePlaceholder
            src={beneficio.bannerUrl}
            alt={`Banner de ${beneficio.comercio}`}
            variant="banner"
          />
          <span className="absolute bottom-3 left-3 bg-bg text-text-primary text-[11px] font-medium px-2.5 py-1 rounded-pill">
            Para ti hoy
          </span>
          <YapitasIndicator yapitas={beneficio.yapitas} className="absolute top-3 right-3" />
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div>
            <p className="text-bg text-base font-bold mb-1">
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
