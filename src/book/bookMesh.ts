import * as THREE from 'three';
import { PAGE_H, PAGE_W, type PageLayout } from './layout';
import { scheduleFlip, type FlipPlan, type ScheduledSheet } from './flipScheduler';

export const BOOK_PAGE_W = 2.05;
export const BOOK_PAGE_H = 3.075; // 600:900
const STACK_MAX_H = 0.24;
const STACK_MIN_H = 0.025;
const SEGS_X = 36;
const SEGS_Y = 24;

export interface SheetTextureProvider {
  getPageTexture(pageIndex: number, lowRes?: boolean): Promise<THREE.Texture>;
}

/** Cria textura procedural da lateral das pilhas de páginas (centenas de folhas empilhadas). */
function makeEdgeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#DFC99B';
  ctx.fillRect(0, 0, 64, 256);
  for (let y = 0; y < 256; y += 2) {
    const shade = 200 + Math.floor(Math.sin(y * 1.7) * 14 + Math.cos(y * 0.43) * 10);
    ctx.fillStyle = `rgb(${shade}, ${Math.round(shade * 0.91)}, ${Math.round(shade * 0.72)})`;
    ctx.fillRect(0, y, 64, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Constrói geometria curva estática para uma página aberta (esquerda = -1, direita = +1). */
function makeCurvedPageGeo(side: -1 | 1): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(BOOK_PAGE_W, BOOK_PAGE_H, SEGS_X, SEGS_Y);
  // Plano fica no plano XZ, com X indo de 0..W (direita) ou -W..0 (esquerda)
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i); // -W/2 .. +W/2
    const u = (lx + BOOK_PAGE_W / 2) / BOOK_PAGE_W; // 0 .. 1 da esq para dir
    const distFromSpine = side === 1 ? u : 1 - u; // 0 na lombada, 1 na borda externa
    const x = side === 1 ? u * BOOK_PAGE_W : -(1 - u) * BOOK_PAGE_W;
    // Curvatura natural de livro aberto: zero na lombada (nunca afunda na pilha), arco suave no centro
    const arch = Math.sin(distFromSpine * Math.PI) * 0.088;
    pos.setXYZ(i, x, arch, pos.getZ(i));
  }
  geo.computeVertexNormals();
  return geo;
}

interface TurningSheet {
  group: THREE.Group;
  frontMesh: THREE.Mesh;
  backMesh: THREE.Mesh;
  frontGeo: THREE.BufferGeometry;
  backGeo: THREE.BufferGeometry;
  frontMat: THREE.MeshStandardMaterial;
  backMat: THREE.MeshStandardMaterial;
  active: boolean;
  sheet: ScheduledSheet | null;
}

export interface OptionBadge {
  symbol: string;
  ink: 'graphite' | 'blue' | 'warn';
}

export interface OverlayState {
  hoverHitIndex: number; // índice em hits da página, -1 se nenhum
  hoverSide: 'left' | 'right' | null;
  hoverProgress: number; // 0..1 (animação de 250ms)
  clickHitIndex: number;
  clickSide: 'left' | 'right' | null;
  clickProgress: number; // 0..1 (círculo a lápis 300ms)
  disabledLeft: number[];
  disabledRight: number[];
  badgesLeft: (OptionBadge | null)[];
  badgesRight: (OptionBadge | null)[];
  arrivalTap: number; // 0..1 (esmaece após chegar)
  arrivalSide: 'left' | 'right';
  /** No modo Assistido, páginas que pertencem a outro nó ficam esmaecidas */
  dimLeft: boolean;
  dimRight: boolean;
  /** Indica se é permitido virar para a esquerda / direita clicando no canto */
  canTurnLeft: boolean;
  canTurnRight: boolean;
  /** Timer (>0) que pisca um highlight chamando atenção para as opções válidas */
  pulseTimer: number;
}

export class BookMesh {
  public readonly root = new THREE.Group();
  public readonly leftPageMesh: THREE.Mesh;
  public readonly rightPageMesh: THREE.Mesh;
  public readonly coverPivot = new THREE.Group();
  public readonly coverMesh: THREE.Mesh;
  public readonly ribbonMesh: THREE.Mesh;

