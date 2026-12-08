import artwork from "@/data/brand-artwork.json";

type LogoProps = {
  variant?: keyof typeof artwork;
  size?: number | "fluid";
  decorative?: boolean;
};

export function Logo({ variant = "horizontal", size = 96, decorative }: LogoProps) {
  const { viewBox, paths } = artwork[variant];
  return (
    <svg
      className="arc-logo"
      width={size === "fluid" ? "100%" : size}
      viewBox={viewBox}
      fill="var(--brand-logo, currentColor)"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "arc."}
      aria-hidden={decorative || undefined}
      focusable="false"
    >
      {!decorative && <title>arc.</title>}
      {paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}
