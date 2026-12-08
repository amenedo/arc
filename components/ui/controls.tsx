import type { ComponentProps } from "react";
import { Icon } from "@/components/brand/icon";

export const Input = (props: ComponentProps<"input">) => <input {...props} />;
export const Select = (props: ComponentProps<"select">) => <select {...props} />;
export const Checkbox = (props: Omit<ComponentProps<"input">, "type">) => (
  <input type="checkbox" {...props} />
);
export const Switch = (props: Omit<ComponentProps<"input">, "type">) => (
  <input role="switch" type="checkbox" {...props} />
);
export const Slider = (props: Omit<ComponentProps<"input">, "type">) => (
  <input type="range" {...props} />
);

export function Toast({ error, children }: { error?: boolean; children?: string }) {
  return (
    <div className="toast" role={error ? "alert" : "status"}>
      {children && (
        <>
          <Icon name={error ? "notice" : "check"} size={18} />
          <span>{children}</span>
        </>
      )}
    </div>
  );
}
