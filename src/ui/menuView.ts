import type { Quality } from '../print/pagePrinter';
import type { Gender, PlayMode } from '../engine/state';

export interface MenuCallbacks {
  onNewGame: () => void;
  onToggleMode: () => void;
  onToggleAuditor: () => void;
  onJumpToPage: () => void;
  onToggleSound: () => void;
  onToggleDrone: () => void;
  onSetQuality: (q: Quality) => void;
  onToggleCleanPaper: () => void;
  onFingerBack: () => void;
  onGoToFront: (nodeId: string) => void;
  onReturnToAdventure: () => void;
  onCloseBook: () => void;
  onRollDice: () => void;
  onToggleDiceCount: () => void;
}

export class MenuView {
  public readonly menuBtn: HTMLButtonElement;
  public readonly panel: HTMLDivElement;
  public readonly diceSlip: HTMLDivElement;
  public readonly mapFlap: HTMLButtonElement;
  public readonly reqTip: HTMLDivElement;
  public readonly coverHint: HTMLDivElement;
  public readonly toast: HTMLDivElement;
  public readonly srMirror: HTMLDivElement;
  private open = false;
  private inMapMode = false;

  constructor(private cb: MenuCallbacks) {
    // Post-it / marcador de menu no canto superior direito (wireframe do usuário)
    this.menuBtn = document.createElement('button');
    this.menuBtn.className = 'desk-menu-btn';
    this.menuBtn.textContent = 'menu';
    this.menuBtn.addEventListener('click', () => this.toggle());
    document.body.appendChild(this.menuBtn);

    this.panel = document.createElement('div');
    this.panel.className = 'desk-menu-panel hidden';
    document.body.appendChild(this.panel);

    // Bilhetinho de papel ao lado dos dados 3D (alto à direita)
    this.diceSlip = document.createElement('div');
    this.diceSlip.className = 'dice-slip';
    this.diceSlip.innerHTML = `
      <button class="slip-btn" id="dice-roll-btn" title="Rolar dados (D)">rolar dados</button>
      <button class="slip-btn slip-small" id="dice-cnt-btn" title="Alternar 1 ou 2 dados">2d6</button>
      <span class="dice-readout" id="dice-readout"></span>
    `;
    document.body.appendChild(this.diceSlip);
    this.diceSlip.querySelector('#dice-roll-btn')?.addEventListener('click', () => this.cb.onRollDice());
    this.diceSlip.querySelector('#dice-cnt-btn')?.addEventListener('click', () => this.cb.onToggleDiceCount());

    // Ponta dobrada do Mapa da Caldeira saindo pela borda esquerda da mesa
    this.mapFlap = document.createElement('button');
    this.mapFlap.className = 'map-flap';
    this.mapFlap.innerHTML = `<span class="mf-fold"></span><span class="mf-text">Mapa</span>`;
    this.mapFlap.title = 'Abrir o Mapa da Caldeira (M)';
    this.mapFlap.addEventListener('click', () => {
      if (this.inMapMode) this.cb.onReturnToAdventure();
      else this.cb.onGoToFront('fm_mapa');
    });
    document.body.appendChild(this.mapFlap);

    // Dica flutuante discreta sobre opções riscadas (modo Assistido)
    this.reqTip = document.createElement('div');
    this.reqTip.className = 'req-tip hidden';
    document.body.appendChild(this.reqTip);

    // Aviso discreto quando o livro está fechado
    this.coverHint = document.createElement('div');
    this.coverHint.className = 'cover-hint';
    this.coverHint.textContent = 'clique na capa para abrir o livro';
    document.body.appendChild(this.coverHint);

    // Nota rápida manuscrita (toast)
    this.toast = document.createElement('div');
    this.toast.className = 'desk-toast hidden';
    document.body.appendChild(this.toast);

    // Espelho semântico invisível para leitores de tela
    this.srMirror = document.createElement('div');
    this.srMirror.className = 'sr-only';
    this.srMirror.setAttribute('aria-live', 'polite');
    document.body.appendChild(this.srMirror);
  }

  public setMapFlapState(inFrontMatter: boolean, returnPageLabel: string, bookClosed: boolean): void {
    this.inMapMode = inFrontMatter;
    this.mapFlap.classList.toggle('hidden', bookClosed);
    this.mapFlap.classList.toggle('is-return', inFrontMatter);
    const txt = this.mapFlap.querySelector('.mf-text');
    if (txt) {
      txt.textContent = inFrontMatter ? `↩ pág. ${returnPageLabel || '1'}` : 'Mapa';
    }
    this.mapFlap.title = inFrontMatter
      ? `Voltar à sua página (pág. ${returnPageLabel || '1'})`
      : 'Abrir o Mapa da Caldeira (M)';
  }

