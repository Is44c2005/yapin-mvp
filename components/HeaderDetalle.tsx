"use client";

import { ArrowLeft, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function HeaderDetalle({ title, favoritable = false }: { title?: string; favoritable?: boolean }) {
  const router = useRouter();
  const [fav, setFav] = useState(false);
  return (
    <div className="h-[52px] flex items-center justify-between px-4 shrink-0 bg-bg">
      <button onClick={() => router.back()} aria-label="Volver">
        <ArrowLeft size={20} className="text-text-primary" />
      </button>
      <span className="text-base font-medium text-text-primary truncate max-w-[220px]">
        {title}
      </span>
      {favoritable ? (
        <button onClick={() => setFav(!fav)} aria-label="Favorito">
          <Heart
            size={18}
            className={fav ? "text-teal-solid fill-teal-solid" : "text-text-primary"}
          />
        </button>
      ) : (
        <div className="w-5" />
      )}
    </div>
  );
}
