# Yapín — Contexto completo del proyecto (MVP Next.js)

> Este documento resume el estado actual de Yapín, el módulo de descubrimiento y engagement de beneficios Discover para estudiantes universitarios, dentro del ecosistema Blue de Diners Club Ecuador. Es la propuesta para el reto "3. Ecosistema de loyalty para universitarios" del concurso EnfÓCATE 4.0 (UDLA + Diners Club).
>
> **Este documento reemplaza toda versión anterior.** El 2026-07-09 se hizo un giro de producto importante (ver sección 0) que elimina la capa de gamificación que existía en el diseño original, ejecutado en dos fases con sprints incrementales (ver sección 12). Úsalo como contexto inicial al abrir el proyecto en VS Code con Claude Code.

---

## 0. Giro de producto (2026-07-09) — LEER PRIMERO

Yapín **dejó de ser una experiencia gamificada**. El diseño original (journey de niveles, onboarding, microlecciones, insignias, rachas) fue **descartado por completo** y no debe reintroducirse sin aprobación explícita de Isaac.

**Visión vigente:** Yapín es una capa de descubrimiento y activación de beneficios integrada de forma nativa dentro de Blue. El objetivo no es entretener — es aumentar el uso real de los beneficios Discover (descubrir → reclamar → usar). Toda decisión de diseño/desarrollo debe reforzar esa idea.

### Principios obligatorios
- Mantener el Design System de Blue. Yapín no rediseña Blue, solo añade una capa de experiencia dentro de secciones que ya existen (Para ti, Beneficios).
- **Prohibido usar:** niveles, rachas, misiones, desafíos, XP, barras de experiencia, educación financiera, microlecciones, quizzes, rankings, favoritos, onboarding, insignias arbitrarias. No reintroducir ninguno de estos conceptos.
- Lenguaje: usar "descubrimiento", "actividad", "beneficios", "comercios aliados", "Yapitas", "ecosistema", "adopción". Evitar lenguaje de videojuego ("subiste de nivel", "insignia desbloqueada", "recompensa" a secas). Preferir "Descubriste un nuevo beneficio", "Canjea tus Yapitas", "Beneficios por Yapitas".
- **Yapín** (el nombre) es tanto el producto como el personaje/mascota — comparten nombre. **Yapitas** es la unidad que se gana y se canjea (nunca se dice "ganaste Yapín"). El personaje Yapín es de apoyo, nunca protagonista: aparece solo en canjes, celebraciones, estados vacíos y mensajes positivos (por ahora representado con un placeholder neutro; falta arte real del personaje — ver sección 8).
- Cualquier métrica o "logro" mostrado al usuario debe representar una **acción real** que el usuario hizo (descubrir, reclamar, canjear), nunca un contador o barra arbitraria de progreso/nivel.

### Integración con la barra de navegación real de Blue

> **Superado por la sección 18 (2026-07-10):** esto ya no es una simulación — se construyó la app Blu real (`/blu`, `/blu/tarjeta`) y una única barra de navegación (`components/blu/BottomNavigation.tsx`) que se usa literalmente en todas las pantallas, tanto de Blu como de Yapín. Lo de abajo describe la intención original; el resultado final está en la sección 18.

- **Para ti** (⭐, ya existe en Blue) → home del módulo Yapín (`/home`).
- **Beneficios** (🎁) → descubrimiento y detalle de beneficios de Yapín (`/beneficios`).
- **Inicio** y **Pagos** quedan fuera de alcance del MVP (no se reconstruye banca ni pagos reales) — sus íconos existen en la barra pero no navegan a nada (Inicio sí navega, a `/blu`; Pagos es inerte).
- **Mi experiencia** NO es un tab — se llega a ella únicamente desde un teaser/balance dentro de "Para ti", o desde el overlay tras reclamar un beneficio.

## 1. Contexto de negocio / producto

