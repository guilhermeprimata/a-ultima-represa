import { describe, expect, it } from 'vitest';
import { newState } from '../../src/engine/state';
import {
  applyEffect,
  combatLuck,
  combatRound,
  conditionMet,
  endDay,
  enterNode,
  newCombat,
  testLuck,
  testSkill,
  type StateEvent,
} from '../../src/engine/rules';
import { parseCondition, parseNodes } from '../../src/content/parser';

describe('efeitos', () => {
  it('respeita limites de atributos', () => {
    const s = newState();
    const ev: StateEvent[] = [];
    applyEffect(s, { type: 'stat', stat: 'agua', delta: 10 }, ev);
    expect(s.stats.agua).toBe(s.max.agua);
    applyEffect(s, { type: 'stat', stat: 'vigor', delta: -99 }, ev);
    expect(s.stats.vigor).toBe(0);
  });
  it('palavras-chave e itens', () => {
    const s = newState();
    const ev: StateEvent[] = [];
    applyEffect(s, { type: 'codeword', word: 'MOSCA', on: true }, ev);
    applyEffect(s, { type: 'codeword', word: 'MOSCA', on: true }, ev);
    expect(s.codewords).toEqual(['MOSCA']);
    expect(conditionMet(s, parseCondition('codeword:MOSCA & agua>=1', 'x', 1))).toBe(true);
    expect(conditionMet(s, parseCondition('!codeword:MOSCA', 'x', 1))).toBe(false);
  });
  it('companheiros: no máximo 2', () => {
    const s = newState();
    const ev: StateEvent[] = [];
    for (const id of ['a', 'b', 'c']) applyEffect(s, { type: 'companion', id, on: true }, ev);
    expect(s.companions.length).toBe(2);
  });
});

describe('fim do dia', () => {
  it('consome e penaliza', () => {
    const s = newState();
    const ev: StateEvent[] = [];
    endDay(s, ev);
    expect(s.stats.agua).toBe(1);
    expect(s.dia).toBe(2);
    endDay(s, ev);
    endDay(s, ev);
    expect(s.stats.vigor).toBeLessThan(s.max.vigor);
  });
});

describe('testes', () => {
  it('Estrela gasta 1 sempre', () => {
    const s = newState();
    const r = testLuck(s, 12);
    expect(r.success).toBe(false);
    expect(s.stats.estrela).toBe(s.max.estrela - 1);
    const t = testLuck(s, 2);
    expect(t.success).toBe(true);
  });
  it('Perícia não gasta', () => {
    const s = newState();
    expect(testSkill(s, 9).success).toBe(true);
    expect(testSkill(s, 10).success).toBe(false);
    expect(s.stats.pericia).toBe(9);
  });
});

describe('combate', () => {
  it('você vence com dados altos e o vigor do inimigo nunca fica negativo', () => {
    const s = newState();
    const c = newCombat('rato', 5, 3, 1);
    const ev: StateEvent[] = [];
    for (let i = 0; i < 6 && !c.over; i++) combatRound(s, c, { you: [6, 6], foe: [1, 1] }, ev);
    expect(c.over && c.won).toBe(true);
    expect(c.vig).toBe(0);
  });
  it('derrota quando o vigor chega a 0', () => {
    const s = newState();
    s.stats.vigor = 2;
    const c = newCombat('x', 12, 10, 2);
    const ev: StateEvent[] = [];
    combatRound(s, c, { you: [1, 1], foe: [6, 6] }, ev);
    expect(c.over && !c.won).toBe(true);
    expect(s.stats.vigor).toBe(0);
  });
  it('estrela no combate', () => {
    const s = newState();
    const c = newCombat('x', 5, 10, 2);
    const ev: StateEvent[] = [];
    combatRound(s, c, { you: [6, 6], foe: [1, 1] }, ev);
    const before = c.vig;
    combatLuck(s, c, 2, ev);
    expect(c.vig).toBe(before - 1);
  });
});

describe('entrada de nó', () => {
  const src = `@node n\n@act 1\n@day\n\nTexto {{agua -1; codeword +ABC}}\n\n? ir -> [[n]]\n`;
  it('aplica efeitos inline e fim do dia', () => {
    const [node] = parseNodes(src, 't');
    const s = newState();
    const { events } = enterNode(s, node!);
    expect(s.codewords).toContain('ABC');
    expect(events.some((e) => e.kind === 'day')).toBe(true);
  });
  it('morte por vigor redireciona', () => {
    const [node] = parseNodes(src, 't');
    const s = newState();
    s.stats.vigor = 0;
    const { redirect } = enterNode(s, node!);
    expect(redirect).toBe('morte_generica');
  });
});
