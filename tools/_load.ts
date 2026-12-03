import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { buildGraph } from '../src/content/parser';
import type { BookGraph } from '../src/content/types';

export const ROOT = join(import.meta.dirname, '..');

function walk(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

export function loadGraph(): BookGraph {
  const dir = join(ROOT, 'content');
  const files: Record<string, string> = {};
  for (const p of walk(dir)) {
    if (p.endsWith('.node.md')) files[relative(ROOT, p).replace(/\\/g, '/')] = readFileSync(p, 'utf8');
  }
  const itemsPath = join(dir, '_items.txt');
  return buildGraph(files, existsSync(itemsPath) ? readFileSync(itemsPath, 'utf8') : '');
}

export function targetsOf(node: BookGraph['nodes'][string]): string[] {
  const t: string[] = [];
  for (const a of node.actions) {
    if (a.kind === 'choice') t.push(a.target);
    else if (a.kind === 'combat') {
      t.push(a.win);
      if (a.flee) t.push(a.flee);
    } else if (a.kind === 'test') t.push(a.pass, a.fail);
    else for (const r of a.ranges) t.push(r.target);
  }
  return t;
}
