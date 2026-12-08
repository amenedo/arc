import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, SwissSection } from "@/components/ui/system";
import { changelog } from "@/data/changelog";
import { getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/changelog");
export const metadata = pageMetadata(page);
export default function ChangelogPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Cambios en la web" label="Registro">
        <ol className="changelog-list">
          {changelog.map(({ version, changes }) => (
            <li key={version}>
              <h3>{version}</h3>
              <ul>
                {changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </SwissSection>
      <SwissSection number="02" title="Recursos relacionados">
        <ActionLink href="/estado">Consultar los recursos del sitio</ActionLink>
      </SwissSection>
    </PageShell>
  );
}