- **Problema:** los beneficios existentes de la tarjeta Discover para estudiantes son invisibles — hay bajo uso y poca conexión con la marca.
- **Solución (Yapín):** capa de descubrimiento embebida dentro de Blue que hace visibles los beneficios existentes y facilita reclamarlos.
- **Yapitas:** unidad que se gana al reclamar beneficios y se canjea por recompensas. No es moneda ni reemplaza el cashback existente.
- **Rango de inversión estimado del concurso:** USD 7.500–10.000 (Artículo 4 del reglamento).
- **Fases del concurso:**
  - Fase 1: idea + video (8–28 may)
  - Fase 2: MVP + pitch de 3 min (5 jun – 5 jul)
  - Fase 3: solución final + pitch day (20 jul – 2 nov), premiación 11-nov

## 2. Decisiones de diseño congeladas

- **"Para ti"** como nombre de la pantalla home (no "Inicio").
- **"Mi experiencia"** como nombre de la pantalla de balance/actividad (no "Mi progreso", no "Mis Yapitas" — nomenclatura final del Sprint 5).
- **Yapitas** como unidad ganada/canjeada, nunca "puntos" ni "moneda".
- El overlay de Yapín (al reclamar un beneficio) es un **bottom sheet**, no pantalla completa.
- Las cards del carrusel miden **96px**.
- Todo "logro"/métrica visible debe derivarse de datos reales del usuario (nunca inventados ni simulados por una barra de progreso).
- ~~Journey narrativo de 4 etapas~~ — **eliminado** (era gamificación).
- ~~Onboarding de 2 pasos~~ — **eliminado**.
- ~~Insignias arbitrarias, rachas, microlecciones, favoritos~~ — **eliminados**.
- ~~Fondo beige `#F3F0E7`, nunca blanco puro~~ — **revertido a pedido explícito de Isaac el 2026-07-10**: el token `bg` ahora es `#FFFFFF`. Ver sección 7.

## 3. Stack técnico

- Next.js 15 (App Router), TypeScript estricto, Tailwind CSS (tokens de Blue), Framer Motion (overlay), Lucide Icons.
- React Context (`lib/store.tsx`) — estado en memoria, sin backend. Se resetea al recargar (aceptable para MVP de demo).
- Datos 100% hardcodeados en `lib/data.ts`.
- Repo inicializado con git localmente (no tenía control de versiones antes del rediseño).

## 4. Cómo se levanta el proyecto

```bash
cd yapin-mvp
npm install
npm run dev
```

`npm run build` verificado exitoso (sin errores de TypeScript ni Next.js).

**Desde el 2026-07-10, `localhost:3000/` redirige a `/blu`** (la app Blu real), no a `/home` (Yapín). Ver sección 18.

**Importante:** no correr `npm run build` mientras `npm run dev` está activo sobre el mismo directorio — ambos escriben en `.next` y se corrompen entre sí. Si pasa, detener el proceso de dev, borrar `.next` y reiniciar.

**Ubicación local (Windows):** `C:\PROYECTOS\DINERS 5\yapin-mvp\yapin-mvp`

## 5. Las 6 pantallas de Yapín (antes eran 8, gamificadas — ver sección 18 para las 2 pantallas de Blu)