  public showReqTip(text: string | null, x = 0, y = 0): void {
    if (!text) {
      this.reqTip.classList.add('hidden');
      return;
    }
    this.reqTip.textContent = text;
    this.reqTip.classList.remove('hidden');
    const left = Math.min(window.innerWidth - 290, Math.max(12, x + 16));
    const top = Math.min(window.innerHeight - 60, Math.max(12, y - 34));
    this.reqTip.style.left = `${left}px`;
    this.reqTip.style.top = `${top}px`;
  }

  public showToast(msg: string, ms = 2600): void {
    this.toast.textContent = msg;
    this.toast.classList.remove('hidden');
    window.clearTimeout((this.toast as HTMLDivElement & { _t?: number })._t);
    (this.toast as HTMLDivElement & { _t?: number })._t = window.setTimeout(() => {
      this.toast.classList.add('hidden');
    }, ms);
  }

  public setDiceReadout(text: string, count: 1 | 2): void {
    const cnt = this.diceSlip.querySelector('#dice-cnt-btn');
    const rd = this.diceSlip.querySelector('#dice-readout');
    if (cnt) cnt.textContent = `${count}d6`;
    if (rd) rd.textContent = text;
  }

  public setCoverVisible(closed: boolean): void {
    this.coverHint.classList.toggle('hidden', !closed);
  }

  public setSrText(text: string): void {
    this.srMirror.textContent = text;
  }

  public toggle(force?: boolean): void {
    this.open = force ?? !this.open;
    this.panel.classList.toggle('hidden', !this.open);
  }

  public renderPanel(info: {
    mode: PlayMode;
    auditor: boolean;
    inFrontMatter: boolean;
    sound: boolean;
    drone: boolean;
    quality: Quality;
    cleanPaper: boolean;
    canFinger: boolean;
    pageLabel: string;
  }): void {
    this.panel.innerHTML = `
      <div class="menu-title">A Última Represa</div>
      <div class="menu-sub">pág. atual: ${info.pageLabel || 'capa'}</div>
      <button class="menu-item" data-act="continue">Continuar leitura</button>
      ${info.inFrontMatter ? '<button class="menu-item" data-act="return">Voltar à minha página</button>' : ''}
      <button class="menu-item" data-act="new">Novo jogo (rolar atributos)</button>
      <button class="menu-item" data-act="finger" ${info.canFinger ? '' : 'disabled'}>Dedo na página (voltar 1×)</button>
      ${info.mode === 'purista' ? '<button class="menu-item" data-act="jump">Ir para página nº…</button>' : ''}
      <hr/>
      <button class="menu-item" data-act="map">Ver Mapa da Caldeira</button>
      <button class="menu-item" data-act="rules">Ver Como Jogar</button>
      <button class="menu-item" data-act="cover">Fechar livro (capa)</button>
      <hr/>
      <button class="menu-item" data-act="mode">Modo: <b>${info.mode === 'assistido' ? 'Assistido' : 'Purista'}</b></button>
      ${
        info.mode === 'purista'
          ? `<button class="menu-item" data-act="auditor">Auditor de regras: <b>${info.auditor ? 'Ligado' : 'Desligado'}</b></button>`
          : ''
      }
      <button class="menu-item" data-act="sound">Som: <b>${info.sound ? 'Ligado' : 'Mudo'}</b></button>
      <button class="menu-item" data-act="drone">Drone ambiente: <b>${info.drone ? 'Ligado' : 'Mudo'}</b></button>
      <button class="menu-item" data-act="clean">Papel limpo: <b>${info.cleanPaper ? 'Sim' : 'Não'}</b></button>
      <div class="menu-qual">
        Qualidade:
        ${(['alta', 'media', 'leve'] as Quality[])
          .map((q) => `<button class="q-btn ${info.quality === q ? 'active' : ''}" data-q="${q}">${q}</button>`)
          .join('')}
      </div>
      <div class="menu-keys">Atalhos: 1–4 opções · D dados · C caderno · M mapa · +/−/0 zoom · ←/→ folhear</div>
    `;

    this.panel.querySelector('[data-act="continue"]')?.addEventListener('click', () => this.toggle(false));
    this.panel.querySelector('[data-act="return"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onReturnToAdventure();
    });
    this.panel.querySelector('[data-act="new"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onNewGame();
    });
    this.panel.querySelector('[data-act="finger"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onFingerBack();
    });
    this.panel.querySelector('[data-act="jump"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onJumpToPage();
    });
    this.panel.querySelector('[data-act="map"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onGoToFront('fm_mapa');
    });
    this.panel.querySelector('[data-act="rules"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onGoToFront('fm_como_jogar');
    });
    this.panel.querySelector('[data-act="cover"]')?.addEventListener('click', () => {
      this.toggle(false);
      this.cb.onCloseBook();
    });
    this.panel.querySelector('[data-act="mode"]')?.addEventListener('click', () => this.cb.onToggleMode());
    this.panel.querySelector('[data-act="auditor"]')?.addEventListener('click', () => this.cb.onToggleAuditor());
    this.panel.querySelector('[data-act="sound"]')?.addEventListener('click', () => this.cb.onToggleSound());
    this.panel.querySelector('[data-act="drone"]')?.addEventListener('click', () => this.cb.onToggleDrone());
    this.panel.querySelector('[data-act="clean"]')?.addEventListener('click', () => this.cb.onToggleCleanPaper());
    this.panel.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => {
      b.addEventListener('click', () => this.cb.onSetQuality(b.dataset['q'] as Quality));
    });
  }
}

