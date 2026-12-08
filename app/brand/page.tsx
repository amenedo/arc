import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { TableOfContents } from "@/components/layout/table-of-contents";
import { RelatedLinks } from "@/components/layout/page-shell";
import { getPage, inventory } from "@/data/inventory";
import { relatedFor } from "@/data/relations";
import { pageMetadata } from "@/lib/page-meta";
import { Icon } from "@/components/brand/icon";
import { Logo } from "@/components/brand/logo";
import { GridOverlay } from "@/components/layout/grid-overlay";
import {
  accent,
  brandDownloads,
  brandMisuses,
  brandSections,
  logoVariants,
  voice,
} from "@/data/brand";
import { icons, type IconName } from "@/data/brand-icons";
import { contrastPairs, hexHsl, hexRgb, ratio } from "@/lib/contrast";
import "./brand.css";

export const metadata = pageMetadata({
  ...getPage("/brand"),
  title: "Manual de marca",
  description: "Identidad visual, logotipos, retícula, tipografía y recursos descargables de arc.",
});

const palette = [
  ["Papel · claro", "--paper", "#ffffff"],
  ["Superficie · claro", "--paper-2", "#f4f4f2"],
  ["Tinta de marca", "--ink", "#111111"],
  ["Papel · oscuro", "--paper", "#0a0a0a"],
  ["Superficie · oscuro", "--paper-2", "#141414"],
  ["Tinta · oscuro", "--ink", "#f5f5f3"],
  ["Azul de marca", "--signal", accent.light],
  ["Señal · oscuro", "--signal", "#8daafa"],
  ["Texto sobre señal · claro", "--on-signal", "#ffffff"],
] as const;
const samples = [
  ["caption", "Etiqueta / 12"],
  ["small", "Nota / 14"],
  ["body", "Texto / 16–18"],
  ["lede", "Entradilla / 20–24"],
  ["h3", "Subtítulo / 24–32"],
  ["h2", "Sección / 32–57"],
  ["h1", "Título / 42–101"],
  ["display", "Portada / 48–134"],
] as const;

