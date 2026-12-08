# arc.

**Cada petición, al modelo justo.**

arc. propone una capa de enrutamiento entre una aplicación y varios modelos de IA. La idea es elegir un modelo para cada tarea según criterios como la capacidad, la latencia o el coste, desde una sola interfaz.

Este repositorio contiene el sitio web de arc., construido con Next.js y TypeScript. Incluye documentación en MDX, un catálogo de modelos y un playground que permite explorar cómo podrían cambiar las decisiones de enrutamiento según la tarea. Los resultados del playground se simulan en el navegador. La ejecución de modelos y la API de enrutamiento están en diseño.

## Demo de extracción con Grok

Abre el [playground de arc.](https://arcrouter.vercel.app/playground) y elige un pedido ficticio en español. La demo muestra por qué la política de ejemplo lo dirige a Grok y valida la salida JSON, con producto, cantidad final y fecha de entrega.

Para activar la demo en Vercel, configura `XAI_API_KEY` como variable sensible de producción y `XAI_MODEL` con un modelo de Grok compatible con salidas estructuradas. Publica un nuevo despliegue. La compilación consulta Grok para los tres pedidos ficticios y publica únicamente las salidas validadas y el nombre del modelo. Abrir la página o cambiar de ejemplo no consume cuota.

`npm run test:grok` ejercita el adaptador de la API Responses con respuestas simuladas y comprueba el rechazo de una salida inválida. El adaptador solo se ejecuta en Node.js. Con acceso autorizado a la API, define `XAI_API_KEY` y `XAI_MODEL` en el entorno local y ejecuta `npm run test:grok -- --live fecha` para enviar un único pedido ficticio y comparar la salida real con la esperada. La prueba en vivo consume cuota de la cuenta.

## Arranque local

Requiere Node.js 24 o posterior.

```bash
npm ci
npm run dev
```

Abre [la web local](http://localhost:3000). Pulsa **G** para superponer la retícula en desarrollo. En `/brand` la retícula también está disponible en la compilación de producción.

```bash
npm run typecheck
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1 --port 4173
```

## Estructura

| Carpeta                    | Contenido                                                                         |
| -------------------------- | --------------------------------------------------------------------------------- |
| `app/`                     | App Router, metadatos, rutas de formularios e imágenes sociales.                  |
| `components/layout/`       | Navegación, temas, diálogos, búsqueda, migas y esquemas de página.                |
| `components/ui/`           | Retícula, tipografía, controles, formularios y componentes compartidos.           |
| `components/brand/`        | Logotipo en contornos e iconos.                                                   |
| `components/product/`      | Catálogo, diagramas, bloques de código, calculadora y simulación.                 |
| `content/`                 | Documentación y entradas del blog en MDX, con frontmatter validado.               |
| `data/`                    | Inventario, catálogo, planes, ejemplos, enlaces relacionados e índices generados. |
| `styles/`, `public/brand/` | Tokens CSS, variantes SVG, iconos y kit descargable.                              |
| `scripts/`                 | Generación de contenido y marca, comprobaciones y auditorías locales.             |

## Marcadores y marca

Abre [Marcadores pendientes](http://localhost:3000/interno/pendientes) en modo desarrollo. La tabla muestra el archivo y la línea de cada aparición. Edita el dato original y usa texto normal al confirmar su valor. `npm run content:build` actualiza el índice, el inventario de marcadores y los mapas de importación de MDX. Los scripts de arranque y build también lo ejecutan.

Completa la titularidad, los datos de contacto y registro, los proveedores de tratamiento, los plazos, los precios, las fechas, los nombres y los límites de la API. Configura `NEXT_PUBLIC_SITE_URL` con el origen canónico confirmado. Los textos legales son borradores y requieren revisión profesional antes de publicar.

Usa `npm run brand:build` si cambian fuentes, tokens, símbolo o iconos. Descarga los originales y el ZIP desde `/brand`.

## Formularios

Sin las variables de Supabase, el endpoint devuelve un resultado de prueba e imprime el tipo de evento. No escribe el correo ni el mensaje en disco. Si configuras `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` en `.env.local`, aplica `supabase/schema.sql` en tu entorno autorizado. La clave de servicio se utiliza solo en el servidor. El alta repetida en la lista de espera devuelve éxito.

## Comprobaciones

En Vercel, habilita Web Analytics en el proyecto y configura `NEXT_PUBLIC_ARC_ANALYTICS=1` para producción. El sitio carga el script después de aceptar la medición en el aviso de cookies y deja de enviar visitas al retirar el permiso.

Para comprobar la edición de Sites, ejecuta `npm run build:sites` y `npm run test:sites`. La exportación usa `out/` y deja fuera las rutas privadas de desarrollo y los formularios que requieren servidor.

Con la compilación de producción servida en el puerto 4173, ejecuta:

```bash
npm run test:links
npm run test:forms
npm run test:browser
npm run test:lighthouse
```

`test:browser` comprueba plantillas con Playwright y axe, temas, cinco anchos y flujos interactivos. `test:lighthouse` ejecuta la auditoría móvil en inicio, producto, docs y modelos. Indica `CHROME_PATH` si Chromium no está en una ruta habitual. Los informes locales y capturas se escriben en `.qa/`.

```bash
npm run test:contrast
npm run transitions:review
```

Consulta las decisiones en [DECISIONS.md](DECISIONS.md) y el plan de fases en [PLAN.md](PLAN.md).
