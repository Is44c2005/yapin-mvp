"use client";

import { Home, Wallet, Sparkles, Gift } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { key: "inicio", label: "Inicio", icon: Home, href: "/blu" },
  { key: "pagos", label: "Pagos", icon: Wallet, href: null },
  { key: "paraTi", label: "Para ti", icon: Sparkles, href: "/home" },
  { key: "beneficios", label: "Beneficios", icon: Gift, href: "/beneficios" },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <div className="relative h-20 border-t border-blu-border bg-white flex items-center justify-around px-4 shrink-0">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = item.href
          ? pathname === item.href || pathname.startsWith(item.href + "/")
          : false;

        const content = isActive ? (
          <div className="flex items-center gap-2 rounded-full bg-blu-navy px-4 py-2.5">
            <Icon size={20} className="text-white" strokeWidth={1.75} />
            <span className="text-white text-sm font-medium">{item.label}</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 px-3 py-2">
            <Icon size={20} className="text-blu-gray-light" strokeWidth={1.75} />
            <span className="text-blu-gray-light text-[11px] font-medium">{item.label}</span>
          </div>
        );

        return item.href ? (
          <Link key={item.key} href={item.href} aria-label={item.label}>
            {content}
          </Link>
        ) : (
          <div key={item.key} aria-label={item.label}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
