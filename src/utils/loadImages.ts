// Auto-discovers every image file inside an asset folder.
// Drop new images into src/assets/<folder>/ and they appear on the site.

export type Item = {
  id: string;
  src: string;
  name: string;
  file: string;
};

const sweetsModules = import.meta.glob(
  "/src/assets/sweets/*.{jpg,jpeg,png,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const hotsModules = import.meta.glob(
  "/src/assets/hots/*.{jpg,jpeg,png,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const craftsModules = import.meta.glob(
  "/src/assets/crafts/*.{jpg,jpeg,png,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

function prettify(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "");
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\d+/g, " $&")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function build(
  modules: Record<string, string>,
  names: readonly string[],
): Item[] {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src], index) => {
      const file = path.split("/").pop() ?? `image-${index}`;
      const fallback = prettify(file);
      const name = names[index] ?? fallback;
      return {
        id: file.replace(/\.[^.]+$/, ""),
        src,
        name,
        file,
      };
    });
}

import { sweetNames, hotNames, craftNames } from "@/data/site";

export const sweets = build(sweetsModules, sweetNames);
export const hots = build(hotsModules, hotNames);
export const crafts = build(craftsModules, craftNames);
