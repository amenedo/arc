import type { ReactNode } from "react";
import { TableOfContents } from "./table-of-contents";
import { PageShell } from "./page-shell";
import { ExternalLink, Frame, Placeholder, Prose } from "@/components/ui/system";
import { legal } from "@/data/legal-placeholders";
import type { PageInfo } from "@/data/site";

export function LegalShell({
  page,
  chapters,
  sources,
}: {
  page: PageInfo;
  chapters: readonly (readonly [string, ReactNode])[];
  sources: readonly (readonly [string, string])[];
}) {
  const headings = [
    { id: "titular", title: "Titular y contacto" },
    ...chapters.map(([title], index) => ({ id: `apartado-${index + 1}`, title })),
  ];
  return (
    <PageShell page={page}>
      <Frame className="blog-article">
        <TableOfContents headings={headings} />
        <article>
          <Prose>
            <p>
              Última actualización: <Placeholder>{legal.update}</Placeholder>
            </p>
            <h2 id="titular">Titular y contacto</h2>
            <dl className="legal-identity">
              <div>
                <dt>Responsable</dt>
                <dd>
                  <Placeholder>{legal.owner}</Placeholder>
                </dd>
              </div>
              <div>
                <dt>NIF/CIF</dt>
                <dd>
                  <Placeholder>{legal.id}</Placeholder>
                </dd>
              </div>
              <div>
                <dt>Domicilio</dt>
                <dd>
                  <Placeholder>{legal.address}</Placeholder>
                </dd>
              </div>
              <div>
                <dt>Correo</dt>
                <dd>
                  <Placeholder>{legal.email}</Placeholder>
                </dd>
              </div>
            </dl>
            {chapters.map(([title, body], index) => (
              <section key={title} className="legal-chapter">
                <h2 id={`apartado-${index + 1}`}>{title}</h2>
                <div>{typeof body === "string" ? <p>{body}</p> : body}</div>
              </section>
            ))}
            <h2>Fuentes</h2>
            <ul>
              {sources.map(([label, url]) => (
                <li key={url}>
                  <ExternalLink href={url}>{label}</ExternalLink>
                </li>
              ))}
            </ul>
          </Prose>
        </article>
      </Frame>
    </PageShell>
  );
}
