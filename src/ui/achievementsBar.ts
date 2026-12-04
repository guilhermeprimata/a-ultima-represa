import { ACHIEVEMENTS, type AchievementStore } from '../engine/achievements';

export interface ZoomControlsCallbacks {
  onZoomStep: (delta: number) => void;
  onZoomReset: () => void;
  onFocusSide: (side: 'left' | 'right') => void;
}

/** Barra discreta de conquistas concluídas (tira de papel no canto inferior esquerdo) + controles de zoom. */
export class DeskBottomBar {
  public readonly achEl: HTMLButtonElement;
  public readonly achModal: HTMLDivElement;
  public readonly zoomEl: HTMLDivElement;
  private modalOpen = false;

  constructor(
    private store: AchievementStore,
    private zoomCb: ZoomControlsCallbacks,
  ) {
    // 1. Controles táteis de zoom (canto inferior esquerdo)
    this.zoomEl = document.createElement('div');
    this.zoomEl.className = 'zoom-slip';
    this.zoomEl.innerHTML = `
      <button class="z-btn" id="z-out" title="Afastar (−)">−</button>
      <button class="z-btn z-pct" id="z-reset" title="Resetar zoom (0)">100%</button>
      <button class="z-btn" id="z-in" title="Aproximar (+)">+</button>
      <span class="z-sep"></span>
      <button class="z-btn z-side" id="z-left" title="Focar página esquerda">esq</button>
      <button class="z-btn z-side" id="z-right" title="Focar página direita">dir</button>
    `;
    document.body.appendChild(this.zoomEl);

    this.zoomEl.querySelector('#z-out')?.addEventListener('click', () => this.zoomCb.onZoomStep(-0.3));
    this.zoomEl.querySelector('#z-in')?.addEventListener('click', () => this.zoomCb.onZoomStep(0.3));
    this.zoomEl.querySelector('#z-reset')?.addEventListener('click', () => this.zoomCb.onZoomReset());
    this.zoomEl.querySelector('#z-left')?.addEventListener('click', () => this.zoomCb.onFocusSide('left'));
    this.zoomEl.querySelector('#z-right')?.addEventListener('click', () => this.zoomCb.onFocusSide('right'));

    // 2. Barra discreta de conquistas (canto inferior direito)
    this.achEl = document.createElement('button');
    this.achEl.className = 'ach-bar';
    this.achEl.setAttribute('aria-label', 'Conquistas concluídas');
    this.achEl.addEventListener('click', () => this.toggleModal());
    document.body.appendChild(this.achEl);

    this.achModal = document.createElement('div');
    this.achModal.className = 'ach-modal hidden';
    document.body.appendChild(this.achModal);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalOpen) this.toggleModal(false);
    });

    this.renderAchievements();
  }

  public setZoomPercent(factor: number): void {
    const el = this.zoomEl.querySelector('#z-reset');
    if (el) el.textContent = `${Math.round(factor * 100)}%`;
  }

  public renderAchievements(): void {
    const { unlocked, total } = this.store.count();
    const doneList = ACHIEVEMENTS.filter((a) => this.store.isUnlocked(a.id));
    const seals = doneList
      .map((a) => `<span class="ach-seal" title="${a.title}: ${a.desc}">${a.symbol}</span>`)
      .join('');

    this.achEl.innerHTML = `
      <span class="ach-label">conquistas <b>${unlocked}/${total}</b></span>
      <span class="ach-seals">${seals || '<span class="ach-empty">· · ·</span>'}</span>
    `;

    if (this.modalOpen) this.renderModal();
  }

  public toggleModal(force?: boolean): void {
    this.modalOpen = force ?? !this.modalOpen;
    this.achModal.classList.toggle('hidden', !this.modalOpen);
    if (this.modalOpen) this.renderModal();
  }

  private renderModal(): void {
    const { unlocked, total } = this.store.count();
    this.achModal.innerHTML = `
      <div class="ach-backdrop"></div>
      <div class="ach-sheet">
        <div class="ach-head">
          <span>Conquistas da Caldeira (${unlocked}/${total})</span>
          <button class="ach-close" title="Fechar">✕</button>
        </div>
        <div class="ach-grid">
          ${ACHIEVEMENTS.map((a) => {
            const ok = this.store.isUnlocked(a.id);
            return `<div class="ach-item ${ok ? 'done' : 'locked'}">
              <span class="ach-icon">${ok ? a.symbol : '?'}</span>
              <div>
                <div class="ach-title">${ok ? a.title : 'Conquista oculta'}</div>
                <div class="ach-desc">${ok ? a.desc : 'Descubra jogando...'}</div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
    this.achModal.querySelector('.ach-backdrop')?.addEventListener('click', () => this.toggleModal(false));
    this.achModal.querySelector('.ach-close')?.addEventListener('click', () => this.toggleModal(false));
  }
}
