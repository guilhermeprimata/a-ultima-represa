import type { Faction, StatKey } from '../content/types';

export type Gender = 'o' | 'a';
export type PlayMode = 'assistido' | 'purista';

export interface GameState {
  schemaVersion: 1;
  name: string;
  gender: Gender;
  mode: PlayMode;
  started: boolean;
  /** valores atuais */
  stats: Record<Exclude<StatKey, 'dia'>, number>;
  /** valores iniciais (máximos) */
  max: Record<'pericia' | 'vigor' | 'estrela' | 'agua' | 'comida' | 'municao' | 'remedios', number>;
  dia: number;
  rep: Record<Faction, number>;
  codewords: string[];
  items: string[];
  companions: string[];
  weapon: string;
  node: string;
  history: string[];
  fingerUsed: boolean;
  /** nós cuja entrada já foi processada (evita reaplicar efeitos ao recarregar) */
  entered: string | null;
  /** notas livres do caderno */
  notes: string;
  /** traços de desenho do caderno (serializados) */
  drawing: [number, number, number][][];
  /** registro do caderno: linhas escritas automaticamente */
  log: LogEntry[];
  dead: boolean;
  deathNode?: string;
  ending?: string;
}

export interface LogEntry {
  id: number;
  tab: 'ficha' | 'mochila' | 'palavras' | 'dias' | 'reputacao' | 'combate';
  text: string;
  /** valor riscado (alteração numérica) */
  strike?: string;
}

export const MAX_COMPANIONS = 2;
export const BACKPACK_SLOTS = 8;

export function newState(): GameState {
  return {
    schemaVersion: 1,
    name: '',
    gender: 'a',
    mode: 'assistido',
    started: false,
    stats: { pericia: 9, vigor: 18, estrela: 9, agua: 2, comida: 2, municao: 0, remedios: 1, cargas: 3, contam: 0 },
    max: { pericia: 9, vigor: 18, estrela: 9, agua: 6, comida: 6, municao: 12, remedios: 4 },
    dia: 1,
    rep: { consorcio: 0, caes: -1, igreja: 0, toupeiras: 0, queimados: -2, feira: 1 },
    codewords: [],
    items: ['carta_da_vo', 'lanterna_dinamo'],
    companions: [],
    weapon: 'faca',
    node: 'inicio',
    history: [],
    fingerUsed: false,
    entered: null,
    notes: '',
    drawing: [],
    log: [],
    dead: false,
  };
}

export const WEAPONS: Record<string, { name: string; bonus: number; dmg: number; ranged?: boolean }> = {
  maos: { name: 'Mãos nuas', bonus: -2, dmg: 1 },
  faca: { name: 'Faca', bonus: 0, dmg: 2 },
  facao: { name: 'Facão', bonus: 1, dmg: 2 },
  cano: { name: 'Cano de ferro', bonus: 1, dmg: 2 },
  machadinha: { name: 'Machadinha', bonus: 0, dmg: 3 },
  revolver: { name: 'Revólver', bonus: 0, dmg: 2, ranged: true },
  espingarda: { name: 'Espingarda', bonus: 0, dmg: 3, ranged: true },
  estilingue: { name: 'Estilingue', bonus: 0, dmg: 2, ranged: true },
};

export function serialize(s: GameState): string {
  return JSON.stringify(s);
}

export function deserialize(src: string): GameState | null {
  try {
    const o = JSON.parse(src) as GameState;
    if (o.schemaVersion !== 1) return null;
    return { ...newState(), ...o };
  } catch {
    return null;
  }
}
