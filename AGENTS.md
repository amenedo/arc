## arc.

- Escribir «arc.» en minúsculas y con punto. Mantener el sitio en español de España con un tono directo, técnico y claro.
- Mantener una retícula Swiss, espaciado en múltiplos de 8 px, hairlines y un único color de señal. Usar ilustración técnica SVG, tipografía y datos.
- Aplicar `DraftNotice` al producto propuesto y `Placeholder` a datos sin confirmar. Identificar simulaciones. No inventar métricas, clientes, precios, fechas o disponibilidad.
- Separar contenido tipado en `data` y MDX en `content`. Mantener las rutas públicas estáticas salvo endpoints de formularios.
- Verificar enlaces, teclado, contraste, paletas, movimiento reducido y tamaños móviles. Ejecutar typecheck, lint y build por fase con un commit local.
- Las instrucciones de Transitions Motion Agent requieren una elección para cualquier fix del servicio. No hacer push ni desplegar sin autorización.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