1. **Home "Para ti"** (`/home`) — estructura fija: Header → Balance de Yapitas (compacto) → Beneficio recomendado → Más beneficios (carrusel) → Resumen "Mi experiencia" (con datos reales de actividad, no un teaser genérico).
2. **Beneficios** (`/beneficios`, antes "Descubre") — buscador + chips de categoría + lista completa de beneficios/comercios aliados.
3. **Detalle de beneficio** (`/beneficio/[id]`) — banner, logo, descripción, badge/indicador de Yapitas, imagen promocional, **"Qué incluye este beneficio"** (checklist de 2-3 puntos, distinto por comercio), **"Términos y condiciones"** (texto corto, distinto por comercio), botón **"Reclamar beneficio"** que dispara el overlay (ver sección 18 — el nombre del botón se revirtió de "Canjear" a "Reclamar"). Al entrar, marca el beneficio como "descubierto" en el store. Banner y logo ya usan las imágenes reales de los 5 comercios (`public/comercios/`), no placeholders.
4. **Notificaciones** (`/notificaciones`) — pantalla nueva agregada en Sprint 2 porque la campana del header no tenía comportamiento. Solo estado vacío por ahora, sin mecánica nueva.
5. **Mi experiencia** (`/mi-experiencia`) — pantalla reestructurada a fondo en Sprint 5, ver detalle abajo.
6. **Overlay de Yapín** (componente global `RewardOverlay`, no es ruta propia) — bottom sheet con Framer Motion al reclamar un beneficio: "Descubriste un nuevo beneficio Discover" + Yapitas ganadas + **"Ya forma parte de tu experiencia Discover"** + botones "Seguir descubriendo" / "Ver mi experiencia". Usa la ilustración real de Yapín (ver sección 15), con glow cálido y confetti sutil.

**Eliminadas:** Onboarding paso 1 y 2, Microlección/[id].

### Estructura de "Mi experiencia" (Sprint 5 — reemplaza el antiguo "Mi progreso" gamificado)

1. **Balance de Yapitas** (`YapitasBalanceExpanded`, con espacio para ilustración de Yapín).
2. **Tu actividad** — grid de 4 métricas reales: beneficios descubiertos, beneficios reclamados, comercios aliados utilizados, Yapitas acumuladas.
3. **Próximo canje** — cuántas Yapitas faltan para el siguiente beneficio canjeable más barato que aún no alcanza (o mensaje positivo si ya alcanza para todos).
4. **Beneficios por Yapitas** — lista de recompensas canjeables (se mantiene del Sprint 3, con placeholders de imagen).
5. **Tus descubrimientos** — reemplaza las insignias. Grid de 4 hitos basados en acciones reales (ej. "Primer beneficio reclamado", "Cinco beneficios aprovechados"), con íconos propios (billete/boleto/regalo) en vez de placeholder gris (ver sección 18). "Primer canje realizado" queda **siempre bloqueado** a propósito: no existe (ni se debe crear todavía) un mecanismo real de canjear Yapitas por una recompensa, solo se muestra cuánto falta.
6. **Tu recorrido** — reemplaza el journey de niveles. Checklist ✓/○ de 4 pasos basados en las mismas acciones reales, sin barra de progreso ni niveles.

**Nunca mostrar en esta pantalla:** niveles, barras de XP, progreso porcentual hacia un "siguiente nivel".

## 6. Componentes reutilizables vigentes

**Navegación:**
- `ContextHeader` — header de secciones principales; el ícono de campana enlaza a `/notificaciones`.
- `HeaderDetalle` — header de detalle (botón atrás, sin favoritos).
- `components/blu/BottomNavigation` — **la única barra de navegación del proyecto** (ver sección 18). `TabBar.tsx` (la barra propia de Yapín) fue eliminado, ya no existe.
- `RewardOverlay` — bottom sheet celebratorio del personaje Yapín: glow cálido, confetti sutil, moneda con rebote y contador de Yapitas animado. Usa la ilustración real de Yapín, no un placeholder (ver sección 15).

**Contenido:**
- `HeroRecommendationCard`, `DiscoveryCardMini`, `DiscoveryListItem` (sin favoritos), `ExperienceSummary` (antes `YapitasTeaser`/`ProgressTeaser`, ahora con conteo real de beneficios descubiertos), `CategoryChip`, `YapitasBalanceExpanded`, `YapitasBalanceMini`.
- `ImagePlaceholder` — componente único reutilizable para todo espacio gráfico pendiente (logo, banner, promo, square, illustration). Muestra un ícono neutro hasta que se le pase una `src` real. La variante `banner` no lleva borde (sangra a los bordes, como una foto real); el resto de variantes sí llevan el borde de "caja" neutra. La prop `brand` (solo para el espacio de Yapín) le da forma de moneda con la paleta cálida — ver sección 17.
- `YapitasIndicator` (Sprint 3.5) — pill reutilizable de "moneda + número" que muestra las Yapitas que otorga cada beneficio; usado en Home, carrusel, lista de Beneficios y detalle.

