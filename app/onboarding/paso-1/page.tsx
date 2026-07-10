"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PhoneShell } from "@/components/PhoneShell";
import { OnboardingTopBar } from "@/components/OnboardingTopBar";
import { ChipSeleccion } from "@/components/ChipSeleccion";
import { Boton } from "@/components/Boton";
import { carreras } from "@/lib/data";
import { useYapin } from "@/lib/store";

export default function OnboardingPaso1() {
  const router = useRouter();
  const { carrera, setCarrera } = useYapin();
  const [seleccion, setSeleccion] = useState<string | null>(carrera);

  const continuar = () => {
    if (seleccion) setCarrera(seleccion);
    router.push("/onboarding/paso-2");
  };

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col justify-between px-4 py-6 overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-6">
          <OnboardingTopBar paso={1} backHref="/home" />
          <div className="flex flex-col gap-2">
            <h1 className="text-[22px] font-medium text-text-primary">¿Qué estudias?</h1>
            <p className="text-sm text-text-secondary">
              Así podemos mostrarte beneficios más relevantes para ti.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            {carreras.map((c) => (
              <ChipSeleccion
                key={c}
                label={c}
                active={seleccion === c}
                onClick={() => setSeleccion(c)}
                fullWidth
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6">
          <Boton disabled={!seleccion} onClick={continuar}>
            Continuar
          </Boton>
          <button
            onClick={() => router.push("/onboarding/paso-2")}
            className="text-[13px] text-text-secondary underline text-center"
          >
            Omitir este paso
          </button>
        </div>
      </div>
    </PhoneShell>
  );
}
