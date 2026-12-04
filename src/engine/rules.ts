import type { BookNode, CondTerm, Condition, Effect, StatKey } from '../content/types';
import { WEAPONS, type GameState } from './state';

export type StateEvent =
  | { kind: 'stat'; stat: StatKey; from: number; to: number }
  | { kind: 'codeword'; word: string; on: boolean }
  | { kind: 'item'; id: string; on: boolean }
  | { kind: 'companion'; id: string; on: boolean }
  | { kind: 'rep'; faction: string; from: number; to: number }
  | { kind: 'weapon'; id: string }
  | { kind: 'day'; dia: number }
  | { kind: 'death'; node: string }
  | { kind: 'note'; text: string };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** limites superiores de cada atributo (valores iniciais ou tetos do GDD) */
function statMax(s: GameState, stat: StatKey): number {
  switch (stat) {
    case 'pericia':
    case 'vigor':
    case 'estrela':
      return s.max[stat];
    case 'agua':
    case 'comida':
    case 'municao':
    case 'remedios':
      return s.max[stat];
    case 'contam':
      return 6;
    case 'cargas':
      return 999;
    case 'dia':
      return 99;
  }
}

export function getStat(s: GameState, stat: StatKey): number {
  return stat === 'dia' ? s.dia : s.stats[stat];
}

function setStat(s: GameState, stat: StatKey, v: number, ev: StateEvent[]): void {
  const to = clamp(v, 0, statMax(s, stat));
  const from = getStat(s, stat);
  if (to === from) return;
  if (stat === 'dia') s.dia = to;
  else s.stats[stat] = to;
  ev.push({ kind: 'stat', stat, from, to });
}

export function conditionMet(s: GameState, c: Condition): boolean {
  return c.every((t) => termMet(s, t));
}

function cmp(a: number, op: string, b: number): boolean {
  switch (op) {
    case '>=': return a >= b;
    case '<=': return a <= b;
    case '>': return a > b;
    case '<': return a < b;
    default: return a === b;
  }
}

function termMet(s: GameState, t: CondTerm): boolean {
  switch (t.kind) {
    case 'codeword': return s.codewords.includes(t.word) !== t.negate;
    case 'item': return s.items.includes(t.id) !== t.negate;
    case 'companion': return s.companions.includes(t.id) !== t.negate;
    case 'weapon': return (s.weapon === t.id) !== t.negate;
    case 'stat': return cmp(getStat(s, t.stat), t.op, t.value);
    case 'rep': return cmp(s.rep[t.faction], t.op, t.value);
  }
}

export function clone(s: GameState): GameState {
  return JSON.parse(JSON.stringify(s)) as GameState;
}

export function applyEffect(s: GameState, e: Effect, ev: StateEvent[]): void {
  switch (e.type) {
    case 'stat': {
      if (e.stat === 'dia') return endDay(s, ev);
      setStat(s, e.stat, getStat(s, e.stat) + e.delta, ev);
      return;
    }
    case 'heal': setStat(s, 'vigor', s.stats.vigor + e.amount, ev); return;
    case 'damage': setStat(s, 'vigor', s.stats.vigor - e.amount, ev); return;
    case 'codeword': {
      const has = s.codewords.includes(e.word);
      if (e.on && !has) { s.codewords.push(e.word); ev.push({ kind: 'codeword', word: e.word, on: true }); }
      if (!e.on && has) { s.codewords = s.codewords.filter((w) => w !== e.word); ev.push({ kind: 'codeword', word: e.word, on: false }); }
      return;
    }
    case 'item': {
      const has = s.items.includes(e.id);
      if (e.on && !has) {
        if (s.items.length >= 8) { ev.push({ kind: 'note', text: 'Mochila cheia: largue algo.' }); }
        s.items.push(e.id);
        ev.push({ kind: 'item', id: e.id, on: true });
        // armas viram arma equipada se melhor
        if (e.id === 'estilingue') ev.push({ kind: 'note', text: 'Estilingue: 10 pedras.' });
        if (e.id === 'mascara_de_gas') { /* efeito passivo */ }
        if (e.id === 'kit_medico') setStat(s, 'remedios', s.stats.remedios + 2, ev);
      }
      if (!e.on && has) { s.items = s.items.filter((i) => i !== e.id); ev.push({ kind: 'item', id: e.id, on: false }); }
      return;
    }
    case 'companion': {
      const has = s.companions.includes(e.id);
      if (e.on && !has) {
        if (s.companions.length >= 2) s.companions.shift();
        s.companions.push(e.id);
        ev.push({ kind: 'companion', id: e.id, on: true });
      }
      if (!e.on && has) { s.companions = s.companions.filter((c) => c !== e.id); ev.push({ kind: 'companion', id: e.id, on: false }); }
      return;
    }
    case 'rep': {
      const from = s.rep[e.faction];
      const to = clamp(from + e.delta, -3, 3);
      s.rep[e.faction] = to;
      if (to !== from) ev.push({ kind: 'rep', faction: e.faction, from, to });
      return;
    }
    case 'weapon':
      if (WEAPONS[e.id]) { s.weapon = e.id; ev.push({ kind: 'weapon', id: e.id }); }
      return;
    case 'endday': return endDay(s, ev);
  }
}