**Base:**
- `Boton`, `PhoneShell`.

**Eliminados:** `OnboardingTopBar`, `ChipSeleccion`, `JourneyStepper`, `InsigniaGrid`, `NextStepCard`.

## 7. Design System / tokens

Sin cambios respecto al diseño original — extraídos de capturas reales de Blue.

- Fondo `#FFFFFF` (blanco puro desde el 2026-07-10; originalmente era `#F3F0E7` beige, tomado de capturas reales de Blue — Isaac pidió el cambio explícitamente). `bg-subtle`/`bg-muted`/`surface-card` (inputs, chips, tarjetas secundarias) siguen en sus tonos beige originales para mantener jerarquía visual contra el fondo blanco. Texto primario `#132038`, texto secundario `#5B5747`.
- Verde-teal (éxito) `#1D9E75` / fondo `#E1F5EE` / texto oscuro `#085041`.
- Tipografía Inter, pesos 400/500 únicamente.
- Radios: `pill`, `md`, `lg`, `sheet`.

## 8. Recursos gráficos pendientes (Sprint 3)

Ningún recurso gráfico fue diseñado ni inventado — solo se preparó la estructura. `Beneficio` (en `lib/data.ts`) tiene campos opcionales `logoUrl`, `bannerUrl`, `imagenPromocionalUrl`; `BeneficioPorYapitas` tiene `imagenUrl`. Mientras no se les asigne una URL real, todos los componentes muestran `ImagePlaceholder` (caja neutra con ícono genérico). Para incorporar el arte definitivo (incluida la ilustración oficial de Yapín) solo hay que asignar la URL correspondiente — no se requiere tocar la estructura de los componentes.

## 9. Datos hardcodeados (`lib/data.ts`)

- **Beneficios:** Papa John's, La Casa de la Milanesa, Friday's, Monte Selva, Carmine.
- `beneficiosPorYapitas` (antes `recompensas`): cashback simulado $2, entrada a evento universitario, sorteo mensual, cashback simulado $5 (este último con costo 500, agregado en Sprint 5 para que "Próximo canje" tenga algo significativo que mostrar por encima del balance inicial de 340 Yapitas).
- `usuarioDemo`: nombre e iniciales únicamente (sin `rachaDias`).
- ~~`carreras`, `intereses`, `microlecciones`, `etapas`, `insignias`~~ — eliminados junto con las pantallas que los usaban.

## 10. Estado del store (`lib/store.tsx`)

- `yapitasTotal` (arranca en 340), `beneficiosReclamados` (ids reclamados — renombrado desde `beneficiosCanjeados` el 2026-07-10, ver sección 18), `beneficiosDescubiertos` (ids solo visitados, se marca automáticamente al abrir el detalle de un beneficio — usado para distinguir "descubierto" de "reclamado" en Mi experiencia).
- `reclamarBeneficio(id, comercio, yapitas)` — reclama un beneficio, suma Yapitas, abre el overlay. (Antes `canjearBeneficio` — renombrado junto con todo el texto de UI de "Canjear" a "Reclamar".)
- `descubrirBeneficio(id)` — marca un beneficio como visto (sin recompensa).
- Todo en memoria, se reinicia al recargar la página (esperado para MVP de demo).

## 11. Sprint 6 — pulido visual contra el Design System de Blue

