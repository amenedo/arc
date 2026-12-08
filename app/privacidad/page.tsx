import { LegalShell } from "@/components/layout/legal-shell";
import { ExternalLink, Placeholder } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { legalSources, privacyChapters } from "@/data/legal";
import { legal } from "@/data/legal-placeholders";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/privacidad");
export const metadata = pageMetadata(page);
export default function PrivacyPage() {
  const chapters = privacyChapters.map(([title, text], index) => {
    const values = [
      null,
      null,
      legal.retention,
      legal.processors,
      legal.transfers,
      legal.email,
      null,
      null,
    ];
    const value = values[index];
    return [
      title,
      value ? (
        <div key={title}>
          <p>{text}</p>
          <Placeholder>{value}</Placeholder>
        </div>
      ) : (
        text
      ),
    ] as const;
  });
  return (
    <LegalShell
      page={page}
      sources={[legalSources[0], legalSources[1]]}
      chapters={[
        ...chapters,
        [
          "Reclamaciones",
          <p key="aepd">
            Puedes presentar una reclamación ante la autoridad de control. En España, puedes
            dirigirte a la{" "}
            <ExternalLink href="https://www.aepd.es/">
              Agencia Española de Protección de Datos
            </ExternalLink>
            .
          </p>,
        ],
      ]}
    />
  );
}