  private leftMat: THREE.MeshStandardMaterial;
  private rightMat: THREE.MeshStandardMaterial;
  private leftStack: THREE.Mesh;
  private rightStack: THREE.Mesh;
  private leftOverlayCanvas: HTMLCanvasElement;
  private rightOverlayCanvas: HTMLCanvasElement;
  private leftOverlayTex: THREE.CanvasTexture;
  private rightOverlayTex: THREE.CanvasTexture;
  private leftOverlayMesh: THREE.Mesh;
  private rightOverlayMesh: THREE.Mesh;

  private pool: TurningSheet[] = [];
  private activeFlip: {
    plan: FlipPlan;
    elapsed: number;
    spawned: Set<number>;
    onPageTick?: (dir: 1 | -1) => void;
    onDone: () => void;
    texReady: Map<number, THREE.Texture>;
  } | null = null;

  private progress = 0.05;
  private isClosed = true;
  private coverOpenT = 0; // 0 = fechado, 1 = aberto
  private coverTarget = 0;
  private coverDoneCb: (() => void) | null = null;

  private currentLeftLayout: PageLayout | null = null;
  private currentRightLayout: PageLayout | null = null;
  private overlay: OverlayState = {
    hoverHitIndex: -1,
    hoverSide: null,
    hoverProgress: 0,
    clickHitIndex: -1,
    clickSide: null,
    clickProgress: 0,
    disabledLeft: [],
    disabledRight: [],
    badgesLeft: [],
    badgesRight: [],
    arrivalTap: 0,
    arrivalSide: 'left',
    dimLeft: false,
    dimRight: false,
    canTurnLeft: false,
    canTurnRight: false,
    pulseTimer: 0,
  };

