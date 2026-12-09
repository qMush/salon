import data from "@/data/images.json";

export type ImgName = keyof typeof data;
export type ImgMeta = { w: number; h: number; widths: number[]; blur: string };

export const images = data as Record<ImgName, ImgMeta>;

export function srcSet(name: ImgName, ext: "avif" | "webp") {
  return images[name].widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
}

export function src(name: ImgName, width = 1200) {
  const ws = images[name].widths;
  const w = ws.find((x) => x >= width) ?? ws[ws.length - 1];
  return `/img/${name}-${w}.webp`;
}
