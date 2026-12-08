import Link from "next/link";
import { ActionLink, FaqList, Frame } from "@/components/ui/system";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { articles, getPage } from "@/data/inventory";
import { homeFaq } from "@/data/faq";
import { home } from "@/data/product";
import { site } from "@/data/site";
import { useCases } from "@/data/use-cases";
import { jsonLd } from "@/lib/page-meta";
import { HeroRouting } from "./hero-routing";
import { LinkRows } from "./content";
import { CalculatorPanel, CodePanel, DemoPanel } from "./interactive";

export function Home() {
  return (
    <main className="arc-home" id="contenido" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaq.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }),
        }}
      />
      <section className="arc-hero" aria-labelledby="hero-title">
        <Frame className="grid-system home-masthead">
          <div className="masthead-copy">
            <p className="masthead-label">{home.kicker}</p>
            <h1 id="hero-title">
              {site.slogan.slice(0, -1)}
              <span>.</span>
            </h1>
            <p className="lede">{home.description}</p>
            <div className="masthead-actions">
              <Link className="swiss-button button-signal" href="/playground">
                Probar el simulador
              </Link>
              <Link className="home-text-link" href="/como-funciona">
                Cómo se decide la ruta
              </Link>
            </div>
          </div>
          <HeroRouting />
        </Frame>
      </section>

      <section className="home-lab" id="demostracion" data-tone="inverse">
        <Frame className="home-split">
          <div className="home-section-copy">
            <p className="masthead-label">Simulador de rutas</p>
            <h2>Sigue el recorrido de una petición</h2>
            <p>
              Cambia la tarea y comprueba qué modelo elige el simulador y qué criterio pesa en cada
              caso.
            </p>
            <Link className="home-text-link" href="/playground">
              Simular mi propia petición
            </Link>
          </div>
          <DemoPanel />
        </Frame>
      </section>

      <section className="home-integration">
        <Frame className="home-split">
          <div className="home-section-copy">
            <p className="masthead-label">Integración</p>
            <h2>Qué entra y qué devuelve la API</h2>
            <p>
              La petición indica la tarea y la política. La respuesta incluye el contenido, el
              modelo elegido y el coste relativo.
            </p>
            <Link className="home-text-link" href="/docs/inicio-rapido">
              Leer el inicio rápido
            </Link>
            <Link className="home-text-link" href="/modelos">
              Consultar las familias de modelos
            </Link>
          </div>
          <CodePanel />
        </Frame>
      </section>

      <section className="home-cases">
        <Frame className="home-split">
          <div className="home-section-copy">
            <h2>Cuándo hace falta un modelo mayor</h2>
            <p>
              Clasificar un mensaje, resumir un documento y revisar código exigen distintos niveles
              de análisis.
            </p>
          </div>
          <div>
            <LinkRows
              entries={useCases
                .slice(0, 3)
                .map((item) => ({ ...item, path: `/casos-de-uso/${item.slug}` }))}
            />
            <Link className="home-text-link" href="/casos-de-uso">
              Ver los seis casos
            </Link>
          </div>
        </Frame>
      </section>

      <section className="home-cost">
        <Frame className="home-split">
          <div className="home-section-copy">
            <p className="masthead-label">Calculadora de costes</p>
            <h2>Cuánto cuesta resolver la misma tarea</h2>
            <p>
              Introduce tu volumen y dos costes por cada mil peticiones. La calculadora compara la
              diferencia con los valores que indiques.
            </p>
            <Link className="home-text-link" href="/precios">
              Cómo se calcula el ahorro
            </Link>
          </div>
          <CalculatorPanel />
        </Frame>
      </section>

      <section className="home-index" id="lista-de-espera">
        <Frame className="home-index-grid">
          <div>
            <h2>Notas y recursos</h2>
            <LinkRows
              entries={[
                ...articles.map((item) => ({ ...item.meta, path: item.path })),
                getPage("/arc-1"),
              ]}
            />
          </div>
          <div>
            <h2>Preguntas frecuentes</h2>
            <FaqList items={homeFaq} />
            {!site.staticHosting && (
              <div className="home-signup">
                <WaitlistForm />
              </div>
            )}
            {site.staticHosting && (
              <ActionLink href="/blog/rss.xml" tone="text">
                Seguir por RSS
              </ActionLink>
            )}
          </div>
        </Frame>
      </section>
    </main>
  );
}
