"use client";

import { Check } from "lucide-react";
import { etapas } from "@/lib/data";

export function JourneyStepper({ etapaActual = 1 }: { etapaActual?: number }) {
  return (
    <div className="w-full flex items-start justify-between">
      {etapas.map((etapa, i) => {
        const completada = i < etapaActual;
        const actual = i === etapaActual;
        return (
          <div key={etapa} className="flex flex-col items-center gap-1.5 flex-1">
            <div className="flex items-center w-full">
              {i > 0 && (
                <div
                  className={`h-0.5 flex-1 ${
                    i <= etapaActual ? "bg-teal-solid" : "bg-border-subtle"
                  }`}
                />
              )}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] shrink-0 ${
                  completada
                    ? "bg-teal-solid text-white"
                    : actual
                    ? "bg-text-primary text-bg ring-2 ring-teal-solid ring-offset-2 ring-offset-bg"
                    : "bg-surface-card border-[0.5px] border-border-default text-text-muted"
                }`}
              >
                {completada ? <Check size={14} /> : i + 1}
              </div>
              {i < etapas.length - 1 && (
                <div
                  className={`h-0.5 flex-1 ${
                    i < etapaActual ? "bg-teal-solid" : "bg-border-subtle"
                  }`}
                />
              )}
            </div>
            <span
              className={`text-[10px] text-center leading-tight ${
                actual ? "text-text-primary font-medium" : "text-text-muted"
              }`}
            >
              {etapa}
            </span>
          </div>
        );
      })}
    </div>
  );
}
