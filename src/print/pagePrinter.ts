import * as THREE from 'three';
import { FONT_CSS, PAGE_H, PAGE_W, type PageLayout } from '../book/layout';
import type { Gender } from '../engine/state';
import { CELL_FIELD_FRAG, COMPOSITE_FRAG, INK_DIFFUSE_FRAG, PAPER_COLOR_FRAG, QUAD_VERT } from './shaders';

export type Quality = 'alta' | 'media' | 'leve';

export interface PrintOptions {
  quality: Quality;
  cleanPaper: boolean;
  gender: Gender;
}

const PRESET: Record<Quality, { scale: number; iters: number }> = {
  alta: { scale: 2.0, iters: 8 },
  media: { scale: 1.5, iters: 6 },
  leve: { scale: 1.0, iters: 4 },
};

function hash(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface GLBundle {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  pCell: WebGLProgram;
  pPaper: WebGLProgram;
  pDiff: WebGLProgram;
  pComp: WebGLProgram;
  vao: WebGLVertexArrayObject;
  fbo: WebGLFramebuffer;
  tCell: WebGLTexture;
  tPaper: WebGLTexture;
  tInkA: WebGLTexture;
  tInkB: WebGLTexture;
  tBack: WebGLTexture;
  w: number;
  h: number;
}

function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(sh) ?? 'shader compile error');
  }
  return sh;
}

function link(gl: WebGL2RenderingContext, vs: string, fs: string): WebGLProgram {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) ?? 'program link error');
  }
  return p;
}

function makeTex(gl: WebGL2RenderingContext, w: number, h: number, linear = true): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  return t;
}

export class PagePrinter {
  private glb: GLBundle | null = null;
  private depCanvas: HTMLCanvasElement;
  private depCtx: CanvasRenderingContext2D;
  private backCanvas: HTMLCanvasElement;
  private backCtx: CanvasRenderingContext2D;
  private cache = new Map<string, THREE.CanvasTexture>();
  private illCache = new Map<string, HTMLImageElement | null>();
  private maxCache = 26;
  public opts: PrintOptions;

  constructor(opts: Partial<PrintOptions> = {}) {
    this.opts = {
      quality: opts.quality ?? 'alta',
      cleanPaper: opts.cleanPaper ?? false,
      gender: opts.gender ?? 'a',
    };
    this.depCanvas = document.createElement('canvas');
    this.depCtx = this.depCanvas.getContext('2d')!;
    this.backCanvas = document.createElement('canvas');
    this.backCtx = this.backCanvas.getContext('2d')!;
  }

  public setOptions(next: Partial<PrintOptions>): void {
    const changed =
      (next.quality && next.quality !== this.opts.quality) ||
      (next.cleanPaper !== undefined && next.cleanPaper !== this.opts.cleanPaper) ||
      (next.gender && next.gender !== this.opts.gender);
    this.opts = { ...this.opts, ...next };
    if (changed) this.clearCache();
  }

  public clearCache(): void {
    for (const tex of this.cache.values()) tex.dispose();
    this.cache.clear();
  }

  public async loadIllustration(id: string): Promise<HTMLImageElement | null> {
    if (this.illCache.has(id)) return this.illCache.get(id)!;
    const embedded = (window as unknown as { __EMBEDDED_ILLS__?: Record<string, string> }).__EMBEDDED_ILLS__?.[id];
    const img = await new Promise<HTMLImageElement | null>((resolve) => {
      const el = new Image();
      if (!embedded) el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => resolve(null);
      el.src = embedded ?? `/illustrations/${id}.png`;
    });
    this.illCache.set(id, img);
    return img;
  }

  private ensureGL(w: number, h: number): GLBundle | null {
    if (this.glb && this.glb.w === w && this.glb.h === h) return this.glb;
    const canvas = this.glb?.canvas ?? document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const gl = this.glb?.gl ?? canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
    if (!gl) return null;

    const pCell = this.glb?.pCell ?? link(gl, QUAD_VERT, CELL_FIELD_FRAG);
    const pPaper = this.glb?.pPaper ?? link(gl, QUAD_VERT, PAPER_COLOR_FRAG);
    const pDiff = this.glb?.pDiff ?? link(gl, QUAD_VERT, INK_DIFFUSE_FRAG);
    const pComp = this.glb?.pComp ?? link(gl, QUAD_VERT, COMPOSITE_FRAG);
    const vao = this.glb?.vao ?? gl.createVertexArray()!;
    const fbo = this.glb?.fbo ?? gl.createFramebuffer()!;

    if (this.glb) {
      gl.deleteTexture(this.glb.tCell);
      gl.deleteTexture(this.glb.tPaper);
      gl.deleteTexture(this.glb.tInkA);
      gl.deleteTexture(this.glb.tInkB);
      gl.deleteTexture(this.glb.tBack);
    }

    this.glb = {
      canvas,
      gl,
      pCell,
      pPaper,
      pDiff,
      pComp,
      vao,
      fbo,
      tCell: makeTex(gl, w, h, true),
      tPaper: makeTex(gl, w, h, true),
      tInkA: makeTex(gl, w, h, true),
      tInkB: makeTex(gl, w, h, true),
      tBack: makeTex(gl, Math.max(1, w >> 2), Math.max(1, h >> 2), true),
      w,
      h,
    };
    return this.glb;
  }

