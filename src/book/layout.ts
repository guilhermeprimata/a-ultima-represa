import type { Action, BookGraph, BookNode, Inline, Paragraph } from '../content/types';
import { effectsToText } from '../content/effectText';

// ------------------------------------------------------------------ constantes
export const PAGE_W = 600;
export const PAGE_H = 900;
export const MARGIN_INNER = 72;
export const MARGIN_OUTER = 54;
export const MARGIN_TOP = 56;
export const MARGIN_BOTTOM = 88;
export const TEXT_W = PAGE_W - MARGIN_INNER - MARGIN_OUTER;
export const BODY_SIZE = 16;
export const LINE_H = 22.8;
export const FOLIO_Y = PAGE_H - 54;

export type FontKey = 'body' | 'bold' | 'italic' | 'num' | 'type' | 'folio' | 'title' | 'subtitle' | 'small';

export const FONT_CSS: Record<FontKey, (size: number) => string> = {
  body: (s) => `400 ${s}px Literata`,
  bold: (s) => `700 ${s}px Literata`,
  italic: (s) => `italic 400 ${s}px Literata`,
  num: (s) => `700 ${s}px "Barlow Condensed"`,
  type: (s) => `400 ${s}px "Special Elite"`,
  folio: (s) => `400 ${s}px Literata`,
  title: (s) => `700 ${s}px "Barlow Condensed"`,
  subtitle: (s) => `italic 400 ${s}px Literata`,
  small: (s) => `400 ${s}px Literata`,
};

export type Measure = (font: string, text: string) => number;
export type Hyphenate = (word: string) => string[];

export type DrawItem =
  | { k: 'text'; x: number; y: number; text: string; alt?: string; font: FontKey; size: number; ink?: 'k' | 'b'; spacing?: number }
  | { k: 'ref'; x: number; y: number; target: string; size: number }
  | { k: 'ill'; id: string; x: number; y: number; w: number; h: number }
  | { k: 'rule'; x: number; y: number; w: number }
  | { k: 'tick'; x: number; y: number };

export interface Hit {
  actionIndex: number;
  part: 'main' | 'flee';
  x: number;
  y: number;
  w: number;
  h: number;
  target: string;
}

export interface PageLayout {
  index: number;
  label: string;
  nodeId: string | null;
  blank: boolean;
  items: DrawItem[];
  hits: Hit[];
  /** primeira página do nó */
  first: boolean;
  /** rótulo numérico na seção principal do livro (1..N) ou 0 */
  number: number;
}

export interface Book {
  pages: PageLayout[];
  /** nó → índice físico da primeira página */
  nodePage: Record<string, number>;
  /** nó → índices físicos de todas as suas páginas */
  nodePages: Record<string, number[]>;
  frontCount: number;
  firstAdventure: number;
}

const ROMAN = ['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi', 'xvii', 'xviii', 'xix', 'xx'];

// ------------------------------------------------------------------ átomos de linha
interface Atom {
  text: string;
  alt?: string;
  font: FontKey;
  w: number;
  /** continua na mesma palavra (ponto de hifenização depois deste átomo) */
  joinNext: boolean;
  ref?: string;
  nobreakBefore?: boolean;
}

interface Line {
  atoms: Atom[];
  hyphen: boolean;
  last: boolean;
}

class Ctx {
  cache = new Map<string, number>();
  constructor(
    public measure: Measure,
    public hyph: Hyphenate,
  ) {}
  w(font: FontKey, size: number, text: string): number {
    const key = `${font}|${size}|${text}`;
    let v = this.cache.get(key);
    if (v === undefined) {
      v = this.measure(FONT_CSS[font](size), text);
      this.cache.set(key, v);
    }
    return v;
  }
}

function fontOf(i: Extract<Inline, { t: 'text' }>, base: FontKey): FontKey {
  if (base === 'type') return 'type';
  if (i.bold) return 'bold';
  if (i.italic) return 'italic';
  return base;
}

function genderPieces(word: string): { text: string; alt?: string } {
  // "cansad{o|a}" -> texto com a primeira variante, alt com a segunda
  const m = word.match(/\{([^|}]*)\|([^}]*)\}/);
  if (!m) return { text: word };
  return { text: word.replace(m[0], m[1]!), alt: word.replace(m[0], m[2]!) };
}

