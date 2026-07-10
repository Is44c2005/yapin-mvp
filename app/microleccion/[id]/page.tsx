"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { PhoneShell } from "@/components/PhoneShell";
import { HeaderDetalle } from "@/components/HeaderDetalle";
import { Boton } from "@/components/Boton";
import { RewardOverlay } from "@/components/RewardOverlay";
import { microlecciones } from "@/lib/data";
import { useYapin } from "@/lib/store";
import { Check, X } from "lucide-react";

export default function MicroleccionPage() {
  const params = useParams<{ id: string }>();
  const leccion = microlecciones.find((m) => m.id === params.id);
  const { completarMicroleccion, openReward } = useYapin();
  const [seleccion, setSeleccion] = useState<number | null>(null);

  if (!leccion) {
    return (
      <PhoneShell>
        <HeaderDetalle title="No encontrada" />
      </PhoneShell>
    );
  }

  const correcta = seleccion !== null && leccion.opciones[seleccion].correcta;
  const respondida = seleccion !== null;

  const handleContinuar = () => {
    if (!correcta) return;
    completarMicroleccion(leccion.id, leccion.yapitas);
    openReward({
      yapitas: leccion.yapitas,
      origen: "microleccion",
      returnTo: `/microleccion/${leccion.id}`,
    });
  };

  return (
    <PhoneShell>
      <div className="shrink-0">
        <HeaderDetalle title="Educación financiera" />
        <div className="px-4 flex gap-1 pb-4">
          <div className="flex-1 h-1 rounded-full bg-teal-solid" />
          <div className={`flex-1 h-1 rounded-full ${respondida ? "bg-teal-solid" : "bg-border-subtle"}`} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 flex flex-col gap-5">
        <p className="text-[15px] text-text-primary leading-relaxed">{leccion.contenido}</p>

        <div className="flex flex-col gap-4">
          <p className="text-base font-medium text-text-primary">{leccion.pregunta}</p>
          <div className="flex flex-col gap-2.5">
            {leccion.opciones.map((op, i) => {
              const isSelected = seleccion === i;
              let stateClasses = "bg-surface-card border-[0.5px] border-border-default";
              if (isSelected) {
                stateClasses = op.correcta
                  ? "bg-teal-bg border-[0.5px] border-teal-solid"
                  : "bg-danger-bg border-[0.5px] border-danger-solid";
              }
              return (
                <button
                  key={i}
                  onClick={() => setSeleccion(i)}
                  className={`w-full text-left px-4 h-12 rounded-md flex items-center justify-between text-sm text-text-primary transition ${stateClasses}`}
                >
                  {op.texto}
                  {isSelected && (op.correcta ? <Check size={16} className="text-teal-text" /> : <X size={16} className="text-danger-text" />)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-4 py-4 shrink-0">
        <Boton disabled={!correcta} onClick={handleContinuar}>
          Continuar
        </Boton>
      </div>

      <RewardOverlay />
    </PhoneShell>
  );
}
