import { notFound } from "next/navigation";
import { DocsShell } from "@/components/layout/docs-shell";
import { MdxContent } from "@/components/product/mdx-content";
import { docs, getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return docs.map(({ slug }) => ({ slug: slug.split("/") }));
}
async function getDocument(params: Props["params"]) {
  const { slug } = await params;
  return docs.find((entry) => entry.slug === slug.join("/")) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(getPage((await getDocument(params)).path));
}
export default async function DocumentPage({ params }: Props) {
  const doc = await getDocument(params);
  return (
    <DocsShell page={getPage(doc.path)} headings={doc.headings}>
      <MdxContent path={doc.path} />
    </DocsShell>
  );
}