Pase de QA visual comparando todas las pantallas entre sí (espaciados, padding, tipografía, radios, headers, tab bar, estados, overlays), sin tocar paleta/tipografía/radios porque ya cumplían el Design System documentado. Se corrigieron 4 inconsistencias reales:

1. **Banners con borde no deseado** — `ImagePlaceholder` variante `banner` ya no lleva el borde de "caja" (ver sección 6); un banner debe sangrar al borde como una foto real.
2. **Ritmo vertical inconsistente** — Home usaba `gap-5` (20px) entre secciones, Mi experiencia usaba `gap-6` (24px). Unificado a `gap-6` en ambas.
3. **Estados ambiguos en "Tus descubrimientos"** — los hitos no logrados mostraban un check atenuado (se leía como "logrado, pero débil"). Ahora usan círculo hueco + texto muted, igual lenguaje visual que "Tu recorrido".
4. **CTA de Detalle de beneficio flotando en espacio vacío** — se le agregó un borde superior sutil (mismo tratamiento que la barra de navegación) para anclarlo visualmente como barra de pie.

## 12. Fases del rediseño (para no confundir numeración de sprints)

El rediseño se organizó en dos fases, cada una con su propia numeración de sprints (por eso hay dos "Sprint 6" distintos en el historial):

- **Fase 1 — Experiencia base:** Sprint 1 (replanteamiento/lenguaje, coincide con la sección 0), Sprint 2 (simplificación del flujo principal: Para ti → Beneficio → Canjear → Overlay → Mi experiencia → Seguir descubriendo).
- **Fase 2 — Experiencia memorable:** Sprint 4 (integración visual con Blue — uso del color), Sprint 5 (identidad de Yapín — cuándo aparece el personaje y microinteracciones), Sprint 6 (pulido final para presentación, ver sección 14).

## 13. Uso del color de marca (teal) — regla fija desde Fase 2 / Sprint 4

El teal (`teal-bg` / `teal-text` / `teal-solid`) está reservado **exclusivamente** para momentos de interacción real con Yapitas. Nunca debe usarse como color genérico de la interfaz.

> **Actualizado en Sprint 3.5 de Fase 2 (2026-07-10):** el acento de Yapín dejó de ser teal y pasó a ser una **paleta cálida propia** (amarillo/naranja/dorado). Teal queda disponible como color nativo de Blue (documentado originalmente como "verde-teal / recompensas-éxito" en el Design System de Blue) pero ya no se usa en ningún lugar del MVP — ver sección 17 para el detalle completo del cambio. El principio de fondo ("solo en interacciones reales con Yapitas, nunca como color genérico") se mantiene igual, solo cambió el color.

