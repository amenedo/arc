# arc. · Software

## Auditoría

- Next.js 16.5.1 con App Router, React, TypeScript estricto y Tailwind 4. El repositorio carece de commits. El índice contiene la base inicial, incluidos los recursos gratuitos de transitions.dev.
- La base consta de portada, Arc 1, dos páginas legales, metadatos y una lista de espera con Supabase opcional. Se conservan Next, Tailwind, Zod, Supabase y las recetas locales. Se sustituyen la navegación, los estilos, las secciones y los textos que no se ajustan al alcance.
- La compilación inicial usa fuentes remotas. Se alojarán localmente. La analítica que hoy se carga sin consentimiento se retirará de la vista previa.
- La base pasó typecheck, lint y build de producción antes de la reconstrucción.

## Fases

0. Registrar auditoría, decisiones y reglas de trabajo. Verificar la base y guardar el primer commit.
1. Construir tokens, fuentes, temas, retícula, movimiento base, compilación MDX y herramientas de calidad.
2. Construir logotipo, símbolos, iconos, archivos descargables y manual en `/brand`; conservar los alias `/marca` y `/branding`.
3. Implementar biblioteca UI, navegación, búsqueda, pie, consentimiento, vistas del sistema y `/interno/componentes`.
4. Tipar inventario, catálogo, escenarios, planes y contenido editorial. Generar búsquedas, marcadores de `/interno/pendientes` y relaciones.
5. Construir `/`, `/producto`, `/como-funciona`, `/modelos` y sus proveedores, `/precios`, `/por-que-arc` con alias `/comparar`, `/casos-de-uso` y sus fichas, y `/seguridad`.
6. Construir `/playground` y `/docs`, con empezar, inicio rápido, autenticación, enrutamiento, chat completions, modelos, errores, SDK, límites, glosario y preguntas frecuentes.
7. Completar `/arc-1`, `/blog` con tres entradas y RSS, `/changelog`, `/empresa`, `/contacto`, `/estado`, `/mapa-del-sitio`, los endpoints y el esquema SQL.
8. Revisar privacidad, términos, cookies y aviso legal. Generar sitemap, robots, datos estructurados y tarjetas sociales.
9. Aplicar las recetas gratuitas de movimiento a los controles y verificar el ajuste de movimiento reducido.
10. Probar rutas, enlaces, formularios, contraste, axe y Lighthouse. Revisar ambas paletas en cinco anchos y documentar el entorno local.

## Riesgos

- Mantener visibles los datos por confirmar y distinguir todos los ejemplos del servicio futuro.
- Conservar la compilación estática y controlar el JavaScript de las interacciones.
- Evitar que los menús, tablas y temas rompan la lectura móvil o por teclado.
- Usar formularios locales sin registrar contenido personal en el stub. Configurar Supabase solo si existen sus dos variables.
- Verificar almacenamiento y textos legales antes de publicar. No hay publicación en este encargo.

Cada fase concluye con typecheck, lint, build y commit local. No se hace push ni despliegue.
