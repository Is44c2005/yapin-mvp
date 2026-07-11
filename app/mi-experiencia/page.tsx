"use client";

import { Check, ArrowRight, Banknote, Ticket, Gift, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { PhoneShell } from "@/components/PhoneShell";
import { ContextHeader } from "@/components/ContextHeader";
import { BottomNavigation } from "@/components/blu/BottomNavigation";
import { YapitasBalanceExpanded } from "@/components/YapitasBalance";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios, beneficiosPorYapitas } from "@/lib/data";
import { useYapin } from "@/lib/store";

const REWARD_ICONS: Record<string, LucideIcon> = {
  r1: Banknote,
  r2: Ticket,
  r3: Gift,
  r4: Banknote,
};

function RewardIcon({ id, imagenUrl, nombre }: { id: string; imagenUrl?: string; nombre: string }) {
  if (imagenUrl) {
    return <ImagePlaceholder src={imagenUrl} alt={nombre} variant="square" />;
  }
  const Icon = REWARD_ICONS[id] ?? Gift;
  return (
    <div className="w-11 h-11 rounded-sm bg-yapin-bg border-[0.5px] border-yapin-border flex items-center justify-center shrink-0">
      <Icon size={20} className="text-yapin-solid-dark" strokeWidth={1.75} />
    </div>
  );
}

function StatTile({ value, label, highlight }: { value: number; label: string; highlight?: boolean }) {
  return (
    <div
      className={`rounded-md px-3.5 py-3 flex flex-col gap-1 ${
        highlight ? "bg-yapin-bg border-[0.5px] border-yapin-border" : "border-[0.5px] border-border-subtle"
      }`}
    >
      <span className={`text-xl font-semibold ${highlight ? "text-yapin-solid-dark" : "text-text-primary"}`}>{value}</span>
      <span className={`text-[11px] leading-snug ${highlight ? "text-yapin-text" : "text-text-secondary"}`}>{label}</span>
    </div>
  );
}

function DescubrimientoCard({ label, logrado }: { label: string; logrado: boolean }) {
  return (
    <div className="rounded-md border-[0.5px] border-border-subtle p-3 flex flex-col gap-2">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${logrado ? "bg-yapin-bg border-[0.5px] border-yapin-border" : "bg-bg-subtle"}`}>
        {logrado ? (
          <Check size={16} strokeWidth={2.5} className="text-yapin-solid-dark" />
        ) : (
          <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-border-default" />
        )}
      </div>
      <span className={`text-[13px] leading-snug ${logrado ? "text-text-primary" : "text-text-muted"}`}>{label}</span>
    </div>
  );
}

function RecorridoItem({
  label,
  logrado,
  isNext,
  isLast,
}: {
  label: string;
  logrado: boolean;
  isNext: boolean;
  isLast: boolean;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
            logrado
              ? "bg-yapin-solid"
              : isNext
              ? "bg-bg border-2 border-yapin-solid"
              : "bg-bg-subtle border-[1.5px] border-border-default"
          }`}
        >
          {logrado ? (
            <Check size={14} strokeWidth={3} className="text-bg" />
          ) : isNext ? (
            <span className="w-2 h-2 rounded-full bg-yapin-solid" />
          ) : null}
        </div>
        {!isLast && (
          <div className={`w-[2px] flex-1 my-1 rounded-full ${logrado ? "bg-yapin-solid" : "bg-border-default"}`} />
        )}
      </div>
      <div className={isLast ? "pt-0.5" : "pb-6 pt-0.5"}>
        <span
          className={`text-sm ${
            logrado ? "text-text-primary font-medium" : isNext ? "text-yapin-text font-medium" : "text-text-muted"
          }`}
        >
          {label}
        </span>
        {isNext && <p className="text-[11px] text-yapin-text/80 mt-0.5">Tu próximo paso</p>}
      </div>
    </div>
  );
}

