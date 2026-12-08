# Decisiones

- Adoptar los contornos de los SVG recibidos y el azul #2450E6. Mantener el blanco sobre fondos oscuros y los colores neutros del manual.
- Conservar «Cada petición, al modelo justo.» como eslogan editorial en español y adjuntar los originales al kit.
- Concentrar el estado del servicio en el aviso legal. Identificar con sus nombres las simulaciones y las cifras de ejemplo.
- Exportar una edición estática para Sites con el RSS como canal de seguimiento. Los formularios se conservan en el entorno local con servidor.

- Conservar Next.js y el App Router para mantener la base TypeScript y generar páginas estáticas con endpoints independientes.
- Usar azul marino #23469B en tema claro y azul #8DAAFA en tema oscuro para conservar un único acento legible en ambos temas.
- Usar texto blanco sobre el botón azul marino y tinta #0A0A0A sobre el azul de la variante oscura para conservar contraste AA.
- Usar una única familia Inter Tight para títulos e interfaz y Geist Mono para datos, para limitar fuentes sin perder jerarquía.
- Usar diagramas técnicos SVG y composiciones tipográficas, según la dirección gráfica del brief.
- Omitir la introducción de sesión para que el contenido y la navegación estén disponibles al cargar.
- Usar un dominio reservado mientras falta la URL pública.
- Registrar solo el tipo de evento en el stub local para evitar que los datos personales queden en la consola.
- Mantener la analítica desactivada en la vista previa porque no hay un proveedor confirmado.
- Alojar Inter Tight y Geist Mono desde Fontsource para que compilación y navegación usen fuentes locales.
- Usar @next/mdx, @mdx-js/loader, @mdx-js/react y @types/mdx para compilar contenido local; rehype-slug aporta anclas y rehype-highlight resalta código en build.
- Usar highlight.js en servidor para resaltar los ejemplos generados de curl, JavaScript, Python y JSON sin cargar el resaltador en cliente.
- Desactivar Cache Components y Partial Prefetching para usar prerenderizado estático explícito en las secciones sin datos por petición.
- Usar Prettier para formato, opentype.js y sus tipos para contornos, fflate para el kit ZIP y sharp para iconos de aplicación.
- Mantener ESLint en la versión 9 para respetar los rangos de compatibilidad de los plugins de eslint-config-next.
- Usar Playwright Core con Chrome local, axe para accesibilidad, Lighthouse para auditoría y Cheerio para comprobar el HTML generado.
- Declarar chrome-launcher como dependencia de desarrollo para ejecutar Lighthouse móvil con el Chrome instalado y un perfil aislado.
- Validar los modelos con Zod durante la generación de contenido para que los filtros carguen solo los datos en el navegador.
- Firmar los commits del encargo como Codex (codex@arc.example) mediante configuración por comando porque Git no tiene identidad configurada.
