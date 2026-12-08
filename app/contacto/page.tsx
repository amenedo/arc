import { PageShell } from "@/components/layout/page-shell";
import { ContactForm } from "@/components/ui/contact-form";
import { ActionLink, Cluster, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/contacto");
export const metadata = pageMetadata(page);
export default function ContactPage() {
  return (
    <PageShell page={page}>
      {!site.staticHosting && (
        <SwissSection number="01" title="Envía una consulta" label="Formulario">
          <ContactForm />
        </SwissSection>
      )}
      <SwissSection number="02" title="Recursos y canales" label="Contacto">
        <Cluster>
          <ActionLink href="/brand">Recursos de prensa</ActionLink>
          <ActionLink href="/seguridad">Información de seguridad</ActionLink>
          <ActionLink href="/aviso-legal">Datos de contacto</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
