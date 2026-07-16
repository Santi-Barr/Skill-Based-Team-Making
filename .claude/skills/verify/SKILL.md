---
name: verify
description: Cómo compilar, levantar y verificar Ultimate Football observando la app real
---

# Verificar Ultimate Football

## Entorno

- Node vive en nvm y el PATH no persiste entre comandos: prefijar TODO comando
  npm/node con `. "$HOME/.nvm/nvm.sh" && `.

## Levantar

- `npm run dev` en background → http://localhost:5173. Esperar a que acepte:
  `curl -s --retry 30 --retry-connrefused --retry-delay 1 http://localhost:5173/`
- Build de producción: `npm run build`; `npm run preview` sirve `dist/` en :4173.

## Capturar evidencia (trampa conocida)

- NO usar `chromium --headless --screenshot` / `--dump-dom` directo: en modo
  one-shot el headless no produce frames, así que las animaciones de motion
  quedan congeladas en su estado inicial (`opacity: 0`) y la captura miente.
- Usar el script del repo (puppeteer-core + Chromium del sistema en
  `/usr/bin/chromium`), que produce frames reales y sale con código 2 si hubo
  errores de consola o de página:

  ```bash
  node scripts/verify-shot.mjs <url> <salida.png> [espera-ms]
  ```

- El `--dump-dom` directo sí sirve para verificar presencia de contenido en el
  DOM (existe aunque esté en opacity 0), nunca para estado visual.

## Qué manejar

- Rutas: `/` (dashboard) · `/jugadores` · `/partidos` · `/historial`; cualquier
  otra redirige a `/`.
- Sondas útiles: deep-link directo a una ruta (fallback SPA del dev server),
  ruta inexistente (debe redirigir, nunca página en blanco), y revisar siempre
  los errores de consola que reporta verify-shot.
