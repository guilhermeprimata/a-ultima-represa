import { loadGraph, targetsOf } from './_load';
import type { BookNode, Effect } from '../src/content/types';

const g = loadGraph();

const singleChoiceNodes: { id: string; file: string; act: number; actions: string }[] = [];
const singleUncondNodes: { id: string; file: string; total: number; unc: number }[] = [];
const dupEffects: { id: string; file: string; eff: string }[] = [];
const allEffects = (n: BookNode): Effect[] => [
  ...n.enter,
  ...n.paragraphs.flatMap((p) => p.inlines.flatMap((i) => (i.t === 'rule' ? i.effects : []))),
  ...n.actions.flatMap((a) => (a.kind === 'choice' ? a.effects : [])),
];

const itemsGranted = new Map<string, string[]>();
const itemsRequired = new Map<string, string[]>();
const cwGranted = new Map<string, string[]>();
const cwRequired = new Map<string, string[]>();
const compGranted = new Map<string, string[]>();
const compRequired = new Map<string, string[]>();
const typoIssues: string[] = [];

for (const id of g.order) {
  const n = g.nodes[id]!;
  if (n.frontMatter || n.death || n.ending !== undefined) continue;

  // Quantas opções clicáveis aparecem na página?
  let renderedOptions = 0;
  let unconditionalChoices = 0;
  for (const a of n.actions) {
    if (a.kind === 'choice') {
      renderedOptions += 1;
      if (a.requires.length === 0) unconditionalChoices += 1;
    } else if (a.kind === 'combat') {
      renderedOptions += a.flee ? 2 : 1;
    } else if (a.kind === 'test') {
      renderedOptions += 2;
    } else if (a.kind === 'roll') {
      renderedOptions += a.ranges.length;
    }
  }

  if (renderedOptions <= 1) {
    singleChoiceNodes.push({
      id,
      file: n.file,
      act: n.act,
      actions: n.actions.map((a) => a.kind).join(','),
    });
  } else if (unconditionalChoices === 0 && n.actions.every((a) => a.kind === 'choice')) {
    typoIssues.push(`RISCO DE TRAVA (nenhuma escolha incondicional): ${id} (${n.file})`);
  } else if (unconditionalChoices <= 1 && n.actions.every((a) => a.kind === 'choice')) {
    singleUncondNodes.push({ id, file: n.file, total: renderedOptions, unc: unconditionalChoices });
  }

  // Checa efeitos duplicados entre @enter e {{...}} no mesmo nó
  const enterAndInline = [
    ...n.enter,
    ...n.paragraphs.flatMap((p) => p.inlines.flatMap((i) => (i.t === 'rule' ? i.effects : []))),
  ];
  const seenEff = new Set<string>();
  for (const e of enterAndInline) {
    const k = JSON.stringify(e);
    if (seenEff.has(k)) dupEffects.push({ id, file: n.file, eff: k });
    seenEff.add(k);
  }

  // Coleta efeitos e condições
  for (const e of allEffects(n)) {
    if (e.type === 'item' && e.on) (itemsGranted.get(e.id) ?? itemsGranted.set(e.id, []).get(e.id)!).push(id);
    if (e.type === 'codeword' && e.on) (cwGranted.get(e.word) ?? cwGranted.set(e.word, []).get(e.word)!).push(id);
    if (e.type === 'companion' && e.on) (compGranted.get(e.id) ?? compGranted.set(e.id, []).get(e.id)!).push(id);
  }
  for (const a of n.actions) {
    if (a.kind !== 'choice') continue;
    for (const c of a.requires) {
      if (c.kind === 'item') (itemsRequired.get(c.id) ?? itemsRequired.set(c.id, []).get(c.id)!).push(id);
      if (c.kind === 'codeword') (cwRequired.get(c.word) ?? cwRequired.set(c.word, []).get(c.word)!).push(id);
      if (c.kind === 'companion') (compRequired.get(c.id) ?? compRequired.set(c.id, []).get(c.id)!).push(id);
    }
  }

  // Checa texto por tokens malformados, números de página literais ou problemas de gênero
  const fullText = n.paragraphs
    .flatMap((p) => p.inlines.map((i) => (i.t === 'text' ? i.s : '')))
    .join(' ');
  if (/pág\.\s*\d+/i.test(fullText)) typoIssues.push(`NÚMERO DE PÁGINA NO TEXTO: ${id} (${n.file})`);
  if (/\{[^|}]*\}/.test(fullText)) typoIssues.push(`TOKEN MALFORMADO: ${id} (${n.file})`);
  if (/\[\[/.test(fullText)) typoIssues.push(`LINK NO TEXTO CORRIDO: ${id} (${n.file})`);
  if (n.paragraphs.length === 0) typoIssues.push(`SEM TEXTO: ${id} (${n.file})`);
  void targetsOf;
}

console.log(`=== NÓS COM APENAS 1 OPÇÃO (${singleChoiceNodes.length}) ===`);
for (const x of singleChoiceNodes) console.log(`  [Ato ${x.act}] ${x.id} (${x.file}) — ações: ${x.actions}`);

console.log('\n=== PALAVRAS-CHAVE CONCEDIDAS MAS NUNCA EXIGIDAS ===');
for (const [w, where] of cwGranted) {
  if (!cwRequired.has(w)) console.log(`  ${w}: concedida em [${where.join(', ')}]`);
}

console.log('\n=== ITENS CONCEDIDOS MAS NUNCA EXIGIDOS ===');
for (const [it, where] of itemsGranted) {
  if (!itemsRequired.has(it)) console.log(`  ${it}: concedido em [${where.join(', ')}]`);
}

console.log('\n=== ITENS EXIGIDOS MAS NUNCA CONCEDIDOS (exceto iniciais) ===');
const initialItems = new Set(['carta_da_vo', 'lanterna_dinamo', 'mascara_de_gas', 'kit_medico', 'estilingue', 'faca']);
for (const [it, where] of itemsRequired) {
  if (!itemsGranted.has(it) && !initialItems.has(it)) console.log(`  ${it}: exigido em [${where.join(', ')}]`);
}

console.log('\n=== COMPANHEIROS ===');
for (const [c, where] of compGranted) {
  console.log(`  ${c}: concedido em [${where.join(', ')}] | exigido em [${(compRequired.get(c) ?? []).join(', ')}]`);
}

console.log('\n=== NÓS COM APENAS 1 OPÇÃO INCONDICIONAL (' + singleUncondNodes.length + ') ===');
for (const x of singleUncondNodes) console.log(`  ${x.id} (${x.file}) total=${x.total} unc=${x.unc}`);

console.log('\n=== EFEITOS DUPLICADOS NO MESMO NÓ (' + dupEffects.length + ') ===');
for (const x of dupEffects) console.log(`  ${x.id} (${x.file}): ${x.eff}`);

console.log('\n=== OUTROS ALERTAS ===');
for (const t of typoIssues) console.log(' ', t);
