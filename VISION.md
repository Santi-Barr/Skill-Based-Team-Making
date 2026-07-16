# Ultimate Football — VISIÓN

> **Este documento es la constitución del producto.** Toda decisión de producto, diseño o arquitectura se valida contra lo que dice acá. Si una propuesta lo contradice, o se descarta la propuesta o se actualiza este documento — nunca las dos cosas a medias.

## Qué es (y qué NO es)

**NO es** una app para organizar partidos. Eso ya lo resuelven WhatsApp, Telegram y decenas de apps.

**ES** una plataforma donde un grupo estable de amigos construye una historia deportiva compartida durante años. Cada partido importa. Cada perfil representa quién sos dentro del grupo. Cada temporada deja recuerdos. Cada mejora en la carta se siente como un logro. Cada estadística genera conversación.

## La pregunta que gobierna todo

> **¿Esto hace que el usuario tenga ganas de volver a abrir la app después del próximo partido?**

Si la respuesta es no, no merece prioridad.

## El core loop emocional

**Jugar → cargar el partido → descubrir cómo cambió tu carta → comentarlo con el grupo → querer volver a jugar.**

El producto entero existe para alimentar este ciclo. Dos consecuencias de diseño salen directo de acá:

1. **El reveal es el momento sagrado.** El cambio de la carta después de un partido nunca aparece como un número actualizado en silencio: se escenifica (antes → después, animación, glow). Es nuestro equivalente a abrir un sobre en Ultimate Team.
2. **La carga del partido es el riesgo #1 del producto.** Si cargar un partido es tedioso, el loop muere en el segundo paso y la app se abandona. Cargar un partido completo tiene que llevar menos de 90 segundos y sentirse como un ritual, no como un formulario.

## La emoción objetivo

Que al terminar el partido alguien diga: **"Esperá que quiero ver cómo quedó mi carta."**

No entran a ver el resultado. Entran a verse a sí mismos.

## Público

Grupos de amigos que juegan fútbol amateur semanalmente (5, 7, 8 u 11). El nivel no importa. Lo que importa es que juega casi siempre el mismo grupo: la historia se construye entre las mismas personas.

## Inspiración

FC Ultimate Team · NBA 2K · Pokémon · Letterboxd · Steam · Duolingo · Chess.com · Clash Royale.

No se copian: se entiende por qué enganchan. Todas generan **identidad, progreso y recuerdos**.

## Principios de producto

1. Construimos una experiencia, no software. Las features existen solo para potenciarla.
2. La diversión gana a la complejidad. Una idea extremadamente divertida vale más que diez funciones técnicas.
3. Pensar como diseñador de videojuegos, no como programador de CRUDs: progresión, recompensas, feedback, identidad, colección, logros, anticipación, sorpresa, historia.
4. **Toda feature nueva se clasifica antes de discutirla:**
   - **IMPRESCINDIBLE** — hace que el producto funcione.
   - **DIVERTIDO** — hace que la gente quiera volver.
   - **FUTURO** — gran idea que todavía no paga su costo.

   A igual costo, DIVERTIDO le gana a lo técnico.

## Principios de UX

- La app parece un videojuego, nunca un panel administrativo.
- Dark mode. Gradientes. Glow. Microinteracciones. Mucho espacio. Buenas transiciones.
- Cada clic debe sentirse satisfactorio.
- Prohibido: tablas infinitas, formularios eternos, pantallas llenas de texto, diseño empresarial.

## Principios de desarrollo

- Iteraciones chicas. Cada sesión deja una mejora visible y el proyecto funcionando.
- Una tarea de más de ~3 horas está mal dividida.
- La solución más simple gana. Sin dependencias innecesarias. Sin sobreingeniería.

## Stack

React + Vite · TypeScript · Tailwind CSS · Framer Motion · React Router · Recharts · Lucide Icons.

Todo corre local en esta etapa. La arquitectura queda preparada para incorporar backend después.

## Arquitectura

- Componentes chicos, funciones puras, hooks reutilizables.
- Separación estricta: **UI / lógica / algoritmos / persistencia / tipos / servicios**.
- Nada de archivos gigantes. Nada de lógica duplicada.

### Registro de decisiones

- **D1 (2026-07-16) — Los partidos son la fuente de verdad, y son inmutables.** Cartas, overall, radar, rachas, historial y futuros logros se **derivan** de los partidos con funciones puras; nunca se editan a mano. Por qué: permite mostrar el antes/después de cada carta (el reveal), recalcular todo cuando mejore el algoritmo, y habilita temporadas, Team of the Week y logros retroactivos sin migrar datos.
- **D2 (2026-07-16) — Los algoritmos viven aislados y versionados.** Todo cálculo (overall, balance de equipos, rachas) es una función pura en su propio módulo, sin tocar UI ni persistencia. Por qué: son el corazón del juego y van a cambiar muchas veces; tienen que poder testearse y reemplazarse sin romper nada.
- **D3 (2026-07-16) — El MVP es single-device.** Una persona del grupo (el admin) opera la app y carga los datos; el resto consume la historia desde ese dispositivo o por capturas compartidas. Sin auth, sin sync, sin backend en el MVP. Por qué: acorta el camino al primer uso real con el grupo, que es el criterio de éxito. Consecuencia: exportar/importar los datos (backup JSON) es IMPRESCINDIBLE antes del primer uso real — la historia del grupo no puede vivir a merced de un "borrar datos de navegación".

## Criterio de éxito del MVP

El MVP está terminado cuando el grupo real pueda usarlo alrededor de un partido de verdad: cargar el resultado esa misma noche, mostrar las cartas actualizadas en el grupo, y que eso genere conversación. Del uso real — no de nuestras hipótesis — salen las prioridades siguientes.

## Core del MVP

1. **Jugadores** — perfil, carta dinámica, radar, overall, posición, historial.
2. **Equipos** — balance automático, draft manual, comparación visual.
3. **Partido** — resultado, goles, asistencias, MVP.
4. **Historial** — timeline, estadísticas, rachas.
5. **Dashboard** — lo mínimo indispensable, visualmente atractivo.

## El futuro (diseñar para esto, NO implementarlo)

Temporadas · Logros · Insignias · Hall of Fame · Cartas especiales · Team of the Week · Noticias automáticas · Highlights · Compartir imágenes · App móvil · Backend · Sistema online · Ligas públicas.
