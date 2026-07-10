"use client";

import Link from "next/link";
import { Microleccion } from "@/lib/data";

export function NextStepCard({
  microleccion,
  href,
}: {
  microleccion: Microleccion;
  href?: string;
}) {
  return (
    <Link href={href ?? `/microleccion/${microleccion.id}`}>
      <div className="rounded-md border-[0.5px] border-border-subtle bg-white/60 p-3.5 flex flex-col gap-3">
        <p className="text-[11px] font-medium text-text-secondary tracking-wide">
          tu siguiente paso
        </p>
        <p className="text-sm text-text-primary leading-relaxed">
          Aprende sobre &ldquo;{microleccion.titulo}&rdquo; y mantén tu racha activa
        </p>
        <div className="h-[38px] w-fit px-4 rounded-pill border-[0.5px] border-text-primary flex items-center text-[13px] font-medium text-text-primary">
          Empezar · {microleccion.duracion}
        </div>
      </div>
    </Link>
  );
}
