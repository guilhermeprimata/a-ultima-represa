import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { buildBook, makeHyphenator } from '../src/book/layout';
import { loadGraph, ROOT } from './_load';

const require = createRequire(import.meta.url);
const ptHyphen = require('hyphen/pt') as { hyphenateSync: (s: string) => string };

function registerFont(relPath: string, family: string): void {
  const full = join(ROOT, 'node_modules', relPath);
  if (existsSync(full)) {
    GlobalFonts.registerFromPath(full, family);
  }
}

registerFont('@fontsource/literata/files/literata-latin-400-normal.woff2', 'Literata');
registerFont('@fontsource/literata/files/literata-latin-700-normal.woff2', 'Literata');
registerFont('@fontsource/literata/files/literata-latin-400-italic.woff2', 'Literata');
registerFont('@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2', 'Barlow Condensed');
registerFont('@fontsource/special-elite/files/special-elite-latin-400-normal.woff2', 'Special Elite');

const canvas = createCanvas(1024, 128);
const ctx = canvas.getContext('2d');

const measure = (font: string, text: string): number => {
  ctx.font = font;
  // Margem de 1.07x para casar exatamente com a renderização por glifo no navegador (evita palavras coladas)
  return ctx.measureText(text).width * 1.07;
};

const graph = loadGraph();
const book = buildBook(graph, {
  measure,
  hyphenate: makeHyphenator((w) => ptHyphen.hyphenateSync(w)),
});

mkdirSync(join(ROOT, 'build'), { recursive: true });
mkdirSync(join(ROOT, 'public'), { recursive: true });

writeFileSync(join(ROOT, 'build', 'book.graph.json'), JSON.stringify(graph));
writeFileSync(join(ROOT, 'build', 'book.pages.json'), JSON.stringify(book));
writeFileSync(join(ROOT, 'public', 'book.graph.json'), JSON.stringify(graph));
writeFileSync(join(ROOT, 'public', 'book.pages.json'), JSON.stringify(book));

const advPages = book.pages.length - book.frontCount;
console.log(
  `PAGINAÇÃO OK: ${book.pages.length} páginas totais (${book.frontCount} preliminares + ${advPages} aventura), ${Object.keys(book.nodePage).length} nós`,
);
