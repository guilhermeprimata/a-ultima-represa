import './styles.css';
import * as THREE from 'three';
import type { Action, BookGraph, BookNode } from './content/types';
import { PAGE_H, PAGE_W, type Book, type Hit, type PageLayout } from './book/layout';
import { deserialize, newState, serialize, type GameState } from './engine/state';
import {
  applyAttributes,
  applyEffects,
  combatLuck,
  combatRound,
  conditionMet,
  eatRation,
  enterNode,
  flee,
  newCombat,
  shoot,
  testLuck,
  testSkill,
  useRemedy,
  type CombatState,
  type StateEvent,
} from './engine/rules';
import {
  auditPuristAction,
  auditPuristDeparture,
  describeMissingRequirements,
  snapshotForPurist,
  type PuristSnapshot,
} from './engine/auditor';
import { itemLabel } from './content/effectText';
import type { OptionBadge } from './book/bookMesh';
import { PagePrinter, type Quality } from './print/pagePrinter';
import { DeskScene } from './desk/scene';
import { SoundEngine, type DroneMood } from './audio/sound';
import { NotebookView } from './notebook/notebookView';
import { MenuView, openCharacterSheet } from './ui/menuView';
import { AchievementStore } from './engine/achievements';
import { DeskBottomBar } from './ui/achievementsBar';

const SAVE_KEY = 'a_ultima_represa_save_v1';

