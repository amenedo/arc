export function socialImageFile(path: string) {
  return `${path === "/" ? "inicio" : path.slice(1).replaceAll("/", "--")}.png`;
}