  /** Rasteriza os glifos e ilustrações no mapa de deposição (R = preto/grafite, G = Bic azul). */
  private depositPage(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    scale: number,
    page: PageLayout,
    ills: Map<string, HTMLImageElement | null>,
    fingerMark = false,
  ): void {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    const seed = page.index * 73.13 + 11.7;
    // Gradiente sutil de entintamento da prensa (um lado ligeiramente mais carregado)
    const tiltInk = (hash(seed + 5.1) - 0.5) * 0.14;

    ctx.save();
    ctx.scale(scale, scale);

    let glyphIdx = 0;
    let lastLineY = -999;
    let lastRightX = -999;
    for (const it of page.items) {
      if (it.k === 'ill') {
        const img = ills.get(it.id);
        if (img) {
          // Desenha respeitando proporção dentro da caixa (it.x, it.y, it.w, it.h)
          const aspect = img.width / img.height;
          let dw = it.w;
          let dh = dw / aspect;
          if (dh > it.h) {
            dh = it.h;
            dw = dh * aspect;
          }
          const dx = it.x + (it.w - dw) * 0.5;
          const dy = it.y + (it.h - dh) * 0.5;
          ctx.drawImage(img, dx, dy, dw, dh);
        } else {
          // Vinheta sutil a grafite se a ilustração ainda não foi gerada
          ctx.strokeStyle = 'rgb(110, 0, 0)';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(it.x + 16, it.y + 16, it.w - 32, it.h - 32);
        }
        continue;
      }
      if (it.k === 'tick') {
        ctx.fillStyle = 'rgb(185, 0, 0)';
        ctx.fillRect(it.x, it.y - 2, 12, 2);
        continue;
      }
      if (it.k === 'rule') {
        ctx.fillStyle = 'rgb(170, 0, 0)';
        ctx.fillRect(it.x, it.y, it.w, 1.2);
        continue;
      }
      if (it.k !== 'text') continue;

      const text = this.opts.gender === 'a' && it.alt ? it.alt : it.text;
      ctx.font = FONT_CSS[it.font](it.size);
      ctx.textBaseline = 'alphabetic';

      // Variação de pressão por linha
      const linePress = 0.92 + hash(seed + Math.round(it.y) * 0.37) * 0.14;
      const isPunct = /^[,.;:!?)–—]/.test(text);
      let cx = it.x;
      if (Math.abs(it.y - lastLineY) < 2.0 && !isPunct) {
        const minGap = it.size * 0.26;
        if (cx < lastRightX + minGap) cx = lastRightX + minGap;
      }
      const isBlue = it.ink === 'b';

      // Para números grandes e corpo de texto, aplicamos micro-imperfeição por glifo
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]!;
        const adv = ctx.measureText(ch).width + (it.spacing ?? 0);
        if (ch !== ' ') {
          const gSeed = seed + glyphIdx * 1.913 + cx * 0.17 + it.y * 0.31;
          const jY = (hash(gSeed) - 0.5) * 0.65;
          const rot = (hash(gSeed + 3.7) - 0.5) * 0.0052; // ±0.15°
          const pageGrad = 1.0 + tiltInk * ((cx / PAGE_W) - 0.5);
          // Densidade por glifo entre 0.88 e 1.08 (contraste mais nítido com micro-variação de prensa)
          let dens = (0.88 + hash(gSeed + 7.3) * 0.22) * linePress * pageGrad;
          // Rara falha de tinta de prensa (~0.4% dos glifos)
          if (hash(gSeed + 13.9) < 0.004) dens *= 0.72;
          const v = Math.max(0, Math.min(255, Math.round(dens * 248)));
          ctx.fillStyle = isBlue ? `rgb(0, ${v}, 0)` : `rgb(${v}, 0, 0)`;

          ctx.save();
          ctx.translate(cx, it.y + jY);
          ctx.rotate(rot);
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        }
        cx += adv;
        glyphIdx++;
      }
      lastLineY = it.y;
      lastRightX = cx;
    }

    // Marca de dedo de grafite ("Dedo na página" usado nesta página)
    if (fingerMark) {
      const fx = page.index % 2 === 1 ? PAGE_W - 44 : 44;
      const fy = PAGE_H - 95;
      const g = ctx.createRadialGradient(fx, fy, 4, fx, fy, 26);
      g.addColorStop(0, 'rgba(130, 0, 0, 0.55)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 18, 26, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  /** Executa o pipeline GPU de papel + absorção capilar + composição e devolve a textura pronta. */
  public async printPage(
    page: PageLayout,
    backPage?: PageLayout | null,
    opts?: { fingerMark?: boolean; lowRes?: boolean },
  ): Promise<THREE.CanvasTexture> {
    const key = `${page.index}|${this.opts.quality}|${this.opts.cleanPaper ? 1 : 0}|${this.opts.gender}|${opts?.fingerMark ? 1 : 0}|${opts?.lowRes ? 'L' : 'H'}`;
    const cached = this.cache.get(key);
    if (cached) {
      // move para o fim (LRU)
      this.cache.delete(key);
      this.cache.set(key, cached);
      return cached;
    }

    // Carrega ilustrações desta página (se houver)
    const ills = new Map<string, HTMLImageElement | null>();
    if (!opts?.lowRes) {
      for (const it of page.items) {
        if (it.k === 'ill') ills.set(it.id, await this.loadIllustration(it.id));
      }
    }

    const preset = PRESET[this.opts.quality];
    const scale = opts?.lowRes ? 0.5 : preset.scale;
    const iters = opts?.lowRes ? 2 : preset.iters;
    const w = Math.round(PAGE_W * scale);
    const h = Math.round(PAGE_H * scale);

    this.depCanvas.width = w;
    this.depCanvas.height = h;
    this.depositPage(this.depCtx, w, h, scale, page, ills, opts?.fingerMark);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = w;
    outCanvas.height = h;
    const outCtx = outCanvas.getContext('2d')!;

    const glb = this.ensureGL(w, h);
    if (!glb) {
      // Fallback 2D caso WebGL2 não exista
      outCtx.fillStyle = '#EFE4C8';
      outCtx.fillRect(0, 0, w, h);
      outCtx.globalCompositeOperation = 'multiply';
      outCtx.drawImage(this.depCanvas, 0, 0);
      return this.storeTex(key, outCanvas);
    }

    const { gl, vao, fbo, tCell, tPaper, tInkA, tInkB, tBack } = glb;
    gl.viewport(0, 0, w, h);
    gl.bindVertexArray(vao);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);

    const seed = page.index * 17.31 + 3.7;
    const isRight = page.index % 2 === 1 ? 1.0 : 0.0;

    // 1A. Campo celular (poros de Voronoi + fibras + altura)
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tCell, 0);
    gl.useProgram(glb.pCell);
    gl.uniform2f(gl.getUniformLocation(glb.pCell, 'uSize'), w, h);
    gl.uniform1f(gl.getUniformLocation(glb.pCell, 'uSeed'), seed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // 1B. Cor do papel envelhecido
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tPaper, 0);
    gl.useProgram(glb.pPaper);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tCell);
    gl.uniform1i(gl.getUniformLocation(glb.pPaper, 'uCellField'), 0);
    gl.uniform1f(gl.getUniformLocation(glb.pPaper, 'uSeed'), seed);
    gl.uniform1f(gl.getUniformLocation(glb.pPaper, 'uIsRight'), isRight);
    gl.uniform1f(gl.getUniformLocation(glb.pPaper, 'uCleanPaper'), this.opts.cleanPaper ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(glb.pPaper, 'uNotebook'), 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // 2. Upload da deposição de tinta -> tInkA
    gl.bindTexture(gl.TEXTURE_2D, tInkA);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.depCanvas);

    // 2B. Verso (show-through) em baixa resolução
    let hasBack = 0.0;
    if (backPage && !backPage.blank && !this.opts.cleanPaper && !opts?.lowRes) {
      const bw = Math.max(1, w >> 2);
      const bh = Math.max(1, h >> 2);
      this.backCanvas.width = bw;
      this.backCanvas.height = bh;
      this.depositPage(this.backCtx, bw, bh, scale * 0.25, backPage, new Map());
      gl.bindTexture(gl.TEXTURE_2D, tBack);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.backCanvas);
      hasBack = 1.0;
    }

    // 3. Simulação celular de absorção capilar (ping-pong)
    gl.useProgram(glb.pDiff);
    gl.uniform2f(gl.getUniformLocation(glb.pDiff, 'uTexel'), 1 / w, 1 / h);
    gl.uniform1f(gl.getUniformLocation(glb.pDiff, 'uCapacityScale'), 0.72);
    gl.uniform1f(gl.getUniformLocation(glb.pDiff, 'uSpreadBias'), 0.95);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, tCell);
    gl.uniform1i(gl.getUniformLocation(glb.pDiff, 'uCellField'), 1);

    let srcTex = tInkA;
    let dstTex = tInkB;
    for (let i = 0; i < iters; i++) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dstTex, 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, srcTex);
      gl.uniform1i(gl.getUniformLocation(glb.pDiff, 'uState'), 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const tmp = srcTex;
      srcTex = dstTex;
      dstTex = tmp;
    }

    // 4. Composição final no framebuffer padrão (canvas)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(glb.pComp);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tPaper);
    gl.uniform1i(gl.getUniformLocation(glb.pComp, 'uPaper'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, srcTex);
    gl.uniform1i(gl.getUniformLocation(glb.pComp, 'uInk'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, tCell);
    gl.uniform1i(gl.getUniformLocation(glb.pComp, 'uCellField'), 2);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, tBack);
    gl.uniform1i(gl.getUniformLocation(glb.pComp, 'uBackInk'), 3);
    gl.uniform1f(gl.getUniformLocation(glb.pComp, 'uHasBack'), hasBack);
    gl.uniform1f(gl.getUniformLocation(glb.pComp, 'uCleanPaper'), this.opts.cleanPaper ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    outCtx.drawImage(glb.canvas, 0, 0);
    return this.storeTex(key, outCanvas);
  }

  /** Gera textura da capa do livro fechado (ilustração 01 + tipografia de offset). */
  public async renderCover(): Promise<THREE.CanvasTexture> {
    const c = document.createElement('canvas');
    c.width = 900;
    c.height = 1350;
    const ctx = c.getContext('2d')!;

    // Papel-cartão envelhecido de brochura (tom ocre/areia escuro)
    const g = ctx.createLinearGradient(0, 0, 900, 1350);
    g.addColorStop(0, '#D9C79E');
    g.addColorStop(0.5, '#CBB585');
    g.addColorStop(1, '#B89E6C');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 900, 1350);

    // Vinco vertical perto da lombada
    ctx.fillStyle = 'rgba(40, 28, 16, 0.22)';
    ctx.fillRect(32, 0, 6, 1350);
    ctx.fillStyle = 'rgba(255, 245, 220, 0.25)';
    ctx.fillRect(38, 0, 3, 1350);

    // Ilustração de capa (raw ou processada)
    const img = await this.loadIllustration('ill_01_capa');
    if (img) {
      // Converte o mapa dual-channel (R=grafite, G=azul) para pintura direta na capa
      const tmp = document.createElement('canvas');
      tmp.width = img.width;
      tmp.height = img.height;
      const tctx = tmp.getContext('2d')!;
      tctx.drawImage(img, 0, 0);
      const idata = tctx.getImageData(0, 0, tmp.width, tmp.height);
      const d = idata.data;
      for (let i = 0; i < d.length; i += 4) {
        const k = d[i]! / 255;
        const b = d[i + 1]! / 255;
        const a = Math.max(k, b);
        const r = Math.round(30 * (1 - b) + 28 * b);
        const gr = Math.round(27 * (1 - b) + 64 * b);
        const bl = Math.round(24 * (1 - b) + 148 * b);
        d[i] = r;
        d[i + 1] = gr;
        d[i + 2] = bl;
        d[i + 3] = Math.round(a * 235);
      }
      tctx.putImageData(idata, 0, 0);
      ctx.drawImage(tmp, 75, 270, 750, 940);
    }

    // Título em tipografia de impressão antiga
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(30, 27, 24, 0.90)';
    ctx.font = '700 84px "Barlow Condensed"';
    ctx.fillText('A ÚLTIMA REPRESA', 460, 148);

    ctx.fillStyle = 'rgba(28, 61, 134, 0.85)';
    ctx.fillRect(140, 170, 640, 5);

    ctx.fillStyle = 'rgba(35, 30, 25, 0.82)';
    ctx.font = 'italic 400 26px Literata';
    ctx.fillText('Um livro-jogo de sobrevivência em que VOCÊ decide', 460, 218);
    ctx.fillText('quem bebe e quem morre de sede.', 460, 250);

    ctx.font = '400 22px Literata';
    ctx.fillStyle = 'rgba(40, 34, 28, 0.72)';
    ctx.fillText('EDITORA CALDEIRA · 1ª EDIÇÃO', 460, 1285);

    // Ruído sutil de desgaste nas bordas
    ctx.strokeStyle = 'rgba(65, 48, 28, 0.25)';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 886, 1336);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private storeTex(key: string, canvas: HTMLCanvasElement): THREE.CanvasTexture {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;

    this.cache.set(key, tex);
    while (this.cache.size > this.maxCache) {
      const oldest = this.cache.keys().next().value;
      if (oldest) {
        this.cache.get(oldest)?.dispose();
        this.cache.delete(oldest);
      }
    }
    return tex;
  }
}
