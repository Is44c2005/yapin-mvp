"use client";

import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "logo" | "banner" | "promo" | "square" | "illustration";

const shapeClasses: Record<Variant, string> = {
  logo: "w-14 h-14 rounded-full",
  square: "w-11 h-11 rounded-sm",
  banner: "w-full h-full rounded-none",
  promo: "w-full h-[120px] rounded-md",
  illustration: "w-20 h-20 rounded-full",
};

const iconSizes: Record<Variant, number> = {
  logo: 20,
  square: 16,
  banner: 28,
  promo: 24,
  illustration: 26,
};

type Props = {
  /** URL del recurso final. Mientras no exista, se muestra el placeholder neutro. */
  src?: string;
  alt?: string;
  variant?: Variant;
  className?: string;
  /** Solo para espacios reservados al propio personaje Yapín (overlay, balance) — nunca para logos/banners de comercios, que son contenido de Blue. */
  brand?: boolean;
};

export function ImagePlaceholder({ src, alt = "", variant = "square", className, brand = false }: Props) {
  const shape = shapeClasses[variant];

  if (src) {
    if (brand) {
      return (
        <img src={src} alt={alt} className={cn("w-40 h-40 object-contain shrink-0", className)} />
      );
    }
    return <img src={src} alt={alt} className={cn(shape, "object-cover", className)} />;
  }

  return (
    <div
      role="img"
      aria-label={alt || "Espacio reservado para imagen"}
      className={cn(
        shape,
        "flex items-center justify-center shrink-0",
        brand ? "bg-yapin-bg border-2 border-yapin-border" : "bg-bg-subtle",
        !brand && variant !== "banner" && "border-[0.5px] border-border-subtle",
        className
      )}
    >
      <ImageIcon size={iconSizes[variant]} className={brand ? "text-yapin-solid-dark" : "text-text-muted"} strokeWidth={1.5} />
    </div>
  );
}