function atomsFromInlines(ctx: Ctx, inlines: Inline[], base: FontKey, size: number, hyphenate = true): Atom[] {
  const atoms: Atom[] = [];
  // Palavras podem cruzar inlines (ex.: "*palavra*," ), mas aqui tratamos cada trecho separadamente
  for (const inl of inlines) {
    if (inl.t !== 'text') continue;
    const font = fontOf(inl, base);
    const tokens = inl.s.split(/(\s+)/);
    let pendingJoin = !/^\s/.test(inl.s) && atoms.length > 0 && !/\s$/.test(lastText(atoms));
    for (const tok of tokens) {
      if (tok === '') continue;
      if (/^\s+$/.test(tok)) {
        pendingJoin = false;
        continue;
      }
      const gp = genderPieces(tok);
      const pieces = hyphenate && !gp.alt && tok.length > 6 ? ctx.hyph(tok) : [tok];
      pieces.forEach((p, idx) => {
        const piece = idx === 0 ? gp.text.slice(0, p.length) : p;
        const a: Atom = {
          text: gp.alt && idx === 0 ? gp.text : p,
          font,
          w: 0,
          joinNext: idx < pieces.length - 1,
          nobreakBefore: idx === 0 && pendingJoin,
        };
        if (gp.alt && idx === 0) a.alt = gp.alt;
        void piece;
        a.w = ctx.w(font, size, a.text);
        atoms.push(a);
      });
      pendingJoin = false;
    }
    // se o trecho termina sem espaço, o próximo trecho se cola
    if (!/\s$/.test(inl.s)) markJoinNext(atoms);
  }
  return atoms;
}

function lastText(atoms: Atom[]): string {
  return atoms[atoms.length - 1]?.text ?? '';
}

/** marca o último átomo para que o próximo trecho (sem espaço) cole nele, sem hífen */
function markJoinNext(atoms: Atom[]): void {
  const a = atoms[atoms.length - 1];
  if (a) (a as Atom & { glue?: boolean }).glue = true;
}

// ------------------------------------------------------------------ quebra de linhas (ótima, com hifenização)
function breakLines(ctx: Ctx, atoms: Atom[], width: number, firstIndent: number, size: number, justify: boolean): Line[] {
  const n = atoms.length;
  if (n === 0) return [];
  const space = ctx.w('body', size, ' ');
  const hyphenW = ctx.w('body', size, '-');
  // glue: átomo anterior cola neste (sem espaço e sem hífen)
  const glueBefore = (i: number): boolean => {
    if (i === 0) return false;
    const prev = atoms[i - 1] as Atom & { glue?: boolean };
    return prev.joinNext || prev.glue === true || atoms[i]!.nobreakBefore === true;
  };
  const canBreakBefore = (i: number): boolean => i === 0 || !(atoms[i - 1] as Atom & { glue?: boolean }).glue && !atoms[i]!.nobreakBefore;

  const widthOf = (a: number, b: number): { w: number; hyphen: boolean } => {
    // átomos a..b-1
    let w = 0;
    for (let i = a; i < b; i++) {
      w += atoms[i]!.w;
      if (i > a && !glueBefore(i)) w += space;
    }
    const hyphen = atoms[b - 1]!.joinNext;
    if (hyphen) w += hyphenW;
    return { w, hyphen };
  };

  const best: number[] = new Array(n + 1).fill(Infinity);
  const from: number[] = new Array(n + 1).fill(-1);
  const hyphenAt: boolean[] = new Array(n + 1).fill(false);
  best[0] = 0;
  for (let a = 0; a < n; a++) {
    if (best[a] === Infinity) continue;
    const lineW = a === 0 ? width - firstIndent : width;
    for (let b = a + 1; b <= n; b++) {
      if (b < n && !canBreakBefore(b)) continue;
      const { w, hyphen } = widthOf(a, b);
      if (w > lineW + 0.01) {
        if (b === a + 1) {
          // átomo maior que a linha: aceita estourar
        } else break;
      }
      const last = b === n;
      let cost: number;
      if (last) {
        cost = w > lineW ? 5000 : 0;
      } else {
        const slack = lineW - w;
        const r = Math.max(0, slack) / lineW;
        cost = Math.pow(r * 10, 3) + (hyphen ? 60 : 0) + (w > lineW ? 5000 : 0);
        // evita hífens consecutivos
        if (hyphen && hyphenAt[a]) cost += 120;
        // evita linha terminando em palavra de 1-2 letras (pontuação tipográfica)
      }
      const total = best[a]! + cost;
      if (total < best[b]!) {
        best[b] = total;
        from[b] = a;
        hyphenAt[b] = hyphen;
      }
    }
  }
  const out: Line[] = [];
  let b = n;
  while (b > 0) {
    const a = from[b]!;
    if (a < 0) {
      // fallback (não deve ocorrer)
      out.unshift({ atoms: atoms.slice(0, b), hyphen: false, last: true });
      break;
    }
    out.unshift({ atoms: atoms.slice(a, b), hyphen: hyphenAt[b]!, last: b === n });
    b = a;
  }
  void justify;
  return out;
}

