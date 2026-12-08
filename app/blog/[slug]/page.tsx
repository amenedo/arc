import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { TableOfContents } from "@/components/layout/table-of-contents";
import { MdxContent } from "@/components/product/mdx-content";
import { Cluster, Frame, Prose, Tag } from "@/components/ui/system";
import { articles, getPage } from "@/data/inventory";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((entry) => entry.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const entry = await getArticle(params);
  const meta = pageMetadata(getPage(entry.path));
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" as const } };
}
export default async function ArticlePage({ params }: Props) {
  const entry = await getArticle(params);
  const page = getPage(entry.path);
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: entry.meta.title,
    description: entry.meta.description,
    mainEntityOfPage: new URL(entry.path, site.url).href,
    ...(entry.meta.date.startsWith("[") ? {} : { datePublished: entry.meta.date }),
    ...(entry.meta.author && !entry.meta.author.startsWith("[")
      ? { author: { "@type": "Person", name: entry.meta.author } }
      : {}),
  };
  return (
    <PageShell page={page} trail={[getPage("/blog")]}>
      <Frame className="blog-article">
        <TableOfContents headings={entry.headings} />
        <article>
          <Cluster className="blog-byline">
            {entry.meta.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
            <span>{entry.minutes} min de lectura</span>
            {!entry.meta.author?.startsWith("[") && entry.meta.author}
            {!entry.meta.date.startsWith("[") && (
              <time dateTime={entry.meta.date}>{entry.meta.date}</time>
            )}
          </Cluster>
          <Prose>
            <MdxContent path={entry.path} />
          </Prose>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      </Frame>
    </PageShell>
  );
}
