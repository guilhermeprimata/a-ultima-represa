import { describe, expect, it } from 'vitest';
import { newState } from '../../src/engine/state';
import { auditPuristAction, auditPuristDeparture, snapshotForPurist } from '../../src/engine/auditor';
import { parseNodes } from '../../src/content/parser';

describe('auditor auxiliar (modo Purista)', () => {
  const [node] = parseNodes(
    `@node teste_aud
@act 1
@day

Texto de teste.

? Opção com senha -> [[dest_a]] {requires: codeword:MOSCA}
? Opção livre -> [[dest_b]]
`,
    't.node.md',
  );

  it('avisa quando escolhe opção com requisito ausente sem bloquear', () => {
    const s = newState();
    s.mode = 'purista';
    const w = auditPuristAction(s, node!.actions[0]);
    expect(w.length).toBe(1);
    expect(w[0]).toMatch(/MOSCA/);
  });

  it('avisa quando esquece de descontar Fim do Dia e quando vigor excede máximo', () => {
    const s = newState();
    s.mode = 'purista';
    const snap = snapshotForPurist(s, node!);
    s.stats.vigor = s.max.vigor + 2;
    const warns = auditPuristDeparture(s, snap, 'dest_b', node!);
    expect(warns.some((m) => m.includes('Fim do Dia'))).toBe(true);
    expect(warns.some((m) => m.includes('VIGOR'))).toBe(true);
  });

  it('fica silencioso quando o jogador purista anota corretamente', () => {
    const s = newState();
    s.mode = 'purista';
    const snap = snapshotForPurist(s, node!);
    s.dia += 1;
    s.stats.agua -= 1;
    s.stats.comida -= 1;
    const warns = auditPuristDeparture(s, snap, 'dest_b', node!);
    expect(warns).toEqual([]);
  });
});
