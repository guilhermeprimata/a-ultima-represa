import type { Action, BookNode, CondTerm } from '../content/types';
import { itemLabel } from '../content/effectText';
import type { GameState } from './state';
import { conditionMet } from './rules';

/**
 * Auditor Auxiliar de Regras (opcional, para o modo Purista).
 * Nunca bloqueia o jogador — apenas emite avisos discretos quando algo foge às regras do livro.
 */
export interface PuristSnapshot {
  nodeId: string;
  dia: number;
  agua: number;
  comida: number;
  hadEndDay: boolean;
}

export function describeTerm(t: CondTerm): string {
  switch (t.kind) {
    case 'codeword':
      return t.negate ? `não ter a palavra-chave ${t.word}` : `palavra-chave ${t.word}`;
    case 'item':
      return t.negate ? `não carregar ${itemLabel(t.id)}` : `item ${itemLabel(t.id)}`;
    case 'companion':
      return t.negate ? `não estar com ${itemLabel(t.id)}` : `companheiro ${itemLabel(t.id)}`;
    case 'weapon':
      return t.negate ? `não usar ${itemLabel(t.id)}` : `arma ${itemLabel(t.id)}`;
    case 'stat':
      return `${t.stat.toUpperCase()} ${t.op} ${t.value}`;
    case 'rep':
      return `reputação com ${t.faction} ${t.op} ${t.value}`;
  }
}

/** Retorna texto legível explicando por que uma opção está indisponível (vazio se disponível). */
export function describeMissingRequirements(state: GameState, action: Action | undefined): string {
  if (!action) return '';
  if (action.kind === 'choice' && action.requires.length > 0 && !conditionMet(state, action.requires)) {
    const missing = action.requires
      .filter((t) => !conditionMet(state, [t]))
      .map(describeTerm)
      .join(' e ');
    return `Requer: ${missing}`;
  }
  return '';
}

export function snapshotForPurist(state: GameState, node: BookNode | null): PuristSnapshot {
  const inlineEndDay = node
    ? node.paragraphs.some((p) => p.inlines.some((i) => i.t === 'rule' && i.effects.some((e) => e.type === 'endday')))
    : false;
  return {
    nodeId: node?.id ?? state.node,
    dia: state.dia,
    agua: state.stats.agua,
    comida: state.stats.comida,
    hadEndDay: Boolean(node?.endDay || inlineEndDay),
  };
}

/** Verifica se a ação clicada no modo Purista cumpre as regras declaradas no livro. */
export function auditPuristAction(state: GameState, action: Action | undefined): string[] {
  const warns: string[] = [];
  if (!action) return warns;

  if (action.kind === 'choice' && action.requires.length > 0 && !conditionMet(state, action.requires)) {
    const missing = action.requires
      .filter((t) => !conditionMet(state, [t]))
      .map(describeTerm)
      .join(', ');
    warns.push(`Auditor: esta opção exige ${missing} (não consta no seu caderno).`);
  }
  return warns;
}

/** Verifica inconsistências nas anotações ao sair de um nó no modo Purista. */
export function auditPuristDeparture(
  state: GameState,
  snap: PuristSnapshot | null,
  nextNodeId: string | null,
  fromNode: BookNode | null,
): string[] {
  const warns: string[] = [];

  if (state.stats.vigor > state.max.vigor) {
    warns.push(`Auditor: VIGOR (${state.stats.vigor}) está acima do máximo inicial (${state.max.vigor}).`);
  }
  if (state.stats.estrela > state.max.estrela) {
    warns.push(`Auditor: ESTRELA (${state.stats.estrela}) está acima do máximo inicial (${state.max.estrela}).`);
  }
  if (state.stats.pericia > state.max.pericia) {
    warns.push(`Auditor: PERÍCIA (${state.stats.pericia}) está acima do máximo inicial (${state.max.pericia}).`);
  }
  if (state.stats.vigor <= 0 && !fromNode?.death) {
    warns.push('Auditor: seu VIGOR chegou a 0 — pelas regras, a aventura terminaria aqui.');
  }
  if (state.stats.contam >= 6 && !fromNode?.death) {
    warns.push('Auditor: CONTAMINAÇÃO chegou a 6 — pelas regras, a aventura terminaria aqui.');
  }

  if (snap?.hadEndDay && state.dia === snap.dia && state.stats.agua === snap.agua && state.stats.comida === snap.comida) {
    warns.push('Auditor: esta seção tinha Fim do Dia (☼) — lembre-se de marcar +1 dia e descontar 1 Água e 1 Comida.');
  }

  if (fromNode && nextNodeId && !fromNode.frontMatter && fromNode.actions.length > 0) {
    const validTargets = new Set<string>();
    for (const a of fromNode.actions) {
      if (a.kind === 'choice') validTargets.add(a.target);
      else if (a.kind === 'combat') {
        validTargets.add(a.win);
        if (a.flee) validTargets.add(a.flee);
      } else if (a.kind === 'test') {
        validTargets.add(a.pass);
        validTargets.add(a.fail);
      } else {
        for (const r of a.ranges) validTargets.add(r.target);
      }
    }
    if (!validTargets.has(nextNodeId) && nextNodeId !== fromNode.id) {
      warns.push('Auditor: você folheou para uma página fora das opções da seção anterior.');
    }
  }

  return warns;
}
