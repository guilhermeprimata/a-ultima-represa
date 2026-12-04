import { createCanvas, loadImage } from '@napi-rs/canvas';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { ROOT } from './_load';

const RAW_DIR = join(ROOT, 'assets', 'illustrations', 'raw');
const OUT_DIR = join(ROOT, 'public', 'illustrations');

mkdirSync(OUT_DIR, { recursive: true });

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 1e-5) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

async function processOne(filePath: string): Promise<void> {
  const img = await loadImage(filePath);
  const maxDim = 1024;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);

  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;

  // Para o mapa (ill_03_mapa), mantemos tudo e removemos o fundo;
  // Separação de canais:
  // R = densidade de grafite (0..255)
  // G = densidade de caneta Bic azul (0..255)
  // B = reservado (luminância)
  // A = cobertura total de tinta (0..255)
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i]! / 255;
    const g = px[i + 1]! / 255;
    const b = px[i + 2]! / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const [hue, sat] = rgbToHsv(r, g, b);

    // Remoção suave do branco do sulfite A4 (tudo acima de 0.90 vira transparente)
    const rawInk = Math.max(0, Math.min(1, (0.91 - lum) / 0.82));
    // Curva de contraste para preservar traços leves de grafite
    const ink = Math.pow(rawInk, 0.92);

    // Detecção de caneta Bic azul: matiz entre 195° e 265°, saturação significativa
    const isBlue = hue >= 195 && hue <= 265 && sat > 0.16 && b > r + 0.05;
    const blueStrength = isBlue ? Math.min(1, (sat - 0.14) / 0.35) : 0;

    // Quando é azul Bic, a intensidade também vem da saturação (azul claro ainda é tinta!)
    const blueInk = isBlue ? Math.max(ink, Math.min(1, sat * 1.15)) * blueStrength : 0;
    const graphiteInk = ink * (1 - blueStrength * 0.85);

    const total = Math.max(graphiteInk, blueInk);

    px[i] = Math.round(Math.min(1, graphiteInk) * 255);
    px[i + 1] = Math.round(Math.min(1, blueInk) * 255);
    px[i + 2] = Math.round(lum * 255);
    px[i + 3] = Math.round(Math.min(1, total) * 255);
  }

  ctx.putImageData(data, 0, 0);
  const id = basename(filePath, extname(filePath));
  const outPath = join(OUT_DIR, `${id}.png`);
  writeFileSync(outPath, canvas.toBuffer('image/png'));
  console.log(`  processed: ${id}.png (${w}x${h})`);
}

async function main() {
  if (!existsSync(RAW_DIR)) {
    console.log('Nenhum raw encontrado.');
    return;
  }
  const files = readdirSync(RAW_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const manifest: string[] = [];
  for (const f of files) {
    await processOne(join(RAW_DIR, f));
    manifest.push(basename(f, extname(f)));
  }
  writeFileSync(join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`ARTE OK: ${manifest.length} ilustrações processadas.`);
}

main();
