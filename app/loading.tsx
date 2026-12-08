import { Frame } from "@/components/ui/system";

export default function Loading() {
  return (
    <Frame className="system-page" role="status">
      <p>Cargando página…</p>
      <div className="loading-rule" aria-hidden="true" />
    </Frame>
  );
}
