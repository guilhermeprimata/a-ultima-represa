import { describe, expect, it } from 'vitest';
import { scheduleFlip, smoothstepInv, totalFlipDuration } from '../../src/book/flipScheduler';

describe('flipScheduler (GDD §12.2)', () => {
  it('smoothstepInv é monotônica e inverte S(u)', () => {
    for (const u of [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]) {
      const s = u * u * (3 - 2 * u);
      expect(smoothstepInv(s)).toBeCloseTo(u, 5);
    }
  });

  it('salto longo começa lento, acelera no meio e desacelera no fim', () => {
    const plan = scheduleFlip(1, 45, 400);
    expect(plan.sheets.length).toBe(44);
    expect(totalFlipDuration(44)).toBeLessThanOrEqual(7.0);

    // Monotonicidade dos tempos de partida
    for (let i = 1; i < plan.sheets.length; i++) {
      expect(plan.sheets[i]!.startTime).toBeGreaterThan(plan.sheets[i - 1]!.startTime);
    }

    // Intervalo entre folhas no início e no fim deve ser MAIOR que no meio (lento -> rápido -> lento)
    const dtStart = plan.sheets[1]!.startTime - plan.sheets[0]!.startTime;
    const mid = Math.floor(plan.sheets.length / 2);
    const dtMid = plan.sheets[mid + 1]!.startTime - plan.sheets[mid]!.startTime;
    const last = plan.sheets.length - 1;
    const dtEnd = plan.sheets[last]!.startTime - plan.sheets[last - 1]!.startTime;

    expect(dtStart).toBeGreaterThan(dtMid * 2);
    expect(dtEnd).toBeGreaterThan(dtMid * 2);

    // Duração de voo no meio deve ser menor que nas pontas
    expect(plan.sheets[mid]!.duration).toBeLessThan(plan.sheets[0]!.duration);
    expect(plan.sheets[mid]!.duration).toBeLessThan(plan.sheets[last]!.duration);
  });

  it('limita saltos muito longos a 48 folhas animadas com baixa resolução no meio', () => {
    const plan = scheduleFlip(0, 120, 400);
    expect(plan.sheets.length).toBe(48);
    expect(plan.sheets[0]!.lowRes).toBe(false);
    expect(plan.sheets[24]!.lowRes).toBe(true);
    expect(plan.sheets[47]!.lowRes).toBe(false);
  });

  it('suporta voltar páginas e prefers-reduced-motion', () => {
    const back = scheduleFlip(30, 5, 400);
    expect(back.direction).toBe(-1);
    expect(back.sheets.length).toBe(25);

    const red = scheduleFlip(1, 50, 400, { reducedMotion: true });
    expect(red.sheets.length).toBe(1);
    expect(red.totalDuration).toBeCloseTo(0.6, 2);
  });
});
