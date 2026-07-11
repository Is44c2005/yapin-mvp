"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { TarjetaThumbnail } from "./TarjetaThumbnail";

export function ProductCard({
  nombre,
  numero,
  monto,
  saldoHasta,
}: {
  nombre: string;
  numero: string;
  monto: string;
  saldoHasta: string;
}) {
  const [visible, setVisible] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center">
      <div className="w-full flex items-center gap-3">
        <TarjetaThumbnail className="w-16 h-11 shrink-0" />
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-blu-navy uppercase truncate">{nombre}</p>
          <p className="text-[13px] text-blu-gray">**** {numero}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-6">
        <span className="text-4xl font-bold text-blu-navy">{visible ? monto : "••••"}</span>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setVisible((v) => !v);
          }}
          aria-label="Mostrar/ocultar monto"
        >
          {visible ? (
            <Eye size={20} className="text-blu-gray" strokeWidth={1.75} />
          ) : (
            <EyeOff size={20} className="text-blu-gray" strokeWidth={1.75} />
          )}
        </button>
      </div>

      <p className="text-[13px] text-blu-gray mt-2">
        Saldo a pagar hasta <span className="font-semibold text-blu-navy">{saldoHasta}</span>
      </p>
    </div>
  );
}
