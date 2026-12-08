function channel(value: number) {
  const unit = value / 255;
  return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
}

export function hexRgb(hex: string) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? [...value].map((digit) => digit + digit).join("") : value;
  return [0, 2, 4].map((offset) => Number.parseInt(full.slice(offset, offset + 2), 16));
}

export function ratio(first: string, second: string) {
  const weight = [0.2126, 0.7152, 0.0722];
  const luminance = (value: string) =>
    hexRgb(value).reduce((sum, component, index) => sum + channel(component) * weight[index], 0);
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function blend(foreground: string, background: string, opacity: number) {
  const base = hexRgb(background);
  return (
    "#" +
    hexRgb(foreground)
      .map((value, index) =>
        Math.round(value * opacity + base[index] * (1 - opacity))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

export function hexHsl(hex: string) {
  const [r, g, b] = hexRgb(hex).map((value) => value / 255);
  const up = Math.max(r, g, b);
  const down = Math.min(r, g, b);
  const range = up - down;
  const lightness = (up + down) / 2;
  const saturation = range ? range / (1 - Math.abs(2 * lightness - 1)) : 0;
  let hue = 0;
  if (range) {
    if (up === r) hue = (g - b) / range;
    else if (up === g) hue = 2 + (b - r) / range;
    else hue = 4 + (r - g) / range;
  }
  return `${Math.round((hue * 60 + 360) % 360)}° ${Math.round(saturation * 100)}% ${Math.round(lightness * 100)}%`;
}

export const contrastPairs = [
  { use: "Tinta sobre papel", first: "#111111", second: "#ffffff", minimum: 4.5 },
  {
    use: "Tinta secundaria en claro",
    first: blend("#111111", "#ffffff", 0.68),
    second: "#ffffff",
    minimum: 4.5,
  },
  {
    use: "Tinta secundaria sobre superficie clara",
    first: blend("#111111", "#f4f4f2", 0.68),
    second: "#f4f4f2",
    minimum: 4.5,
  },
  {
    use: "Tinta secundaria en oscuro",
    first: blend("#f5f5f3", "#0a0a0a", 0.7),
    second: "#0a0a0a",
    minimum: 4.5,
  },
  {
    use: "Tinta secundaria sobre superficie oscura",
    first: blend("#f5f5f3", "#141414", 0.7),
    second: "#141414",
    minimum: 4.5,
  },
  { use: "Enlace sobre papel", first: accent.light, second: "#ffffff", minimum: 4.5 },
  { use: "Enlace sobre superficie clara", first: accent.light, second: "#f4f4f2", minimum: 4.5 },
  { use: "Enlace sobre fondo oscuro", first: accent.dark, second: "#141414", minimum: 4.5 },
  { use: "Texto sobre botón en tema claro", first: "#ffffff", second: accent.light, minimum: 4.5 },
  { use: "Texto sobre botón en tema oscuro", first: "#0a0a0a", second: accent.dark, minimum: 4.5 },
  { use: "Señal gráfica en tema claro", first: accent.light, second: "#ffffff", minimum: 3 },
  { use: "Señal gráfica en tema oscuro", first: accent.dark, second: "#0a0a0a", minimum: 3 },
] as const;
import { accent } from "../data/brand.ts";
