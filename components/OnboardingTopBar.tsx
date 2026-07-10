"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function OnboardingTopBar({ paso, backHref }: { paso: 1 | 2; backHref?: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="h-8 flex items-center">
        <button
          onClick={() => (backHref ? router.push(backHref) : router.back())}
          aria-label="Volver"
        >
          <ArrowLeft size={18} className="text-text-primary" />
        </button>
      </div>
      <div className="h-1 w-full flex gap-1.5">
        <div className="flex-1 h-1 rounded-full bg-text-primary" />
        <div
          className={`flex-1 h-1 rounded-full ${paso === 2 ? "bg-text-primary" : "bg-border-subtle"}`}
        />
      </div>
    </div>
  );
}