export function applyEffects(s: GameState, es: Effect[], ev: StateEvent[]): void {
  for (const e of es) applyEffect(s, e, ev);
}

/** Fim do Dia (☼): consome água e comida; faltas custam vigor. */
export function endDay(s: GameState, ev: StateEvent[]): void {
  s.dia += 1;
  ev.push({ kind: 'day', dia: s.dia });
  if (s.stats.agua > 0) setStat(s, 'agua', s.stats.agua - 1, ev);
  else { setStat(s, 'vigor', s.stats.vigor - 3, ev); ev.push({ kind: 'note', text: 'Sem água: −3 VIGOR.' }); (s as GameState & { _thirst?: boolean })._thirst = true; }
  if (s.stats.comida > 0) setStat(s, 'comida', s.stats.comida - 1, ev);
  else { setStat(s, 'vigor', s.stats.vigor - 2, ev); ev.push({ kind: 'note', text: 'Sem comida: −2 VIGOR.' }); }
}

export function eatRation(s: GameState, ev: StateEvent[]): boolean {
  if (s.stats.comida < 1) return false;
  setStat(s, 'comida', s.stats.comida - 1, ev);
  setStat(s, 'vigor', s.stats.vigor + 3, ev);
  return true;
}

export function useRemedy(s: GameState, ev: StateEvent[]): boolean {
  if (s.stats.remedios < 1) return false;
  setStat(s, 'remedios', s.stats.remedios - 1, ev);
  setStat(s, 'vigor', s.stats.vigor + 4, ev);
  return true;
}

/** nó de destino quando o jogador morre fora de um nó de morte */
export function deathRedirect(s: GameState, thirst: boolean): string | null {
  if (s.stats.contam >= 6) return 'morte_contaminacao';
  if (s.stats.vigor <= 0) return thirst ? 'morte_sede' : 'morte_generica';
  return null;
}

/** Processa a entrada em um nó. Retorna eventos e, se o jogador morreu, o nó de morte a visitar. */
export function enterNode(s: GameState, node: BookNode): { events: StateEvent[]; redirect: string | null } {
  const ev: StateEvent[] = [];
  s.node = node.id;
  s.entered = node.id;
  if (s.history[s.history.length - 1] !== node.id) s.history.push(node.id);
  if (s.history.length > 400) s.history.shift();
  (s as GameState & { _thirst?: boolean })._thirst = false;
  applyEffects(s, node.enter, ev);
  for (const p of node.paragraphs)
    for (const i of p.inlines) if (i.t === 'rule') applyEffects(s, i.effects, ev);
  if (node.endDay) endDay(s, ev);
  if (node.death) {
    s.dead = true;
    s.deathNode = node.id;
    ev.push({ kind: 'death', node: node.id });
    return { events: ev, redirect: null };
  }
  if (node.ending !== undefined) s.ending = node.ending;
  const thirst = (s as GameState & { _thirst?: boolean })._thirst === true;
  const red = deathRedirect(s, thirst);
  return { events: ev, redirect: red };
}

// ---------------------------------------------------------------- testes

export interface TestResult {
  roll: number;
  limit: number;
  success: boolean;
}

/** Teste de Estrela: 2d6 ≤ ESTRELA; sempre custa 1 de ESTRELA. */
export function testLuck(s: GameState, roll: number, mod = 0, ev: StateEvent[] = []): TestResult {
  const limit = s.stats.estrela + mod;
  const success = roll <= limit;
  setStat(s, 'estrela', s.stats.estrela - 1, ev);
  return { roll, limit, success };
}

export function effectivePericia(s: GameState): number {
  return s.stats.pericia - (s.stats.contam >= 3 ? 1 : 0);
}

/** Teste de Perícia: 2d6 ≤ PERÍCIA (não gasta). */
export function testSkill(s: GameState, roll: number, mod = 0): TestResult {
  const limit = effectivePericia(s) + mod;
  return { roll, limit, success: roll <= limit };
}

// ---------------------------------------------------------------- combate

export interface CombatState {
  enemy: string;
  per: number;
  vig: number;
  dmg: number;
  round: number;
  over: boolean;
  won: boolean;
  lastWound: 'foe' | 'you' | null;
  lastDmg: number;
  log: string[];
}

