import { notFound } from "next/navigation";
import { contentImports } from "@/data/generated/imports";
import { mdxComponents } from "@/mdx-components";

export async function MdxContent({ path }: { path: string }) {
  if (!Object.hasOwn(contentImports, path)) notFound();
  const load = contentImports[path as keyof typeof contentImports];
  const { default: Content } = await load();
  return <Content components={mdxComponents} />;
}