async function bootstrap() {
  const app = document.getElementById('app')!;
  const params = new URLSearchParams(window.location.search);

  await document.fonts.ready;

  const win = window as unknown as { __EMBEDDED_GRAPH__?: BookGraph; __EMBEDDED_BOOK__?: Book };
  let graph: BookGraph;
  let book: Book;
  if (win.__EMBEDDED_GRAPH__ && win.__EMBEDDED_BOOK__) {
    graph = win.__EMBEDDED_GRAPH__;
    book = win.__EMBEDDED_BOOK__;
  } else {
    const [graphRes, bookRes] = await Promise.all([fetch('/book.graph.json'), fetch('/book.pages.json')]);
    graph = (await graphRes.json()) as BookGraph;
    book = (await bookRes.json()) as Book;
  }

  // Modo debug de papel/tinta (GDD / Prompts 3 e 4)
  if (params.get('debug') === 'ink') {
    await runInkDebug(app, book);
    return;
  }

  let state: GameState = loadSave() ?? newState();
  const sound = new SoundEngine();
  const achievements = new AchievementStore();
  const printer = new PagePrinter({ quality: 'alta', cleanPaper: false, gender: state.gender });
  const desk = new DeskScene(app, (intensity) => sound.playDiceHit(intensity));

  const bottomBar = new DeskBottomBar(achievements, {
    onZoomStep: (delta) => desk.adjustZoom(delta),
    onZoomReset: () => desk.resetZoom(),
    onFocusSide: (side) => desk.focusPage(side),
  });
  desk.onZoomChange = (z) => bottomBar.setZoomPercent(z);

  // Inicia o drone procedural na primeira interação do usuário
  const unlockAudio = () => {
    sound.startDrone();
    window.removeEventListener('pointerdown', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
  };
  window.addEventListener('pointerdown', unlockAudio);
  window.addEventListener('keydown', unlockAudio);

  // Marca de dedo na página (se o jogador usou "Dedo na página")
  let fingerMarkedPage = -1;
  // Auditor auxiliar de regras (opcional no modo Purista; nunca bloqueia)
  let auditorEnabled = true;
  let puristSnap: PuristSnapshot | null = null;
  let viewingFrontMatter = false;

  // Estado de teste / combate pendente no nó atual
  let activeCombat: {
    action: Extract<Action, { kind: 'combat' }>;
    state: CombatState;
  } | null = null;
  let resolvedTestTarget: string | null = null;

  const totalSpreads = Math.ceil(book.pages.length / 2);
  let currentSpread = Math.floor((book.nodePage[state.node] ?? book.firstAdventure) / 2);

  const notebook = new NotebookView(() => state, {
    onStateChange: () => {
      printer.setOptions({ gender: state.gender });
      saveGame();
      void refreshCurrentSpread();
    },
    onEatRation: () => {
      const ev: StateEvent[] = [];
      if (eatRation(state, ev)) {
        handleEvents(ev);
        sound.playPencil();
        menu.showToast('Comeu 1 ração (+3 VIGOR)');
      }
    },
    onUseRemedy: () => {
      const ev: StateEvent[] = [];
      if (useRemedy(state, ev)) {
        handleEvents(ev);
        sound.playPencil();
        menu.showToast('Usou 1 remédio (+4 VIGOR)');
      }
    },
    onCombatRound: () => void runCombatRound(),
    onCombatLuck: () => void runCombatLuck(),
    onCombatShoot: () => void runCombatShoot(),
    onCombatFlee: () => runCombatFlee(),
    onSoundClick: () => sound.playPenClick(),
  });
  notebook.setItemsCatalog(graph.items);

  const menu = new MenuView({
    onNewGame: () => startNewGameFlow(),
    onToggleMode: () => {
      state.mode = state.mode === 'assistido' ? 'purista' : 'assistido';
      if (state.mode === 'purista') {
        puristSnap = snapshotForPurist(state, graph.nodes[state.node] ?? null);
      }
      saveGame();
      updateDisabledOverlays();
      updatePageTurnVisuals();
      refreshMenu();
      notebook.render();
      menu.showToast(
        state.mode === 'assistido'
          ? 'Modo Assistido: caderno automático e opções guiadas.'
          : 'Modo Purista: livro solto, anotações manuais (auditor opcional no menu).',
      );
    },
    onToggleAuditor: () => {
      auditorEnabled = !auditorEnabled;
      refreshMenu();
      menu.showToast(`Auditor auxiliar de regras: ${auditorEnabled ? 'Ligado' : 'Desligado'}`);
    },
    onJumpToPage: () => {
      const raw = window.prompt('Ir para qual número de página? (ex.: 12)');
      if (!raw) return;
      const label = raw.trim();
      const idx = book.pages.findIndex((p) => p.label === label);
      if (idx < 0) {
        menu.showToast(`Página "${label}" não encontrada.`);
        return;
      }
      viewingFrontMatter = idx < book.firstAdventure;
      void flipToPage(idx, book.pages[idx]?.nodeId ?? null);
    },
    onToggleSound: () => {
      sound.setSoundEnabled(!sound.enabled);
      refreshMenu();
    },
    onToggleDrone: () => {
      sound.setDroneEnabled(!sound.droneEnabled);
      refreshMenu();
    },
    onSetQuality: (q: Quality) => {
      printer.setOptions({ quality: q });
      refreshMenu();
      void refreshCurrentSpread();
    },
    onToggleCleanPaper: () => {
      printer.setOptions({ cleanPaper: !printer.opts.cleanPaper });
      refreshMenu();
      void refreshCurrentSpread();
    },
    onFingerBack: () => useFingerBack(),
    onGoToFront: (nodeId: string) => {
      if (desk.book.flipping) return;
      const p = book.nodePage[nodeId];
      if (p !== undefined) {
        viewingFrontMatter = true;
        void flipToPage(p, null);
      }
    },
    onReturnToAdventure: () => {
      if (desk.book.flipping) return;
      viewingFrontMatter = false;
      const p = book.nodePage[state.node] ?? book.firstAdventure;
      void flipToPage(p, state.node);
    },
    onCloseBook: () => {
      desk.book.closeCover();
      menu.setCoverVisible(true);
    },
    onRollDice: () => void handleManualDiceRoll(),
    onToggleDiceCount: () => {
      const next: 1 | 2 = desk.dice.getCount() === 2 ? 1 : 2;
      desk.dice.setCount(next);
      menu.setDiceReadout('', next);
    },
  });

  function saveGame(): void {
    try {
      localStorage.setItem(SAVE_KEY, serialize(state));
    } catch {
      /* ignore quota */
    }
  }

  function loadSave(): GameState | null {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? deserialize(raw) : null;
    } catch {
      return null;
    }
  }

  function refreshMenu(): void {
    const p = book.pages[currentSpread * 2];
    const advPageIdx = book.nodePage[state.node] ?? book.firstAdventure;
    const advLabel = book.pages[advPageIdx]?.label ?? '1';
    menu.setMapFlapState(viewingFrontMatter, advLabel, desk.book.closed);
    menu.renderPanel({
      mode: state.mode,
      auditor: auditorEnabled,
      inFrontMatter: viewingFrontMatter,
      sound: sound.enabled,
      drone: sound.droneEnabled,
      quality: printer.opts.quality,
      cleanPaper: printer.opts.cleanPaper,
      canFinger: !state.fingerUsed && state.history.length >= 2,
      pageLabel: desk.book.closed ? 'capa' : (p?.label ?? ''),
    });
  }

  function checkAchievements(): void {
    const newly = achievements.evaluate(state);
    if (newly.length > 0) {
      bottomBar.renderAchievements();
      sound.playAchievementChime();
      const first = newly[0]!;
      menu.showToast(`Conquista: ${first.symbol} ${first.title}`, 3400);
    }
  }

  function moodForNode(node: BookNode): DroneMood {
    if (node.ending !== undefined) return 'ending';
    if (node.actions.some((a) => a.kind === 'combat')) return 'tension';
    if (node.id.startsWith('lm_') || node.id.startsWith('su_') || node.id.startsWith('ga_')) return 'subterranean';
    if (node.id.startsWith('sup_') || node.id.startsWith('rs_') || node.id.startsWith('ce_') || node.id.startsWith('torre_'))
      return 'surface';
    return 'calm';
  }

  function handleEvents(ev: StateEvent[]): void {
    const chips: string[] = [];
    const stats: string[] = [];
    const statShort: Record<string, string> = {
      pericia: 'PER',
      vigor: 'VIG',
      estrela: 'EST',
      agua: 'Água',
      comida: 'Comida',
      municao: 'Mun.',
      remedios: 'Rem.',
      cargas: 'Cargas',
      contam: 'Contam.',
    };
    for (const e of ev) {
      if (e.kind === 'stat') {
        notebook.recordStatChange(e.stat, e.from);
        stats.push(e.stat);
        const diff = e.to - e.from;
        if (diff !== 0) chips.push(`${diff > 0 ? '+' : '−'}${Math.abs(diff)} ${statShort[e.stat] ?? e.stat}`);
      } else if (e.kind === 'codeword') {
        chips.push(`${e.on ? '+' : '−'}${e.word}`);
      } else if (e.kind === 'item') {
        chips.push(`${e.on ? '+' : '−'}${itemLabel(e.id)}`);
      } else if (e.kind === 'companion') {
        chips.push(`${e.on ? '+' : '−'}${itemLabel(e.id)}`);
      } else if (e.kind === 'day') {
        stats.push('dia');
        chips.push(`Dia ${e.dia}`);
      } else if (e.kind === 'weapon') {
        chips.push(`Arma: ${itemLabel(e.id)}`);
      } else if (e.kind === 'rep') {
        const diff = e.to - e.from;
        if (diff !== 0) chips.push(`${diff > 0 ? '+' : '−'}${Math.abs(diff)} ${e.faction}`);
      }
    }
    if (state.mode === 'assistido' && (chips.length || stats.length)) {
      notebook.notifyChanges(chips, stats);
    } else {
      notebook.render();
    }
    saveGame();
  }

  const texProvider = {
    getPageTexture: async (pageIndex: number, lowRes = false): Promise<THREE.Texture> => {
      const clamped = Math.max(0, Math.min(book.pages.length - 1, pageIndex));
      const page = book.pages[clamped]!;
      // Verso da folha física: página par (índice ímpar) tem verso no índice seguinte; ímpar no anterior
      const backIdx = clamped % 2 === 1 ? clamped + 1 : clamped - 1;
      const backPage = book.pages[backIdx] ?? null;
      return printer.printPage(page, backPage, {
        fingerMark: clamped === fingerMarkedPage,
        lowRes,
      });
    },
  };

  async function refreshCurrentSpread(): Promise<void> {
    const leftIdx = currentSpread * 2;
    const rightIdx = Math.min(book.pages.length - 1, leftIdx + 1);
    const [lt, rt] = await Promise.all([
      texProvider.getPageTexture(leftIdx),
      texProvider.getPageTexture(rightIdx),
    ]);
    desk.book.setSpreadTextures(
      lt,
      rt,
      book.pages[leftIdx] ?? null,
      book.pages[rightIdx] ?? null,
      currentSpread / Math.max(1, totalSpreads),
    );
    updateDisabledOverlays();
    updatePageTurnVisuals();
    updateSrMirror();
    refreshMenu();
  }

  /** Retorna quais lados estão esmaecidos e em quais direções é permitido virar página. */
  function computeTurnState(): {
    dimLeft: boolean;
    dimRight: boolean;
    canTurnLeft: boolean;
    canTurnRight: boolean;
  } {
    if (state.mode === 'purista') {
      return {
        dimLeft: false,
        dimRight: false,
        canTurnLeft: currentSpread > 0,
        canTurnRight: currentSpread < totalSpreads - 1,
      };
    }

    // No front matter (Mapa / Como Jogar), permite folhear dentro do front matter
    if (viewingFrontMatter) {
      const maxFrontSpread = Math.floor((book.frontCount - 1) / 2);
      return {
        dimLeft: false,
        dimRight: false,
        canTurnLeft: currentSpread > 0,
        canTurnRight: currentSpread < maxFrontSpread,
      };
    }

    const activeNode = state.node;
    const lp = book.pages[currentSpread * 2];
    const rp = book.pages[currentSpread * 2 + 1];
    const dimLeft = Boolean(lp && lp.nodeId !== activeNode);
    const dimRight = Boolean(rp && rp.nodeId !== activeNode);

    const nodePages = book.nodePages[activeNode] ?? [];
    const minSpread = nodePages.length ? Math.floor(nodePages[0]! / 2) : currentSpread;
    const maxSpread = nodePages.length ? Math.floor(nodePages[nodePages.length - 1]! / 2) : currentSpread;

    return {
      dimLeft,
      dimRight,
      canTurnLeft: currentSpread > minSpread,
      canTurnRight: currentSpread < maxSpread,
    };
  }

  function updatePageTurnVisuals(): void {
    desk.book.setPageTurnVisuals(computeTurnState());
  }

  /** Tenta avançar/voltar 1 spread. No modo Assistido, bloqueia direção esmaecida e pisca as opções! */
  function tryStepSpread(dir: -1 | 1): void {
    if (desk.book.closed || desk.book.flipping) return;
    const ts = computeTurnState();
    const allowed = dir === -1 ? ts.canTurnLeft : ts.canTurnRight;

    if (!allowed) {
      if (state.mode === 'assistido') {
        sound.playPencil(0.14);
        desk.book.triggerOptionsPulse();
        const curNode = graph.nodes[state.node];
        if (curNode?.death || curNode?.ending !== undefined) {
          menu.showToast('Fim desta jornada. Abra o menu para iniciar um novo jogo.');
        } else if (activeCombat && !activeCombat.state.over) {
          menu.showToast('Resolva o combate no caderno (ou fuja) antes de prosseguir.');
        } else {
          menu.showToast('Escolha uma das opções destacadas para continuar.');
        }
      }
      return;
    }

    const nextSpread = currentSpread + dir;
    if (nextSpread < 0 || nextSpread >= totalSpreads) return;
    if (state.mode === 'purista' && auditorEnabled) {
      const fromNode = graph.nodes[state.node] ?? null;
      const destNodeId = book.pages[nextSpread * 2]?.nodeId ?? book.pages[nextSpread * 2 + 1]?.nodeId ?? null;
      const warns = auditPuristDeparture(state, puristSnap, destNodeId, fromNode);
      if (warns.length) menu.showToast(warns[0]!, 4200);
    }
    void flipToPage(nextSpread * 2, state.mode === 'purista' ? (book.pages[nextSpread * 2]?.nodeId ?? null) : null);
  }

  function updateSrMirror(): void {
    const lp = book.pages[currentSpread * 2];
    const rp = book.pages[currentSpread * 2 + 1];
    const txt = [lp, rp]
      .filter(Boolean)
      .map((p) => p!.items.map((i) => (i.k === 'text' ? i.text : '')).join(' '))
      .join('\n');
    menu.setSrText(txt);
  }

  function isHitDisabled(page: PageLayout, hit: Hit): boolean {
    if (state.mode === 'purista') return false;
    const node = page.nodeId ? graph.nodes[page.nodeId] : null;
    if (!node) return false;
    const action = node.actions[hit.actionIndex];
    if (!action) return false;
    if (action.kind === 'choice') {
      return !conditionMet(state, action.requires);
    }
    if (action.kind === 'combat') {
      if (hit.part === 'main') return activeCombat !== null && !activeCombat.state.won;
      return false;
    }
    if (action.kind === 'test' || action.kind === 'roll') {
      if (resolvedTestTarget) return hit.target !== resolvedTestTarget;
      return false;
    }
    return false;
  }

  function badgeForHit(page: PageLayout, hit: Hit): OptionBadge | null {
    if (state.mode !== 'assistido') return null;
    const node = page.nodeId ? graph.nodes[page.nodeId] : null;
    const action = node?.actions[hit.actionIndex];
    if (!action) return null;
    if (action.kind === 'combat') return hit.part === 'flee' ? { symbol: '↩', ink: 'warn' } : { symbol: '⚔', ink: 'warn' };
    if (action.kind === 'test' || action.kind === 'roll') return { symbol: '⚄', ink: 'blue' };
    if (action.kind === 'choice') {
      const hasUnlock = action.requires.some((r) => r.kind === 'codeword' || r.kind === 'item' || r.kind === 'companion');
      if (hasUnlock) return { symbol: '★', ink: 'blue' };
      const usesWater =
        action.effects.some((e) => e.type === 'stat' && e.stat === 'agua') ||
        action.requires.some((r) => r.kind === 'stat' && r.stat === 'agua');
      if (usesWater) return { symbol: '💧', ink: 'blue' };
      const costsVigor =
        action.effects.some((e) => (e.type === 'stat' && (e.stat === 'vigor' || e.stat === 'contam') && e.delta !== 0) || e.type === 'damage');
      if (costsVigor) return { symbol: '♥', ink: 'warn' };
      const usesCargas =
        action.effects.some((e) => e.type === 'stat' && e.stat === 'cargas') ||
        action.requires.some((r) => r.kind === 'stat' && r.stat === 'cargas');
      if (usesCargas) return { symbol: '⚡', ink: 'graphite' };
    }
    return null;
  }

  function reasonForDisabled(page: PageLayout, hit: Hit): string {
    const node = page.nodeId ? graph.nodes[page.nodeId] : null;
    const action = node?.actions[hit.actionIndex];
    if (!action) return '';
    if (action.kind === 'choice') return describeMissingRequirements(state, action);
    if (action.kind === 'combat' && hit.part === 'main' && activeCombat && !activeCombat.state.won) {
      return `Vença o combate contra ${activeCombat.state.enemy} no bilhete ao lado`;
    }
    if ((action.kind === 'test' || action.kind === 'roll') && resolvedTestTarget && hit.target !== resolvedTestTarget) {
      return 'O resultado dos dados levou à outra opção';
    }
    return '';
  }

  function updateDisabledOverlays(): void {
    const lp = book.pages[currentSpread * 2];
    const rp = book.pages[currentSpread * 2 + 1];
    const dL: number[] = [];
    const dR: number[] = [];
    const bL: (OptionBadge | null)[] = [];
    const bR: (OptionBadge | null)[] = [];
    lp?.hits.forEach((h, i) => {
      if (isHitDisabled(lp, h)) dL.push(i);
      bL.push(badgeForHit(lp, h));
    });
    rp?.hits.forEach((h, i) => {
      if (isHitDisabled(rp, h)) dR.push(i);
      bR.push(badgeForHit(rp, h));
    });
    desk.book.setDisabledHits(dL, dR);
    desk.book.setOptionBadges(bL, bR);
  }

  async function flipToPage(targetPageIndex: number, targetNodeId: string | null): Promise<void> {
    if (desk.book.flipping) return;
    const destSpread = Math.floor(Math.max(0, Math.min(book.pages.length - 1, targetPageIndex)) / 2);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const diff = Math.abs(destSpread - currentSpread);

    activeCombat = null;
    resolvedTestTarget = null;
    notebook.setCombat(null);

    const onArrive = async () => {
      currentSpread = destSpread;
      await refreshCurrentSpread();
      const side: 'left' | 'right' = targetPageIndex % 2 === 0 ? 'left' : 'right';
      desk.book.triggerArrivalTap(side);

      if (targetNodeId && graph.nodes[targetNodeId]) {
        const node = graph.nodes[targetNodeId]!;
        viewingFrontMatter = Boolean(node.frontMatter);
        sound.setDroneMood(moodForNode(node));
        if (!node.frontMatter) {
          if (state.mode === 'purista') {
            state.node = node.id;
            if (state.history[state.history.length - 1] !== node.id) state.history.push(node.id);
            puristSnap = snapshotForPurist(state, node);
          } else if (state.entered !== node.id) {
            const { events, redirect } = enterNode(state, node);
            handleEvents(events);
            checkAchievements();
            if (redirect && graph.nodes[redirect]) {
              menu.showToast('Seu VIGOR chegou ao fim...');
              const rp = book.nodePage[redirect];
              if (rp !== undefined) {
                window.setTimeout(() => void flipToPage(rp, redirect), 900);
              }
              return;
            }
            // Se o nó tem combate, prepara no caderno
            const comb = node.actions.find((a) => a.kind === 'combat');
            if (comb && comb.kind === 'combat') {
              activeCombat = { action: comb, state: newCombat(comb.enemy, comb.per, comb.vig, comb.dmg) };
              notebook.setCombat({
                state: activeCombat.state,
                canFlee: Boolean(comb.flee),
                fleeCost: comb.fleeCost ?? 2,
              });
            }
          }
        }
        updateDisabledOverlays();
        updatePageTurnVisuals();
      }
      saveGame();
    };

    if (destSpread === currentSpread) {
      await onArrive();
      return;
    }

    await desk.book.flipToSpread(currentSpread, destSpread, totalSpreads, book.pages.length - 1, texProvider, {
      reducedMotion: reduced,
      onPageTick: () => sound.playPageFlip(diff > 6),
      onArrive: () => void onArrive(),
    });
  }

  async function executeHit(side: 'left' | 'right', hitIdx: number): Promise<void> {
    if (desk.book.flipping || desk.book.closed) return;
    const page = book.pages[currentSpread * 2 + (side === 'right' ? 1 : 0)];
    if (!page) return;
    const hit = page.hits[hitIdx];
    if (!hit || isHitDisabled(page, hit)) return;

    const node = page.nodeId ? graph.nodes[page.nodeId] : null;
    const action = node?.actions[hit.actionIndex];

    // No modo Purista com auditor ligado: avisa sem bloquear se algo fugir às regras
    if (state.mode === 'purista' && auditorEnabled) {
      const warns = [
        ...auditPuristAction(state, action),
        ...auditPuristDeparture(state, puristSnap, hit.target, node ?? null),
      ];
      if (warns.length) menu.showToast(warns[0]!, 4200);
    }

    // Se é teste ou rolagem e ainda não foi rolado no modo Assistido, rola os dados primeiro!
    if (state.mode === 'assistido' && action && (action.kind === 'test' || action.kind === 'roll') && !resolvedTestTarget) {
      const diceCount: 1 | 2 = action.kind === 'roll' ? action.dice : 2;
      sound.playDiceHit(0.4);
      const vals = await desk.dice.roll(diceCount);
      const total = vals.reduce((a, b) => a + b, 0);
      if (action.kind === 'test') {
        const ev: StateEvent[] = [];
        const res =
          action.test === 'luck' ? testLuck(state, total, action.mod, ev) : testSkill(state, total, action.mod);
        handleEvents(ev);
        resolvedTestTarget = res.success ? action.pass : action.fail;
        const label = action.test === 'luck' ? 'Estrela' : 'Perícia';
        menu.setDiceReadout(`${vals.join('+')} = ${total}`, diceCount);
        menu.showToast(`Teste de ${label}: ${total} (alvo ≤ ${res.limit}) — ${res.success ? 'Sucesso!' : 'Falhou.'}`);
      } else {
        const match = action.ranges.find((r) => total >= r.min && total <= r.max) ?? action.ranges[0]!;
        resolvedTestTarget = match.target;
        menu.setDiceReadout(`${vals.join('+')} = ${total}`, diceCount);
        menu.showToast(`Resultado nos dados: ${total}`);
      }
      updateDisabledOverlays();
      const destPage = book.nodePage[resolvedTestTarget];
      if (destPage !== undefined) {
        window.setTimeout(() => void flipToPage(destPage, resolvedTestTarget), 850);
      }
      return;
    }

    // Se é fuga de combate
    if (action?.kind === 'combat' && hit.part === 'flee') {
      const ev: StateEvent[] = [];
      flee(state, action.fleeCost ?? 2, ev);
      handleEvents(ev);
      activeCombat = null;
      notebook.setCombat(null);
    }

    // Efeitos próprios da escolha (apenas no Assistido; no Purista o jogador anota sozinho)
    if (state.mode === 'assistido' && action?.kind === 'choice' && action.effects.length) {
      const ev: StateEvent[] = [];
      applyEffects(state, action.effects, ev);
      handleEvents(ev);
    }

    const destPage = book.nodePage[hit.target];
    if (destPage === undefined) {
      menu.showToast(`Página destino (${hit.target}) não encontrada.`);
      return;
    }

    sound.playPencil(0.22);
    desk.book.triggerClickCircle(side, hitIdx, () => {
      void flipToPage(destPage, hit.target);
    });
  }

  // -------------------- Combate --------------------
  async function runCombatRound(): Promise<void> {
    if (!activeCombat || activeCombat.state.over || desk.dice.isRolling()) return;
    const you = await desk.dice.roll(2);
    const foe: [number, number] = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
    menu.setDiceReadout(`Você ${you[0]}+${you[1]} | Inimigo ${foe[0]}+${foe[1]}`, 2);
    const ev: StateEvent[] = [];
    combatRound(state, activeCombat.state, { you: [you[0] ?? 3, you[1] ?? 3], foe }, ev);
    handleEvents(ev);
    notebook.render();
    checkCombatEnd();
  }

  async function runCombatLuck(): Promise<void> {
    if (!activeCombat || desk.dice.isRolling()) return;
    const vals = await desk.dice.roll(2);
    const total = (vals[0] ?? 3) + (vals[1] ?? 3);
    const ev: StateEvent[] = [];
    const res = combatLuck(state, activeCombat.state, total, ev);
    if (res) {
      menu.setDiceReadout(`Estrela: ${total}`, 2);
      handleEvents(ev);
      notebook.render();
      checkCombatEnd();
    }
  }

  async function runCombatShoot(): Promise<void> {
    if (!activeCombat || desk.dice.isRolling()) return;
    const vals = await desk.dice.roll(2);
    const ev: StateEvent[] = [];
    shoot(state, activeCombat.state, [vals[0] ?? 3, vals[1] ?? 3], ev);
    handleEvents(ev);
    notebook.render();
    checkCombatEnd();
  }

  function runCombatFlee(): void {
    if (!activeCombat || !activeCombat.action.flee) return;
    const target = activeCombat.action.flee;
    const ev: StateEvent[] = [];
    flee(state, activeCombat.action.fleeCost ?? 2, ev);
    handleEvents(ev);
    activeCombat = null;
    notebook.setCombat(null);
    notebook.setExpanded(false);
    const dest = book.nodePage[target];
    if (dest !== undefined) void flipToPage(dest, target);
  }

  function checkCombatEnd(): void {
    if (!activeCombat || !activeCombat.state.over) return;
    if (activeCombat.state.won) {
      const target = activeCombat.action.win;
      menu.showToast(`Você venceu ${activeCombat.state.enemy}!`);
      updateDisabledOverlays();
      window.setTimeout(() => {
        notebook.setExpanded(false);
        const dest = book.nodePage[target];
        if (dest !== undefined) void flipToPage(dest, target);
      }, 1100);
    } else {
      menu.showToast('Você caiu em combate...');
      window.setTimeout(() => {
        notebook.setExpanded(false);
        const dest = book.nodePage['morte_generica'];
        if (dest !== undefined) void flipToPage(dest, 'morte_generica');
      }, 1100);
    }
  }

  // -------------------- Fluxos --------------------
  async function handleManualDiceRoll(): Promise<void> {
    if (desk.dice.isRolling()) return;
    // No modo Assistido, se o nó atual aguarda um teste/rolagem, clicar nos dados já resolve o teste!
    if (state.mode === 'assistido' && !desk.book.closed && !resolvedTestTarget) {
      const curNode = graph.nodes[state.node];
      const testAct = curNode?.actions.find((a) => a.kind === 'test' || a.kind === 'roll');
      if (testAct) {
        const lp = book.pages[currentSpread * 2];
        const rp = book.pages[currentSpread * 2 + 1];
        const side: 'left' | 'right' = lp?.hits.length ? 'left' : rp?.hits.length ? 'right' : 'right';
        const page = side === 'left' ? lp : rp;
        if (page?.hits.length) {
          await executeHit(side, 0);
          return;
        }
      }
    }
    const vals = await desk.dice.roll();
    const sum = vals.reduce((a, b) => a + b, 0);
    menu.setDiceReadout(vals.length === 2 ? `${vals[0]}+${vals[1]} = ${sum}` : `${sum}`, desk.dice.getCount());
  }

  function useFingerBack(): void {
    if (state.fingerUsed || state.history.length < 2) return;
    state.history.pop();
    const prevNode = state.history[state.history.length - 1]!;
    state.fingerUsed = true;
    fingerMarkedPage = currentSpread * 2 + 1;
    printer.clearCache();
    saveGame();
    checkAchievements();
    menu.showToast('Dedo na página usado. Uma marca de grafite ficou para sempre.');
    const p = book.nodePage[prevNode];
    if (p !== undefined) void flipToPage(p, prevNode);
  }

  function startNewGameFlow(): void {
    openCharacterSheet(
      (n) => desk.dice.roll(n),
      (res) => {
        state = newState();
        state.name = res.name;
        state.gender = res.gender;
        state.started = true;
        applyAttributes(state, { pericia: res.pericia, vigor: res.vigor, estrela: res.estrela });
        viewingFrontMatter = false;
        printer.setOptions({ gender: state.gender });
        saveGame();
        notebook.render();
        const startPage = book.nodePage['inicio'] ?? book.firstAdventure;
        if (desk.book.closed) {
          desk.book.openCover(() => {
            menu.setCoverVisible(false);
            void flipToPage(startPage, 'inicio');
          });
        } else {
          void flipToPage(startPage, 'inicio');
        }
      },
    );
  }

  // -------------------- Raycasting sobre o livro 3D e dados --------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let lastHoverKey = '';

  function hitTestBookRaw(
    clientX: number,
    clientY: number,
  ): { side: 'left' | 'right'; hitIndex: number; hit: Hit; page: PageLayout; disabled: boolean } | null {
    if (desk.book.closed || desk.book.flipping) return null;
    const rect = desk.renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, desk.camera);

    const hits = raycaster.intersectObjects([desk.book.leftPageMesh, desk.book.rightPageMesh]);
    if (!hits.length || !hits[0]!.uv) return null;
    const obj = hits[0]!.object;
    const uv = hits[0]!.uv;
    const side: 'left' | 'right' = obj === desk.book.leftPageMesh ? 'left' : 'right';
    const px = uv.x * PAGE_W;
    const py = (1 - uv.y) * PAGE_H;

    const page = book.pages[currentSpread * 2 + (side === 'right' ? 1 : 0)];
    if (!page) return null;
    if (state.mode === 'assistido' && !viewingFrontMatter && page.nodeId !== state.node) return null;
    for (let i = 0; i < page.hits.length; i++) {
      const h = page.hits[i]!;
      if (px >= h.x - 8 && px <= h.x + h.w + 8 && py >= h.y - 4 && py <= h.y + h.h + 4) {
        return { side, hitIndex: i, hit: h, page, disabled: isHitDisabled(page, h) };
      }
    }
    return null;
  }

  function hitTestBook(clientX: number, clientY: number): { side: 'left' | 'right'; hitIndex: number; hit: Hit } | null {
    const r = hitTestBookRaw(clientX, clientY);
    if (!r || r.disabled) return null;
    return { side: r.side, hitIndex: r.hitIndex, hit: r.hit };
  }

  /** Detecta clique no canto/borda externa da página (ou em página esmaecida) para tentar virar página. */
  function hitTestPageTurn(clientX: number, clientY: number): 'left' | 'right' | null {
    if (desk.book.closed || desk.book.flipping) return null;
    const rect = desk.renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, desk.camera);

    const hits = raycaster.intersectObjects([desk.book.leftPageMesh, desk.book.rightPageMesh]);
    if (!hits.length || !hits[0]!.uv) return null;
    const obj = hits[0]!.object;
    const uv = hits[0]!.uv;
    const side: 'left' | 'right' = obj === desk.book.leftPageMesh ? 'left' : 'right';
    const ts = computeTurnState();
    const isDimmed = side === 'left' ? ts.dimLeft : ts.dimRight;
    if (isDimmed) return side;

    // Borda externa da página (18% da largura ou canto inferior externo)
    const onOuterEdge = side === 'left' ? uv.x < 0.18 : uv.x > 0.82;
    const onBottomCorner = uv.y < 0.14 && (side === 'left' ? uv.x < 0.32 : uv.x > 0.68);
    return onOuterEdge || onBottomCorner ? side : null;
  }

  desk.renderer.domElement.addEventListener('mousemove', (e) => {
    const raw = hitTestBookRaw(e.clientX, e.clientY);
    if (raw && !raw.disabled) {
      menu.showReqTip(null);
      document.body.classList.add('pencil-cursor');
      desk.book.setHover(raw.side, raw.hitIndex);
      const k = `${raw.side}:${raw.hitIndex}`;
      if (k !== lastHoverKey) {
        lastHoverKey = k;
        sound.playPencil(0.06);
        const destP = book.nodePage[raw.hit.target];
        if (destP !== undefined) void texProvider.getPageTexture(destP);
      }
    } else if (raw && raw.disabled && state.mode === 'assistido') {
      document.body.classList.remove('pencil-cursor');
      desk.book.setHover(null, -1);
      lastHoverKey = '';
      const why = reasonForDisabled(raw.page, raw.hit);
      menu.showReqTip(why || null, e.clientX, e.clientY);
    } else {
      menu.showReqTip(null);
      document.body.classList.remove('pencil-cursor');
      desk.book.setHover(null, -1);
      lastHoverKey = '';
    }
  });

  desk.renderer.domElement.addEventListener('click', (e) => {
    if (desk.wasJustDragged()) return;
    const rect = desk.renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, desk.camera);

    // 1. Clique nos dados 3D
    if (raycaster.intersectObjects(desk.dice.clickTargets).length > 0) {
      void handleManualDiceRoll();
      return;
    }

    // 2. Clique na capa fechada
    if (desk.book.closed) {
      if (raycaster.intersectObject(desk.book.coverMesh).length > 0) {
        sound.playPageFlip(false);
        desk.book.openCover(() => {
          menu.setCoverVisible(false);
          if (!state.started) {
            startNewGameFlow();
          } else {
            const p = book.nodePage[state.node] ?? book.firstAdventure;
            void flipToPage(p, state.node);
          }
        });
      }
      return;
    }

    // 3. Clique na fita marcadora (salva)
    if (raycaster.intersectObject(desk.book.ribbonMesh).length > 0) {
      saveGame();
      menu.showToast('Fita marcadora posicionada (progresso salvo).');
      return;
    }

    // 4. Clique numa opção da página
    const res = hitTestBook(e.clientX, e.clientY);
    if (res) {
      void executeHit(res.side, res.hitIndex);
      return;
    }

    // 5. Clique na borda externa ou página esmaecida -> tenta passar página (bloqueia + pisca opções no Assistido!)
    const turnSide = hitTestPageTurn(e.clientX, e.clientY);
    if (turnSide) {
      tryStepSpread(turnSide === 'left' ? -1 : 1);
    }
  });

  // Atalhos de teclado (1-4 opções, D dados, C caderno, setas folhear)
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'd' || e.key === 'D') {
      void handleManualDiceRoll();
    } else if (e.key === 'c' || e.key === 'C') {
      notebook.toggleExpanded();
    } else if ((e.key === 'm' || e.key === 'M') && !desk.book.closed && !desk.book.flipping) {
      if (viewingFrontMatter) {
        viewingFrontMatter = false;
        const p = book.nodePage[state.node] ?? book.firstAdventure;
        void flipToPage(p, state.node);
      } else {
        const p = book.nodePage['fm_mapa'];
        if (p !== undefined) {
          viewingFrontMatter = true;
          void flipToPage(p, null);
        }
      }
    } else if (e.key === '+' || e.key === '=') {
      desk.adjustZoom(0.25);
    } else if (e.key === '-' || e.key === '_') {
      desk.adjustZoom(-0.25);
    } else if (e.key === '0') {
      desk.resetZoom();
    } else if (e.key === 'ArrowRight' && !desk.book.closed) {
      tryStepSpread(1);
    } else if (e.key === 'ArrowLeft' && !desk.book.closed) {
      tryStepSpread(-1);
    } else if (/^[1-4]$/.test(e.key) && !desk.book.closed) {
      const idx = Number(e.key) - 1;
      const lp = book.pages[currentSpread * 2];
      const rp = book.pages[currentSpread * 2 + 1];
      const all: { side: 'left' | 'right'; i: number }[] = [];
      if (lp && (state.mode === 'purista' || viewingFrontMatter || lp.nodeId === state.node)) {
        lp.hits.forEach((_, i) => all.push({ side: 'left', i }));
      }
      if (rp && (state.mode === 'purista' || viewingFrontMatter || rp.nodeId === state.node)) {
        rp.hits.forEach((_, i) => all.push({ side: 'right', i }));
      }
      const pick = all[idx];
      if (pick) void executeHit(pick.side, pick.i);
    }
  });

  // Carrega capa e página inicial
  const coverTex = await printer.renderCover();
  desk.book.setCoverTexture(coverTex);

  // Se ?open=1 (útil para testes e screenshots), abre direto na página 1!
  if (params.get('open') === '1') {
    desk.book.setClosed(false);
    menu.setCoverVisible(false);
    currentSpread = Math.floor((book.nodePage['inicio'] ?? book.firstAdventure) / 2);
  } else {
    desk.book.setClosed(true);
    menu.setCoverVisible(true);
  }

  await refreshCurrentSpread();
  notebook.render();

  // Loop de renderização
  let lastT = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    desk.update(dt, totalSpreads);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/** Visualizador de debug de absorção capilar de tinta (?debug=ink): 100% e zoom 600% lado a lado. */
