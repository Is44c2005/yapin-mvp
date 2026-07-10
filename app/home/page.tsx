"use client";

import { PhoneShell } from "@/components/PhoneShell";
import { ContextHeader } from "@/components/ContextHeader";
import { TabBar } from "@/components/TabBar";
import { HeroRecommendationCard } from "@/components/HeroRecommendationCard";
import { DiscoveryCardMini } from "@/components/DiscoveryCardMini";
import { NextStepCard } from "@/components/NextStepCard";
import { ProgressTeaser } from "@/components/ProgressTeaser";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios, microlecciones, usuarioDemo } from "@/lib/data";

export default function HomePage() {
  const hero = beneficios[0];
  const resto = beneficios.slice(1);
  const microleccion = microlecciones[0];

  return (
    <PhoneShell>
      <ContextHeader title="Para ti" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-5 flex flex-col gap-5">
        <p className="text-[15px] text-text-secondary pt-1">Hola, {usuarioDemo.nombre}</p>

        <HeroRecommendationCard beneficio={hero} />

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-medium text-text-primary">Más para ti</p>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4">
            {resto.map((b, i) => (
              <DiscoveryCardMini key={b.id} beneficio={b} faded={i === resto.length - 1} />
            ))}
          </div>
        </div>

        <NextStepCard microleccion={microleccion} />

        <ProgressTeaser />
      </div>

      <TabBar />
      <RewardOverlay />
    </PhoneShell>
  );
}