export default function MiExperienciaPage() {
  const { yapitasTotal, beneficiosReclamados, beneficiosDescubiertos } = useYapin();

  const comerciosUnicosTotal = new Set(beneficios.map((b) => b.comercio)).size;
  const comerciosReclamados = new Set(
    beneficios.filter((b) => beneficiosReclamados.includes(b.id)).map((b) => b.comercio)
  );

  const proximoCanje = [...beneficiosPorYapitas]
    .filter((r) => r.costo > yapitasTotal)
    .sort((a, b) => a.costo - b.costo)[0];
  const faltantes = proximoCanje ? proximoCanje.costo - yapitasTotal : 0;

  const primerReclamado = beneficiosReclamados.length >= 1;
  const primerDescubierto = beneficiosDescubiertos.length >= 1;
  const cincoAprovechados = beneficiosReclamados.length >= 5;
  const cercaDelCanje = !proximoCanje || faltantes <= 50;
  const cincoComercios = comerciosReclamados.size >= comerciosUnicosTotal;

  const recorridoItems = [
    { label: "Descubriste tu primer beneficio", logrado: primerDescubierto },
    { label: "Reclamaste tu primer beneficio", logrado: primerReclamado },
    { label: "Estás cerca de tu próximo canje", logrado: cercaDelCanje },
    { label: `Descubre ${comerciosUnicosTotal} comercios aliados`, logrado: cincoComercios },
  ];
  const nextIndex = recorridoItems.findIndex((item) => !item.logrado);

  return (
    <PhoneShell>
      <ContextHeader title="Mi experiencia" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 flex flex-col gap-6">
        <YapitasBalanceExpanded total={yapitasTotal} />

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-bold text-text-primary">Tu actividad</p>
          <div className="grid grid-cols-2 gap-2.5">
            <StatTile value={beneficiosDescubiertos.length} label="Beneficios descubiertos" />
            <StatTile value={beneficiosReclamados.length} label="Beneficios reclamados" />
            <StatTile value={comerciosReclamados.size} label="Comercios aliados utilizados" />
            <StatTile value={yapitasTotal} label="Yapitas acumuladas" highlight />
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-bold text-text-primary">Próximo canje</p>
          <div className="rounded-md bg-yapin-bg border-[0.5px] border-yapin-border px-4 py-3.5">
            <p className="text-[13px] text-yapin-text leading-relaxed">
              {proximoCanje
                ? `Te faltan ${faltantes} Yapitas para: ${proximoCanje.nombre}`
                : "Ya tienes Yapitas suficientes para tu próximo canje"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-bold text-text-primary">Beneficios por Yapitas</p>
          <div className="flex flex-col gap-2">
            {beneficiosPorYapitas.map((r) => {
              const disponible = yapitasTotal >= r.costo;
              return (
                <div
                  key={r.id}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-md border-[0.5px] ${
                    disponible ? "border-yapin-border" : "border-border-subtle"
                  }`}
                >
                  <RewardIcon id={r.id} imagenUrl={r.imagenUrl} nombre={r.nombre} />
                  <span className="text-sm text-text-primary flex-1">{r.nombre}</span>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-pill shrink-0 ${
                      disponible
                        ? "bg-yapin-bg text-yapin-text border-[0.5px] border-yapin-border"
                        : "bg-bg-subtle text-text-secondary"
                    }`}
                  >
                    {disponible ? "Disponible" : `Te faltan ${r.costo - yapitasTotal} Yapitas`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="text-[15px] font-bold text-text-primary">Tus descubrimientos</p>
          <div className="grid grid-cols-2 gap-2.5">
            <DescubrimientoCard label="Primer beneficio reclamado" logrado={primerReclamado} />
            <DescubrimientoCard label="Primer comercio descubierto" logrado={primerDescubierto} />
            <DescubrimientoCard label="Primer canje realizado" logrado={false} />
            <DescubrimientoCard label="Cinco beneficios aprovechados" logrado={cincoAprovechados} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-[15px] font-bold text-text-primary">Tu recorrido</p>
          <div className="flex flex-col">
            {recorridoItems.map((item, i) => (
              <RecorridoItem
                key={item.label}
                label={item.label}
                logrado={item.logrado}
                isNext={i === nextIndex}
                isLast={i === recorridoItems.length - 1}
              />
            ))}
          </div>
        </div>

        <Link href="/home">
          <div className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-pill border-[0.5px] border-text-primary transition active:scale-[0.98]">
            <span className="text-sm font-medium text-text-primary">Seguir descubriendo</span>
            <ArrowRight size={16} className="text-text-primary" />
          </div>
        </Link>
      </div>

      <BottomNavigation />
      <RewardOverlay />
    </PhoneShell>
  );
}
