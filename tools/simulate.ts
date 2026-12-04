import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadGraph, ROOT } from './_load';
import { newState } from '../src/engine/state';
import {
  applyAttributes,
  applyEffects,
  combatRound,
  conditionMet,
  eatRation,
  enterNode,
  newCombat,
  rollAttributes,
  testLuck,
  testSkill,
  useRemedy,
  type StateEvent,
} from '../src/engine/rules';

const g = loadGraph();
const N = Number(process.argv[2] ?? 5000);
const d6 = () => 1 + Math.floor(Math.random() * 6);

function runOnce(profile: 'random' | 'smart'): { ending: string; days: number; deathNode?: string } {
  const s = newState();
  applyAttributes(s, rollAttributes(d6));
  const extras = ['mascara_de_gas', 'kit_medico', 'estilingue'] as const;
  s.items.push(extras[Math.floor(Math.random() * extras.length)]!);

  let cur = 'inicio';
  const visited = new Map<string, number>();

  for (let step = 0; step < 260; step++) {
    const node = g.nodes[cur];
    if (!node) return { ending: 'broken', days: s.dia };
    const cnt = (visited.get(cur) ?? 0) + 1;
    visited.set(cur, cnt);
    if (cnt > 8) return { ending: 'loop', days: s.dia };

    const { redirect } = enterNode(s, node);
    if (node.death) return { ending: 'death', days: s.dia, deathNode: node.id };
    if (node.ending !== undefined) return { ending: `ending_${node.ending}`, days: s.dia };
    if (redirect) return { ending: 'death', days: s.dia, deathNode: redirect };

    // Sobrevivência automática para o perfil "smart"
    if (profile === 'smart') {
      const ev: StateEvent[] = [];
      if (s.stats.vigor <= s.max.vigor - 5 && s.stats.remedios > 0) useRemedy(s, ev);
      if (s.stats.vigor <= s.max.vigor - 4 && s.stats.comida > 1) eatRation(s, ev);
    }

    // Resolve ações do nó
    const combat = node.actions.find((a) => a.kind === 'combat');
    if (combat && combat.kind === 'combat') {
      const c = newCombat(combat.enemy, combat.per, combat.vig, combat.dmg);
      const ev: StateEvent[] = [];
      while (!c.over) {
        combatRound(s, c, { you: [d6(), d6()], foe: [d6(), d6()] }, ev);
      }
      if (!c.won) return { ending: 'death', days: s.dia, deathNode: `combat:${node.id}` };
      cur = combat.win;
      continue;
    }

    const test = node.actions.find((a) => a.kind === 'test');
    if (test && test.kind === 'test') {
      const r = d6() + d6();
      const ev: StateEvent[] = [];
      const res = test.test === 'luck' ? testLuck(s, r, test.mod, ev) : testSkill(s, r, test.mod);
      cur = res.success ? test.pass : test.fail;
      continue;
    }

    const roll = node.actions.find((a) => a.kind === 'roll');
    if (roll && roll.kind === 'roll') {
      const r = roll.dice === 2 ? d6() + d6() : d6();
      const m = roll.ranges.find((x) => r >= x.min && r <= x.max) ?? roll.ranges[0]!;
      cur = m.target;
      continue;
    }

    const choices = node.actions.filter(
      (a): a is Extract<typeof a, { kind: 'choice' }> => a.kind === 'choice' && conditionMet(s, a.requires),
    );
    if (choices.length === 0) return { ending: 'stuck', days: s.dia, deathNode: node.id };

    // Smart prefere opções com requisitos cumpridos (pistas/aliados) e evita revisitar
    let pick = choices[Math.floor(Math.random() * choices.length)]!;
    if (profile === 'smart') {
      const scored = choices.map((c) => ({
        c,
        score: (c.requires.length > 0 ? 3 : 0) - (visited.get(c.target) ?? 0) * 4 + Math.random() * 2,
      }));
      scored.sort((a, b) => b.score - a.score);
      pick = scored[0]!.c;
    }
    const ev: StateEvent[] = [];
    applyEffects(s, pick.effects, ev);
    cur = pick.target;
  }
  return { ending: 'timeout', days: s.dia };
}

function summarize(profile: 'random' | 'smart') {
  const outcomes: Record<string, number> = {};
  const deaths: Record<string, number> = {};
  let totalDays = 0;
  let wins = 0;
  for (let i = 0; i < N; i++) {
    const r = runOnce(profile);
    outcomes[r.ending] = (outcomes[r.ending] ?? 0) + 1;
    totalDays += r.days;
    if (r.ending.startsWith('ending_')) wins++;
    if (r.deathNode) deaths[r.deathNode] = (deaths[r.deathNode] ?? 0) + 1;
  }
  const topDeaths = Object.entries(deaths)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  return { profile, wins, rate: ((wins / N) * 100).toFixed(1) + '%', avgDays: (totalDays / N).toFixed(2), outcomes, topDeaths };
}

const rRand = summarize('random');
const rSmart = summarize('smart');
const report = `# Relatório de Balanceamento (${N} partidas por perfil)\n\n` +
  `## Perfil Aleatório (às cegas)\n- Taxa de finais não-morte: **${rRand.rate}**\n- Dias médios: ${rRand.avgDays}\n- Resultados: \`${JSON.stringify(rRand.outcomes)}\`\n- Top mortes: ${rRand.topDeaths.map(([k, v]) => `${k} (${v})`).join(', ')}\n\n` +
  `## Perfil Sobrevivente (esperto)\n- Taxa de finais não-morte: **${rSmart.rate}**\n- Dias médios: ${rSmart.avgDays}\n- Resultados: \`${JSON.stringify(rSmart.outcomes)}\`\n- Top mortes: ${rSmart.topDeaths.map(([k, v]) => `${k} (${v})`).join(', ')}\n`;

writeFileSync(join(ROOT, 'docs', 'BALANCE.md'), report);
console.log(report);
