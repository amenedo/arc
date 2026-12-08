import { cookiePreferenceKey } from "../lib/cookie-preferences";
import { site } from "./site";

export const privacyChapters = [
  [
    "Datos que tratamos",
    "Esta edición publicada no recoge correos en una lista de espera. Los formularios pertenecen al entorno local con servidor. El navegador conserva el tema y la preferencia de cookies. El alojamiento puede necesitar registros técnicos de conexión y errores.",
  ],
  [
    "Finalidades y bases jurídicas",
    site.analyticsEnabled
      ? "Si das tu consentimiento, Vercel Web Analytics mide las visitas para entender qué páginas se utilizan. La medición excluye los parámetros de las URL y el contenido de formularios y del simulador."
      : "Gestionar consultas puede apoyarse en el artículo 6.1.b del RGPD si se trata de medidas precontractuales pedidas por la persona. Las comunicaciones de la lista de espera se basan en su consentimiento.",
  ],
  [
    "Conservación",
    "Los contactos se conservarían mientras se gestione su solicitud y durante el plazo que corresponda a posibles responsabilidades. El correo de la lista se conservaría hasta la retirada del consentimiento o hasta que se cumpla la finalidad. La vista previa local sin Supabase no guarda formularios y solo registra el tipo de evento.",
  ],
  [
    "Destinatarios y encargados",
    site.analyticsEnabled
      ? "Vercel aloja esta edición y presta el servicio de analítica opcional."
      : "El proveedor de alojamiento sirve las páginas y los recursos del sitio.",
  ],
  [
    "Transferencias internacionales",
    "Si el proveedor o sus subencargados tratan datos fuera del Espacio Económico Europeo, se informará del destino y de la garantía aplicable, como una decisión de adecuación o cláusulas contractuales tipo cuando proceda.",
  ],
  [
    "Tus derechos",
    "Puedes solicitar acceso, rectificación, supresión, limitación, oposición y portabilidad cuando procedan. Puedes retirar el consentimiento en cualquier momento. Escribe al contacto indicado y explica qué derecho quieres ejercer. Si hay dudas razonables sobre la identidad, se podrá pedir la información necesaria para verificarla.",
  ],
  [
    "Datos de menores",
    "Cuando la base del tratamiento sea el consentimiento, para menores de 14 años se requiere el de quien ejerza la patria potestad o tutela, de acuerdo con la legislación española. Los formularios no requieren fecha de nacimiento ni información de menores.",
  ],
  [
    "Decisiones automatizadas",
    "El simulador aplica reglas locales a textos de ejemplo. Los formularios no toman decisiones que generen efectos jurídicos o efectos de importancia similar para la persona que los envía.",
  ],
] as const;

export const termsChapters = [
  [
    "Ámbito del sitio",
    "El sitio ofrece materiales de consulta y un simulador de enrutamiento. El alcance del servicio se explica en el aviso legal.",
  ],
  [
    "Uso de las demostraciones",
    "Utiliza datos ficticios o material que tengas permiso para usar. Evita pegar credenciales, información personal o documentos confidenciales. El playground estima un recorrido en el navegador; sus resultados son ilustrativos.",
  ],
  [
    "Formularios",
    "Envía una dirección a la que tengas acceso. La lista de espera sirve para recibir novedades sobre el proyecto. El envío del formulario no reserva capacidad, fija un precio ni compromete una fecha.",
  ],
  [
    "Materiales y marca",
    "Los recursos gráficos descargables se facilitan para identificar el proyecto. Su uso debe respetar el manual de marca y no sugerir patrocinio, asociación o autorización. Los derechos y condiciones de concesión quedan por definir.",
  ],
  [
    "Cambios y disponibilidad",
    "El diseño, las rutas de ejemplo y los materiales pueden cambiar durante el desarrollo. Conserva una copia de otros materiales si dependes de ellos y revisa las condiciones aplicables antes de una eventual contratación.",
  ],
  [
    "Responsabilidad y ley aplicable",
    "El titular responderá conforme a la normativa aplicable y a los derechos irrenunciables de consumidores y usuarios cuando correspondan. Las controversias se resolverán ante los órganos competentes según esa normativa.",
  ],
] as const;

export const cookiesTable = [
  [
    "arc.tema",
    "Almacenamiento local técnico",
    "Recuerda el tema escogido",
    "Hasta que lo cambies o borres el almacenamiento",
  ],
  [
    cookiePreferenceKey,
    "Almacenamiento local técnico",
    "Recuerda la preferencia de cookies",
    "Hasta que la cambies o borres el almacenamiento",
  ],
];

export const legalSources = [
  ["Texto del RGPD", "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807"],
  ["Ley de protección de datos española", "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"],
  [
    "Ley de servicios de la sociedad de la información",
    "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758",
  ],
  ["Guía de cookies de la AEPD", "https://www.aepd.es/guias/guia-cookies.pdf"],
] as const;
