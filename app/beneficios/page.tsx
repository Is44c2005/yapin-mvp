"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PhoneShell } from "@/components/PhoneShell";
import { ContextHeader } from "@/components/ContextHeader";
import { BottomNavigation } from "@/components/blu/BottomNavigation";
import { CategoryChip } from "@/components/CategoryChip";
import { DiscoveryListItem } from "@/components/DiscoveryListItem";
import { RewardOverlay } from "@/components/RewardOverlay";
import { beneficios } from "@/lib/data";

const categorias = ["Todos", "Comida", "Entretenimiento", "Viajes", "Académico"];

export default function BeneficiosPage() {
  const [categoria, setCategoria] = useState("Todos");
  const [query, setQuery] = useState("");

  const filtrados = useMemo(() => {
    return beneficios.filter((b) => {
      const matchCat = categoria === "Todos" || b.categoria === categoria;
      const matchQuery = b.comercio.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [categoria, query]);

  return (
    <PhoneShell>
      <ContextHeader title="Beneficios" />

      <div className="px-4 flex flex-col gap-4">
        <div className="h-11 rounded-pill bg-bg-subtle px-3.5 flex items-center gap-2">
          <Search size={18} className="text-text-muted shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Encuentra beneficios"
            className="bg-transparent outline-none text-sm text-text-primary placeholder:text-text-muted w-full"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
          {categorias.map((c) => (
            <CategoryChip key={c} label={c} active={categoria === c} onClick={() => setCategoria(c)} />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 mt-2">
        {filtrados.length === 0 ? (
          <p className="text-sm text-text-muted text-center pt-10">
            No encontramos beneficios con ese filtro.
          </p>
        ) : (
          <>
            <p className="text-[13px] text-text-secondary pb-1">
              {filtrados.length} beneficios disponibles
            </p>
            {filtrados.map((b) => <DiscoveryListItem key={b.id} beneficio={b} />)}
          </>
        )}
      </div>

      <BottomNavigation />
      <RewardOverlay />
    </PhoneShell>
  );
}