**Tokens de marca Yapín** (`tailwind.config.ts`): `yapin-bg` (#FCEFD3, fondo pálido), `yapin-border` (#F0C169), `yapin-text` (#8A4F0C), `yapin-solid` (#E8821A, naranja/dorado oficial — ajustado a un tono más vibrante el 2026-07-10 a pedido de Isaac), `yapin-solid-dark` (#C06B12, para texto/íconos con más contraste).

**Dónde aparece:** balance de Yapitas, indicador de Yapitas en cada tarjeta de beneficio (`YapitasIndicator`), el espacio del personaje Yapín (overlay, Mi experiencia, estado vacío de Notificaciones, vía `ImagePlaceholder brand`), "Yapitas acumuladas", "Próximo canje", "Beneficios por Yapitas", el estado de éxito del botón "Canjeado", los hitos logrados de "Tus descubrimientos" y "Tu recorrido", y el borde/acento de las tarjetas de beneficios (Hero, carrusel, lista).

**Nunca aparece:** headers, tab bar, chips de categoría, badges de descuento genéricos cuando no son de Yapitas. Esos usan la paleta neutra de Blue.

Al agregar un badge/color nuevo, la pregunta de control es: *¿esto es una interacción con Yapitas/Yapín, o es contenido/navegación de Blue?* Si es lo segundo, va en `bg-bg-subtle`/`text-text-secondary`, nunca en `yapin-*`.

## 14. Sprint 6 de Fase 2 — Pulido final para presentación (2026-07-10)

Auditoría completa de navegación, textos, estados, botones, overlays, placeholders y transiciones antes de la entrega. Se encontraron y corrigieron 3 detalles reales:

1. **"Papa Johns" estaba mal escrito en todo el proyecto** — el nombre real es "Papa John's" (con apóstrofe, confirmado desde el primer documento de contexto). Corregido en `lib/data.ts`, se propaga automáticamente a todas las pantallas.
2. **"Yapitas" en minúscula dentro de un badge** ("2x1 + 15 yapitas") — es un término de marca, debe ir siempre capitalizado como "Yapín". Corregido.
3. **Badge "Te faltan X" sin unidad** en "Beneficios por Yapitas" — ahora dice "Te faltan X Yapitas" para ser legible fuera de contexto.

Se revisó cada pantalla contra la pregunta *"¿parece una funcionalidad nativa de Blue?"* — todas pasan. Se detectó (pero no se modificó, por no ser un error sino una decisión ya aprobada) que "Tus descubrimientos" y "Tu recorrido" en Mi experiencia comparten dos condiciones idénticas (primer beneficio descubierto/reclamado) mostradas en dos formatos distintos; queda como observación para una futura simplificación si Isaac lo pide.

## 15. Estado actual / limitaciones conocidas

- Flujo end-to-end funcional y probado en navegador para los 5 beneficios: **Blu Home → Para ti → Beneficio/Detalle → Reclamar → Overlay de Yapín → Mi experiencia actualizada → Seguir descubriendo**, incluida la campana → Notificaciones, y la navegación completa Blu ↔ Yapín (ver sección 18).
- Build de producción verificado (`npm run build`, 10 rutas, sin errores) tras cada sprint.
- Sin backend, sin base de datos, sin autenticación real.
- **La ilustración oficial del personaje Yapín ya está integrada**: `public/yapin/yapin-personaje.png`, referenciada desde `YAPIN_PERSONAJE_URL` en `lib/data.ts` y usada en overlay, Mi experiencia y estado vacío de Notificaciones, a tamaño grande y sin marco (ver sección 18). `ImagePlaceholder` con `brand` usa `object-contain` para no recortar la ilustración.
- **Los 5 logos/banners de comercios ya son reales** (`public/comercios/`), no placeholders — ver sección 18. Sigue faltando arte real de las 4 imágenes de "Beneficios por Yapitas" y de la imagen promocional del detalle de beneficio (esos siguen detrás de `ImagePlaceholder` neutro o íconos genéricos, ver sección 8).
- La app Blu (`/blu`, `/blu/tarjeta`) es una réplica visual best-effort a partir de capturas de referencia — colores exactos no fueron sampleados pixel a pixel (sin acceso a los archivos originales), y el arte de la tarjeta Discover es una recreación en CSS, no la imagen real. Ver sección 18.
- No existe mecanismo real para canjear Yapitas por una recompensa de la lista "Beneficios por Yapitas" (solo se informa el costo y cuánto falta) — es intencional, no se debe agregar sin pedido explícito.

## 16. Pendientes / próximos pasos

- Sustituir los `ImagePlaceholder` restantes (recompensas, imagen promocional) por recursos reales cuando existan — solo hay que pasar la `src`.
- Conseguir el asset real de la tarjeta Discover UDLA (para reemplazar `TarjetaThumbnail.tsx`, hoy una recreación en CSS) y afinar colores exactos de la réplica de Blu si se comparan lado a lado con capturas reales.
- Definir si se debe implementar un mecanismo real de canje de Yapitas por recompensas (hoy solo informativo).
- Definir si Yapitas pasa de simulado (memoria) a real (Supabase) antes de Fase 3.
- Revisar rúbrica de Fase 2 (Anexo 2 del reglamento) contra el MVP actual.
- Considerar simplificar la superposición entre "Tus descubrimientos" y "Tu recorrido" en Mi experiencia (ver sección 14).

## 17. Sprint 3.5 — Identidad visual propia de Yapín (2026-07-10, posterior al cierre de Fase 2)

Cambio grande: Yapín pasó de usar teal (el acento de éxito ya documentado de Blue) a tener **su propia paleta cálida** (dorado/ámbar), para que se sienta como "un pequeño universo dentro de Blue" y no como "Blue con otra pantalla". Blue mantiene el 100% de su paleta original (beige/navy) en headers, tabs, botones de navegación y contenido de comercios.

**Qué se hizo:**
- Paleta nueva en `tailwind.config.ts` (ver sección 13) y componente `YapitasIndicator` (moneda + número) reutilizado en Home, carrusel, lista de Beneficios y detalle — cada tarjeta de beneficio ahora muestra cuántas Yapitas otorga, no solo el descuento.
- Tarjetas de beneficios (Hero, carrusel, lista) llevan borde/detalle cálido sutil, sin cambiar su contenido de Blue (logo, nombre, descripción).
- "Mi experiencia" ahora se siente visualmente distinta a las demás pantallas: balance protagonista (número grande en dorado, no gris), "Yapitas acumuladas" resaltada entre las 4 métricas, "Próximo canje" y "Beneficios por Yapitas disponibles" con fondo/borde cálido; cuando un beneficio por Yapitas no alcanza, el mensaje es neutro/amable ("Te faltan X Yapitas"), nunca rojo.
- **"Tu recorrido" se reconstruyó por completo**: pasó de ser una lista plana con check/círculo a una línea de tiempo conectada verticalmente (círculos + línea entre pasos), con el paso pendiente más próximo resaltado con un anillo dorado y la etiqueta "Tu próximo paso" — ya no se lee como un checklist de sistema.
- El overlay ahora celebra: glow cálido detrás de la moneda de Yapín, confetti muy sutil (puntos pequeños, una sola ráfaga corta, no repite), la moneda entra con un rebote suave (spring), y el contador de Yapitas cuenta hacia arriba desde el total anterior al nuevo en ~0.7s.
- Todas las animaciones son de una sola vez y cortas (<1s) — nada en loop, nada exagerado.

**Decisión documentada:** teal no se eliminó del proyecto (sigue siendo válido como color nativo de Blue si algún día se necesita un estado de éxito puramente bancario, no relacionado a Yapín), simplemente dejó de usarse — toda referencia visual a "Yapín" ahora es dorado/ámbar, nunca teal.

## 18. Réplica de Blu + navegación unificada + flujo completo del detalle (2026-07-10, posterior a todo lo anterior)

Isaac pidió tres cosas seguidas que juntas cambiaron la arquitectura de navegación del proyecto:

### a) Terminología: "Canjear" volvió a ser "Reclamar"
Un sprint pidió literalmente el botón **"Reclamar beneficio"** (y "Beneficio reclamado correctamente", "Reclamado" como estado final). Se revirtió el rename de Fase 1/Sprint 2 en todo el código: `canjearBeneficio` → `reclamarBeneficio`, `beneficiosCanjeados` → `beneficiosReclamados`, "Ya lo canjeaste hoy" → "Ya lo reclamaste hoy", en `lib/store.tsx` y todos sus consumidores. **"Canjear"/"canje" queda reservado exclusivamente para gastar Yapitas en una recompensa** (Próximo canje, Beneficios por Yapitas) — nunca para reclamar un beneficio de comercio. Esta es la distinción de vocabulario definitiva, no volver a mezclarlas.

También se agregaron al detalle de beneficio (`Beneficio` en `lib/data.ts`) los campos `incluye: string[]` (checklist "Qué incluye este beneficio") y `terminosYCondiciones: string`, con contenido distinto para cada uno de los 5 comercios. Y al overlay, la línea "Ya forma parte de tu experiencia Discover".

### b) Réplica pixel-perfect de Blu real: `/blu` y `/blu/tarjeta`
A partir de dos capturas de pantalla reales que Isaac adjuntó (Home y detalle de tarjeta de la app Blu), se construyeron dos pantallas nuevas **completamente independientes de Yapín**:
- `app/blu/page.tsx` — Home de Blu ("Tus productos", tarjeta con balance $0.00, "Atajos principales", banner "Más opciones, más productos para ti").
- `app/blu/tarjeta/page.tsx` — detalle de tarjeta (info cards de próximo estado de cuenta / deuda total, "Todo sobre tu tarjeta", "Mis atajos", "Tus últimos movimientos" con segmented control y lista agrupada por fecha).
- Componentes reutilizables nuevos en `components/blu/`: `Header` (variantes `home`/`back`), `BottomNavigation`, `ProductCard`, `InfoCard`, `ShortcutButton`, `MovementItem`, `SegmentedControl`, `TarjetaThumbnail`.
- Paleta 100% independiente (`blu-*` en `tailwind.config.ts`: `blu-bg`, `blu-navy`, `blu-link`, `blu-gray`, `blu-segment`, etc.) — nunca se tocaron ni reutilizaron los tokens de Yapín.
- **`TarjetaThumbnail` es una recreación en CSS del arte de la tarjeta Discover UDLA** (franja negra "DISCOVER" + degradado rojo "udla") — no existe el asset real, hay que reemplazarlo en cuanto Isaac lo consiga.
- Ambas pantallas están envueltas en `PhoneShell` (el mismo marco de celular que usa todo Yapín) — Isaac corrigió explícitamente esto porque las había construido como páginas de viewport completo, rompiendo la convención visual del resto del prototipo. **Regla:** cualquier pantalla nueva, sea de Blu o de Yapín, siempre va envuelta en `PhoneShell`.

### c) Navegación unificada — una sola barra, un solo circuito
Isaac aclaró un malentendido: pensaba que `/blu` y `/blu/tarjeta` eran "otro localhost" porque no estaban conectadas por navegación real dentro del mismo marco de celular. Se resolvió así:
- `app/page.tsx` (la raíz `/`) ahora redirige a **`/blu`**, no a `/home`. Blu es el punto de entrada real de la app; Yapín se llega navegando.
- **`components/blu/BottomNavigation` es ahora la única barra de navegación de todo el proyecto** — 4 botones: Inicio (🏠 → `/blu`), Pagos (inerte), Para ti (⭐ → `/home`), Beneficios (🎁 → `/beneficios`). Mismo diseño (píldora navy para el activo) en **todas** las pantallas que llevan barra: Blu Home, Para ti, Beneficios, Mi experiencia.
- `components/TabBar.tsx` (la barra propia que tenía Yapín, con paleta beige/dorada) **fue eliminado por completo** — ya no existe, no reintroducirlo.
- Tocar el `ProductCard` en Blu Home navega a `/blu/tarjeta`; el botón atrás regresa a Blu Home. El circuito completo (`/blu` ↔ `/blu/tarjeta` ↔ `/home` ↔ `/beneficios` ↔ `/blu`) se prueba y confirma después de cada cambio de navegación.

**Por qué importa para futuras sesiones:** si se agrega una pantalla nueva (de Blu o de Yapín) que necesite navegación inferior, debe usar `BottomNavigation` de `components/blu/` — no crear una barra nueva ni reutilizar patrones viejos de `TabBar`.

---

*Generado a partir del historial de conversación de Isaac con Claude sobre el rediseño de Yapín (eliminación de gamificación + Fase 1 y Fase 2 completas + réplica de Blu y navegación unificada), actualizado 2026-07-10.*
