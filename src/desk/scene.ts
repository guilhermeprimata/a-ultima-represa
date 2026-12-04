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
    });
    this.resize(container);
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
    this.currentParallax.lerp(this.targetParallax, Math.min(1, dt * 4));
    this.camera.position.set(
      this.baseCamPos.x + this.currentParallax.x,
      this.baseCamPos.y,
      this.baseCamPos.z + this.currentParallax.y,
    );
    this.camera.lookAt(0, 0, -0.28);

    this.book.update(dt, totalSpreads);
    this.dice.update(dt);
    this.renderer.render(this.scene, this.camera);
  }
}
