"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function HeaderDetalle({ title }: { title?: string }) {
  const router = useRouter();
  return (
    <div className="h-[52px] flex items-center justify-between px-4 shrink-0 bg-bg">
      <button onClick={() => router.back()} aria-label="Volver">
        <ArrowLeft size={20} className="text-text-primary" />
      </button>
      <span className="text-base font-bold text-text-primary truncate max-w-[220px]">
        {title}
      </span>
      <div className="w-5" />
    </div>
  );
}
