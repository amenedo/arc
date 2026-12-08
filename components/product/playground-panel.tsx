"use client";

import dynamic from "next/dynamic";

export const PlaygroundPanel = dynamic(() =>
  import("./playground").then((module) => module.Playground),
);