export default function BrandPage() {
  const chapters = [
    <>
      <p className="brand-lead">Una ruta para cada petición.</p>
      <p>
        arc. es el nombre de un enrutador de modelos de IA. Escríbelo en minúsculas y conserva el
        punto, incluso al comienzo de una frase. La voz explica decisiones que se pueden comprobar.
      </p>
      <div className="brand-scroll" tabIndex={0} role="region" aria-label="Ejemplos de tono de voz">
        <table>
          <thead>
            <tr>
              {["Principio", "Así sí", "Así no"].map((item) => (
                <th key={item} scope="col">
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {voice.map(([name, yes, no]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{yes}</td>
                <td>{no}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>,
    <>
      <div className="brand-logo-stage">
        <Logo size="fluid" />
      </div>
      <div className="brand-two">
        <figure>
          <Logo variant="symbol" size={224} />
        </figure>
        <div>
          <h3>Construcción</h3>
          <p>
            Un círculo y tres módulos forman el símbolo. El círculo representa la entrada y los
            módulos, los distintos modelos a los que puede dirigir una petición.
          </p>
          <p>
            Usa la versión azul o negra sobre fondos claros y la blanca sobre fondos oscuros. Deja
            un margen libre alrededor para que el símbolo se lea con claridad.
          </p>
        </div>
      </div>
      <div className="brand-variants">
        {logoVariants.map(([id, name]) => (
          <a
            key={id}
            href={`/brand/arc-${id}.svg`}
            download
            className={id === "inverse" || id === "mono-white" ? "brand-inverse" : ""}
          >
            {/* El SVG externo es el propio archivo descargable. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/brand/arc-${id}.svg`} alt="" loading="lazy" decoding="async" />
            <span>
              {name}
              <Icon name="download" size={16} />
            </span>
          </a>
        ))}
      </div>
      <h3>Usos incorrectos</h3>
      <div className="brand-misuses">
        {brandMisuses.map((item, index) => (
          <figure key={item} className={`misuse misuse-${index}`}>
            <Logo size={86} decorative />
            <figcaption>{item}</figcaption>
          </figure>
        ))}
      </div>
    </>,
    <>
      <p>
        Usa aproximadamente un 90 % de neutros y un 10 % de azul. Reserva la señal para la marca,
        los gráficos y las acciones principales. Para enlaces pequeños, usa la variante de tinta del
        tema.
      </p>
      <div className="brand-palette">
        {palette.map(([label, token, hex], index) => (
          <div key={label} className={`swatch swatch-${index}`}>
            <i aria-hidden="true" />
            <strong>{label}</strong>
            <code>
              {token}
              <br />
              {hex.toUpperCase()}
              <br />
              RGB {hexRgb(hex).join(" ")}
              <br />
              HSL {hexHsl(hex)}
            </code>
          </div>
        ))}
      </div>
      <div className="brand-scroll" tabIndex={0} role="region" aria-label="Contraste WCAG">
        <table>
          <thead>
            <tr>
              <th scope="col">Combinación</th>
              <th scope="col">Ratio</th>
              <th scope="col">Mínimo</th>
            </tr>
          </thead>
          <tbody>
            {contrastPairs.map(({ use, first, second, minimum }) => (
              <tr key={use}>
                <th scope="row">{use}</th>
                <td>{ratio(first, second).toFixed(2).replace(".", ",")}:1</td>
                <td>{minimum.toString().replace(".", ",")}:1</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>,
    <>
      <p>
        Inter Tight en pesos 400 y 500. Reserva 600 para etiquetas. Geist Mono acompaña cifras,
        código y nombres de tokens. Alinea a la izquierda y conserva entre 60 y 72 caracteres por
        línea en lectura larga.
      </p>
      <div className="type-specimen">
        {samples.map(([style, label]) => (
          <div key={style} className={`specimen-${style}`}>
            <span>{label}</span>Elegir la ruta
          </div>
        ))}
      </div>
    </>,
    <>
      <p>
        12 columnas en escritorio, 8 en tablet y 4 en móvil. Unidad de 8 px, calles de 16–24 px y
        márgenes de 16–48 px. La etiqueta ocupa una franja estrecha. El contenido define el resto de
        la composición.
      </p>
      <div className="brand-grid-demo" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>{String(i + 1).padStart(2, "0")}</span>
        ))}
      </div>
      <GridOverlay demo />
    </>,
    <>
      <p>
        Retícula de 24 px, trazo de 1,5 px y un solo color. Acompaña con texto las acciones
        ambiguas. Los iconos de apoyo se ocultan a los lectores de pantalla cuando el texto ya
        explica su función.
      </p>
      <div className="icon-specimen">
        {(Object.keys(icons) as IconName[]).map((name) => (
          <a key={name} href={`/brand/icons/${name}.svg`} download>
            <Icon name={name} size={24} />
            <span>{icons[name][0]}</span>
          </a>
        ))}
      </div>
    </>,
    <>
      <p>
        Un diagrama explica entradas, decisiones y salidas. Las líneas representan relaciones.
        Etiqueta los nodos y reserva el azul para la ruta que se está explicando. En tablas, incluye
        la unidad junto a cada cifra.
      </p>
      <div
        className="brand-route"
        role="img"
        aria-label="Una petición pasa por el criterio y se dirige al modelo elegido"
      >
        <span>Petición</span>
        <Icon name="arrow" />
        <span>Criterio</span>
        <Icon name="arrow" />
        <span>Modelo</span>
      </div>
      <p>
        Usa fotografía objetiva únicamente cuando exista material del producto o del equipo que
        aclare el contenido.
      </p>
    </>,
    <>
      <p>
        Reserva el movimiento para identificar procedencia, dirección o resultado. Las reacciones
        ordinarias duran 150–250 ms, con salida suave. Anima transformación, opacidad y filtro. Las
        entradas de titulares pueden llegar a 500 ms.
      </p>
      <p>
        Con movimiento reducido, el estado cambia de inmediato y conserva el mismo resultado. La
        rejilla permanece inmóvil.
      </p>
    </>,
    <div key="descargas" className="brand-downloads">
      {brandDownloads.map(([file, label]) => (
        <a key={file} href={`/brand/${file}`} download>
          <Icon name="download" />
          {label}
          <span>{file}</span>
        </a>
      ))}
    </div>,
  ];

  return (
    <main className="brand-page frame" id="contenido">
      <Breadcrumbs trail={[{ path: "/brand", title: "Marca" }]} />
      <div className="brand-intro">
        <span className="brand-kicker">01–09 / Sistema de identidad</span>
        <h1>
          Manual de marca<span>.</span>
        </h1>
        <p>La identidad visual y verbal de arc., con recursos listos para descargar.</p>
      </div>
      <div className="brand-layout">
        <TableOfContents
          className="brand-toc"
          numbered
          headings={brandSections.map(([id, title]) => ({ id, title }))}
        />
        <div className="brand-chapters">
          {brandSections.map(([slug, name], index) => (
            <section id={slug} key={slug}>
              <h2>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {name}
              </h2>
              {chapters[index]}
            </section>
          ))}
        </div>
      </div>
      <RelatedLinks links={relatedFor(getPage("/brand"), inventory)} />
    </main>
  );
}
