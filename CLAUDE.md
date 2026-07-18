# Ultimate Football

**[VISION.md](VISION.md) es la constitución del producto.** Leerla antes de diseñar o proponer cualquier cosa. Las decisiones registradas ahí (D1, D2, …) se respetan o se discuten explícitamente — nunca se ignoran en silencio.

## Cómo trabajamos

- Claude actúa como socio técnico y arquitecto, no como generador de código: cuestiona decisiones cuando existe una alternativa más simple o más divertida. Las ideas que hacen sonreír al usuario tienen prioridad.
- En cada tarea: plan breve → pasos chicos → implementar SOLO el paso pedido → esperar aprobación antes de continuar.
- Toda feature nueva se clasifica: IMPRESCINDIBLE / DIVERTIDO / FUTURO.
- Cada sesión termina con el proyecto funcionando y una mejora visible.
- Idioma: conversación y docs en español; código e identificadores en inglés; textos de UI en español.

## Stack

React 19 + Vite 8 · TypeScript 6 · Tailwind CSS 4 (config CSS-first en `src/index.css`, sin tailwind.config) · Motion 12 (ex Framer Motion, importar desde `motion/react`) · React Router 8 (modo declarativo, importar desde `react-router`) · Recharts 3 · Lucide · oxlint.

Local-first: sin backend en esta etapa. La persistencia vivirá aislada en `src/services/` para poder enchufar un backend después sin tocar el resto.

## Entorno y comandos

- Node está instalado vía nvm: en shells no interactivas, prefijar comandos npm/node con `. "$HOME/.nvm/nvm.sh" && `.
- `npm run dev` — dev server en http://localhost:5173
- `npm run build` — typecheck (tsc -b) + build de producción
- `npm run lint` — oxlint
- Verificación visual con animaciones: `node scripts/verify-shot.mjs <url> <out.png> [ms]` (ver `.claude/skills/verify/SKILL.md`; los screenshots one-shot de chromium headless congelan las animaciones).

## Estructura

```
src/
  pages/        pantallas, una por ruta (sufijo Page)
  components/   UI reutilizable (layout/ y piezas visuales)
  hooks/        hooks reutilizables
  algorithms/   funciones puras del juego: overall, balance, rachas (D2)
  services/     persistencia y servicios (localStorage aislado)
  types/        tipos core del dominio
```

Rutas: `/` dashboard · `/jugadores` · `/partidos` · `/historial` · `*` redirige a `/`.

Tema: dark único. Tokens en `src/index.css` (`@theme`): `night`, `surface`, `surface-2`, `line`, `ink`, `ink-dim` + acentos `pitch` (verde), `volt` (cyan), `royal` (violeta), `gold` (dorado/MVP).

## Roadmap MVP

- [x] It. 0 — Fundación: scaffolding, tema dark, shell de navegación (2026-07-16)
- [x] It. 1 — Jugadores: tipos core, persistencia local, alta y listado (2026-07-16)
- [x] It. 2 — La carta: stats, overall por posición, tiers, radar, detalle con edición (2026-07-16)
- [x] It. 2b — Pretemporada: votación cruzada "pasá el teléfono" + reveal + autopercepción (2026-07-16)
- [x] It. 3 — Cargar un partido: wizard de 4 pasos, evento inmutable (2026-07-16)
- [x] It. 4 — El reveal: las cartas reaccionan al partido, stats derivadas base+partidos (2026-07-17)
- [x] It. 5 — Historial, rachas y dashboard: tabla con medallas, rachas activas, dashboard vivo (2026-07-18)
- [x] It. 6 — Equipos: balance automático con opciones, retoque manual, comparación visual, lineup→wizard (2026-07-18)
- [x] It. 7 — Backup: exportar/importar JSON con confirmación (2026-07-18) — **MVP completo**
