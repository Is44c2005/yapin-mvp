"use client";

import { PhoneShell } from "@/components/PhoneShell";
import { ContextHeader } from "@/components/ContextHeader";
import { BottomNavigation } from "@/components/blu/BottomNavigation";
import { HeroRecommendationCard } from "@/components/HeroRecommendationCard";
import { DiscoveryCardMini } from "@/components/DiscoveryCardMini";
import { YapitasBalanceMini } from "@/components/YapitasBalance";
import { ExperienceSummary } from "@/components/ExperienceSummary";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios } from "@/lib/data";
import { useYapin } from "@/lib/store";

export default function HomePage() {
  const { yapitasTotal } = useYapin();
  const hero = beneficios[0];
  const resto = beneficios.slice(1);

  return (
    <PhoneShell>
      <ContextHeader title="Para ti" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 flex flex-col gap-6">
        <div className="pt-1">
          <YapitasBalanceMini total={yapitasTotal} />
        </div>

        <HeroRecommendationCard beneficio={hero} />

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-bold text-text-primary">Más beneficios</p>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4">
            {resto.map((b, i) => (
              <DiscoveryCardMini key={b.id} beneficio={b} faded={i === resto.length - 1} />
            ))}
          </div>
        </div>

        <ExperienceSummary />
      </div>

      <BottomNavigation />
      <RewardOverlay />
    </PhoneShell>
  );
}
