import { inventory } from "@/data/inventory";
import { renderOg } from "@/lib/social-card";
import { socialImageFile } from "@/lib/social-path";

type Context = { params: Promise<{ slug: string[] }> };
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return inventory.map(({ path }) => ({ slug: [socialImageFile(path)] }));
}
export async function GET(_request: Request, { params }: Context) {
  const file = (await params).slug.join("/");
  const page = inventory.find((entry) => socialImageFile(entry.path) === file);
  if (!page) return new Response(null, { status: 404 });
  return renderOg(page.number, page.title);
}
