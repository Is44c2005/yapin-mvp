"use client";

/**
 * Recreación aproximada del arte de la tarjeta Discover UDLA (no tenemos el asset real).
 * Reemplazar por la imagen oficial en cuanto esté disponible: <img src="..." className={className} />
 */
export function TarjetaThumbnail({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex overflow-hidden rounded-md ${className}`}>
      <div className="w-[34%] bg-black flex items-center justify-center">
        <span
          className="text-white text-[7px] font-bold tracking-wider"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          DISC<span className="text-orange-500">●</span>OVER
        </span>
      </div>
      <div className="w-[66%] bg-gradient-to-br from-[#4A1620] via-[#3A1018] to-[#1C0A0E] flex items-start justify-start p-1">
        <span className="text-white text-[8px] italic font-serif">udla</span>
      </div>
    </div>
  );
}
