"use client";

import { PhoneShell } from "@/components/PhoneShell";
import { HeaderDetalle } from "@/components/HeaderDetalle";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { YAPIN_PERSONAJE_URL } from "@/lib/data";

export default function NotificacionesPage() {
  return (
    <PhoneShell>
      <HeaderDetalle title="Notificaciones" />

      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-8 text-center">
        <ImagePlaceholder src={YAPIN_PERSONAJE_URL} alt="Yapín" variant="illustration" brand />
        <p className="text-sm text-text-secondary leading-relaxed">
          Aún no tienes notificaciones. Te avisaremos cuando haya un nuevo beneficio para ti.
        </p>
      </div>
    </PhoneShell>
  );
}
