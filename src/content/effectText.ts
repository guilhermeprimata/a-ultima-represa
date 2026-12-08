import type { Effect } from './types';

const STAT_NAME: Record<string, [string, string]> = {
  pericia: ['PERÍCIA', 'f'],
  vigor: ['VIGOR', 'm'],
  estrela: ['ESTRELA', 'f'],
  agua: ['ÁGUA', 'f'],
  comida: ['COMIDA', 'f'],
  municao: ['MUNIÇÃO', 'f'],
  remedios: ['REMÉDIOS', 'm'],
  cargas: ['CARGAS', 'f'],
  contam: ['CONTAMINAÇÃO', 'f'],
  dia: ['DIA', 'm'],
};

const FACTION_NAME: Record<string, string> = {
  consorcio: 'o Consórcio',
  caes: 'os Cães de Lata',
  igreja: 'a Igreja do Último Dilúvio',
  toupeiras: 'os Toupeiras',
  queimados: 'os Queimados',
  feira: 'a Feira',
};

const KNOWN_LABELS: Record<string, string> = {
  carta_da_vo: 'Carta da Vó',
  mapa_da_vo: 'Mapa da Vó',
  lanterna_dinamo: 'Lanterna de dínamo',
  mascara_de_gas: 'Máscara de gás',
  kit_medico: 'Kit médico',
  estilingue: 'Estilingue',
  uniforme_azul: 'Uniforme azul rasgado',
  passe_da_comporta: 'Passe da Comporta',
  livro_de_anesia: 'Livro de Anésia',
  planta_7: 'Planta 7',
  chave_da_valvula: 'Chave da válvula',
  radio_de_bolso: 'Rádio de bolso',
  maos: 'Mãos nuas',
  faca: 'Faca',
  facao: 'Facão',
  cano: 'Cano de ferro',
  machadinha: 'Machadinha',
  revolver: 'Revólver',
  espingarda: 'Espingarda',
  pirata: 'Pirata',
  mosca: 'Mosca',
  lua: 'Lua',
  candida: 'Irmã Cândida',
  damiao: 'Damião',
};

function titleCase(id: string): string {
  return id
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function itemLabel(id: string): string {
  return KNOWN_LABELS[id.toLowerCase()] ?? titleCase(id);
}

export function effectToText(e: Effect): string {
  switch (e.type) {
    case 'stat': {
      const n = STAT_NAME[e.stat]!;
      if (e.stat === 'dia') return 'Marque o fim de um dia (☼).';
      if (e.delta < 0) return `Perca ${-e.delta} de ${n[0]}.`;
      return `Ganhe ${e.delta} de ${n[0]}.`;
    }
    case 'codeword':
      return e.on ? `Anote a palavra-chave ${e.word}.` : `Risque a palavra-chave ${e.word}.`;
    case 'item':
      return e.on ? `Pegue: ${itemLabel(e.id)}.` : `Perca: ${itemLabel(e.id)}.`;
    case 'rep':
      return e.delta >= 0
        ? `Sua reputação com ${FACTION_NAME[e.faction]} sobe ${e.delta}.`
        : `Sua reputação com ${FACTION_NAME[e.faction]} cai ${-e.delta}.`;
    case 'companion':
      return e.on ? `${itemLabel(e.id)} passa a acompanhar você.` : `${itemLabel(e.id)} deixa de acompanhar você.`;
    case 'weapon':
      return `Passe a usar: ${itemLabel(e.id)}.`;
    case 'endday':
      return 'Marque o fim de um dia (☼): consuma 1 ÁGUA e 1 COMIDA.';
    case 'heal':
      return `Recupere ${e.amount} de VIGOR.`;
    case 'damage':
      return `Perca ${e.amount} de VIGOR.`;
  }
}

export function effectsToText(es: Effect[]): string {
  return es.map(effectToText).join(' ');
}
