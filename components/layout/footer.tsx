import Link from "next/link";
import { Icon } from "@/components/brand/icon";
import { Logo } from "@/components/brand/logo";
import { legalLinks, navGroups } from "@/data/navigation";
import { CookiePreferencesButton } from "./cookie-banner";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

const columns = [
  ...navGroups.filter(([group]) => group !== "Soluciones"),
  ["Legal", legalLinks.map(([href, label]) => [href, label, ""] as const)] as const,
];

export function Footer() {
  return (
    <footer data-tone="inverse" className="swiss-footer">
      <div className="frame">
        {!site.staticHosting && (
          <section className="footer-waitlist" aria-label="Lista de espera">
            <WaitlistForm compact />
          </section>
        )}
        <div className="footer-top">
          <div className="footer-intro">
            <Link href="/" aria-label="arc., inicio">
              <Logo size={103} decorative />
            </Link>
            <p>{site.slogan}</p>
            <ThemeToggle />
          </div>
          <div className="footer-nav">
            {columns.map(([label, links]) => (
              <section key={label} aria-label={label}>
                <h2>{label}</h2>
                <ul>
                  {links.map(([href, title]) => (
                    <li key={href}>
                      <a href={href}>{title}</a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} arc.</span>
          <Link href="/casos-de-uso">Casos de uso</Link>
          <a href="/blog/rss.xml">
            <Icon name="rss" size={16} />
            RSS
          </a>
          <CookiePreferencesButton />
        </div>
        <div className="footer-graphic" aria-hidden="true">
          <Logo size="fluid" decorative />
        </div>
      </div>
    </footer>
  );
}
