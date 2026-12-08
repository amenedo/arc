import type { ReactNode } from "react";
import { MotionObserver } from "@/components/layout/motion-observer";

export default function PageTemplate({ children }: { children: ReactNode }) {
  return (
    <div className="route-enter">
      <MotionObserver />
      {children}
    </div>
  );
}
