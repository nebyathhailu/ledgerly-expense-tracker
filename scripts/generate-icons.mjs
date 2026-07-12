// One-off helper to (re)generate PWA icon PNGs from scripts/icon-source.svg.
// Not part of the app build — run manually after editing the logo:
//   npm install sharp --no-save && node scripts/generate-icons.mjs
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(__dirname, "icon-source.svg");
const outDir = path.join(__dirname, "..", "public", "icons");

const targets = [
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
  { name: "icon-maskable-192.png", size: 192 },
  { name: "icon-maskable-512.png", size: 512 },
  { name: "apple-touch-icon.png", size: 180 },
];

for (const { name, size } of targets) {
  await sharp(src, { density: 384 })
    .resize(size, size)
    .png()
    .toFile(path.join(outDir, name));
  console.log(`wrote ${name} (${size}x${size})`);
}
