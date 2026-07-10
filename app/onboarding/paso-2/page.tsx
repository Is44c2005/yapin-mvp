"use client";

import { useRouter } from "next/navigation";
import { PhoneShell } from "@/components/PhoneShell";
import { OnboardingTopBar } from "@/components/OnboardingTopBar";
import { ChipSeleccion } from "@/components/ChipSeleccion";
import { Boton } from "@/components/Boton";
import { intereses } from "@/lib/data";
import { useYapin } from "@/lib/store";
import { Beef, Clapperboard, Plane, Dumbbell, Cpu, Shirt, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Beef,
  Clapperboard,
  Plane,
  Dumbbell,
  Cpu,
  Shirt,
};

export default function OnboardingPaso2() {
  const router = useRouter();
  const { interesesSeleccionados, toggleInteres } = useYapin();

  const continuar = () => router.push("/home");

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col justify-between px-4 py-6 overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-6">
          <OnboardingTopBar paso={2} backHref="/onboarding/paso-1" />
          <div className="flex flex-col gap-2">
            <h1 className="text-[22px] font-medium text-text-primary">¿Qué te interesa?</h1>
            <p className="text-sm text-text-secondary">
              Elige lo que más te representa, puedes marcar varias opciones.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {intereses.map((int) => (
              <ChipSeleccion
                key={int.id}
                label={int.label}
                active={interesesSeleccionados.includes(int.id)}
                onClick={() => toggleInteres(int.id)}
                icon={iconMap[int.icon]}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6">
          <Boton disabled={interesesSeleccionados.length === 0} onClick={continuar}>
            Continuar
          </Boton>
          <button
            onClick={continuar}
            className="text-[13px] text-text-secondary underline text-center"
          >
            Omitir este paso
          </button>
        </div>
      </div>
    </PhoneShell>
  );
}
