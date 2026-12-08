import { Home } from "@/components/product/home";
import { getPage } from "@/data/inventory";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-meta";

export const metadata = pageMetadata({
  ...getPage("/"),
  title: "arc. | Enrutamiento de modelos de IA",
  description: site.description,
});
export default function HomePage() {
  return <Home />;
}
