import Link from "next/link";
import { LegalShell } from "@/components/layout/legal-shell";
import { getPage } from "@/data/inventory";
import { legalSources, termsChapters } from "@/data/legal";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/terminos");
export const metadata = pageMetadata(page);
export default function TermsPage() {
  return (
    <LegalShell
      page={page}
      sources={[legalSources[2]]}
      chapters={[
        ...termsChapters,
        [
          "Consultas y privacidad",
          <p key="links">
            Consulta el <Link href="/aviso-legal">aviso legal</Link> y la{" "}
            <Link href="/privacidad">política de privacidad</Link>. Para consultas, revisa los{" "}
            <Link href="/contacto">recursos de contacto</Link>.
          </p>,
        ],
      ]}
    />
  );
}
