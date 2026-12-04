import {
  ContentError,
  FACTIONS,
  STAT_KEYS,
  type Action,
  type BookGraph,
  type BookNode,
  type CondTerm,
  type Condition,
  type Effect,
  type Faction,
  type Inline,
  type ItemDef,
  type Paragraph,
  type Placement,
  type StatKey,
} from './types';
import { effectsToText } from './effectText';

const ID_RE = /^[a-z0-9_]+$/;

export function parseEffects(src: string, file: string, line: number): Effect[] {
  const out: Effect[] = [];
  for (const raw of src.split(/[;]/)) {
    const part = raw.trim();
    if (!part) continue;
    const w = part.split(/\s+/);
    const head = w[0]!.toLowerCase();
    const fail = (m: string): never => {
      throw new ContentError(file, line, `efeito inválido "${part}": ${m}`);
    };
    const num = (s: string | undefined): number => {
      const n = Number(s);
      if (s === undefined || Number.isNaN(n)) return fail('número esperado');
      return n;
    };
    if ((STAT_KEYS as string[]).includes(head)) {
      out.push({ type: 'stat', stat: head as StatKey, delta: num(w[1]) });
    } else if (head === 'codeword' || head === 'item' || head === 'companion') {
      const v = w[1];
      if (!v || !/^[+-]/.test(v)) fail('use +NOME ou -NOME');
      const on = v!.startsWith('+');
      const name = v!.slice(1);
      if (head === 'codeword') out.push({ type: 'codeword', word: name.toUpperCase(), on });
      else if (head === 'item') out.push({ type: 'item', id: name.toLowerCase(), on });
      else out.push({ type: 'companion', id: name.toLowerCase(), on });
    } else if (head === 'rep') {
      const f = w[1] as Faction;
      if (!FACTIONS.includes(f)) fail(`facção desconhecida (${FACTIONS.join(', ')})`);
      out.push({ type: 'rep', faction: f, delta: num(w[2]) });
    } else if (head === 'weapon') {
      out.push({ type: 'weapon', id: (w[1] ?? 'faca').toLowerCase() });
    } else if (head === 'endday') {
      out.push({ type: 'endday' });
    } else if (head === 'heal') {
      out.push({ type: 'heal', amount: num(w[1]) });
    } else if (head === 'damage') {
      out.push({ type: 'damage', amount: num(w[1]) });
    } else {
      fail('tipo desconhecido');
    }
  }
  return out;
}

export function parseCondition(src: string, file: string, line: number): Condition {
  const out: CondTerm[] = [];
  for (const raw of src.split('&')) {
    const t = raw.trim();
    if (!t) continue;
    const negate = t.startsWith('!');
    const body = negate ? t.slice(1) : t;
    let m: RegExpMatchArray | null;
    if ((m = body.match(/^codeword:([A-Za-z0-9_ÀÁÂÃÇÉÊÍÓÔÕÚ]+)$/i))) {
      out.push({ kind: 'codeword', word: m[1]!.toUpperCase(), negate });
    } else if ((m = body.match(/^item:([a-z0-9_]+)$/i))) {
      out.push({ kind: 'item', id: m[1]!.toLowerCase(), negate });
    } else if ((m = body.match(/^companion:([a-z0-9_]+)$/i))) {
      out.push({ kind: 'companion', id: m[1]!.toLowerCase(), negate });
    } else if ((m = body.match(/^weapon:([a-z0-9_]+)$/i))) {
      out.push({ kind: 'weapon', id: m[1]!.toLowerCase(), negate });
    } else if ((m = body.match(/^rep:([a-z]+)\s*(>=|<=|==|>|<)\s*(-?\d+)$/))) {
      if (!FACTIONS.includes(m[1] as Faction))
        throw new ContentError(file, line, `facção desconhecida em condição: ${m[1]}`);
      out.push({ kind: 'rep', faction: m[1] as Faction, op: m[2] as '>=', value: Number(m[3]) });
    } else if ((m = body.match(/^([a-z]+)\s*(>=|<=|==|>|<)\s*(-?\d+)$/))) {
      if (!(STAT_KEYS as string[]).includes(m[1]!))
        throw new ContentError(file, line, `atributo desconhecido em condição: ${m[1]}`);
      out.push({ kind: 'stat', stat: m[1] as StatKey, op: m[2] as '>=', value: Number(m[3]) });
    } else {
      throw new ContentError(file, line, `condição inválida: "${t}"`);
    }
    if (negate && out[out.length - 1]!.kind !== 'codeword') {
      // negação só faz sentido para codeword/item/companion/weapon
      const last = out[out.length - 1]!;
      if (last.kind === 'stat' || last.kind === 'rep')
        throw new ContentError(file, line, 'use operadores (<, <=) em vez de ! para números');
    }
  }
  return out;
}

