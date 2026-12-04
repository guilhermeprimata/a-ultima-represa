import * as THREE from 'three';
import * as CANNON from 'cannon-es';

const DIE_SIZE = 0.34;
const HALF = DIE_SIZE / 2;

// Mapeamento das faces do BoxGeometry do Three.js:
// +X (0) = 3, -X (1) = 4, +Y (2) = 1, -Y (3) = 6, +Z (4) = 2, -Z (5) = 5
// (opostos sempre somam 7!)
const FACE_NORMALS: { local: THREE.Vector3; value: number }[] = [
  { local: new THREE.Vector3(1, 0, 0), value: 3 },
  { local: new THREE.Vector3(-1, 0, 0), value: 4 },
  { local: new THREE.Vector3(0, 1, 0), value: 1 },
  { local: new THREE.Vector3(0, -1, 0), value: 6 },
  { local: new THREE.Vector3(0, 0, 1), value: 2 },
  { local: new THREE.Vector3(0, 0, -1), value: 5 },
];

function makePipTexture(val: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  // Plástico branco levemente encardido/envelhecido
  const g = ctx.createRadialGradient(64, 64, 12, 64, 64, 88);
  g.addColorStop(0, '#F5EFE2');
  g.addColorStop(1, '#DFD4BC');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  // Borda arredondada sutil
  ctx.strokeStyle = 'rgba(130, 115, 92, 0.28)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 122, 122);

  // Arranhão discreto
  ctx.strokeStyle = 'rgba(90, 80, 66, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(20 + val * 7, 18);
  ctx.lineTo(54 + val * 5, 42);
  ctx.stroke();

  const coords: Record<number, [number, number][]> = {
    1: [[64, 64]],
    2: [[34, 34], [94, 94]],
    3: [[34, 34], [64, 64], [94, 94]],
    4: [[34, 34], [94, 34], [34, 94], [94, 94]],
    5: [[34, 34], [94, 34], [64, 64], [34, 94], [94, 94]],
    6: [[34, 30], [94, 30], [34, 64], [94, 64], [34, 98], [94, 98]],
  };

  for (const [x, y] of coords[val]!) {
    // Sujeirinha ao redor do rebaixo
    ctx.fillStyle = 'rgba(85, 72, 55, 0.22)';
    ctx.beginPath();
    ctx.arc(x, y, 13.5, 0, Math.PI * 2);
    ctx.fill();

    // Ponto preto rebaixado (1 em vermelho escuro opcional, mas clássico = preto)
    ctx.fillStyle = '#1D1A17';
    ctx.beginPath();
    ctx.arc(x, y, 10.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface DieUnit {
  mesh: THREE.Mesh;
  body: CANNON.Body;
}

export class DiceTray {
  public readonly root = new THREE.Group();
  public readonly clickTargets: THREE.Object3D[] = [];
  private world: CANNON.World;
  private dice: DieUnit[] = [];
  private count: 1 | 2 = 2;
  private rolling = false;
  private rollElapsed = 0;
  private onResultCb: ((values: number[]) => void) | null = null;
  private onImpactCb: ((intensity: number) => void) | null = null;

  // Posição da bandeja na mesa (alto à direita, como no wireframe)
  private readonly centerX = 1.68;
  private readonly centerZ = -2.18;
  private readonly halfW = 0.72;
  private readonly halfD = 0.44;

  constructor(onImpact?: (intensity: number) => void) {
    this.onImpactCb = onImpact ?? null;

    this.world = new CANNON.World({
      gravity: new CANNON.Vec3(0, -18, 0),
    });

    const diePhysMat = new CANNON.Material('die');
    const woodPhysMat = new CANNON.Material('wood');
    this.world.addContactMaterial(
      new CANNON.ContactMaterial(diePhysMat, woodPhysMat, {
        friction: 0.42,
        restitution: 0.36,
      }),
    );
    this.world.addContactMaterial(
      new CANNON.ContactMaterial(diePhysMat, diePhysMat, {
        friction: 0.3,
        restitution: 0.42,
      }),
    );

    // Plano da mesa
    const floor = new CANNON.Body({ mass: 0, material: woodPhysMat });
    floor.addShape(new CANNON.Plane());
    floor.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(floor);

    // Paredes invisíveis mantendo os dados na área do alto à direita
    const addWall = (x: number, z: number, ry: number) => {
      const b = new CANNON.Body({ mass: 0, material: woodPhysMat });
      b.addShape(new CANNON.Plane());
      b.position.set(x, 0, z);
      b.quaternion.setFromEuler(0, ry, 0);
      this.world.addBody(b);
    };
    addWall(this.centerX - this.halfW, this.centerZ, Math.PI / 2);
    addWall(this.centerX + this.halfW, this.centerZ, -Math.PI / 2);
    addWall(this.centerX, this.centerZ - this.halfD, 0);
    addWall(this.centerX, this.centerZ + this.halfD, Math.PI);

    // Área clicável invisível (também sutilmente marcada na madeira)
    const pad = new THREE.Mesh(
      new THREE.PlaneGeometry(this.halfW * 2, this.halfD * 2),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }),
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(this.centerX, 0.01, this.centerZ);
    pad.name = 'dice_tray';
    this.root.add(pad);
    this.clickTargets.push(pad);

    // Dois dados 3D
    const mats = [3, 4, 1, 6, 2, 5].map(
      (v) =>
        new THREE.MeshStandardMaterial({
          map: makePipTexture(v),
          roughness: 0.32,
          metalness: 0.04,
        }),
    );

    const geo = new THREE.BoxGeometry(DIE_SIZE, DIE_SIZE, DIE_SIZE);
    for (let i = 0; i < 2; i++) {
      const mesh = new THREE.Mesh(geo, mats);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = 'dice_die';
      this.root.add(mesh);
      this.clickTargets.push(mesh);

      const body = new CANNON.Body({
        mass: 1,
        material: diePhysMat,
        shape: new CANNON.Box(new CANNON.Vec3(HALF, HALF, HALF)),
        linearDamping: 0.25,
        angularDamping: 0.28,
      });
      body.position.set(this.centerX + (i === 0 ? -0.22 : 0.22), HALF, this.centerZ + (i === 0 ? 0.05 : -0.05));
      body.quaternion.setFromEuler(0, i === 0 ? 0.35 : -0.42, 0);

      body.addEventListener('collide', (ev: { contact: CANNON.ContactEquation }) => {
        if (!this.rolling) return;
        const v = Math.abs(ev.contact.getImpactVelocityAlongNormal());
        if (v > 0.7) this.onImpactCb?.(Math.min(1, v / 9));
      });

      this.world.addBody(body);
      this.dice.push({ mesh, body });
    }

    this.syncMeshes();
  }

  public setCount(n: 1 | 2): void {
    this.count = n;
    this.dice[1]!.mesh.visible = n === 2;
    if (n === 1) {
      this.dice[1]!.body.position.set(this.centerX + 5, HALF, this.centerZ);
      this.dice[1]!.body.velocity.setZero();
    } else {
      this.dice[1]!.body.position.set(this.centerX + 0.24, HALF, this.centerZ - 0.05);
      this.dice[1]!.body.velocity.setZero();
    }
    this.syncMeshes();
  }

  public getCount(): 1 | 2 {
    return this.count;
  }

  public isRolling(): boolean {
    return this.rolling;
  }

  public roll(countOverride?: 1 | 2): Promise<number[]> {
    if (countOverride && countOverride !== this.count) this.setCount(countOverride);
    return new Promise((resolve) => {
      this.rolling = true;
      this.rollElapsed = 0;
      this.onResultCb = resolve;

      const active = this.count === 1 ? [this.dice[0]!] : this.dice;
      active.forEach((d, idx) => {
        d.mesh.visible = true;
        d.body.wakeUp();
        d.body.position.set(
          this.centerX + (idx === 0 ? -0.26 : 0.26) + (Math.random() - 0.5) * 0.12,
          0.95 + idx * 0.22,
          this.centerZ + (Math.random() - 0.5) * 0.16,
        );
        d.body.quaternion.setFromEuler(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
        );
        d.body.velocity.set((Math.random() - 0.5) * 2.8, -1.2 - Math.random() * 1.5, (Math.random() - 0.5) * 2.2);
        d.body.angularVelocity.set(
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 22,
        );
      });
    });
  }

  /** Lê honestamente a face para cima de um dado pela normal mais alinhada com +Y. */
  public readFace(d: DieUnit): { value: number; alignment: number } {
    const q = new THREE.Quaternion(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
    const up = new THREE.Vector3(0, 1, 0);
    let bestVal = 1;
    let bestDot = -2;
    for (const f of FACE_NORMALS) {
      const worldN = f.local.clone().applyQuaternion(q);
      const dot = worldN.dot(up);
      if (dot > bestDot) {
        bestDot = dot;
        bestVal = f.value;
      }
    }
    return { value: bestVal, alignment: bestDot };
  }

  public update(dt: number): void {
    const clampedDt = Math.min(dt, 0.05);
    if (this.rolling) {
      this.world.step(1 / 60, clampedDt, 4);
      this.rollElapsed += clampedDt;
      this.syncMeshes();

      const active = this.count === 1 ? [this.dice[0]!] : this.dice;
      const settled = active.every(
        (d) => d.body.velocity.length() < 0.06 && d.body.angularVelocity.length() < 0.08 && d.body.position.y < HALF + 0.06,
      );

      if ((settled && this.rollElapsed > 0.45) || this.rollElapsed > 2.6) {
        const readings = active.map((d) => this.readFace(d));
        // Se algum dado ficou torto/encostado, dá um leve empurrão automático
        if (readings.some((r) => r.alignment < 0.92) && this.rollElapsed < 2.2) {
          for (const d of active) {
            d.body.velocity.set((Math.random() - 0.5) * 1.4, 2.2, (Math.random() - 0.5) * 1.4);
            d.body.angularVelocity.set(6, 5, 6);
          }
          return;
        }
        this.rolling = false;
        const cb = this.onResultCb;
        this.onResultCb = null;
        cb?.(readings.map((r) => r.value));
      }
    }
  }

  private syncMeshes(): void {
    for (const d of this.dice) {
      d.mesh.position.set(d.body.position.x, d.body.position.y, d.body.position.z);
      d.mesh.quaternion.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
    }
  }
}
