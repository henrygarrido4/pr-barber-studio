// Crop + global tone grade only (no AI, no local retouching).
// usage: node docs/design/tools/founder-portrait-grade.mjs <src> <out.jpg> <sx> <sy> <sw> <sh> <outW> <outH>
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire(new URL('../../pdf/package.json', import.meta.url)); // @napi-rs/canvas from docs/pdf/node_modules (npm i in docs/pdf first)
const { loadImage, createCanvas } = require('@napi-rs/canvas');
const [src, out, sx, sy, sw, sh, ow, oh] = process.argv.slice(2);
const [SX, SY, SW, SH, OW, OH] = [sx, sy, sw, sh, ow, oh].map(Number);
const img = await loadImage(src);
const c = createCanvas(OW, OH); const x = c.getContext('2d');
x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
x.drawImage(img, SX, SY, SW, SH, 0, 0, OW, OH);
const id = x.getImageData(0, 0, OW, OH); const d = id.data;
// Tone grade (one global curve for every pixel + a soft edge vignette; no local retouching):
//  1. S-curve: 25% blend toward smoothstep (adds gentle contrast)
//  2. warm balance toward cream/brass highlights: R x1.00, G x0.965, B x0.90
//  3. saturation x0.90 (tames the red cap so the warm palette reads)
//  4. black floor lifted halfway toward espresso #17110C
//  5. radial edge darkening, max -25% in the corners (pulls the car interior back)
const esp = [23, 17, 12];
const curve = (v) => { const t = v / 255; const sm = t * t * (3 - 2 * t); return (0.75 * t + 0.25 * sm) * 255; };
for (let j = 0; j < OH; j++) for (let i = 0; i < OW; i++) {
  const k = (j * OW + i) * 4;
  let r = curve(d[k]) * 1.0, g = curve(d[k + 1]) * 0.965, b = curve(d[k + 2]) * 0.90;
  const L = 0.299 * r + 0.587 * g + 0.114 * b;
  r = L + (r - L) * 0.90; g = L + (g - L) * 0.90; b = L + (b - L) * 0.90;
  r = esp[0] / 2 + r * (1 - esp[0] / 510); g = esp[1] / 2 + g * (1 - esp[1] / 510); b = esp[2] / 2 + b * (1 - esp[2] / 510);
  const dx = (i / OW - 0.5) / 0.5, dy = (j / OH - 0.42) / 0.58;
  const v = 1 - 0.25 * Math.min(1, Math.max(0, (Math.sqrt(dx * dx + dy * dy) - 0.6) / 0.7));
  d[k] = Math.min(255, r * v); d[k + 1] = Math.min(255, g * v); d[k + 2] = Math.min(255, b * v);
}
x.putImageData(id, 0, 0);
writeFileSync(out, await c.encode('jpeg', 86));
console.log(out, OW + 'x' + OH, 'from', `${SX},${SY} ${SW}x${SH}`);
