import { FACTIONS, type Faction, type ItemDef } from '../content/types';
import { WEAPONS, type GameState } from '../engine/state';
import type { CombatState } from '../engine/rules';

type Tab = 'ficha' | 'mochila' | 'palavras' | 'dias' | 'reputacao' | 'combate' | 'notas';

const FACTION_LABEL: Record<Faction, string> = {
  consorcio: 'O Consórcio',
  caes: 'Cães de Lata',
  igreja: 'Igreja do Dilúvio',
  toupeiras: 'Toupeiras',
  queimados: 'Os Queimados',
  feira: 'A Feira',
};

export interface NotebookCallbacks {
  onStateChange: () => void;
  onEatRation: () => void;
  onUseRemedy: () => void;
  onCombatRound: () => void;
  onCombatLuck: () => void;
  onCombatShoot: () => void;
  onCombatFlee: () => void;
  onSoundClick: () => void;
}

export class NotebookView {
  public readonly el: HTMLDivElement;
  public readonly combatSlip: HTMLDivElement;
  private tab: Tab = 'ficha';
  private expanded = false;
  private statHistory: Record<string, number[]> = {};
  private drawingMode: 'pencil' | 'eraser' = 'pencil';
  private activeCombat: { state: CombatState; canFlee: boolean; fleeCost: number } | null = null;
  private itemsCatalog: Record<string, ItemDef> = {};
  private recentChanges: string[] = [];
  private flashStats = new Set<string>();
  private flashTimer: number | null = null;

