import { renderOg } from "@/lib/social-card";
export const alt = "Manual de marca de arc.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return renderOg("02", "Manual de marca");
}
export const dynamic = "force-static";
