// One-off crops of the owner's Google Business Profile photos (docs/images/google-business-profile/gNN.jpg)
// into the slot aspect ratios (image-plan.md). Full source width; `top` = crop start as a fraction of height.
// sharp drops EXIF/GPS/ICC metadata unless withMetadata() is called. Re-run: node scripts/crop-gbp.mjs
import sharp from 'sharp';
const SRC = '../docs/images/google-business-profile';
const jobs = [
  { g: 'g15', out: 'src/assets/work/kids-low-taper-slick-back.jpg', ratio: 4 / 5, top: 0.06 },
  { g: 'g14', out: 'src/assets/work/kids-low-fade-line-design.jpg', ratio: 4 / 5, top: 0.15 },
  { g: 'g10', out: 'src/assets/work/beard-line-up-full-beard.jpg', ratio: 4 / 3, top: 0.18 },
  { g: 'g09', out: 'src/assets/work/beard-shape-up-short-beard.jpg', ratio: 4 / 3, top: 0.19 },
  { g: 'g02', out: 'src/assets/shop/shop-interior-hex-lights.jpg', ratio: 4 / 5, top: 0 },
];
for (const j of jobs) {
  const buf = await sharp(`${SRC}/${j.g}.jpg`).rotate().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  const h = Math.round(width / j.ratio);
  const top = Math.min(Math.round(height * j.top), height - h);
  await sharp(buf).extract({ left: 0, top, width, height: h }).jpeg({ quality: 88, mozjpeg: true }).toFile(j.out);
  console.log(`${j.g} → ${j.out} ${width}×${h} (top ${top})`);
}