// ------------------------------------------------------------------ paginação
interface PageBuilder {
  items: DrawItem[];
  hits: Hit[];
  y: number;
}

export interface LayoutOptions {
  measure: Measure;
  hyphenate: Hyphenate;
}

function textLeft(index: number): number {
  // página par (índice par) = esquerda; margem interna fica à direita
  return index % 2 === 0 ? MARGIN_OUTER : MARGIN_INNER;
}

export function buildBook(graph: BookGraph, opts: LayoutOptions): Book {
  const ctx = new Ctx(opts.measure, opts.hyphenate);
  const pages: PageLayout[] = [];
  const nodePage: Record<string, number> = {};
  const nodePages: Record<string, number[]> = {};
  const pending: { page: PageLayout; item: Extract<DrawItem, { k: 'ref' }> }[] = [];

  const newPage = (nodeId: string | null, first: boolean): PageLayout => {
    const p: PageLayout = { index: pages.length, label: '', nodeId, blank: false, items: [], hits: [], first, number: 0 };
    pages.push(p);
    if (nodeId) (nodePages[nodeId] ??= []).push(p.index);
    return p;
  };

  const bottomLimit = PAGE_H - MARGIN_BOTTOM;

  const layNode = (node: BookNode, front: boolean): void => {
    let page = newPage(node.id, true);
    nodePage[node.id] = page.index;
    let y = MARGIN_TOP;
    const left = () => textLeft(page.index);
    const nextPage = () => {
      page = newPage(node.id, false);
      y = MARGIN_TOP;
    };
    const baseFont: FontKey = node.style === 'typewriter' ? 'type' : 'body';
    const size = node.style === 'typewriter' ? 15.5 : BODY_SIZE;
    const lh = node.style === 'typewriter' ? 25 : LINE_H;

    if (node.style === 'title') {
      layTitle(ctx, node, page);
      return;
    }

    // número da seção
    if (!front) {
      page.items.push({ k: 'text', x: left(), y: y + 40, text: '§', font: 'num', size: 1 }); // marcador substituído abaixo
      page.items.pop();
      page.items.push({ k: 'text', x: left(), y: y + 40, text: '@NUM@', font: 'num', size: 46 });
      y += 70;
    } else if (node.title) {
      const tw = ctx.w('num', 28, node.title.toUpperCase());
      page.items.push({ k: 'text', x: left() + (TEXT_W - tw) / 2, y: y + 28, text: node.title.toUpperCase(), font: 'num', size: 28, spacing: 1.5 });
      y += 66;
    }

    // ilustração
    const ill = node.illustration;
    let deferredIll: { id: string; h: number } | null = null;
    if (ill) {
      if (ill.placement === 'full') {
        const h = Math.min(bottomLimit - y, 700 - (front ? 0 : 0));
        page.items.push({ k: 'ill', id: ill.id, x: left(), y, w: TEXT_W, h });
        nextPage();
      } else if (ill.placement === 'half-top') {
        const h = 350;
        page.items.push({ k: 'ill', id: ill.id, x: left(), y, w: TEXT_W, h });
        y += h + 18;
      } else if (ill.placement === 'vignette') {
        const h = 150;
        const w = 250;
        page.items.push({ k: 'ill', id: ill.id, x: left() + (TEXT_W - w) / 2, y, w, h });
        y += h + 10;
      } else {
        deferredIll = { id: ill.id, h: 330 };
      }
    }

    const emitLine = (line: Line, x0: number, width: number, indent: number, justify: boolean) => {
      // calcula espaçamento
      const space = ctx.w('body', size, ' ');
      const hyphenW = ctx.w('body', size, '-');
      let natural = 0;
      let gaps = 0;
      for (let i = 0; i < line.atoms.length; i++) {
        const a = line.atoms[i]!;
        natural += a.w;
        const prev = line.atoms[i - 1] as (Atom & { glue?: boolean }) | undefined;
        if (i > 0 && !(prev!.joinNext || prev!.glue || a.nobreakBefore)) {
          natural += space;
          gaps++;
        }
      }
      if (line.hyphen) natural += hyphenW;
      const avail = width - indent;
      let extra = 0;
      if (justify && !line.last && gaps > 0) extra = (avail - natural) / gaps;
      extra = Math.max(0, Math.min(extra, space * 2.2));
      let x = x0 + indent;
      let i = 0;
      while (i < line.atoms.length) {
        const a = line.atoms[i]!;
        const prev = line.atoms[i - 1] as (Atom & { glue?: boolean }) | undefined;
        if (i > 0 && !(prev!.joinNext || prev!.glue || a.nobreakBefore)) x += space + (justify && !line.last ? extra : 0);
        if (a.ref) {
          const it: Extract<DrawItem, { k: 'ref' }> = { k: 'ref', x, y, target: a.ref, size };
          page.items.push(it);
          pending.push({ page, item: it });
          x += a.w;
          i++;
        } else {
          // Agrupa sílabas/átomos colados da mesma fonte numa única palavra (evita gaps entre sílabas!)
          let txt = a.text;
          let alt = a.alt;
          let groupW = a.w;
          let j = i;
          while (j + 1 < line.atoms.length) {
            const curA = line.atoms[j] as Atom & { glue?: boolean };
            const nxtA = line.atoms[j + 1]!;
            if (!nxtA.ref && nxtA.font === a.font && (curA.joinNext || curA.glue || nxtA.nobreakBefore)) {
              txt += nxtA.text;
              if (alt || nxtA.alt) alt = (alt ?? txt.slice(0, txt.length - nxtA.text.length)) + (nxtA.alt ?? nxtA.text);
              groupW += nxtA.w;
              j++;
            } else break;
          }
          const isLastAtom = j === line.atoms.length - 1;
          if (isLastAtom && line.hyphen) {
            txt += '-';
            if (alt) alt += '-';
          }
          const it: DrawItem = { k: 'text', x, y, text: txt, font: a.font, size };
          if (alt) it.alt = alt;
          page.items.push(it);
          x += groupW;
          i = j + 1;
        }
      }
    };

    const layParagraph = (p: Paragraph, first: boolean): void => {
      const isRule = p.inlines.length > 0 && p.inlines.every((i) => i.t === 'rule');
      if (isRule) {
        for (const inl of p.inlines) {
          if (inl.t !== 'rule') continue;
          const atoms = atomsFromInlines(ctx, [{ t: 'text', s: inl.label, italic: true }], baseFont, size - 2, false);
          const lines = breakLines(ctx, atoms, TEXT_W - 34, 0, size - 2, false);
          if (y + lines.length * (lh - 2) > bottomLimit) nextPage();
          y += 6;
          for (const ln of lines) {
            y += lh - 2;
            page.items.push({ k: 'tick', x: left() + 10, y: y - 5 });
            emitLine(ln, left() + 34, TEXT_W - 34, 0, false);
          }
          y += 6;
        }
        return;
      }
      const atoms = atomsFromInlines(ctx, p.inlines, baseFont, size);
      const indent = first && !front ? 0 : size * 1.1;
      const lines = breakLines(ctx, atoms, TEXT_W, indent, size, true);
      // evita viúva/órfã: se só cabe 1 linha no fim da página e o parágrafo tem mais, vai tudo adiante
      let i = 0;
      while (i < lines.length) {
        const room = Math.floor((bottomLimit - y) / lh);
        const remaining = lines.length - i;
        if (room <= 0) {
          nextPage();
          continue;
        }
        let take = Math.min(room, remaining);
        if (take < remaining) {
          if (remaining - take === 1 && take > 2) take -= 1; // evita órfã de 1 linha na próxima página
          if (take < 2 && i === 0 && remaining > 1) {
            nextPage();
            continue;
          }
        }
        for (let k = 0; k < take; k++) {
          y += lh;
          emitLine(lines[i + k]!, left(), TEXT_W, i + k === 0 ? indent : 0, node.style !== 'typewriter');
        }
        i += take;
        if (i < lines.length) nextPage();
      }
    };

    node.paragraphs.forEach((p, idx) => {
      if (deferredIll && idx === node.paragraphs.length - 1 && y + deferredIll.h + lh * 2 < bottomLimit - 130) {
        page.items.push({ k: 'ill', id: deferredIll.id, x: left(), y: y + 8, w: TEXT_W, h: deferredIll.h });
        y += deferredIll.h + 20;
        deferredIll = null;
      }
      layParagraph(p, idx === 0);
    });
    if (deferredIll) {
      // sem espaço no meio: coloca após o texto, antes das opções, em página própria se preciso
      if (y + deferredIll.h + 20 > bottomLimit - 140) nextPage();
      page.items.push({ k: 'ill', id: deferredIll.id, x: left(), y: y + 10, w: TEXT_W, h: deferredIll.h });
      y += deferredIll.h + 24;
    }

    // ---- opções (bloco inteiro, sem quebrar)
    if (node.actions.length > 0) {
      type Block = { lines: Line[]; label: string; actionIndex: number; part: 'main' | 'flee'; target: string };
      const blocks: Block[] = [];
      let numAcc = 0;
      node.actions.forEach((a, ai) => {
        const describe = describeAction(a);
        for (const d of describe) {
          numAcc += 1;
          const label = String(numAcc);
          const inlines: Inline[] = [{ t: 'text', s: d.text }];
          const atoms = atomsFromInlines(ctx, inlines, baseFont, size);
          const refW = ctx.w('body', size, ' (pág. 000)');
          atoms.push({ text: '', font: 'body', w: refW - ctx.w('body', size, ' '), joinNext: false, ref: d.target });
          const lines = breakLines(ctx, atoms, TEXT_W - 30, 0, size, false);
          blocks.push({ lines, label, actionIndex: ai, part: d.part, target: d.target });
        }
      });
      const gap = 9;
      const totalH = blocks.reduce((h, b) => h + b.lines.length * lh + gap, 0) + 8;
      if (y + totalH > bottomLimit + 4) nextPage();
      y += 14;
      for (const b of blocks) {
        const top = y;
        b.lines.forEach((ln, idx) => {
          y += lh;
          if (idx === 0) page.items.push({ k: 'text', x: left(), y, text: b.label + ' –', font: 'bold', size });
          emitLine(ln, left() + 30, TEXT_W - 30, 0, false);
        });
        page.hits.push({ actionIndex: b.actionIndex, part: b.part, x: left(), y: top + 2, w: TEXT_W, h: y - top + 4, target: b.target });
        y += gap;
      }
    }
    if (node.ending !== undefined) {
      y += 24;
      const t = 'F I M';
      const tw = ctx.w('num', 30, t);
      if (y > bottomLimit) nextPage();
      page.items.push({ k: 'text', x: left() + (TEXT_W - tw) / 2, y, text: t, font: 'num', size: 30 });
    }
    void effectsToText;
  };

  // ---- front matter
  const frontNodes = graph.order.map((id) => graph.nodes[id]!).filter((n) => n.frontMatter);
  const advNodes = graph.order.map((id) => graph.nodes[id]!).filter((n) => !n.frontMatter);

  // folha de guarda (índice 0)
  const guard = newPage(null, false);
  guard.blank = true;
  for (const n of frontNodes) layNode(n, true);
  if (pages.length % 2 === 1) {
    const b = newPage(null, false);
    b.blank = true;
  }
  const frontCount = pages.length;
  for (const n of advNodes) layNode(n, false);
  if (pages.length % 2 === 1) {
    const b = newPage(null, false);
    b.blank = true;
  }
  const endGuard = newPage(null, false);
  endGuard.blank = true;
  const endGuard2 = newPage(null, false);
  endGuard2.blank = true;

  // ---- rótulos
  pages.forEach((p, i) => {
    if (i === 0 || p === endGuard || p === endGuard2) {
      p.label = '';
    } else if (i < frontCount) {
      p.label = ROMAN[i] ?? String(i);
    } else {
      p.label = String(i - frontCount + 1);
      p.number = i - frontCount + 1;
    }
  });

  // ---- números de seção, folios e referências
  for (const p of pages) {
    for (const it of p.items) {
      if (it.k === 'text' && it.text === '@NUM@') it.text = String(p.number);
    }
    if (p.label && !p.blank && !(p.items.length === 1 && p.items[0]!.k === 'ill')) {
      const fw = ctx.w('folio', 15, p.label);
      p.items.push({ k: 'text', x: textLeft(p.index) + (TEXT_W - fw) / 2, y: FOLIO_Y, text: p.label, font: 'folio', size: 15 });
    } else if (p.label && !p.blank) {
      const fw = ctx.w('folio', 15, p.label);
      p.items.push({ k: 'text', x: textLeft(p.index) + (TEXT_W - fw) / 2, y: FOLIO_Y, text: p.label, font: 'folio', size: 15 });
    }
  }
  for (const { page, item } of pending) {
    const dest = nodePage[item.target];
    const label = dest === undefined ? '?' : pages[dest]!.label;
    const text = `(pág. ${label})`;
    page.items.push({ k: 'text', x: item.x, y: item.y, text, font: 'italic', size: item.size, ink: 'k' });
    page.items.splice(page.items.indexOf(item), 1);
  }
  return { pages, nodePage, nodePages, frontCount, firstAdventure: frontCount };
}