function parseInlines(src: string, file: string, line: number): Inline[] {
  const out: Inline[] = [];
  const ruleRe = /\{\{([^}]*)\}\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const pushText = (s: string) => {
    if (!s) return;
    // **negrito** e *itálico*
    const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
    let l = 0;
    let mm: RegExpExecArray | null;
    while ((mm = re.exec(s))) {
      if (mm.index > l) out.push({ t: 'text', s: s.slice(l, mm.index) });
      const tok = mm[0];
      if (tok.startsWith('**')) out.push({ t: 'text', s: tok.slice(2, -2), bold: true });
      else out.push({ t: 'text', s: tok.slice(1, -1), italic: true });
      l = mm.index + tok.length;
    }
    if (l < s.length) out.push({ t: 'text', s: s.slice(l) });
  };
  while ((m = ruleRe.exec(src))) {
    pushText(src.slice(last, m.index));
    const effects = parseEffects(m[1]!, file, line);
    out.push({ t: 'rule', effects, label: effectsToText(effects) });
    last = m.index + m[0].length;
  }
  pushText(src.slice(last));
  return out;
}

function kv(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([a-z]+)=(\[\[[a-z0-9_]+\]\]|[^\s]+)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) out[m[1]!.toLowerCase()] = m[2]!.replace(/^\[\[|\]\]$/g, '');
  return out;
}

function checkId(id: string | undefined, file: string, line: number): string {
  if (!id || !ID_RE.test(id)) throw new ContentError(file, line, `id inválido "${id ?? ''}"`);
  return id;
}