async function runInkDebug(app: HTMLElement, book: Book): Promise<void> {
  app.innerHTML = `<div style="padding:20px;background:#1a1510;color:#efe4c8;height:100vh;overflow:auto;font-family:Literata">
    <h2 style="margin:0 0 12px">Debug: Papel Procedural & Absorção Capilar de Tinta (100% e Zoom 500%)</h2>
    <div id="dbg-row" style="display:flex;gap:20px;flex-wrap:wrap"></div>
  </div>`;
  const row = document.getElementById('dbg-row')!;
  const printer = new PagePrinter({ quality: 'alta', cleanPaper: false, gender: 'a' });
  const p1 = book.pages[book.firstAdventure]!;
  const p2 = book.pages[book.firstAdventure + 1] ?? null;
  const t0 = performance.now();
  const tex = await printer.printPage(p1, p2);
  const dt = Math.round(performance.now() - t0);
  const src = tex.image as HTMLCanvasElement;

  const full = document.createElement('canvas');
  full.width = 450;
  full.height = 675;
  full.getContext('2d')!.drawImage(src, 0, 0, 450, 675);

  const zoom = document.createElement('canvas');
  zoom.width = 500;
  zoom.height = 500;
  const zc = zoom.getContext('2d')!;
  zc.imageSmoothingEnabled = false;
  zc.drawImage(src, 140, 800, 150, 150, 0, 0, 500, 500);

  const info = document.createElement('p');
  info.textContent = `Bake da página (1200×1800, 8 iterações capilares GPU): ${dt} ms`;
  row.append(full, zoom, info);
}

void bootstrap();
