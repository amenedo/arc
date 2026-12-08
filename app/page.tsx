import { Home } from "@/components/product/home";
import { getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

export const metadata = pageMetadata(getPage("/"));
export default function HomePage() {
  return <Home />;
}