  constructor(
    private getState: () => GameState,
    private cb: NotebookCallbacks,
  ) {
    this.el = document.createElement('div');
    this.el.className = 'notebook-widget';
    this.el.setAttribute('role', 'region');
    this.el.setAttribute('aria-label', 'Caderno de anotações');
    document.body.appendChild(this.el);

    // Bilhete lateral de combate (preso na mesa sem cobrir o livro nem os dados 3D!)
    this.combatSlip = document.createElement('div');
    this.combatSlip.className = 'combat-slip hidden';
    this.combatSlip.setAttribute('role', 'region');
    this.combatSlip.setAttribute('aria-label', 'Rascunho de combate');
    document.body.appendChild(this.combatSlip);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.expanded) this.setExpanded(false);
    });
  }

  public setItemsCatalog(items: Record<string, ItemDef>): void {
    this.itemsCatalog = items;
  }

  public setCombat(c: { state: CombatState; canFlee: boolean; fleeCost: number } | null): void {
    this.activeCombat = c;
    this.renderCombatSlip();
    this.render();
  }

  /** Destaca alterações recentes no caderninho compacto (resumo rápido "O que mudou"). */
  public notifyChanges(chips: string[], stats: string[]): void {
    if (!chips.length && !stats.length) return;
    this.recentChanges = chips.slice(0, 5);
    this.flashStats = new Set(stats);
    if (this.flashTimer !== null) window.clearTimeout(this.flashTimer);
    this.render();
    this.flashTimer = window.setTimeout(() => {
      this.recentChanges = [];
      this.flashStats.clear();
      this.flashTimer = null;
      this.render();
    }, 3800);
  }

  private renderCombatSlip(): void {
    if (!this.activeCombat) {
      this.combatSlip.classList.add('hidden');
      this.combatSlip.innerHTML = '';
      return;
    }
    const s = this.getState();
    const c = this.activeCombat.state;
    this.combatSlip.classList.remove('hidden');
    const lastLogs = c.log.slice(-3);
    this.combatSlip.innerHTML = `
      <div class="cs-head">
        <span>⚔ ${this.esc(c.enemy)}</span>
        <span class="cs-sub">PER ${c.per} · VIG <b>${c.vig}</b></span>
      </div>
      <div class="cs-you">Você: PER <b>${s.stats.pericia}</b> · VIG <b>${s.stats.vigor}</b>/${s.max.vigor} · EST <b>${s.stats.estrela}</b></div>
      <div class="cs-log">${
        lastLogs.length
          ? lastLogs.map((l) => `<div>${this.esc(l)}</div>`).join('')
          : '<div class="nb-muted">Role 2d6 para iniciar o embate.</div>'
      }</div>
      <div class="cs-actions">
        ${!c.over ? '<button id="cs-round" class="cs-primary">Rolar rodada (2d6)</button>' : ''}
        ${!c.over && c.lastWound && s.stats.estrela > 0 ? '<button id="cs-luck">Testar Estrela</button>' : ''}
        ${!c.over && s.stats.municao > 0 ? '<button id="cs-shoot">Disparar</button>' : ''}
        ${!c.over && this.activeCombat.canFlee ? `<button id="cs-flee">Fugir (−${this.activeCombat.fleeCost} VIG)</button>` : ''}
      </div>
    `;
    this.combatSlip.querySelector('#cs-round')?.addEventListener('click', () => this.cb.onCombatRound());
    this.combatSlip.querySelector('#cs-luck')?.addEventListener('click', () => this.cb.onCombatLuck());
    this.combatSlip.querySelector('#cs-shoot')?.addEventListener('click', () => this.cb.onCombatShoot());
    this.combatSlip.querySelector('#cs-flee')?.addEventListener('click', () => this.cb.onCombatFlee());
  }

  public recordStatChange(stat: string, oldVal: number): void {
    const arr = (this.statHistory[stat] ??= []);
    if (arr[arr.length - 1] !== oldVal) arr.push(oldVal);
    if (arr.length > 4) arr.shift();
  }

  public setExpanded(v: boolean): void {
    this.expanded = v;
    this.el.classList.toggle('expanded', v);
    this.render();
  }

  public toggleExpanded(): void {
    this.setExpanded(!this.expanded);
  }

  public render(): void {
    const s = this.getState();
    const purista = s.mode === 'purista';
    this.renderCombatSlip();

    if (!this.expanded) {
      // Vista compacta no alto à esquerda da mesa (idêntica ao wireframe do usuário)
      const histV = this.statHistory['vigor']?.slice(-2) ?? [];
      const strikeV = histV.map((n) => `<del>${n}</del>`).join(' ');
      const daysBoxes = Array.from({ length: 7 }, (_, i) => (i < s.dia ? '☒' : '☐')).join('');
      const hl = (k: string) => (this.flashStats.has(k) ? ' class="nb-flash"' : '');
      const deltaStrip = this.recentChanges.length
        ? `<div class="nb-delta">${this.recentChanges.map((c) => `<span>${this.esc(c)}</span>`).join(' · ')}</div>`
        : '<div class="nb-compact-hint">clique para abrir, anotar ou desenhar ✎</div>';
      this.el.innerHTML = `
        <div class="nb-spiral"></div>
        <div class="nb-compact" title="Clique para abrir o caderno">
          <div class="nb-compact-head">
            <span class="nb-owner">${s.name ? this.esc(s.name) : 'Caderno do Buscador'}</span>
            <span class="nb-days-mini${this.flashStats.has('dia') ? ' nb-flash' : ''}" title="Dias de água na vila">${daysBoxes}</span>
          </div>
          <div class="nb-compact-stats">
            <span${hl('pericia')}>PER <b>${s.stats.pericia}</b></span>
            <span${hl('vigor')}>VIG ${strikeV} <b>${s.stats.vigor}</b>/${s.max.vigor}</span>
            <span${hl('estrela')}>EST <b>${s.stats.estrela}</b></span>
          </div>
          <div class="nb-compact-res">
            <span${hl('agua')}>Água: <b>${s.stats.agua}</b></span>
            <span${hl('comida')}>Comida: <b>${s.stats.comida}</b></span>
            <span${hl('cargas')}>Cargas: <b>${s.stats.cargas}</b></span>
            <span${hl('contam')}>Contam: <b>${s.stats.contam}/6</b></span>
          </div>
          ${deltaStrip}
        </div>
      `;
      this.el.querySelector('.nb-compact')?.addEventListener('click', () => {
        this.cb.onSoundClick();
        this.setExpanded(true);
      });
      return;
    }

    // Vista ampliada do caderno espiral A6
    const tabs: { id: Tab; label: string }[] = [
      { id: 'ficha', label: 'Ficha' },
      { id: 'mochila', label: 'Mochila' },
      { id: 'palavras', label: 'Palavras' },
      { id: 'dias', label: 'Dias' },
      { id: 'reputacao', label: 'Facções' },
      { id: 'combate', label: this.activeCombat ? '⚔ Combate' : 'Combate' },
      { id: 'notas', label: 'Notas ✎' },
    ];

    this.el.innerHTML = `
      <div class="nb-backdrop"></div>
      <div class="nb-sheet">
        <div class="nb-spiral"></div>
        <div class="nb-tabs">
          ${tabs
            .map(
              (t) =>
                `<button class="nb-tab ${this.tab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`,
            )
            .join('')}
          <button class="nb-close" title="Fechar (Esc)">✕</button>
        </div>
        <div class="nb-body">${this.renderTabBody(s, purista)}</div>
      </div>
    `;

    this.el.querySelector('.nb-backdrop')?.addEventListener('click', () => this.setExpanded(false));
    this.el.querySelector('.nb-close')?.addEventListener('click', () => this.setExpanded(false));
    this.el.querySelectorAll<HTMLButtonElement>('.nb-tab').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onSoundClick();
        this.tab = b.dataset['tab'] as Tab;
        this.render();
      });
    });

    this.bindTabEvents(s, purista);
  }

  private renderTabBody(s: GameState, purista: boolean): string {
    const statRow = (label: string, key: keyof GameState['stats'], max?: number) => {
      const hist = (this.statHistory[key] ?? []).map((v) => `<del>${v}</del>`).join(' ');
      const val = s.stats[key];
      const controls = purista
        ? `<button class="nb-mini" data-dec="${key}">−</button><button class="nb-mini" data-inc="${key}">+</button>`
        : '';
      return `<div class="nb-row">
        <span>${label}</span>
        <span class="nb-val">${hist} <b>${val}</b>${max !== undefined ? ` / ${max}` : ''} ${controls}</span>
      </div>`;
    };

    switch (this.tab) {
      case 'ficha':
        return `
          <div class="nb-owner-row">
            <label>Este caderno pertence a:
              <input id="nb-name" type="text" value="${this.esc(s.name)}" placeholder="seu nome..." maxlength="26" />
            </label>
            <div class="nb-gender">
              <label><input type="radio" name="nb-gen" value="o" ${s.gender === 'o' ? 'checked' : ''}/> buscador</label>
              <label><input type="radio" name="nb-gen" value="a" ${s.gender === 'a' ? 'checked' : ''}/> buscadora</label>
            </div>
          </div>
          <div class="nb-cols">
            <div>
              <h4>Atributos</h4>
              ${statRow('PERÍCIA', 'pericia', s.max.pericia)}
              ${statRow('VIGOR', 'vigor', s.max.vigor)}
              ${statRow('ESTRELA', 'estrela', s.max.estrela)}
              ${statRow('CONTAMINAÇÃO', 'contam', 6)}
              <div class="nb-row"><span>Arma</span><span class="nb-val">${WEAPONS[s.weapon]?.name ?? s.weapon}</span></div>
            </div>
            <div>
              <h4>Recursos</h4>
              ${statRow('Água (cantil)', 'agua', s.max.agua)}
              ${statRow('Comida (rações)', 'comida', s.max.comida)}
              ${statRow('Remédios', 'remedios', s.max.remedios)}
              ${statRow('Munição', 'municao', s.max.municao)}
              ${statRow('Cargas (moeda)', 'cargas')}
              <div class="nb-actions">
                <button id="nb-eat" ${s.stats.comida < 1 ? 'disabled' : ''}>Comer ração (+3 VIG)</button>
                <button id="nb-rem" ${s.stats.remedios < 1 ? 'disabled' : ''}>Usar remédio (+4 VIG)</button>
              </div>
            </div>
          </div>
          ${s.companions.length ? `<p class="nb-blue">Companheiros: ${s.companions.join(', ')}</p>` : ''}
        `;

      case 'mochila':
        return `
          <h4>Mochila (${s.items.length}/8)</h4>
          <ul class="nb-list">
            ${
              s.items.length
                ? s.items
                    .map((id) => {
                      const def = this.itemsCatalog[id];
                      return `<li><b>${this.esc(def?.name ?? id)}</b>${def?.desc ? ` — <i>${this.esc(def.desc)}</i>` : ''}</li>`;
                    })
                    .join('')
                : '<li class="nb-muted">Vazia.</li>'
            }
          </ul>
        `;

      case 'palavras':
        return `
          <h4>Palavras-chave anotadas</h4>
          <div class="nb-chips">
            ${
              s.codewords.length
                ? s.codewords.map((w) => `<span class="nb-chip">${this.esc(w)}</span>`).join('')
                : '<p class="nb-muted">Nenhuma palavra-chave ainda.</p>'
            }
          </div>
          ${
            purista
              ? `<div class="nb-add-row"><input id="nb-add-cw" placeholder="NOVA PALAVRA" /><button id="nb-add-cw-btn">Anotar</button></div>`
              : ''
          }
        `;

      case 'dias': {
        const boxes = Array.from({ length: 7 }, (_, i) => {
          const done = i < s.dia;
          return `<div class="nb-day-box ${done ? 'done' : ''}"><span>Dia ${i + 1}</span><b>${done ? '✕' : ''}</b></div>`;
        }).join('');
        return `
          <h4>Relógio dos Sete Dias</h4>
          <p class="nb-blue">A Vila Paraíso tem três galões de água: sete dias com racionamento.</p>
          <div class="nb-days-grid">${boxes}</div>
          <p class="nb-muted">Dia atual: <b>${s.dia}</b>${s.dia > 7 ? ' — a água da vila acabou.' : ''}</p>
        `;
      }

      case 'reputacao':
        return `
          <h4>Reputação com facções (−3 a +3)</h4>
          ${FACTIONS.map((f) => {
            const v = s.rep[f];
            const marks = v === 0 ? '·' : (v > 0 ? '+' : '−').repeat(Math.abs(v));
            return `<div class="nb-row"><span>${FACTION_LABEL[f]}</span><span class="nb-val ${v > 0 ? 'nb-blue' : ''}">${marks} (${v >= 0 ? '+' : ''}${v})</span></div>`;
          }).join('')}
        `;

      case 'combate': {
        if (!this.activeCombat) {
          return `<h4>Rascunho de Combate</h4><p class="nb-muted">Nenhum combate em andamento.</p>`;
        }
        const c = this.activeCombat.state;
        return `
          <h4>Combate: ${this.esc(c.enemy)}</h4>
          <div class="nb-combat-bar">
            <span>Você: PER <b>${s.stats.pericia}</b> · VIG <b>${s.stats.vigor}</b></span>
            <span>${this.esc(c.enemy)}: PER <b>${c.per}</b> · VIG <b>${c.vig}</b></span>
          </div>
          <div class="nb-combat-log">${c.log.map((l) => `<div>${this.esc(l)}</div>`).join('') || '<div class="nb-muted">Role os dados para iniciar a rodada.</div>'}</div>
          <div class="nb-actions">
            ${!c.over ? `<button id="nb-c-round">Rolar rodada (2d6)</button>` : ''}
            ${!c.over && c.lastWound && s.stats.estrela > 0 ? `<button id="nb-c-luck">Testar Estrela</button>` : ''}
            ${!c.over && s.stats.municao > 0 ? `<button id="nb-c-shoot">Disparar (−1 mun.)</button>` : ''}
            ${!c.over && this.activeCombat.canFlee ? `<button id="nb-c-flee">Fugir (−${this.activeCombat.fleeCost} VIG)</button>` : ''}
          </div>
        `;
      }

      case 'notas':
        return `
          <h4>Notas livres e rabiscos</h4>
          <textarea id="nb-notes" rows="5" placeholder="Anote pistas, rotas, números de página...">${this.esc(s.notes)}</textarea>
          <div class="nb-draw-bar">
            <span>Rascunho a lápis:</span>
            <button id="nb-tool-p" class="${this.drawingMode === 'pencil' ? 'active' : ''}">✎ Lápis</button>
            <button id="nb-tool-e" class="${this.drawingMode === 'eraser' ? 'active' : ''}">Borracha</button>
            <button id="nb-tool-c">Limpar</button>
          </div>
          <canvas id="nb-draw" width="460" height="190"></canvas>
        `;
    }
  }

  private bindTabEvents(s: GameState, purista: boolean): void {
    const nameIn = this.el.querySelector<HTMLInputElement>('#nb-name');
    nameIn?.addEventListener('input', () => {
      s.name = nameIn.value;
      this.cb.onStateChange();
    });
    this.el.querySelectorAll<HTMLInputElement>('input[name="nb-gen"]').forEach((r) => {
      r.addEventListener('change', () => {
        s.gender = r.value === 'o' ? 'o' : 'a';
        this.cb.onStateChange();
      });
    });

    if (purista) {
      this.el.querySelectorAll<HTMLButtonElement>('[data-inc]').forEach((b) => {
        b.addEventListener('click', () => {
          const k = b.dataset['inc'] as keyof GameState['stats'];
          this.recordStatChange(k, s.stats[k]);
          s.stats[k] += 1;
          this.cb.onStateChange();
          this.render();
        });
      });
      this.el.querySelectorAll<HTMLButtonElement>('[data-dec]').forEach((b) => {
        b.addEventListener('click', () => {
          const k = b.dataset['dec'] as keyof GameState['stats'];
          this.recordStatChange(k, s.stats[k]);
          s.stats[k] = Math.max(0, s.stats[k] - 1);
          this.cb.onStateChange();
          this.render();
        });
      });
      this.el.querySelector('#nb-add-cw-btn')?.addEventListener('click', () => {
        const inp = this.el.querySelector<HTMLInputElement>('#nb-add-cw');
        const v = inp?.value.trim().toUpperCase();
        if (v && !s.codewords.includes(v)) {
          s.codewords.push(v);
          this.cb.onStateChange();
          this.render();
        }
      });
    }

    this.el.querySelector('#nb-eat')?.addEventListener('click', () => {
      this.cb.onEatRation();
      this.render();
    });
    this.el.querySelector('#nb-rem')?.addEventListener('click', () => {
      this.cb.onUseRemedy();
      this.render();
    });

    // Combate
    this.el.querySelector('#nb-c-round')?.addEventListener('click', () => this.cb.onCombatRound());
    this.el.querySelector('#nb-c-luck')?.addEventListener('click', () => this.cb.onCombatLuck());
    this.el.querySelector('#nb-c-shoot')?.addEventListener('click', () => this.cb.onCombatShoot());
    this.el.querySelector('#nb-c-flee')?.addEventListener('click', () => this.cb.onCombatFlee());

    // Notas e desenho livre
    const notes = this.el.querySelector<HTMLTextAreaElement>('#nb-notes');
    notes?.addEventListener('input', () => {
      s.notes = notes.value;
      this.cb.onStateChange();
    });

    const canvas = this.el.querySelector<HTMLCanvasElement>('#nb-draw');
    if (canvas) {
      const ctx = canvas.getContext('2d')!;
      const redraw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const stroke of s.drawing) {
          if (stroke.length < 2) continue;
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(40, 36, 32, 0.78)';
          ctx.lineWidth = stroke[0]![2] ?? 1.8;
          ctx.moveTo(stroke[0]![0], stroke[0]![1]);
          for (let i = 1; i < stroke.length; i++) ctx.lineTo(stroke[i]![0], stroke[i]![1]);
          ctx.stroke();
        }
      };
      redraw();

      let cur: [number, number, number][] | null = null;
      const pt = (e: PointerEvent): [number, number] => {
        const r = canvas.getBoundingClientRect();
        return [((e.clientX - r.left) / r.width) * canvas.width, ((e.clientY - r.top) / r.height) * canvas.height];
      };
      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        const [x, y] = pt(e);
        if (this.drawingMode === 'eraser') {
          s.drawing = s.drawing.filter((st) => !st.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 16));
          redraw();
          this.cb.onStateChange();
          return;
        }
        cur = [[x, y, 1.8]];
        s.drawing.push(cur);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!cur) return;
        const [x, y] = pt(e);
        cur.push([x, y, 1.8]);
        redraw();
      });
      canvas.addEventListener('pointerup', () => {
        if (cur) {
          cur = null;
          this.cb.onStateChange();
        }
      });

      this.el.querySelector('#nb-tool-p')?.addEventListener('click', () => {
        this.drawingMode = 'pencil';
        this.render();
      });
      this.el.querySelector('#nb-tool-e')?.addEventListener('click', () => {
        this.drawingMode = 'eraser';
        this.render();
      });
      this.el.querySelector('#nb-tool-c')?.addEventListener('click', () => {
        s.drawing = [];
        redraw();
        this.cb.onStateChange();
      });
    }
  }

  private esc(s: string): string {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
  }
}
