// Agendador matemático da passagem multi-página (GDD §12.2)
// Começa lenta, acelera no meio do caminho e desacelera ao se aproximar do destino.

export interface ScheduledSheet {
  /** índice 0..count-1 na sequência animada */
  slot: number;
  /** instante de partida (s) */
  startTime: number;
  /** duração do voo desta folha (s) */
  duration: number;
  /** página da frente (lado direito antes de virar, ou esquerdo voltando) */
  frontPage: number;
  /** página do verso */
  backPage: number;
  /** usar textura de baixa resolução para folhas do meio em saltos longos */
  lowRes: boolean;
  /** leve variação orgânica de ângulo de dobra e raio */
  tiltJitter: number;
  liftJitter: number;
}

export interface FlipPlan {
  fromSpread: number;
  toSpread: number;
  direction: 1 | -1;
  totalDuration: number;
  sheets: ScheduledSheet[];
}

/** Inversa exata da smoothstep S(u) = u^2 * (3 - 2u) no intervalo [0, 1]. */
export function smoothstepInv(y: number): number {
  const c = Math.max(0, Math.min(1, y));
  return 0.5 - Math.sin(Math.asin(1 - 2 * c) / 3);
}

/** Duração total da sequência de n folhas (GDD §12.2). */
export function totalFlipDuration(n: number): number {
  if (n <= 0) return 0;
  return Math.min(0.8 + 0.55 * Math.pow(n, 0.6), 7.0);
}

function detRand(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Planeja a passagem de páginas do spread atual (par de páginas) ao spread destino.
 * Cada spread k mostra as páginas (2k, 2k+1).
 */
export function scheduleFlip(
  fromSpread: number,
  toSpread: number,
  maxPageIndex: number,
  opts?: { reducedMotion?: boolean; maxSheets?: number },
): FlipPlan {
  const diff = toSpread - fromSpread;
  const direction: 1 | -1 = diff >= 0 ? 1 : -1;
  const realCount = Math.abs(diff);

  if (realCount === 0) {
    return { fromSpread, toSpread, direction, totalDuration: 0, sheets: [] };
  }

  if (opts?.reducedMotion) {
    const front = direction === 1 ? fromSpread * 2 + 1 : fromSpread * 2;
    const back = direction === 1 ? toSpread * 2 : toSpread * 2 + 1;
    return {
      fromSpread,
      toSpread,
      direction,
      totalDuration: 0.6,
      sheets: [
        {
          slot: 0,
          startTime: 0,
          duration: 0.6,
          frontPage: Math.max(0, Math.min(maxPageIndex, front)),
          backPage: Math.max(0, Math.min(maxPageIndex, back)),
          lowRes: false,
          tiltJitter: 0,
          liftJitter: 0,
        },
      ],
    };
  }

  const maxSheets = opts?.maxSheets ?? 48;
  const count = Math.min(realCount, maxSheets);
  const T = totalFlipDuration(realCount);
  const sheets: ScheduledSheet[] = [];

  // Mapeia os slots 0..count-1 para spreads reais entre fromSpread e toSpread
  for (let i = 0; i < count; i++) {
    const u = count === 1 ? 0 : i / count;
    const startTime = count === 1 ? 0 : T * smoothstepInv(u);
    // Duração de voo de cada folha: lenta nas pontas (0.85s), rápida no meio (0.28s)
    const d = count === 1 ? 0.72 : 0.85 - 0.57 * Math.sin(Math.PI * ((i + 0.5) / count));

    // Spread real representado por esta folha
    const step =
      count === realCount
        ? i
        : i < 6
          ? i
          : i >= count - 6
            ? realCount - (count - i)
            : Math.round((i / (count - 1)) * (realCount - 1));

    const curSpread = fromSpread + direction * step;
    const nextSpread = curSpread + direction;
    const front = direction === 1 ? curSpread * 2 + 1 : curSpread * 2;
    const back = direction === 1 ? nextSpread * 2 : nextSpread * 2 + 1;
    const lowRes = realCount > 12 && i >= 6 && i < count - 6;

    sheets.push({
      slot: i,
      startTime,
      duration: d,
      frontPage: Math.max(0, Math.min(maxPageIndex, front)),
      backPage: Math.max(0, Math.min(maxPageIndex, back)),
      lowRes,
      tiltJitter: (detRand(i * 3 + 1) - 0.5) * 0.14,
      liftJitter: (detRand(i * 5 + 2) - 0.5) * 0.08,
    });
  }

  const last = sheets[sheets.length - 1]!;
  const totalDuration = last.startTime + last.duration;

  return { fromSpread, toSpread, direction, totalDuration, sheets };
}
