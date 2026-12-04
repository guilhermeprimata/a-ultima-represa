import type { GameState } from './state';

export interface AchievementDef {
  id: string;
  symbol: string;
  title: string;
  desc: string;
  check: (s: GameState) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'primeiro_passo',
    symbol: 'I',
    title: 'Primeiro Passo',
    desc: 'Deixou a página 1 e iniciou a busca pela água.',
    check: (s) => s.history.length >= 2,
  },
  {
    id: 'promessa',
    symbol: '☆',
    title: 'Promessa de Irmão',
    desc: 'Fez uma promessa a Nino antes de partir.',
    check: (s) => s.codewords.includes('PROMESSA'),
  },
  {
    id: 'pirata',
    symbol: '⚘',
    title: 'Cão de Uma Orelha',
    desc: 'Resgatou Pirata no bueiro da Linha Morta.',
    check: (s) => s.companions.includes('pirata') || s.codewords.includes('PIRATA'),
  },
  {
    id: 'feira',
    symbol: '⏣',
    title: 'Sob o Sino',
    desc: 'Chegou à Feira do Viaduto das Almas.',
    check: (s) => s.history.some((id) => id.startsWith('feira_')),
  },
  {
    id: 'rio_seco',
    symbol: '⚙',
    title: 'Estrada de Sucata',
    desc: 'Conquistou o respeito dos Cães de Lata no Rio Seco.',
    check: (s) => s.codewords.includes('MOTOR') || s.codewords.includes('LUA'),
  },
  {
    id: 'planta',
    symbol: '⌖',
    title: 'Memória Viva',
    desc: 'Obteve a Planta 7 na Biblioteca do Silêncio.',
    check: (s) => s.codewords.includes('PLANTA') || s.items.includes('planta_7'),
  },
  {
    id: 'faisca',
    symbol: '∿',
    title: 'Rádio Última Hora',
    desc: 'Colocou a transmissão de Faísca no ar.',
    check: (s) => s.codewords.includes('FAISCA') || s.items.includes('radio_de_bolso'),
  },
  {
    id: 'comporta',
    symbol: '▣',
    title: 'Além da Comporta',
    desc: 'Cruzou os muros do Consórcio e viu a Cidade Limpa.',
    check: (s) => s.history.some((id) => id.startsWith('cl_') || id.startsWith('rp_')),
  },
  {
    id: 'arca',
    symbol: '△',
    title: 'A Verdade da Represa',
    desc: 'Descobriu o nível real da represa e a Operação Arca.',
    check: (s) => s.codewords.includes('ARCA'),
  },
  {
    id: 'dedo',
    symbol: '✎',
    title: 'Dedo na Página',
    desc: 'Manteve o dedo na página anterior como nos velhos tempos.',
    check: (s) => s.fingerUsed,
  },
  {
    id: 'final_fonte',
    symbol: '💧',
    title: 'A Fonte',
    desc: 'Abriu a Garganta e trouxe a água de volta à Caldeira.',
    check: (s) => s.ending === '1' || s.ending === '1a' || s.ending === '1b',
  },
  {
    id: 'outro_final',
    symbol: '✦',
    title: 'Outros Destinos',
    desc: 'Alcançou um final alternativo (2, 3, 4 ou 5).',
    check: (s) => s.ending === '2' || s.ending === '3' || s.ending === '4' || s.ending === '5',
  },
];

const STORE_KEY = 'a_ultima_represa_achievements_v1';

export class AchievementStore {
  private unlocked = new Set<string>();

  constructor() {
    this.load();
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const arr = JSON.parse(raw) as unknown;
      if (Array.isArray(arr)) {
        for (const id of arr) if (typeof id === 'string') this.unlocked.add(id);
      }
    } catch {
      /* ignore */
    }
  }

  private save(): void {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify([...this.unlocked]));
    } catch {
      /* ignore */
    }
  }

  public isUnlocked(id: string): boolean {
    return this.unlocked.has(id);
  }

  public count(): { unlocked: number; total: number } {
    return { unlocked: this.unlocked.size, total: ACHIEVEMENTS.length };
  }

  /** Avalia o estado atual e retorna as conquistas recém-desbloqueadas. */
  public evaluate(state: GameState): AchievementDef[] {
    const newly: AchievementDef[] = [];
    for (const a of ACHIEVEMENTS) {
      if (!this.unlocked.has(a.id) && a.check(state)) {
        this.unlocked.add(a.id);
        newly.push(a);
      }
    }
    if (newly.length > 0) this.save();
    return newly;
  }
}
