"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";
import { Beneficio } from "@/lib/data";

export function DiscoveryListItem({ beneficio }: { beneficio: Beneficio }) {
  const [fav, setFav] = useState(false);
  return (
    <div className="flex items-center gap-3 py-3.5 border-b-[0.5px] border-border-subtle">
      <Link href={`/beneficio/${beneficio.id}`} className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-11 h-11 rounded-full bg-surface-card border-[0.5px] border-border-default flex items-center justify-center text-[10px] text-text-secondary shrink-0">
          {beneficio.comercio.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-primary truncate">{beneficio.comercio}</p>
          <span className="inline-block mt-1 bg-teal-bg text-teal-text text-[10px] px-2 py-0.5 rounded-pill">
            {beneficio.badge}
          </span>
          <p className="text-[11px] text-text-muted mt-1">{beneficio.categoria}</p>
        </div>
      </Link>
      <button onClick={() => setFav(!fav)} aria-label="Favorito" className="shrink-0">
        <Heart size={18} className={fav ? "text-teal-solid fill-teal-solid" : "text-text-muted"} />
      </button>
    </div>
  );
}