function describeAction(a: Action): { text: string; part: 'main' | 'flee'; target: string }[] {
  switch (a.kind) {
    case 'choice':
      return [{ text: a.text, part: 'main', target: a.target }];
    case 'combat': {
      const out: { text: string; part: 'main' | 'flee'; target: string }[] = [
        { text: `Lute contra ${a.enemy.toLowerCase()} (PERÍCIA ${a.per}, VIGOR ${a.vig}). Se vencer, siga:`, part: 'main', target: a.win },
      ];
      if (a.flee) out.push({ text: `Se preferir fugir (custa ${a.fleeCost ?? 2} de VIGOR), siga:`, part: 'flee', target: a.flee });
      return out;
    }
    case 'test':
      return [
        {
          text: a.test === 'luck' ? 'Teste a sua ESTRELA. Se tiver estrela, siga:' : 'Teste a sua PERÍCIA. Se tiver sucesso, siga:',
          part: 'main',
          target: a.pass,
        },
        { text: 'Se falhar, siga:', part: 'flee', target: a.fail },
      ];
    case 'roll':
      return a.ranges.map((r, i) => ({
        text: `Role ${a.dice === 2 ? 'dois dados' : 'um dado'}. Resultado ${r.min === r.max ? r.min : `${r.min} a ${r.max}`}:`,
        part: i === 0 ? ('main' as const) : ('flee' as const),
        target: r.target,
      }));
  }
}