export interface CreationResult {
  name: string;
  gender: Gender;
  pericia: number;
  vigor: number;
  estrela: number;
}

/** Folha de criação de personagem (rola nos dados físicos 3D da mesa!). */
export function openCharacterSheet(
  rollDice: (n: 1 | 2) => Promise<number[]>,
  onComplete: (res: CreationResult) => void,
): void {
  const wrap = document.createElement('div');
  wrap.className = 'char-modal';
  let per: number | null = null;
  let vig: number | null = null;
  let est: number | null = null;

  const draw = () => {
    const ready = per !== null && vig !== null && est !== null;
    wrap.innerHTML = `
      <div class="char-sheet">
        <h2>Folha de Aventura · Vila Paraíso</h2>
        <p class="char-sub">Antes de subir para a Caldeira, anote seu nome e role os dados na mesa. Seu equipamento extra será escolhido com Vó Benedita antes de partir.</p>
        <div class="char-row">
          <label>Nome: <input id="c-name" type="text" placeholder="ex.: Clara, Tomás..." maxlength="24" /></label>
          <span class="char-gen">
            <label><input type="radio" name="c-gen" value="o" /> buscador</label>
            <label><input type="radio" name="c-gen" value="a" checked /> buscadora</label>
          </span>
        </div>
        <div class="char-stats">
          <div>
            <b>PERÍCIA</b> (1d6 + 6): <span class="char-num">${per ?? '—'}</span>
            <button id="r-per" ${per !== null ? 'disabled' : ''}>Rolar 1d6</button>
          </div>
          <div>
            <b>VIGOR</b> (2d6 + 12): <span class="char-num">${vig ?? '—'}</span>
            <button id="r-vig" ${vig !== null ? 'disabled' : ''}>Rolar 2d6</button>
          </div>
          <div>
            <b>ESTRELA</b> (1d6 + 6): <span class="char-num">${est ?? '—'}</span>
            <button id="r-est" ${est !== null ? 'disabled' : ''}>Rolar 1d6</button>
          </div>
        </div>
        <div class="char-foot">
          <button id="c-cancel">Voltar</button>
          <button id="c-start" class="primary" ${ready ? '' : 'disabled'}>Abrir na página 1</button>
        </div>
      </div>
    `;
    const nameEl = wrap.querySelector<HTMLInputElement>('#c-name')!;
    const savedName = wrap.dataset['name'] ?? '';
    nameEl.value = savedName;
    nameEl.addEventListener('input', () => {
      wrap.dataset['name'] = nameEl.value;
    });
    const savedGen = (wrap.dataset['gen'] as Gender | undefined) ?? 'a';
    wrap.querySelectorAll<HTMLInputElement>('input[name="c-gen"]').forEach((r) => {
      r.checked = r.value === savedGen;
      r.addEventListener('change', () => {
        wrap.dataset['gen'] = r.value;
      });
    });

    wrap.querySelector('#r-per')?.addEventListener('click', async () => {
      wrap.classList.add('rolling');
      const [d] = await rollDice(1);
      per = (d ?? 3) + 6;
      wrap.classList.remove('rolling');
      draw();
    });
    wrap.querySelector('#r-vig')?.addEventListener('click', async () => {
      wrap.classList.add('rolling');
      const [d1, d2] = await rollDice(2);
      vig = (d1 ?? 3) + (d2 ?? 4) + 12;
      wrap.classList.remove('rolling');
      draw();
    });
    wrap.querySelector('#r-est')?.addEventListener('click', async () => {
      wrap.classList.add('rolling');
      const [d] = await rollDice(1);
      est = (d ?? 3) + 6;
      wrap.classList.remove('rolling');
      draw();
    });
    wrap.querySelector('#c-cancel')?.addEventListener('click', () => wrap.remove());
    wrap.querySelector('#c-start')?.addEventListener('click', () => {
      if (per === null || vig === null || est === null) return;
      const name = (wrap.dataset['name'] ?? '').trim() || 'Buscador';
      const gender: Gender = wrap.dataset['gen'] === 'o' ? 'o' : 'a';
      wrap.remove();
      onComplete({ name, gender, pericia: per, vigor: vig, estrela: est });
    });
  };

  document.body.appendChild(wrap);
  draw();
}
