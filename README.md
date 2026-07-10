# Yapín — MVP (Discover UDLA × Diners Club)

Prototipo navegable del ecosistema de loyalty universitario Yapín, construido como
módulo conceptual dentro de Blue. Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons.

## Pantallas incluidas
- Onboarding – Paso 1 (`/onboarding/paso-1`)
- Onboarding – Paso 2 (`/onboarding/paso-2`)
- Home / "Para ti" (`/home`)
- Descubre (`/descubre`)
- Detalle de beneficio (`/beneficio/[id]`)
- Microlección (`/microleccion/[id]`)
- Mi Progreso (`/progreso`)
- Overlay "Yapitas obtenidas" (componente global `RewardOverlay`, se abre desde Detalle de beneficio y Microlección)

## Cómo correr

```bash
npm install
npm run dev
```

Abre http://localhost:3000 — redirige automáticamente a Onboarding Paso 1.

## Despliegue en Vercel

```bash
vercel
```

o conecta el repo directamente desde el dashboard de Vercel (framework autodetectado: Next.js).

## Datos

Todos los datos (beneficios, microlecciones, insignias, recompensas, carreras, intereses)
están hardcodeados en `lib/data.ts`. El estado del prototipo (Yapitas, selecciones,
progreso) vive en memoria vía React Context (`lib/store.tsx`) — se reinicia al recargar,
que es el comportamiento esperado para un MVP de demo.

## Design System

Los tokens de color, tipografía y espaciado están definidos en `tailwind.config.ts`,
extraídos del Mini Design System de Blue documentado en el proceso de diseño de Yapín.