function layTitle(ctx: Ctx, node: BookNode, page: PageLayout): void {
  // Página de rosto: parágrafos centralizados; primeiro parágrafo = título grande
  let y = 210;
  node.paragraphs.forEach((p, i) => {
    const text = p.inlines.map((x) => (x.t === 'text' ? x.s : '')).join('');
    const size = i === 0 ? 74 : i === 1 ? 20 : 17;
    const font: FontKey = i === 0 ? 'title' : i === 1 ? 'subtitle' : 'body';
    const words = text.split(' ');
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (ctx.w(font, size, t) > TEXT_W && cur) {
        lines.push(cur);
        cur = w;
      } else cur = t;
    }
    if (cur) lines.push(cur);
    for (const ln of lines) {
      const tw = ctx.w(font, size, ln);
      y += size * (i === 0 ? 1.0 : 1.5);
      page.items.push({ k: 'text', x: textLeft(page.index) + (TEXT_W - tw) / 2, y, text: i === 0 ? ln.toUpperCase() : ln, font, size, spacing: i === 0 ? 3 : 0 });
    }
    y += i === 0 ? 30 : 16;
  });
}

// Helpers para uso com o hifenizador
export function makeHyphenator(fn: (w: string) => string): Hyphenate {
  return (word: string) => {
    // preserva pontuação nas extremidades
    const m = word.match(/^([^\p{L}]*)([\p{L}]+(?:-[\p{L}]+)*)([^\p{L}]*)$/u);
    if (!m) return [word];
    const [, pre, core, post] = m;
    if (core!.includes('-')) return [word];
    const parts = fn(core!).split('\u00AD').filter(Boolean);
    if (parts.length <= 1) return [word];
    // mínimo 2 letras antes e 3 depois
    const merged: string[] = [];
    let acc = '';
    for (let i = 0; i < parts.length; i++) {
      acc += parts[i];
      const restLen = parts.slice(i + 1).join('').length;
      if (acc.length >= 2 && (restLen >= 3 || i === parts.length - 1)) {
        merged.push(acc);
        acc = '';
      }
    }
    if (acc) merged[merged.length - 1] = (merged[merged.length - 1] ?? '') + acc;
    if (merged.length <= 1) return [word];
    merged[0] = pre + merged[0]!;
    merged[merged.length - 1] = merged[merged.length - 1]! + post;
    return merged;
  };
}
