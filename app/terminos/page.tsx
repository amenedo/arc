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
            <Link href="/privacidad">política de privacidad</Link>. Puedes enviar dudas a través del{" "}
            <Link href="/contacto">formulario de contacto</Link>.
          </p>,
        ],
      ]}
    />
  );
}
