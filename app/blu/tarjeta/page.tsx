"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, IdCard, CreditCard, FileText, Plus, ShoppingBag } from "lucide-react";
import { PhoneShell } from "@/components/PhoneShell";
import { Header } from "@/components/blu/Header";
import { TarjetaThumbnail } from "@/components/blu/TarjetaThumbnail";
import { InfoCard } from "@/components/blu/InfoCard";
import { ShortcutButton } from "@/components/blu/ShortcutButton";
import { SegmentedControl } from "@/components/blu/SegmentedControl";
import { MovementItem } from "@/components/blu/MovementItem";

const movimientos = [
  { fecha: "30 marzo", items: [{ titulo: "Dn", subtitulo: "United States", monto: "-$50.00" }] },
  { fecha: "27 marzo", items: [{ titulo: "Dn", subtitulo: "United States", monto: "-$50.00" }] },
];

export default function BluTarjetaPage() {
  const [segmento, setSegmento] = useState("Consumos");

  return (
    <PhoneShell>
      <Header variant="back" />

      <main className="flex-1 overflow-y-auto no-scrollbar bg-blu-bg px-4 pt-4 pb-8 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <TarjetaThumbnail className="w-[72px] h-12 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-bold text-blu-navy truncate">Discover Udla Internacional</p>
            <p className="text-sm text-blu-gray">**** 4508</p>
          </div>
        </div>

        <div className="flex gap-3">
          <InfoCard dotColor="lavender" label="Próx. estado de cuenta" monto="$275.03" sub="16/03/26 - 15/04/26" />
          <InfoCard dotColor="navy" label="Deuda total" monto="$275.03" sub="$17.63  disponible" />
        </div>

        <button className="flex items-center gap-2 text-blu-navy self-start">
          <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-blu-border flex items-center justify-center shrink-0">
            <IdCard size={16} className="text-blu-link" strokeWidth={1.75} />
          </div>
          <span className="text-sm font-semibold underline">Todo sobre tu tarjeta</span>
        </button>

        <section>
          <h2 className="text-lg font-bold text-blu-navy mb-4">Mis atajos</h2>
          <div className="flex justify-between">
            <ShortcutButton icon={CreditCard} label="Datos de tarjeta" />
            <ShortcutButton label="Pagar con Deuna" variant="deuna" />
            <ShortcutButton icon={FileText} label="Estado de cuenta" />
            <ShortcutButton icon={Plus} label="Más opciones" variant="solid" />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-blu-navy">Tus últimos movimientos</h2>
            <div className="flex items-center gap-4">
              <Search size={20} className="text-blu-navy" strokeWidth={1.75} />
              <SlidersHorizontal size={20} className="text-blu-navy" strokeWidth={1.75} />
            </div>
          </div>

          <SegmentedControl options={["Consumos", "Diferidos"]} active={segmento} onChange={setSegmento} />

          <div className="-mx-4 flex flex-col">
            {movimientos.map((grupo) => (
              <div key={grupo.fecha}>
                <div className="bg-blu-bg px-4 py-2">
                  <span className="text-sm font-medium text-blu-navy">{grupo.fecha}</span>
                </div>
                {grupo.items.map((item, i) => (
                  <MovementItem
                    key={i}
                    icon={ShoppingBag}
                    titulo={item.titulo}
                    subtitulo={item.subtitulo}
                    monto={item.monto}
                  />
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
    </PhoneShell>
  );
}
