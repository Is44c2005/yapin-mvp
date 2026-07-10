"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function ProgressTeaser() {
  return (
    <Link href="/progreso">
      <div className="flex items-center justify-between px-4 py-3.5 rounded-md bg-bg-subtle">
        <p className="text-[13px] text-[#4A473A] leading-relaxed max-w-[220px]">
          Vas construyendo tu camino como universitario Discover
        </p>
        <ChevronRight size={18} className="text-text-primary shrink-0" />
      </div>
    </Link>
  );
}