  constructor() {
    const edgeTex = makeEdgeTexture();
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x3b3126,
      roughness: 0.88,
      metalness: 0.02,
    });

    // Contracapas (base do livro aberto)
    const backBoardGeo = new THREE.BoxGeometry(BOOK_PAGE_W * 2 + 0.16, 0.035, BOOK_PAGE_H + 0.14);
    const backBoard = new THREE.Mesh(backBoardGeo, coverMat);
    backBoard.position.set(0, 0.018, 0);
    backBoard.receiveShadow = true;
    backBoard.castShadow = true;
    this.root.add(backBoard);

    // Lombada central
    const spineGeo = new THREE.CylinderGeometry(0.06, 0.06, BOOK_PAGE_H + 0.14, 12, 1, false, 0, Math.PI);
    spineGeo.rotateZ(Math.PI / 2);
    spineGeo.rotateY(Math.PI / 2);
    const spine = new THREE.Mesh(spineGeo, coverMat);
    spine.position.set(0, 0.02, 0);
    this.root.add(spine);

    // Pilhas de páginas (esquerda e direita)
    const stackMat = new THREE.MeshStandardMaterial({
      map: edgeTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const stackGeo = new THREE.BoxGeometry(BOOK_PAGE_W, 1, BOOK_PAGE_H);
    this.leftStack = new THREE.Mesh(stackGeo, stackMat);
    this.leftStack.castShadow = true;
    this.leftStack.receiveShadow = true;
    this.root.add(this.leftStack);

    this.rightStack = new THREE.Mesh(stackGeo, stackMat);
    this.rightStack.castShadow = true;
    this.rightStack.receiveShadow = true;
    this.root.add(this.rightStack);

    // Páginas estáticas (esquerda ímpar, direita par)
    this.leftMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0.0,
    });
    this.rightMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0.0,
    });

    const leftGeo = makeCurvedPageGeo(-1);
    const rightGeo = makeCurvedPageGeo(1);

    this.leftPageMesh = new THREE.Mesh(leftGeo, this.leftMat);
    this.leftPageMesh.name = 'book_left_page';
    this.leftPageMesh.receiveShadow = true;
    this.root.add(this.leftPageMesh);

    this.rightPageMesh = new THREE.Mesh(rightGeo, this.rightMat);
    this.rightPageMesh.name = 'book_right_page';
    this.rightPageMesh.receiveShadow = true;
    this.root.add(this.rightPageMesh);

    // Overlays de grafite (hover, círculo, risco, batidinha) sobre as páginas curvas
    this.leftOverlayCanvas = document.createElement('canvas');
    this.leftOverlayCanvas.width = PAGE_W;
    this.leftOverlayCanvas.height = PAGE_H;
    this.leftOverlayTex = new THREE.CanvasTexture(this.leftOverlayCanvas);
    this.leftOverlayTex.colorSpace = THREE.SRGBColorSpace;
    this.leftOverlayMesh = new THREE.Mesh(
      leftGeo,
      new THREE.MeshBasicMaterial({ map: this.leftOverlayTex, transparent: true, depthWrite: false }),
    );
    this.leftOverlayMesh.renderOrder = 2;
    this.root.add(this.leftOverlayMesh);

    this.rightOverlayCanvas = document.createElement('canvas');
    this.rightOverlayCanvas.width = PAGE_W;
    this.rightOverlayCanvas.height = PAGE_H;
    this.rightOverlayTex = new THREE.CanvasTexture(this.rightOverlayCanvas);
    this.rightOverlayTex.colorSpace = THREE.SRGBColorSpace;
    this.rightOverlayMesh = new THREE.Mesh(
      rightGeo,
      new THREE.MeshBasicMaterial({ map: this.rightOverlayTex, transparent: true, depthWrite: false }),
    );
    this.rightOverlayMesh.renderOrder = 2;
    this.root.add(this.rightOverlayMesh);

    // Fita marcadora vermelha desbotada saindo da lombada
    const ribGeo = new THREE.PlaneGeometry(0.11, 0.72, 2, 8);
    ribGeo.rotateX(-Math.PI / 2);
    const rPos = ribGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < rPos.count; i++) {
      const z = rPos.getZ(i);
      rPos.setX(i, rPos.getX(i) + Math.sin(z * 4.5) * 0.04);
    }
    ribGeo.computeVertexNormals();
    this.ribbonMesh = new THREE.Mesh(
      ribGeo,
      new THREE.MeshStandardMaterial({ color: 0x8b2e2e, roughness: 0.9, side: THREE.DoubleSide }),
    );
    this.ribbonMesh.name = 'book_ribbon';
    this.ribbonMesh.position.set(0.02, 0.045, BOOK_PAGE_H / 2 + 0.25);
    this.ribbonMesh.castShadow = true;
    this.root.add(this.ribbonMesh);

    // Capa fechada (gira em torno da lombada x=0)
    const coverGeo = new THREE.BoxGeometry(BOOK_PAGE_W + 0.08, 0.045, BOOK_PAGE_H + 0.14);
    coverGeo.translate((BOOK_PAGE_W + 0.08) / 2, 0, 0);
    const coverFrontMat = new THREE.MeshStandardMaterial({ color: 0xd9c79e, roughness: 0.88 });
    this.coverMesh = new THREE.Mesh(coverGeo, [
      coverMat,
      coverMat,
      coverFrontMat, // topo (frente da capa)
      coverMat,
      coverMat,
      coverMat,
    ]);
    this.coverMesh.name = 'book_cover';
    this.coverMesh.castShadow = true;
    this.coverMesh.receiveShadow = true;
    this.coverPivot.add(this.coverMesh);
    this.root.add(this.coverPivot);

    // Pool de 10 folhas viráveis (48x32)
    for (let i = 0; i < 10; i++) {
      const frontGeo = new THREE.PlaneGeometry(BOOK_PAGE_W, BOOK_PAGE_H, SEGS_X, SEGS_Y);
      const backGeo = new THREE.PlaneGeometry(BOOK_PAGE_W, BOOK_PAGE_H, SEGS_X, SEGS_Y);
      const frontMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, side: THREE.FrontSide });
      const backMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, side: THREE.BackSide });
      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      const backMesh = new THREE.Mesh(backGeo, backMat);
      frontMesh.castShadow = true;
      frontMesh.receiveShadow = true;
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;

      const group = new THREE.Group();
      group.add(frontMesh, backMesh);
      group.visible = false;
      this.root.add(group);
      this.pool.push({ group, frontMesh, backMesh, frontGeo, backGeo, frontMat, backMat, active: false, sheet: null });
    }

    this.updateStacks(0.04);
    this.applyClosedState();
  }

  public setCoverTexture(tex: THREE.Texture): void {
    const mats = this.coverMesh.material as THREE.MeshStandardMaterial[];
    mats[2]!.map = tex;
    mats[2]!.color.setHex(0xffffff);
    mats[2]!.needsUpdate = true;
  }

  public setClosed(closed: boolean): void {
    this.isClosed = closed;
    this.coverOpenT = closed ? 0 : 1;
    this.coverTarget = this.coverOpenT;
    this.applyClosedState();
  }

  public openCover(onDone?: () => void): void {
    if (!this.isClosed) {
      onDone?.();
      return;
    }
    this.coverTarget = 1;
    this.coverDoneCb = onDone ?? null;
  }

  public closeCover(): void {
    this.isClosed = true;
    this.coverTarget = 0;
    this.coverPivot.visible = true;
  }

  public get closed(): boolean {
    return this.isClosed;
  }

  public get flipping(): boolean {
    return this.activeFlip !== null;
  }

  private applyClosedState(): void {
    const t = this.coverOpenT;
    const hRight = this.rightStack.scale.y + 0.04;
    this.coverPivot.position.set(0, hRight + 0.115, 0);
    this.coverPivot.rotation.z = t * Math.PI;
    this.coverPivot.visible = t < 0.99;
    this.root.position.x = -(1 - t) * (BOOK_PAGE_W * 0.48);
    this.leftStack.visible = t > 0.05;
    this.leftPageMesh.visible = t > 0.05;
    this.leftOverlayMesh.visible = t > 0.05;
    this.rightPageMesh.visible = t > 0.04;
    this.rightOverlayMesh.visible = t > 0.04;
    // Esconde contracapa esquerda quando o livro está fechado
    const backBoard = this.root.children[0];
    if (backBoard) {
      backBoard.scale.x = 0.5 + 0.5 * t;
      backBoard.position.x = (1 - t) * (BOOK_PAGE_W * 0.52);
    }
  }

  public updateStacks(progress: number): void {
    this.progress = Math.max(0.02, Math.min(0.98, progress));
    const leftH = STACK_MIN_H + (STACK_MAX_H - STACK_MIN_H) * this.progress;
    const rightH = STACK_MIN_H + (STACK_MAX_H - STACK_MIN_H) * (1 - this.progress);

    this.leftStack.scale.y = leftH;
    this.leftStack.position.set(-BOOK_PAGE_W / 2, 0.035 + leftH / 2, 0);

    this.rightStack.scale.y = rightH;
    this.rightStack.position.set(BOOK_PAGE_W / 2, 0.035 + rightH / 2, 0);

    this.leftPageMesh.position.y = 0.036 + leftH;
    this.rightPageMesh.position.y = 0.036 + rightH;
    this.leftOverlayMesh.position.y = 0.038 + leftH;
    this.rightOverlayMesh.position.y = 0.038 + rightH;
  }

  public setSpreadTextures(
    leftTex: THREE.Texture,
    rightTex: THREE.Texture,
    leftLayout: PageLayout | null,
    rightLayout: PageLayout | null,
    progress: number,
  ): void {
    this.leftMat.map = leftTex;
    this.leftMat.needsUpdate = true;
    this.rightMat.map = rightTex;
    this.rightMat.needsUpdate = true;
    this.currentLeftLayout = leftLayout;
    this.currentRightLayout = rightLayout;
    this.updateStacks(progress);
    this.redrawOverlays();
  }

  public setDisabledHits(left: number[], right: number[]): void {
    this.overlay.disabledLeft = left;
    this.overlay.disabledRight = right;
    this.redrawOverlays();
  }

  public setOptionBadges(left: (OptionBadge | null)[], right: (OptionBadge | null)[]): void {
    this.overlay.badgesLeft = left;
    this.overlay.badgesRight = right;
    this.redrawOverlays();
  }

  public setPageTurnVisuals(opts: {
    dimLeft: boolean;
    dimRight: boolean;
    canTurnLeft: boolean;
    canTurnRight: boolean;
  }): void {
    this.overlay.dimLeft = opts.dimLeft;
    this.overlay.dimRight = opts.dimRight;
    this.overlay.canTurnLeft = opts.canTurnLeft;
    this.overlay.canTurnRight = opts.canTurnRight;
    this.redrawOverlays();
  }

  /** Pisca um highlight orgânico nas opções válidas quando o jogador tenta virar para um lado esmaecido. */
  public triggerOptionsPulse(): void {
    this.overlay.pulseTimer = 1.5;
    this.redrawOverlays();
  }

  public setHover(side: 'left' | 'right' | null, hitIndex: number): void {
    if (this.overlay.hoverSide !== side || this.overlay.hoverHitIndex !== hitIndex) {
      this.overlay.hoverSide = side;
      this.overlay.hoverHitIndex = hitIndex;
      this.overlay.hoverProgress = side ? 0.05 : 0;
      this.redrawOverlays();
    }
  }

  public triggerClickCircle(side: 'left' | 'right', hitIndex: number, onDone: () => void): void {
    this.overlay.clickSide = side;
    this.overlay.clickHitIndex = hitIndex;
    this.overlay.clickProgress = 0.01;
    window.setTimeout(() => {
      this.overlay.clickSide = null;
      this.overlay.clickHitIndex = -1;
      this.overlay.clickProgress = 0;
      this.redrawOverlays();
      onDone();
    }, 300);
  }

  public triggerArrivalTap(side: 'left' | 'right'): void {
    this.overlay.arrivalSide = side;
    this.overlay.arrivalTap = 1.0;
    this.redrawOverlays();
  }

  /** Inicia animação multi-página com perfil lento -> rápido -> lento (GDD §12). */
  public async flipToSpread(
    fromSpread: number,
    toSpread: number,
    totalSpreads: number,
    maxPageIndex: number,
    provider: SheetTextureProvider,
    opts: {
      reducedMotion?: boolean;
      onPageTick?: (dir: 1 | -1) => void;
      onArrive: () => void;
    },
  ): Promise<void> {
    const plan = scheduleFlip(fromSpread, toSpread, maxPageIndex, { reducedMotion: opts.reducedMotion });
    if (plan.sheets.length === 0) {
      opts.onArrive();
      return;
    }

    // Pré-carrega texturas do destino e das primeiras/últimas folhas antes de começar
    const texReady = new Map<number, THREE.Texture>();
    const destLeft = toSpread * 2;
    const destRight = Math.min(maxPageIndex, toSpread * 2 + 1);
    const preloadPages = new Set<number>([destLeft, destRight]);
    for (const s of plan.sheets.slice(0, 6)) {
      preloadPages.add(s.frontPage);
      preloadPages.add(s.backPage);
    }
    for (const s of plan.sheets.slice(-6)) {
      preloadPages.add(s.frontPage);
      preloadPages.add(s.backPage);
    }
    await Promise.all(
      [...preloadPages].map(async (idx) => {
        texReady.set(idx, await provider.getPageTexture(idx, false));
      }),
    );

    // Pré-carrega em segundo plano as folhas intermediárias (baixa resolução)
    const midPages = new Set<number>();
    for (const s of plan.sheets) {
      if (s.lowRes) {
        midPages.add(s.frontPage);
        midPages.add(s.backPage);
      }
    }
    void Promise.all(
      [...midPages].map(async (idx) => {
        if (!texReady.has(idx)) {
          texReady.set(idx, await provider.getPageTexture(idx, true));
        }
      }),
    );

    // Atualiza imediatamente a página estática de baixo (que aparece assim que a primeira folha levanta)
    if (plan.direction === 1) {
      this.rightMat.map = texReady.get(destRight) ?? this.rightMat.map;
      this.rightMat.needsUpdate = true;
    } else {
      this.leftMat.map = texReady.get(destLeft) ?? this.leftMat.map;
      this.leftMat.needsUpdate = true;
    }

    // Limpa overlays durante o salto
    this.overlay.hoverSide = null;
    this.overlay.hoverHitIndex = -1;
    this.overlay.disabledLeft = [];
    this.overlay.disabledRight = [];
    this.redrawOverlays();

    this.activeFlip = {
      plan,
      elapsed: 0,
      spawned: new Set(),
      onPageTick: opts.onPageTick,
      texReady,
      onDone: () => {
        this.leftMat.map = texReady.get(destLeft) ?? this.leftMat.map;
        this.leftMat.needsUpdate = true;
        this.rightMat.map = texReady.get(destRight) ?? this.rightMat.map;
        this.rightMat.needsUpdate = true;
        this.updateStacks(toSpread / Math.max(1, totalSpreads));
        opts.onArrive();
      },
    };
  }

  public update(dt: number, totalSpreads: number): void {
    // Abertura/fechamento da capa
    if (Math.abs(this.coverOpenT - this.coverTarget) > 0.001) {
      const speed = 1.6;
      if (this.coverOpenT < this.coverTarget) {
        this.coverOpenT = Math.min(1, this.coverOpenT + dt * speed);
      } else {
        this.coverOpenT = Math.max(0, this.coverOpenT - dt * speed);
      }
      this.applyClosedState();
      if (this.coverOpenT >= 0.999 && this.coverTarget === 1) {
        this.isClosed = false;
        const cb = this.coverDoneCb;
        this.coverDoneCb = null;
        cb?.();
      }
    }

    // Animação dos overlays (sublinhado a grafite 250ms, círculo 300ms, batidinha 1.2s)
    let dirty = false;
    if (this.overlay.hoverSide && this.overlay.hoverProgress < 1) {
      this.overlay.hoverProgress = Math.min(1, this.overlay.hoverProgress + dt / 0.25);
      dirty = true;
    }
    if (this.overlay.clickSide && this.overlay.clickProgress < 1) {
      this.overlay.clickProgress = Math.min(1, this.overlay.clickProgress + dt / 0.3);
      dirty = true;
    }
    if (this.overlay.arrivalTap > 0) {
      this.overlay.arrivalTap = Math.max(0, this.overlay.arrivalTap - dt / 1.2);
      dirty = true;
    }
    if (this.overlay.pulseTimer > 0) {
      this.overlay.pulseTimer = Math.max(0, this.overlay.pulseTimer - dt);
      dirty = true;
    }
    if (dirty) this.redrawOverlays();

    // Passagem multi-página
    if (!this.activeFlip) return;
    const af = this.activeFlip;
    af.elapsed += dt;
    const { plan, elapsed } = af;

    // Atualiza espessura das pilhas suavemente durante o salto
    const pFrac = Math.min(1, elapsed / Math.max(0.01, plan.totalDuration));
    const curSpread = plan.fromSpread + (plan.toSpread - plan.fromSpread) * pFrac;
    this.updateStacks(curSpread / Math.max(1, totalSpreads));

    // Dispara folhas cujo startTime chegou
    for (const sh of plan.sheets) {
      if (af.spawned.has(sh.slot)) continue;
      if (elapsed >= sh.startTime) {
        const slot = this.pool.find((s) => !s.active);
        if (slot) {
          af.spawned.add(sh.slot);
          slot.active = true;
          slot.sheet = sh;
          slot.group.visible = true;
          const fTex = af.texReady.get(sh.frontPage) ?? this.rightMat.map;
          const bTex = af.texReady.get(sh.backPage) ?? this.leftMat.map;
          slot.frontMat.map = fTex;
          slot.frontMat.needsUpdate = true;
          slot.backMat.map = bTex;
          slot.backMat.needsUpdate = true;
          af.onPageTick?.(plan.direction);
        }
      }
    }

    // Deforma cada folha ativa (curvatura de cilindro + inclinação pelo canto + chicote na assentada)
    const baseY = Math.max(this.leftPageMesh.position.y, this.rightPageMesh.position.y) + 0.012;
    let anyActive = false;
    for (const s of this.pool) {
      if (!s.active || !s.sheet) continue;
      const localT = (elapsed - s.sheet.startTime) / s.sheet.duration;
      if (localT >= 1) {
        s.active = false;
        s.sheet = null;
        s.group.visible = false;
        continue;
      }
      anyActive = true;
      this.deformTurningSheet(s, Math.max(0, localT), plan.direction, baseY + s.sheet.slot * 0.0012);
    }

    if (elapsed >= plan.totalDuration && !anyActive) {
      this.activeFlip = null;
      af.onDone();
    }
  }

  private deformTurningSheet(ts: TurningSheet, t: number, dir: 1 | -1, yBase: number): void {
    // Easing suave com pequeno chicote amortecido (overshoot ~2°) na assentada
    const ease = t < 0.9 ? (t / 0.9) * (t / 0.9) * (3 - 2 * (t / 0.9)) : 1 + Math.sin(((t - 0.9) / 0.1) * Math.PI) * 0.018;
    const p = dir === 1 ? ease : 1 - ease; // 0 = lado direito, 1 = lado esquerdo
    const theta = p * Math.PI;
    const curlAmt = Math.sin(p * Math.PI) * (0.34 + (ts.sheet?.liftJitter ?? 0));
    const cornerLag = (ts.sheet?.tiltJitter ?? 0) + 0.18; // folha pega pelo canto inferior

    const updateGeo = (geo: THREE.BufferGeometry, flipU: boolean) => {
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const uv = geo.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const uRaw = uv.getX(i); // 0..1
        const vRaw = uv.getY(i); // 0..1 (0 = fundo, 1 = topo)
        const dist = flipU ? 1 - uRaw : uRaw; // 0 na lombada, 1 na borda externa
        const z = (0.5 - vRaw) * BOOK_PAGE_H;

        // A borda externa e o canto superior acompanham com leve atraso -> curva natural
        const lag = dist * dist * curlAmt * (1.0 + (vRaw - 0.5) * cornerLag);
        const a = Math.max(0, Math.min(Math.PI, theta - lag * (dir === 1 ? 1 : -1)));

        const r = dist * BOOK_PAGE_W;
        const x = Math.cos(a) * r;
        const arch = Math.sin(dist * Math.PI) * 0.075 * Math.cos(a * 0.5);
        const y = yBase + Math.sin(a) * r * 0.72 + Math.abs(arch);
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    };

    updateGeo(ts.frontGeo, false);
    updateGeo(ts.backGeo, true);
  }

  private redrawOverlays(): void {
    this.drawSideOverlay('left', this.leftOverlayCanvas, this.leftOverlayTex, this.currentLeftLayout);
    this.drawSideOverlay('right', this.rightOverlayCanvas, this.rightOverlayTex, this.currentRightLayout);
  }

  private drawSideOverlay(
    side: 'left' | 'right',
    canvas: HTMLCanvasElement,
    tex: THREE.CanvasTexture,
    layout: PageLayout | null,
  ): void {
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!layout) {
      tex.needsUpdate = true;
      return;
    }

    const disabled = side === 'left' ? this.overlay.disabledLeft : this.overlay.disabledRight;
    const badges = side === 'left' ? this.overlay.badgesLeft : this.overlay.badgesRight;
    const isDimmed = side === 'left' ? this.overlay.dimLeft : this.overlay.dimRight;
    const canTurn = side === 'left' ? this.overlay.canTurnLeft : this.overlay.canTurnRight;

    // 0. Esmaecimento da página que pertence a outro nó (modo Assistido)
    if (isDimmed) {
      ctx.save();
      ctx.fillStyle = 'rgba(222, 206, 172, 0.56)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(42, 33, 22, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }

    // 0B. Indicador sutil de passar página no canto inferior externo (apenas se permitido; esmaecido se bloqueado)
    ctx.save();
    const cornerX = side === 'left' ? 38 : canvas.width - 38;
    const cornerY = canvas.height - 46;
    ctx.font = '700 26px "Caveat", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (canTurn) {
      ctx.fillStyle = 'rgba(38, 32, 26, 0.52)';
      ctx.fillText(side === 'left' ? '‹' : '›', cornerX, cornerY);
    } else {
      ctx.fillStyle = 'rgba(92, 78, 60, 0.18)';
      ctx.fillText(side === 'left' ? '‹' : '›', cornerX, cornerY);
    }
    ctx.restore();

    if (isDimmed) {
      tex.needsUpdate = true;
      return;
    }

    // 0C. Highlight piscante nas opções válidas (quando o jogador tenta virar para um lado esmaecido)
    if (this.overlay.pulseTimer > 0 && layout.hits.length > 0) {
      const wave = Math.pow(0.5 + 0.5 * Math.sin(this.overlay.pulseTimer * Math.PI * 4.0), 1.2);
      const fade = Math.min(1, this.overlay.pulseTimer / 0.35);
      const alpha = wave * fade;
      for (let i = 0; i < layout.hits.length; i++) {
        if (disabled.includes(i)) continue;
        const h = layout.hits[i]!;
        ctx.save();
        // Realce quente de marca-texto translúcido + colchete em caneta Bic azul
        ctx.fillStyle = `rgba(222, 174, 42, ${0.38 * alpha})`;
        ctx.fillRect(h.x - 10, h.y - 4, h.w + 20, h.h + 8);
        ctx.strokeStyle = `rgba(26, 71, 166, ${0.92 * alpha})`;
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Traço vertical curto à esquerda (colchete manuscrito) + sublinhado firme
        ctx.moveTo(h.x - 8, h.y + 1);
        ctx.lineTo(h.x - 8, h.y + h.h - 1);
        ctx.moveTo(h.x - 6, h.y + h.h + 2);
        ctx.lineTo(h.x + h.w + 4, h.y + h.h + 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 1. Opções indisponíveis (Assistido): risco orgânico a lápis
    for (const idx of disabled) {
      const h = layout.hits[idx];
      if (!h) continue;
      const yMid = h.y + h.h * 0.52;
      ctx.save();
      ctx.strokeStyle = 'rgba(42, 37, 32, 0.55)';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(h.x + 2, yMid);
      for (let x = h.x + 14; x <= h.x + h.w - 8; x += 14) {
        ctx.lineTo(x, yMid + Math.sin(x * 0.13 + idx) * 1.4);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 1B. Micro-selos sutis a lápis/caneta Bic na margem esquerda de cada opção (apenas Assistido)
    for (let i = 0; i < layout.hits.length; i++) {
      const b = badges[i];
      const h = layout.hits[i];
      if (!b || !h) continue;
      const isOff = disabled.includes(i);
      const bx = Math.max(16, h.x - 18);
      const by = h.y + 13;
      ctx.save();
      ctx.font = '700 15px "Kalam", cursive';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isOff
        ? 'rgba(92, 82, 70, 0.42)'
        : b.ink === 'blue'
          ? 'rgba(26, 71, 166, 0.84)'
          : b.ink === 'warn'
            ? 'rgba(139, 46, 46, 0.82)'
            : 'rgba(48, 42, 35, 0.72)';
      ctx.fillText(b.symbol, bx, by);
      ctx.restore();
    }

    // 2. Hover: sombra quente de dedo + sublinhado a grafite desenhado progressivamente
    if (this.overlay.hoverSide === side && this.overlay.hoverHitIndex >= 0) {
      const h = layout.hits[this.overlay.hoverHitIndex];
      if (h) {
        const p = this.overlay.hoverProgress;
        // Sombra suave e quente (5% opacidade)
        const grad = ctx.createRadialGradient(
          h.x + h.w * 0.5,
          h.y + h.h * 0.5,
          8,
          h.x + h.w * 0.5,
          h.y + h.h * 0.5,
          h.w * 0.65,
        );
        grad.addColorStop(0, `rgba(92, 68, 38, ${0.065 * p})`);
        grad.addColorStop(1, 'rgba(92, 68, 38, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(h.x - 10, h.y - 4, h.w + 20, h.h + 8);

        // Sublinhado a grafite irregular
        const endX = h.x + h.w * p;
        const yLine = h.y + h.h + 1;
        ctx.save();
        ctx.strokeStyle = 'rgba(38, 34, 30, 0.72)';
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(h.x + 2, yLine);
        for (let x = h.x + 10; x <= endX; x += 8) {
          ctx.lineTo(x, yLine + Math.sin(x * 0.19) * 1.1 + Math.cos(x * 0.07) * 0.6);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Clique: círculo a lápis em volta do número da página
    if (this.overlay.clickSide === side && this.overlay.clickHitIndex >= 0) {
      const h = layout.hits[this.overlay.clickHitIndex];
      if (h) {
        const p = this.overlay.clickProgress;
        const cx = h.x + h.w - 42;
        const cy = h.y + h.h * 0.6;
        ctx.save();
        ctx.strokeStyle = 'rgba(32, 28, 24, 0.85)';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const maxA = Math.PI * 2.15 * p;
        for (let a = 0; a <= maxA; a += 0.2) {
          const rx = 44 + Math.sin(a * 3) * 2.2;
          const ry = 17 + Math.cos(a * 2) * 1.6;
          const px = cx + Math.cos(a) * rx;
          const py = cy + Math.sin(a) * ry;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // 4. Chegada: batidinha de grafite perto do número do nó
    if (this.overlay.arrivalTap > 0 && this.overlay.arrivalSide === side && layout.first) {
      const x = side === 'left' ? 42 : 60;
      const y = 95;
      ctx.save();
      ctx.fillStyle = `rgba(38, 34, 30, ${0.55 * this.overlay.arrivalTap})`;
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    tex.needsUpdate = true;
  }
}
