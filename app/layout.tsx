import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { GridOverlay } from "@/components/layout/grid-overlay";
import { Header } from "@/components/layout/header";
import { site } from "@/data/site";
import { jsonLd } from "@/lib/page-meta";
import { themeBootstrap } from "@/lib/theme";
import "./globals.css";

const interTight = localFont({
  src: "../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  weight: "400 600",
  variable: "--font-geist-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});
const geistMono = localFont({
  src: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "400 600",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "arc. — Cada petición, al modelo justo.",
  description: site.description,
  applicationName: site.name,
  other: { "page-type": "software", "site-kind": "software" },
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "light dark",
};

const structuredData = ["Organization", "WebSite"].map((type) => ({
  "@context": "https://schema.org",
  "@type": type,
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: site.locale,
}));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.locale}
      data-type="software"
      suppressHydrationWarning
      className={`${interTight.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="swiss-site">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
        />
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <Header />
        <CookieBanner />
        {children}
        <Footer />
        {process.env.NODE_ENV === "development" && <GridOverlay />}
      </body>
    </html>
  );
}
