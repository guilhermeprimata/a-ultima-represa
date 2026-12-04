import * as THREE from 'three';
import { BookMesh } from '../book/bookMesh';
import { DiceTray } from '../dice/diceTray';

function makeWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  // Madeira escura gasta de mesa de leitura à noite
  ctx.fillStyle = '#332519';
  ctx.fillRect(0, 0, 1024, 1024);

  // Veios horizontais orgânicos
  for (let y = 0; y < 1024; y += 2) {
    const wave = Math.sin(y * 0.04) * 14 + Math.sin(y * 0.17) * 6;
    const tone = 44 + Math.floor(Math.sin(y * 0.08 + wave * 0.05) * 11 + Math.cos(y * 0.31) * 5);
    ctx.fillStyle = `rgb(${tone + 10}, ${Math.round(tone * 0.78)}, ${Math.round(tone * 0.54)})`;
    ctx.fillRect(0, y, 1024, 2);
  }

  // Riscos sutis de uso
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.25)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 42; i++) {
    const x = (Math.sin(i * 19.3) * 0.5 + 0.5) * 1024;
    const y = (Math.cos(i * 37.1) * 0.5 + 0.5) * 1024;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 40 + (i % 5) * 18, y + ((i % 3) - 1) * 6);
    ctx.stroke();
  }

  // Marca antiga de copo (bem discreta) no canto inferior direito
  ctx.strokeStyle = 'rgba(22, 14, 8, 0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(860, 820, 58, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export class DeskScene {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene = new THREE.Scene();
  public readonly camera: THREE.PerspectiveCamera;
  public readonly book = new BookMesh();
  public readonly dice: DiceTray;

  private baseCamPos = new THREE.Vector3(0, 7.6, 1.55);
  private targetParallax = new THREE.Vector2(0, 0);
  private currentParallax = new THREE.Vector2(0, 0);

  // Zoom & Pan suaves sobre o livro aberto
  private targetZoom = 1.0;
  private currentZoom = 1.0;
  private targetPan = new THREE.Vector2(0, 0);
  private currentPan = new THREE.Vector2(0, 0);
  private pointerDown = false;
  private dragging = false;
  private lastDragEndedAt = 0;
  private dragStart = new THREE.Vector2();
  private panStart = new THREE.Vector2();
  public onZoomChange: ((zoom: number) => void) | null = null;

  constructor(container: HTMLElement, onDiceImpact?: (intensity: number) => void) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(0x16110d);

    // Câmera quase de cima com leve inclinação (~11°) para dar profundidade e volume às pilhas
    this.camera = new THREE.PerspectiveCamera(32, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 30);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(0, 0, -0.35);

    // Superfície da mesa
    const deskMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 14),
      new THREE.MeshStandardMaterial({
        map: makeWoodTexture(),
        roughness: 0.84,
        metalness: 0.04,
      }),
    );
    deskMesh.rotation.x = -Math.PI / 2;
    deskMesh.receiveShadow = true;
    this.scene.add(deskMesh);

    // Luminária quente de leitura (3000K) vinda do canto superior esquerdo
    const lamp = new THREE.SpotLight(0xffe6c4, 38, 22, Math.PI / 2.6, 0.58, 1.25);
    lamp.position.set(-2.6, 6.4, -1.9);
    lamp.target.position.set(0.15, 0, 0.25);
    lamp.castShadow = true;
    lamp.shadow.mapSize.set(2048, 2048);
    lamp.shadow.bias = -0.0004;
    lamp.shadow.radius = 3.5;
    this.scene.add(lamp, lamp.target);

    // Preenchimento frio e fraco da sala noturna
    const hemi = new THREE.HemisphereLight(0xd8e2f0, 0x2a1f16, 0.42);
    this.scene.add(hemi);

    // Livro aberto no centro-inferior (como no wireframe: espaço acima para caderno e dados)
    this.book.root.position.set(0, 0, 0.48);
    this.scene.add(this.book.root);

    // Dados no alto à direita (como no wireframe)
    this.dice = new DiceTray(onDiceImpact);
    this.scene.add(this.dice.root);

    window.addEventListener('resize', () => this.resize(container));
    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      this.targetParallax.set(nx * 0.06, ny * 0.04);
      if (this.pointerDown) {
        const pxDx = e.clientX - this.dragStart.x;
        const pxDy = e.clientY - this.dragStart.y;
        if (!this.dragging && Math.hypot(pxDx, pxDy) > 6) {
          this.dragging = true;
          this.renderer.domElement.style.cursor = 'grabbing';
        }
        if (this.dragging) {
          const scale = 1 / this.currentZoom;
          const dx = pxDx / window.innerWidth;
          const dy = pxDy / window.innerHeight;
          this.targetPan.set(this.panStart.x - dx * 5.2 * scale, this.panStart.y - dy * 3.8 * scale);
          this.clampPan();
        }
      }
    });

    // Zoom suave pela rodinha do mouse (focado na direção do cursor)
    this.renderer.domElement.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.22 : -0.22;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        this.adjustZoom(delta, nx * 0.9, ny * 0.65);
      },
      { passive: false },
    );

    // Arrastar com botão esquerdo, direito ou do meio para mover o livro na mesa
    this.renderer.domElement.addEventListener('contextmenu', (e) => {
      if (this.dragging || this.targetZoom > 1.02) e.preventDefault();
    });
    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      if (e.button === 0 || e.button === 1 || e.button === 2) {
        this.pointerDown = true;
        this.dragging = false;
        this.dragStart.set(e.clientX, e.clientY);
        this.panStart.copy(this.targetPan);
      }
    });
    window.addEventListener('pointerup', () => {
      if (this.dragging) this.lastDragEndedAt = performance.now();
      this.pointerDown = false;
      this.dragging = false;
      this.renderer.domElement.style.cursor = '';
    });

    this.resize(container);
  }

  /** Retorna true se o usuário acabou de arrastar a mesa (evita acionar clique acidental em opção). */
  public wasJustDragged(): boolean {
    return performance.now() - this.lastDragEndedAt < 180;
  }

  public adjustZoom(delta: number, biasX = 0, biasZ = 0): void {
    const prev = this.targetZoom;
    this.targetZoom = Math.max(1.0, Math.min(2.3, this.targetZoom + delta));
    if (this.targetZoom > prev && biasX !== 0) {
      this.targetPan.x += biasX * 0.35;
      this.targetPan.y += biasZ * 0.35;
    }
    if (this.targetZoom <= 1.01) {
      this.targetZoom = 1.0;
    }
    this.clampPan();
    this.onZoomChange?.(this.targetZoom);
  }

  public resetZoom(): void {
    this.targetZoom = 1.0;
    this.targetPan.set(0, 0);
    this.onZoomChange?.(1.0);
  }

  public focusPage(side: 'left' | 'right'): void {
    this.targetZoom = 1.65;
    // Livro está em z = 0.48 e lookZ base é -0.28 -> panY ~ 0.80 centraliza verticalmente a página!
    this.targetPan.set(side === 'left' ? -1.02 : 1.02, 0.8);
    this.clampPan();
    this.onZoomChange?.(this.targetZoom);
  }

  private clampPan(): void {
    const maxPanX = 1.6 + (this.targetZoom - 1) * 1.9;
    const minPanZ = -1.2 - (this.targetZoom - 1) * 1.0;
    const maxPanZ = 1.45 + (this.targetZoom - 1) * 1.45;
    this.targetPan.x = Math.max(-maxPanX, Math.min(maxPanX, this.targetPan.x));
    this.targetPan.y = Math.max(minPanZ, Math.min(maxPanZ, this.targetPan.y));
  }

  public resize(container: HTMLElement): void {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    this.camera.aspect = w / h;
    // Ajusta altura da câmera para manter o livro sempre confortável na tela
    const aspectBoost = Math.max(1, 1.55 / this.camera.aspect);
    this.baseCamPos.set(0, 7.65 * aspectBoost, 1.55 * aspectBoost);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  public update(dt: number, totalSpreads: number): void {
    const lerpK = Math.min(1, dt * 7);
    this.currentParallax.lerp(this.targetParallax, Math.min(1, dt * 4));
    this.currentZoom += (this.targetZoom - this.currentZoom) * lerpK;
    this.currentPan.lerp(this.targetPan, lerpK);

    const invZ = 1 / this.currentZoom;
    const lookX = this.currentPan.x;
    const lookZ = -0.28 + this.currentPan.y;

    this.camera.position.set(
      lookX + this.currentParallax.x * invZ,
      this.baseCamPos.y * invZ,
      lookZ + (this.baseCamPos.z + 0.28) * invZ + this.currentParallax.y * invZ,
    );
    this.camera.lookAt(lookX, 0, lookZ);

    this.book.update(dt, totalSpreads);
    this.dice.update(dt);
    this.renderer.render(this.scene, this.camera);
  }
}
