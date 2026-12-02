import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");
const ICONS_DIR = path.join(PUBLIC_DIR, "icons");
const SOURCE = path.join(PUBLIC_DIR, "paw-m-logo-icon.jpg");

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];

async function main() {
  fs.mkdirSync(ICONS_DIR, { recursive: true });

  // apple-touch-icon (180x180)
  await sharp(SOURCE)
    .resize(180, 180, { fit: "cover", position: "center" })
    .png()
    .toFile(path.join(PUBLIC_DIR, "apple-touch-icon.png"));
  console.log("Generated apple-touch-icon.png (180x180)");

  // PWA icons
  for (const size of SIZES) {
    await sharp(SOURCE)
      .resize(size, size, { fit: "cover", position: "center" })
      .png()
      .toFile(path.join(ICONS_DIR, `icon-${size}x${size}.png`));
    console.log(`Generated icon-${size}x${size}.png`);
  }

  // Maskable icon: 512x512
  await sharp(SOURCE)
    .resize(512, 512, { fit: "cover", position: "center" })
    .png()
    .toFile(path.join(ICONS_DIR, "maskable-icon-512x512.png"));
  console.log("Generated maskable-icon-512x512.png");

  console.log("\nAll PWA icons generated from paw-m-logo-icon.jpg");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
