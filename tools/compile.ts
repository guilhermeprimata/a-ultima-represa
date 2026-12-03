import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadGraph, ROOT } from './_load';

try {
  const g = loadGraph();
  mkdirSync(join(ROOT, 'build'), { recursive: true });
  writeFileSync(join(ROOT, 'build', 'book.graph.json'), JSON.stringify(g, null, 1));
  const words = Object.values(g.nodes).reduce(
    (n, node) =>
      n +
      node.paragraphs.reduce(
        (m, p) => m + p.inlines.reduce((k, i) => k + (i.t === 'text' ? i.s.split(/\s+/).length : 0), 0),
        0,
      ),
    0,
  );
  console.log(`OK: ${g.order.length} nós, ${words} palavras`);
} catch (e) {
  console.error('ERRO DE COMPILAÇÃO:', (e as Error).message);
  process.exit(1);
}
