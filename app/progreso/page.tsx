"use client";

import { PhoneShell } from "@/components/PhoneShell";
import { ContextHeader } from "@/components/ContextHeader";
import { TabBar } from "@/components/TabBar";
import { YapitasBalanceExpanded } from "@/components/YapitasBalance";
import { JourneyStepper } from "@/components/JourneyStepper";
import { InsigniaGrid } from "@/components/InsigniaGrid";
import { DiscoveryCardMini } from "@/components/DiscoveryCardMini";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios, recompensas } from "@/lib/data";
import { useYapin } from "@/lib/store";

export default function ProgresoPage() {
  const { yapitasTotal } = useYapin();

  return (
    <PhoneShell>
      <ContextHeader title="Mi progreso" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 flex flex-col gap-6">
        <YapitasBalanceExpanded total={yapitasTotal} />

        <JourneyStepper etapaActual={1} />

        <div className="flex flex-col gap-3">
          <p className="text-[15px] font-medium text-text-primary">Insignias</p>
          <InsigniaGrid />
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-medium text-text-primary">Recompensas</p>
            <span className="text-[13px] text-text-primary underline">Ver todo</span>
          </div>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4">
            {beneficios.slice(0, 3).map((b) => (
              <DiscoveryCardMini key={b.id} beneficio={b} />
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-1">
            {recompensas.map((r) => {
              const disponible = yapitasTotal >= r.costo;
              return (
                <div
                  key={r.id}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-md border-[0.5px] border-border-subtle ${
                    disponible ? "" : "opacity-70"
                  }`}
                >
                  <span className="text-sm text-text-primary">{r.nombre}</span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-pill bg-teal-bg text-teal-text">
                    {disponible ? "Disponible" : `Te faltan ${r.costo - yapitasTotal}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <TabBar />
      <RewardOverlay />
    </PhoneShell>
  );
}
