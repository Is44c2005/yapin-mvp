"use client";

import { Bell, User, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header({ variant = "home" }: { variant?: "home" | "back" }) {
  const router = useRouter();

  if (variant === "back") {
    return (
      <div className="h-16 pt-6 flex items-center px-4 shrink-0 bg-white">
        <button onClick={() => router.back()} aria-label="Volver">
          <ArrowLeft size={24} className="text-blu-navy" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-16 flex items-center justify-between px-4 shrink-0 bg-white">
      <span className="text-2xl font-bold text-blu-navy lowercase">blu</span>
      <div className="flex items-center gap-4">
        <Bell size={22} className="text-blu-navy" strokeWidth={1.75} />
        <User size={22} className="text-blu-navy" strokeWidth={1.75} />
      </div>
    </div>
  );
}
