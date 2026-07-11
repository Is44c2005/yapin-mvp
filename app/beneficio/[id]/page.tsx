"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Check } from "lucide-react";
import { PhoneShell } from "@/components/PhoneShell";
import { HeaderDetalle } from "@/components/HeaderDetalle";
import { Boton } from "@/components/Boton";
import { RewardOverlay } from "@/components/RewardOverlay";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { YapitasIndicator } from "@/components/YapitasIndicator";
import { beneficios } from "@/lib/data";
import { useYapin } from "@/lib/store";

export default function DetalleBeneficioPage() {
  const params = useParams<{ id: string }>();
  const beneficio = beneficios.find((b) => b.id === params.id);
  const { beneficiosReclamados, reclamarBeneficio, descubrirBeneficio } = useYapin();

  useEffect(() => {
    if (beneficio) descubrirBeneficio(beneficio.id);
  }, [beneficio, descubrirBeneficio]);

  if (!beneficio) {
    return (
      <PhoneShell>
        <HeaderDetalle title="No encontrado" />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-text-muted">Este beneficio ya no está disponible.</p>
        </div>
      </PhoneShell>
    );
  }

  const reclamado = beneficiosReclamados.includes(beneficio.id);

  const handleReclamar = () => {
    if (reclamado) return;
    reclamarBeneficio(beneficio.id, beneficio.comercio, beneficio.yapitas);
  };

  return (
    <PhoneShell>
      <HeaderDetalle title={beneficio.comercio} />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="h-[200px] w-full">
          <ImagePlaceholder
            src={beneficio.bannerUrl}
            alt={`Banner de ${beneficio.comercio}`}
            variant="banner"
          />
        </div>

        <div className="p-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ImagePlaceholder src={beneficio.logoUrl} alt={`Logo de ${beneficio.comercio}`} variant="logo" />
            <h1 className="text-lg font-bold text-text-primary">
              {beneficio.badge} en {beneficio.comercio}
            </h1>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">{beneficio.descripcion}</p>

          <div className="flex items-center gap-2">
            <span
              className={`w-fit text-[11px] font-medium px-2.5 py-1 rounded-pill ${
                beneficio.tipoBadge === "yapitas"
                  ? "bg-yapin-bg text-yapin-text border-[0.5px] border-yapin-border"
                  : "bg-bg-subtle text-text-secondary"
              }`}
            >
              {beneficio.tipoBadge === "yapitas"
                ? `+${beneficio.yapitas} Yapitas`
                : beneficio.badge}
            </span>
            {beneficio.tipoBadge !== "yapitas" && (
              <YapitasIndicator yapitas={beneficio.yapitas} size="md" />
            )}
          </div>

          <ImagePlaceholder
            src={beneficio.imagenPromocionalUrl}
            alt={`Imagen promocional de ${beneficio.comercio}`}
            variant="promo"
          />

          <div className="flex flex-col gap-2 pt-1">
            <p className="text-[13px] font-semibold text-text-primary">Qué incluye este beneficio</p>
            <div className="flex flex-col gap-2">
              {beneficio.incluye.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-yapin-bg border-[0.5px] border-yapin-border flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={10} strokeWidth={3} className="text-yapin-solid-dark" />
                  </div>
                  <span className="text-sm text-text-secondary leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-1">
            <p className="text-[13px] font-semibold text-text-primary">Términos y condiciones</p>
            <p className="text-[12px] text-text-muted leading-relaxed">{beneficio.terminosYCondiciones}</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 shrink-0 border-t-[0.5px] border-border-subtle">
        <Boton
          variant={reclamado ? "success" : "primary"}
          disabled={reclamado}
          onClick={handleReclamar}
        >
          {reclamado ? "Reclamado" : "Reclamar beneficio"}
        </Boton>
      </div>

      <RewardOverlay />
    </PhoneShell>
  );
}
