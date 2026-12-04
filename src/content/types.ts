// Tipos compartilhados entre compilador, paginador, motor e interface.

export type StatKey =
  | 'pericia'
  | 'vigor'
  | 'estrela'
  | 'agua'
  | 'comida'
  | 'municao'
  | 'remedios'
  | 'cargas'
  | 'contam'
  | 'dia';

export const STAT_KEYS: StatKey[] = [
  'pericia',
  'vigor',
  'estrela',
  'agua',
  'comida',
  'municao',
  'remedios',
  'cargas',
  'contam',
  'dia',
];

export const FACTIONS = ['consorcio', 'caes', 'igreja', 'toupeiras', 'queimados', 'feira'] as const;
export type Faction = (typeof FACTIONS)[number];

export type Effect =
  | { type: 'stat'; stat: StatKey; delta: number }
  | { type: 'codeword'; word: string; on: boolean }
  | { type: 'item'; id: string; on: boolean }
  | { type: 'rep'; faction: Faction; delta: number }
  | { type: 'companion'; id: string; on: boolean }
  | { type: 'weapon'; id: string }
  | { type: 'endday' }
  | { type: 'heal'; amount: number }
  | { type: 'damage'; amount: number };

export type CondTerm =
  | { kind: 'codeword'; word: string; negate: boolean }
  | { kind: 'item'; id: string; negate: boolean }
  | { kind: 'companion'; id: string; negate: boolean }
  | { kind: 'weapon'; id: string; negate: boolean }
  | { kind: 'stat'; stat: StatKey; op: '>=' | '<=' | '>' | '<' | '=='; value: number }
  | { kind: 'rep'; faction: Faction; op: '>=' | '<=' | '>' | '<' | '=='; value: number };

export type Condition = CondTerm[];

export type Placement = 'full' | 'half-top' | 'half-bottom' | 'vignette';

export interface Illustration {
  id: string;
  placement: Placement;
}

/** Trecho de texto de um parágrafo (inline). */
export type Inline =
  | { t: 'text'; s: string; bold?: boolean; italic?: boolean }
  | { t: 'rule'; effects: Effect[]; label: string };

export interface Paragraph {
  inlines: Inline[];
  /** parágrafo de diálogo/citação, opcional (apenas estético) */
  quote?: boolean;
}

export interface Choice {
  kind: 'choice';
  text: string;
  target: string;
  requires: Condition;
  effects: Effect[];
}

export interface CombatAction {
  kind: 'combat';
  enemy: string;
  per: number;
  vig: number;
  dmg: number;
  win: string;
  flee?: string;
  fleeCost?: number;
  ranged?: boolean;
}

export interface TestAction {
  kind: 'test';
  test: 'luck' | 'skill';
  pass: string;
  fail: string;
  /** modificador no limiar (ex.: +1 facilita) */
  mod: number;
}

export interface RollAction {
  kind: 'roll';
  dice: 1 | 2;
  ranges: { min: number; max: number; target: string }[];
}

export type Action = Choice | CombatAction | TestAction | RollAction;

export interface BookNode {
  id: string;
  act: number;
  file: string;
  style: 'normal' | 'typewriter' | 'title';
  illustration?: Illustration;
  enter: Effect[];
  endDay: boolean;
  death: boolean;
  ending?: string;
  /** nó sem número de seção grande (front matter) */
  frontMatter?: boolean;
  title?: string;
  paragraphs: Paragraph[];
  actions: Action[];
}

export interface ItemDef {
  id: string;
  name: string;
  desc: string;
}

export interface BookGraph {
  nodes: Record<string, BookNode>;
  order: string[];
  items: Record<string, ItemDef>;
}

export class ContentError extends Error {
  constructor(
    public file: string,
    public line: number,
    msg: string,
  ) {
    super(`${file}:${line}: ${msg}`);
  }
}
