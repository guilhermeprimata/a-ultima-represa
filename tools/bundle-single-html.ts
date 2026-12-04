import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { build } from 'vite';
import { ROOT } from './_load';

function b64(path: string, mime: string): string {
  return `data:${mime};base64,${readFileSync(path).toString('base64')}`;
}

function buildFontFaces(): string {
  const specs: { family: string; weight: number; style: string; file: string }[] = [
    { family: 'Literata', weight: 400, style: 'normal', file: '@fontsource/literata/files/literata-latin-400-normal.woff2' },
    { family: 'Literata', weight: 400, style: 'normal', file: '@fontsource/literata/files/literata-latin-ext-400-normal.woff2' },
    { family: 'Literata', weight: 700, style: 'normal', file: '@fontsource/literata/files/literata-latin-700-normal.woff2' },
    { family: 'Literata', weight: 400, style: 'italic', file: '@fontsource/literata/files/literata-latin-400-italic.woff2' },
    { family: 'Barlow Condensed', weight: 700, style: 'normal', file: '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2' },
    { family: 'Special Elite', weight: 400, style: 'normal', file: '@fontsource/special-elite/files/special-elite-latin-400-normal.woff2' },
    { family: 'Caveat', weight: 400, style: 'normal', file: '@fontsource/caveat/files/caveat-latin-400-normal.woff2' },
    { family: 'Caveat', weight: 700, style: 'normal', file: '@fontsource/caveat/files/caveat-latin-700-normal.woff2' },
    { family: 'Kalam', weight: 400, style: 'normal', file: '@fontsource/kalam/files/kalam-latin-400-normal.woff2' },
  ];
  const rules: string[] = [];
  for (const s of specs) {
    const full = join(ROOT, 'node_modules', s.file);
    if (!existsSync(full)) continue;
    rules.push(
      `@font-face{font-family:'${s.family}';font-style:${s.style};font-weight:${s.weight};font-display:swap;src:url(${b64(full, 'font/woff2')}) format('woff2');}`,
    );
  }
  return rules.join('\n');
}

async function main() {
  const outDir = join(ROOT, 'dist-standalone');
  mkdirSync(outDir, { recursive: true });

  // 1. Empacota o JS como IIFE puro (funciona direto em file:// sem servidor nem erro de CORS!)
  await build({
    root: ROOT,
    configFile: false,
    logLevel: 'warn',
    build: {
      outDir: join(outDir, '_tmp'),
      emptyOutDir: true,
      target: 'es2022',
      cssCodeSplit: false,
      lib: {
        entry: join(ROOT, 'src', 'main.ts'),
        name: 'AUltimaRepresa',
        formats: ['iife'],
        fileName: () => 'bundle.js',
      },
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
        },
      },
    },
  });

  const jsCode = readFileSync(join(outDir, '_tmp', 'bundle.js'), 'utf8');

  // 2. CSS sem os @import do @fontsource, substituídos pelos @font-face em base64
  const rawCss = readFileSync(join(ROOT, 'src', 'styles.css'), 'utf8').replace(/^@import\s+['"]@fontsource\/[^'"]+['"];\s*$/gm, '');
  const fullCss = buildFontFaces() + '\n' + rawCss;

  // 3. Dados do livro (grafo + páginas)
  const graphJson = readFileSync(join(ROOT, 'public', 'book.graph.json'), 'utf8');
  const pagesJson = readFileSync(join(ROOT, 'public', 'book.pages.json'), 'utf8');

  // 4. Ilustrações processadas (canal duplo grafite + Bic azul) comprimidas em WebP base64
  const illDir = join(ROOT, 'public', 'illustrations');
  const ills: Record<string, string> = {};
  if (existsSync(illDir)) {
    for (const f of readdirSync(illDir)) {
      if (!f.endsWith('.png')) continue;
      const id = basename(f, extname(f));
      const img = await loadImage(join(illDir, f));
      const maxDim = 760;
      const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.round(img.width * sc);
      const h = Math.round(img.height * sc);
      const c = createCanvas(w, h);
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      const buf = c.toBuffer('image/webp', 86);
      ills[id] = `data:image/webp;base64,${buf.toString('base64')}`;
    }
  }

  rmSync(join(outDir, '_tmp'), { recursive: true, force: true });

  // Escapa </script> por segurança dentro de <script> inline
  const safeScript = (s: string) => s.replace(/<\/script>/gi, '<\\/script>');

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>A Última Represa — Livro-Jogo</title>
<style>${fullCss}</style>
</head>
<body>
<div id="app"></div>
<script>
window.__EMBEDDED_GRAPH__ = ${safeScript(graphJson)};
window.__EMBEDDED_BOOK__ = ${safeScript(pagesJson)};
window.__EMBEDDED_ILLS__ = ${safeScript(JSON.stringify(ills))};
</script>
<script>${safeScript(jsCode)}</script>
</body>
</html>
`;

  const outFile = join(outDir, 'A_Ultima_Represa.html');
  writeFileSync(outFile, html, 'utf8');
  const mb = (Buffer.byteLength(html, 'utf8') / (1024 * 1024)).toFixed(2);
  console.log(`HTML AUTOCONTIDO OK: ${outFile} (${mb} MB, ${Object.keys(ills).length} ilustrações embutidas)`);
}

void main();
