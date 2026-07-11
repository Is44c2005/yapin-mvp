"use client";

import Link from "next/link";
import { Plus, ArrowLeftRight, CreditCard } from "lucide-react";
import { PhoneShell } from "@/components/PhoneShell";
import { Header } from "@/components/blu/Header";
import { BottomNavigation } from "@/components/blu/BottomNavigation";
import { ProductCard } from "@/components/blu/ProductCard";
import { ShortcutButton } from "@/components/blu/ShortcutButton";

export default function BluHomePage() {
  return (
    <PhoneShell>
      <Header variant="home" />

      <main className="flex-1 overflow-y-auto no-scrollbar bg-blu-bg px-4 pt-2 pb-8 flex flex-col gap-8">
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-blu-navy">Tus productos</h2>
            <button className="flex items-center gap-1 text-blu-link text-sm font-semibold">
              <Plus size={16} strokeWidth={2.5} />
              Ver todo
            </button>
          </div>
          <Link href="/blu/tarjeta">
            <ProductCard
              nombre="Discover UDLA Internacio..."
              numero="4508"
              monto="$0.00"
              saldoHasta="01/abr/2026"
            />
          </Link>
        </section>

        <section>
          <h2 className="text-lg font-bold text-blu-navy mb-4">Atajos principales</h2>
          <div className="flex justify-between">
            <ShortcutButton icon={ArrowLeftRight} label="Pagar con transferencia" />
            <ShortcutButton icon={CreditCard} label="Datos de tarjeta" />
            <ShortcutButton label="Pagar con Deuna" variant="deuna" />
            <ShortcutButton icon={Plus} label="Más opciones" variant="solid" />
          </div>
        </section>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-blu-navy mb-2">Más opciones, más productos para ti</h3>
          <p className="text-sm text-blu-gray leading-relaxed mb-5">
            Conoce los productos Diners Club que pueden ayudarte a llegar más lejos.
          </p>
          <button className="bg-blu-navy text-white rounded-full px-6 h-12 text-sm font-semibold">
            Conócelos aquí
          </button>
        </div>
      </main>

      <BottomNavigation />
    </PhoneShell>
  );
}
