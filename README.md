# Yapín — MVP (Discover UDLA × Diners Club)

Prototipo navegable del ecosistema de loyalty universitario Yapín, construido como
módulo conceptual dentro de Blue. Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons.

## Pantallas incluidas
- Home / "Para ti" (`/home`)
- Beneficios (`/beneficios`)
- Detalle de beneficio (`/beneficio/[id]`)
- Notificaciones (`/notificaciones`)
- Mi experiencia (`/mi-experiencia`) — balance, actividad, próximo canje, descubrimientos y recorrido basado en acciones reales (sin niveles ni XP)
- Overlay de Yapín (componente global `RewardOverlay`, se abre desde Detalle de beneficio al reclamar un beneficio)

## Cómo correr

```bash
npm install
npm run dev
```

Abre http://localhost:3000 — redirige automáticamente a Home.

## Despliegue en Vercel

```bash
vercel
```

o conecta el repo directamente desde el dashboard de Vercel (framework autodetectado: Next.js).

## Datos

Todos los datos (beneficios, beneficios por Yapitas) están hardcodeados en `lib/data.ts`.
El estado del prototipo (Yapitas, beneficios reclamados) vive en memoria vía React Context
(`lib/store.tsx`) — se reinicia al recargar, que es el comportamiento esperado para un MVP
de demo.

## Design System

Los tokens de color, tipografía y espaciado están definidos en `tailwind.config.ts`,
extraídos del Mini Design System de Blue documentado en el proceso de diseño de Yapín.