export function parseNodes(src: string, file: string): BookNode[] {
  const nodes: BookNode[] = [];
  let cur: BookNode | null = null;
  let para: string[] = [];
  let paraLine = 0;
  const lines = src.replace(/\r\n/g, '\n').split('\n');

  const flushPara = () => {
    if (!cur || para.length === 0) {
      para = [];
      return;
    }
    const text = para.join(' ').replace(/\s+/g, ' ').trim();
    if (text) {
      const quote = /^[—–-]\s/.test(text) ? true : undefined;
      const p: Paragraph = { inlines: parseInlines(text, file, paraLine) };
      if (quote) p.quote = true;
      cur.paragraphs.push(p);
    }
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const ln = i + 1;
    const line = lines[i]!.trimEnd();
    const trimmed = line.trim();
    if (trimmed.startsWith('//')) continue;
    if (trimmed.startsWith('@node')) {
      flushPara();
      const id = checkId(trimmed.split(/\s+/)[1], file, ln);
      cur = {
        id,
        act: 0,
        file,
        style: 'normal',
        enter: [],
        endDay: false,
        death: false,
        paragraphs: [],
        actions: [],
      };
      nodes.push(cur);
      continue;
    }
    if (!cur) {
      if (trimmed) throw new ContentError(file, ln, 'conteúdo fora de um @node');
      continue;
    }
    if (trimmed === '') {
      flushPara();
      continue;
    }
    if (trimmed.startsWith('@')) {
      flushPara();
      const sp = trimmed.indexOf(' ');
      const dir = (sp < 0 ? trimmed : trimmed.slice(0, sp)).toLowerCase();
      const rest = sp < 0 ? '' : trimmed.slice(sp + 1).trim();
      switch (dir) {
        case '@act':
          cur.act = Number(rest);
          break;
        case '@title':
          cur.title = rest;
          break;
        case '@style':
          cur.style = rest === 'typewriter' ? 'typewriter' : rest === 'title' ? 'title' : 'normal';
          break;
        case '@frontmatter':
          cur.frontMatter = true;
          break;
        case '@illustration': {
          const [id, pl] = rest.split(/\s+/);
          cur.illustration = { id: checkId(id, file, ln), placement: (pl ?? 'full') as Placement };
          if (!['full', 'half-top', 'half-bottom', 'vignette'].includes(cur.illustration.placement))
            throw new ContentError(file, ln, `placement inválido: ${pl}`);
          break;
        }
        case '@enter':
          cur.enter.push(...parseEffects(rest, file, ln));
          break;
        case '@day':
          cur.endDay = true;
          break;
        case '@death':
          cur.death = true;
          break;
        case '@ending':
          cur.ending = rest || 'x';
          break;
        case '@combat': {
          const parts = rest.match(/^(.+?)\s+(?=[a-z]+=)/i);
          const enemy = (parts?.[1] ?? rest).trim();
          const a = kv(rest);
          const n = (k: string, d?: number) => {
            const v = a[k];
            if (v === undefined) {
              if (d === undefined) throw new ContentError(file, ln, `@combat sem ${k}=`);
              return d;
            }
            return Number(v);
          };
          const act: Action = {
            kind: 'combat',
            enemy,
            per: n('per'),
            vig: n('vig'),
            dmg: n('dmg', 2),
            win: checkId(a['win'], file, ln),
          };
          if (a['flee']) {
            act.flee = checkId(a['flee'], file, ln);
            act.fleeCost = n('fleecost', 2);
          }
          cur.actions.push(act);
          break;
        }
        case '@test': {
          const t = rest.split(/\s+/)[0];
          if (t !== 'luck' && t !== 'skill')
            throw new ContentError(file, ln, '@test deve ser luck ou skill');
          const a = kv(rest);
          cur.actions.push({
            kind: 'test',
            test: t,
            pass: checkId(a['pass'], file, ln),
            fail: checkId(a['fail'], file, ln),
            mod: Number(a['mod'] ?? 0),
          });
          break;
        }
        case '@roll': {
          const dice = rest.startsWith('2') ? 2 : 1;
          const ranges: { min: number; max: number; target: string }[] = [];
          const re = /(\d+)(?:-(\d+))?=\[\[([a-z0-9_]+)\]\]/g;
          let m: RegExpExecArray | null;
          while ((m = re.exec(rest)))
            ranges.push({ min: Number(m[1]), max: Number(m[2] ?? m[1]), target: m[3]! });
          if (!ranges.length) throw new ContentError(file, ln, '@roll sem faixas (ex.: 1-2=[[a]])');
          cur.actions.push({ kind: 'roll', dice: dice as 1 | 2, ranges });
          break;
        }
        default:
          throw new ContentError(file, ln, `diretiva desconhecida ${dir}`);
      }
      continue;
    }
    if (trimmed.startsWith('?')) {
      flushPara();
      const m = trimmed.match(/^\?\s*(.+?)\s*->\s*\[\[([a-z0-9_]+)\]\]\s*(.*)$/);
      if (!m) throw new ContentError(file, ln, 'escolha inválida (use: ? texto -> [[id]])');
      let requires: Condition = [];
      let effects: Effect[] = [];
      const attrRe = /\{(requires|effects):\s*([^}]*)\}/g;
      let am: RegExpExecArray | null;
      while ((am = attrRe.exec(m[3]!))) {
        if (am[1] === 'requires') requires = parseCondition(am[2]!, file, ln);
        else effects = parseEffects(am[2]!, file, ln);
      }
      cur.actions.push({ kind: 'choice', text: m[1]!, target: m[2]!, requires, effects });
      continue;
    }
    if (para.length === 0) paraLine = ln;
    para.push(trimmed);
  }
  flushPara();
  return nodes;
}

export function parseItems(src: string): Record<string, ItemDef> {
  const out: Record<string, ItemDef> = {};
  for (const l of src.split(/\r?\n/)) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [id, name, desc] = l.split('|').map((s) => s.trim());
    if (id && name) out[id] = { id, name, desc: desc ?? '' };
  }
  return out;
}

export function buildGraph(files: Record<string, string>, itemsSrc = ''): BookGraph {
  const nodes: Record<string, BookNode> = {};
  const order: string[] = [];
  const names = Object.keys(files).sort();
  for (const f of names) {
    if (!f.endsWith('.node.md')) continue;
    for (const n of parseNodes(files[f]!, f)) {
      if (nodes[n.id]) throw new ContentError(f, 0, `id duplicado: ${n.id} (também em ${nodes[n.id]!.file})`);
      nodes[n.id] = n;
      order.push(n.id);
    }
  }
  return { nodes, order, items: parseItems(itemsSrc) };
}
