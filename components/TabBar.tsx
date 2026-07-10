"use client";

import { Home, Compass, Target, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/home", icon: Home, label: "home" },
  { href: "/descubre", icon: Compass, label: "descubre" },
  { href: "/progreso", icon: Target, label: "retos" },
  { href: "/progreso", icon: User, label: "perfil" },
];

export function TabBar() {
  const pathname = usePathname();
  return (
    <div className="h-[58px] border-t-[0.5px] border-border-default flex items-center justify-around bg-bg shrink-0">
      {items.map((item, i) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link key={i} href={item.href} aria-label={item.label}>
            <Icon
              size={20}
              className={active ? "text-text-primary" : "text-text-muted"}
            />
          </Link>
        );
      })}
    </div>
  );
}
