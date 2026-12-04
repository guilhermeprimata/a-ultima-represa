import { loadGraph, targetsOf } from './_load';

const g = loadGraph();
const errors: string[] = [];
const warns: string[] = [];
const START = 'inicio';

if (!g.nodes[START]) errors.push(`nó inicial "${START}" não existe`);

const incoming: Record<string, number> = {};
for (const id of g.order) {
  const n = g.nodes[id]!;
  const ts = targetsOf(n);
  for (const t of ts) {
    if (!g.nodes[t]) errors.push(`${n.file}: nó "${id}" aponta para "${t}" que não existe`);
    incoming[t] = (incoming[t] ?? 0) + 1;
  }
  const terminal = n.death || n.ending !== undefined || n.frontMatter;
  if (!terminal && ts.length === 0) errors.push(`${n.file}: nó "${id}" não tem saída e não é morte/final`);
  if (terminal && ts.length > 0 && n.death) warns.push(`nó de morte "${id}" tem saídas`);
  if (n.act < 1 && !n.frontMatter) warns.push(`${n.file}: nó "${id}" sem @act`);
  
  if (!terminal && n.actions.length > 6) warns.push(`nó "${id}" tem muitas opções`);
}

// alcançabilidade
const seen = new Set<string>();
const stack = [START];
while (stack.length) {
  const id = stack.pop()!;
  if (seen.has(id) || !g.nodes[id]) continue;
  seen.add(id);
  stack.push(...targetsOf(g.nodes[id]!));
}
const GLOBAL_SPECIAL = new Set(['morte_generica', 'morte_sede', 'morte_contaminacao']);
const allowOrphans = process.argv.includes('--allow-orphans');
for (const id of g.order) {
  if (g.nodes[id]!.frontMatter || GLOBAL_SPECIAL.has(id)) continue;
  if (!seen.has(id)) (allowOrphans ? warns : errors).push(`nó "${id}" (${g.nodes[id]!.file}) inalcançável a partir de "${START}"`);
}

// palavras-chave concedidas x exigidas
const granted = new Set<string>();
const required = new Set<string>();
for (const n of Object.values(g.nodes)) {
  const eff = [...n.enter, ...n.paragraphs.flatMap((p) => p.inlines.flatMap((i) => (i.t === 'rule' ? i.effects : [])))];
  for (const a of n.actions) if (a.kind === 'choice') eff.push(...a.effects);
  for (const e of eff) if (e.type === 'codeword' && e.on) granted.add(e.word);
  for (const a of n.actions)
    if (a.kind === 'choice') for (const c of a.requires) if (c.kind === 'codeword') required.add(c.word);
}
for (const w of required) if (!granted.has(w)) errors.push(`palavra-chave "${w}" é exigida mas nunca concedida`);
for (const w of granted) if (!required.has(w)) warns.push(`palavra-chave "${w}" é concedida mas nunca exigida`);

const endings = g.order.filter((id) => g.nodes[id]!.ending !== undefined);
const deaths = g.order.filter((id) => g.nodes[id]!.death);
console.log(`nós: ${g.order.length} | mortes: ${deaths.length} | finais: ${endings.length} | alcançáveis: ${seen.size}`);
for (const w of warns) console.log('AVISO:', w);
for (const e of errors) console.log('ERRO:', e);
if (errors.length) process.exit(1);
console.log('VALIDAÇÃO OK');