export function newCombat(enemy: string, per: number, vig: number, dmg: number): CombatState {
  return { enemy, per, vig, dmg, round: 0, over: false, won: false, lastWound: null, lastDmg: 0, log: [] };
}

export function playerBonus(s: GameState): number {
  const w = WEAPONS[s.weapon] ?? WEAPONS['faca']!;
  let b = w.ranged ? 0 : w.bonus;
  if (s.companions.includes('pirata')) b += 1;
  if (s.companions.includes('lua')) b += 0;
  return b;
}

export interface RoundInput {
  you: [number, number];
  foe: [number, number];
}

export function combatRound(s: GameState, c: CombatState, r: RoundInput, ev: StateEvent[]): void {
  if (c.over) return;
  c.round += 1;
  const w = WEAPONS[s.weapon] ?? WEAPONS['faca']!;
  const yours = r.you[0] + r.you[1] + effectivePericia(s) + playerBonus(s);
  const theirs = r.foe[0] + r.foe[1] + c.per;
  c.lastWound = null;
  c.lastDmg = 0;
  if (yours > theirs) {
    const d = w.ranged ? 1 : w.dmg;
    c.vig = Math.max(0, c.vig - d);
    c.lastWound = 'foe';
    c.lastDmg = d;
    c.log.push(`Rodada ${c.round}: ${yours} × ${theirs}. Você fere ${c.enemy} (−${d}).`);
  } else if (theirs > yours) {
    c.lastWound = 'you';
    c.lastDmg = c.dmg;
    setStat(s, 'vigor', s.stats.vigor - c.dmg, ev);
    c.log.push(`Rodada ${c.round}: ${yours} × ${theirs}. ${c.enemy} fere você (−${c.dmg}).`);
  } else {
    c.log.push(`Rodada ${c.round}: ${yours} × ${theirs}. Empate.`);
  }
  if (c.vig <= 0) { c.over = true; c.won = true; }
  if (s.stats.vigor <= 0) { c.over = true; c.won = false; }
}

/** Estrela no combate (opcional, depois de uma ferida). */
export function combatLuck(s: GameState, c: CombatState, roll: number, ev: StateEvent[]): TestResult | null {
  if (!c.lastWound) return null;
  const t = testLuck(s, roll, 0, ev);
  if (c.lastWound === 'foe') {
    const delta = t.success ? 1 : -1;
    c.vig = Math.max(0, c.vig - delta);
    c.log.push(t.success ? 'Estrela: o golpe é mais fundo (−1 extra).' : 'Sem estrela: o golpe só raspa (+1 para o inimigo).');
    if (c.vig <= 0) { c.over = true; c.won = true; }
  } else {
    const delta = t.success ? -1 : 1;
    setStat(s, 'vigor', s.stats.vigor - delta, ev);
    c.log.push(t.success ? 'Estrela: você amortece o golpe (+1 VIGOR).' : 'Sem estrela: o golpe pega pior (−1 VIGOR).');
    if (s.stats.vigor <= 0) { c.over = true; c.won = false; }
  }
  c.lastWound = null;
  return t;
}

/** Disparo: gasta 1 munição; teste de Perícia; dano 1d6+2 (d6 = primeiro dado). */
export function shoot(s: GameState, c: CombatState, dice: [number, number], ev: StateEvent[]): { ok: boolean; hit: boolean } {
  if (s.stats.municao < 1) return { ok: false, hit: false };
  setStat(s, 'municao', s.stats.municao - 1, ev);
  const bonus = s.weapon === 'espingarda' ? 1 : 0;
  const t = testSkill(s, dice[0] + dice[1], bonus);
  if (t.success) {
    const d = dice[0] + (s.weapon === 'espingarda' ? 3 : 2);
    c.vig = Math.max(0, c.vig - d);
    c.log.push(`Tiro certeiro (−${d}).`);
    if (c.vig <= 0) { c.over = true; c.won = true; }
  } else c.log.push('O tiro erra.');
  return { ok: true, hit: t.success };
}

export function flee(s: GameState, cost: number, ev: StateEvent[]): void {
  setStat(s, 'vigor', s.stats.vigor - cost, ev);
}

// ---------------------------------------------------------------- criação

export function rollAttributes(d6: () => number): { pericia: number; vigor: number; estrela: number } {
  return { pericia: d6() + 6, vigor: d6() + d6() + 12, estrela: d6() + 6 };
}

export function applyAttributes(s: GameState, a: { pericia: number; vigor: number; estrela: number }): void {
  s.stats.pericia = s.max.pericia = a.pericia;
  s.stats.vigor = s.max.vigor = a.vigor;
  s.stats.estrela = s.max.estrela = a.estrela;
}
