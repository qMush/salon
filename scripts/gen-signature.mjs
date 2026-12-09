// One-off: converts "Лаванда" in Marck Script to SVG glyph paths for the preloader.
import opentype from "opentype.js";
import fs from "node:fs";
const font = opentype.loadSync("assets/fonts/MarckScript-Regular.ttf");
const size = 200;
const glyphPaths = font.getPaths("Лаванда", 0, size, size, { kerning: true });
let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
const paths = glyphPaths.map((p) => {
  const b = p.getBoundingBox();
  minX = Math.min(minX, b.x1); minY = Math.min(minY, b.y1);
  maxX = Math.max(maxX, b.x2); maxY = Math.max(maxY, b.y2);
  return p.toPathData(1);
}).filter(Boolean);
const pad = 12;
const viewBox = [minX - pad, minY - pad, maxX - minX + pad * 2, maxY - minY + pad * 2].map((n) => Math.round(n)).join(" ");
fs.writeFileSync("src/data/signature.json", JSON.stringify({ viewBox, paths }));
console.log(viewBox, paths.length);
