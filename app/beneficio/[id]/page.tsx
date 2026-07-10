"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PhoneShell } from "@/components/PhoneShell";
import { HeaderDetalle } from "@/components/HeaderDetalle";
import { Boton } from "@/components/Boton";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios, microlecciones } from "@/lib/data";
import { useYapin } from "@/lib/store";

export default function DetalleBeneficioPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const beneficio = beneficios.find((b) => b.id === params.id);
  const { beneficiosReclamados, reclamarBeneficio, openReward } = useYapin();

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
  const microleccion = beneficio.microleccionId
    ? microlecciones.find((m) => m.id === beneficio.microleccionId)
    : undefined;

  const handleReclamar = () => {
    if (reclamado) return;
    reclamarBeneficio(beneficio.id, beneficio.yapitas);
    openReward({
      yapitas: beneficio.yapitas,
      origen: "beneficio",
      returnTo: `/beneficio/${beneficio.id}`,
    });
  };

  return (
    <PhoneShell>
      <HeaderDetalle title={beneficio.comercio} favoritable />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="h-[200px] w-full bg-gradient-to-b from-[#2a3a5c] to-text-primary flex items-center justify-center">
          <span className="text-bg/70 text-sm">{beneficio.comercio}</span>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-lg font-medium text-text-primary">
              {beneficio.badge} en {beneficio.comercio}
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">{beneficio.descripcion}</p>
          </div>

          <span className="w-fit bg-teal-bg text-teal-text text-[11px] font-medium px-2.5 py-1 rounded-pill">
            {beneficio.tipoBadge === "yapitas"
              ? `+${beneficio.yapitas} Yapitas`
              : beneficio.badge}
          </span>

          {microleccion && (
            <Link href={`/microleccion/${microleccion.id}`}>
              <div className="rounded-md border-[0.5px] border-border-subtle p-3.5 flex flex-col gap-3 bg-white/60">
                <p className="text-[11px] font-medium text-text-secondary tracking-wide">
                  relacionado
                </p>
                <p className="text-sm text-text-primary">Aprende sobre esto: {microleccion.titulo}</p>
                <div className="h-[38px] w-fit px-4 rounded-pill border-[0.5px] border-text-primary flex items-center text-[13px] font-medium text-text-primary">
                  Empezar · {microleccion.duracion}
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>

      <div className="px-4 py-4 shrink-0">
        <Boton disabled={reclamado} onClick={handleReclamar}>
          {reclamado ? "Reclamado" : "Reclamar beneficio"}
        </Boton>
      </div>

      <RewardOverlay />
    </PhoneShell>
  );
}
