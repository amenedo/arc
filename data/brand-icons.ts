export const icons = {
  arrow: ["Flecha", "M4 12h15m-6-6 6 6-6 6"],
  external: ["Enlace externo", "M13 5h6v6m0-6-9 9m7-1v6H5V7h6"],
  copy: ["Copiar", "M8 8h12v12H8zM4 16V4h12"],
  search: ["Buscar", "M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"],
  menu: ["Menú", "M4 7h16M4 12h16M4 17h16"],
  close: ["Cerrar", "M5 5l14 14m0-14L5 19"],
  model: ["Modelo", "M4 7l8-4 8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4m-8 4v10"],
  route: ["Ruta", "M5 19h3a4 4 0 0 0 4-4V9a4 4 0 0 1 4-4h3m-3-3 3 3-3 3M5 16v6"],
  cost: ["Coste", "M18 6a8 8 0 1 0 0 12M4 10h10M4 14h9"],
  code: ["Código", "m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"],
  document: ["Documento", "M5 3h10l4 4v14H5zM15 3v5h4M8 12h8m-8 4h8"],
  calendar: ["Calendario", "M4 6h16v15H4zM8 3v6m8-6v6M4 11h16"],
  mail: ["Correo", "M3 5h18v14H3zM3 6l9 7 9-7"],
  check: ["Comprobar", "m4 12 5 5L20 6"],
  notice: ["Aviso", "M12 3 2 21h20L12 3Zm0 6v5m0 3v1"],
  filter: ["Filtro", "M3 5h18l-7 8v6l-4 2v-8z"],
  sun: [
    "Claro",
    "M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2m12-5a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z",
  ],
  moon: ["Oscuro", "M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z"],
  system: ["Sistema", "M3 4h18v13H3zm9 13v4m-5 0h10"],
  rss: ["RSS", "M4 4a16 16 0 0 1 16 16M4 10a10 10 0 0 1 10 10m-9 0h1v-1H5z"],
  github: [
    "GitHub",
    "M9 19v-2c-4 1-4-2-5-3m11 7v-4c0-1-.5-2-1-2 5-.5 6-3 6-5 0-1-.5-3-1-3 0-1 0-2-.5-3-1 0-2 .5-3 1a13 13 0 0 0-7 0l-3-1c-.5 1-.5 2-.5 3-.5 0-1 2-1 3 0 2 1 4.5 6 5-.5 0-1 1-1 2v4",
  ],
  download: ["Descargar", "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"],
  expand: ["Expandir", "M5 9l7 7 7-7"],
  collapse: ["Contraer", "m5 15 7-7 7 7"],
} as const;

export type IconName = keyof typeof icons;
