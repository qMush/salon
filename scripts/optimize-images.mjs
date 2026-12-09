// Converts assets/src/*.jpg -> public/img/<name>-<w>.(avif|webp)
// and writes src/data/images.json (sizes, aspect, tiny blur placeholder).
// Skips work when outputs are already up to date.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "assets/src";
const OUT = "public/img";
const MANIFEST = "src/data/images.json";
const WIDTHS = [480, 828, 1200, 1800, 2400];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const prev = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
const files = fs.readdirSync(SRC).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();

for (const file of files) {
  const name = file.replace(/\.[^.]+$/, "");
  const input = path.join(SRC, file);
  const mtime = fs.statSync(input).mtimeMs;
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  const done = prev[name] && prev[name].mtime === mtime &&
    widths.every((w) => fs.existsSync(path.join(OUT, `${name}-${w}.avif`)));

  if (!done) {
    for (const w of widths) {
      const base = sharp(input).resize({ width: w, withoutEnlargement: true });
      await base.clone().avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${name}-${w}.avif`));
      await base.clone().webp({ quality: 74 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    }
    process.stdout.write(`✓ ${name}\n`);
  }
  const blurBuf = await sharp(input).resize(16).blur(1.2).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    w: meta.width,
    h: meta.height,
    widths,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
    mtime,
  };
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));

// Open Graph image 1200x630
const og = path.join("public", "og.jpg");
if (!fs.existsSync(og)) {
  const overlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f4ece6" stop-opacity="0.92"/><stop offset="0.55" stop-color="#f4ece6" stop-opacity="0.55"/><stop offset="1" stop-color="#f4ece6" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <line x1="80" y1="190" x2="380" y2="190" stroke="#b8976a" stroke-width="1.5"/>
    <text x="80" y="160" font-family="Georgia, 'Times New Roman', serif" font-size="26" letter-spacing="8" fill="#6f5a7a">САЛОН КРАСОТЫ</text>
    <text x="74" y="330" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="140" fill="#3b2c3f">Лаванда</text>
    <text x="80" y="420" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#5d4a63">Ваша красота — наше искусство</text>
  </svg>`);
  await sharp(path.join(SRC, "hero.jpg"))
    .resize(1200, 630, { fit: "cover", position: "right" })
    .composite([{ input: overlay }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(og);
  console.log("✓ og.jpg");
}
console.log(`images: ${files.length}`);
