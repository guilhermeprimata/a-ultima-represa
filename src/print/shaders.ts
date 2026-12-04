// Shaders GLSL (WebGL2) para geração de papel envelhecido (10-20 anos)
// e simulação celular de absorção capilar de tinta (poro a poro).

export const QUAD_VERT = `#version 300 es
precision highp float;
const vec2 POS[4] = vec2[4](
  vec2(-1.0, -1.0), vec2( 1.0, -1.0),
  vec2(-1.0,  1.0), vec2( 1.0,  1.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const NOISE_GLSL = `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm5(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}
// Voronoi celular: retorna (distância ao centro, id-hash da célula)
vec2 voronoiCell(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float md = 8.0;
  vec2 id = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md = d;
        id = n + g;
      }
    }
  }
  return vec2(sqrt(md), hash12(id));
}
`;

// Passo 1A: Campo de células/poros, direção das fibras e mapa de altura do papel.
// Saída RGBA: R = capacidade de absorção (0.3..0.7 mapeado de 0.6..1.4),
//             G = fibra X (0..1), B = fibra Y (0..1), A = altura do papel (0..1).
export const CELL_FIELD_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uSize;
uniform float uSeed;
${NOISE_GLSL}

void main() {
  vec2 seedOff = vec2(fract(uSeed * 0.137) * 97.0, fract(uSeed * 0.293) * 113.0);
  vec2 px = vUv * uSize;

  // Células de Voronoi de ~4.5px (poros de celulose)
  vec2 cell = voronoiCell(px / 4.5 + seedOff);
  // Capacidade de absorção entre 0.6 e 1.4 (armazenada em [0.3, 0.7] -> *2.0 na simulação)
  float cap = mix(0.60, 1.40, cell.y);
  // Bordas entre células absorvem ligeiramente diferente
  cap *= mix(0.92, 1.06, smoothstep(0.1, 0.6, cell.x));

  // Direção predominante das fibras: vertical (direção da máquina de papel) + ondulação orgânica
  float ang = (fbm5(vUv * vec2(8.0, 4.0) + seedOff * 0.3) - 0.5) * 1.15;
  vec2 fiber = normalize(vec2(sin(ang) * 0.45, cos(ang)));

  // Mapa de altura: grão fBm + fibras anisotrópicas
  float fibers = fbm5(vec2(vUv.x * 160.0, vUv.y * 28.0) + seedOff);
  float grain = fbm5(vUv * vec2(95.0, 140.0) + seedOff * 1.7);
  float height = clamp(grain * 0.65 + fibers * 0.35, 0.0, 1.0);

  fragColor = vec4(cap * 0.5, fiber.x * 0.5 + 0.5, fiber.y * 0.5 + 0.5, height);
}
`;

// Passo 1B: Cor-base do papel envelhecido (10-15 anos), fibras, foxing, manchas raras e calha.
export const PAPER_COLOR_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uCellField;
uniform float uSeed;
uniform float uIsRight;    // 0.0 = página esquerda (ímpar), 1.0 = página direita (par)
uniform float uCleanPaper; // 0.0 = normal, 1.0 = modo papel limpo (acessibilidade)
uniform float uNotebook;   // 1.0 = papel pautado de caderno
${NOISE_GLSL}

void main() {
  vec2 seedOff = vec2(fract(uSeed * 0.173) * 71.0, fract(uSeed * 0.317) * 89.0);
  vec4 cf = texture(uCellField, vUv);
  float height = cf.a;

  // Distância às bordas externas (expostas ao ar -> amarelamento mais intenso)
  float outerX = uIsRight > 0.5 ? vUv.x : (1.0 - vUv.x);
  float innerX = 1.0 - outerX;
  float edgeExpo = max(
    smoothstep(0.55, 1.0, outerX),
    max(smoothstep(0.68, 1.0, vUv.y), smoothstep(0.75, 1.0, 1.0 - vUv.y))
  );

  // Tonalidade base: centro #EFE4C8 -> bordas #DFC692 (livro de ~15 anos)
  vec3 colCenter = uNotebook > 0.5 ? vec3(0.955, 0.935, 0.875) : vec3(0.937, 0.894, 0.784);
  vec3 colEdge   = uNotebook > 0.5 ? vec3(0.910, 0.870, 0.780) : vec3(0.875, 0.776, 0.573);
  float mottling = fbm5(vUv * vec2(3.5, 5.0) + seedOff * 0.2);
  vec3 col = mix(colCenter, colEdge, clamp(edgeExpo * 0.78 + mottling * 0.25, 0.0, 1.0));

  // Microtextura e fibras sutis (contraste 2-4%)
  float micro = (height - 0.5) * 0.065;
  col += vec3(micro, micro * 0.92, micro * 0.72);

  // Fibrinhas escuras raras da polpa reciclada (papel offset barato dos anos 2000)
  float specks = vnoise(vUv * vec2(260.0, 380.0) + seedOff * 3.1);
  if (specks > 0.945 && uCleanPaper < 0.5) {
    col *= mix(1.0, 0.86, (specks - 0.945) / 0.055);
  }

  // Foxing (manchinhas castanhas finas e orgânicas em aglomerados, mais perto das bordas)
  if (uCleanPaper < 0.5 && uNotebook < 0.5) {
    float cluster = fbm5(vUv * vec2(7.0, 10.0) + seedOff * 2.3);
    float fineDots = fbm5(vUv * vec2(85.0, 125.0) + seedOff * 5.7);
    float microSpecks = vnoise(vUv * vec2(170.0, 250.0) + seedOff * 9.1);
    float foxMask = smoothstep(0.58, 0.80, cluster) * smoothstep(0.66, 0.84, fineDots) * (0.55 + 0.45 * microSpecks);
    foxMask *= (0.30 + 0.95 * edgeExpo);
    col = mix(col, vec3(0.62, 0.45, 0.25), foxMask * 0.38);

    // Manchas raras determinísticas (~8% das páginas têm anel de café, gota ou marca de dedo)
    float rStain = hash12(vec2(uSeed, 19.3));
    if (rStain < 0.09) {
      vec2 sc = vec2(
        0.22 + 0.56 * hash12(vec2(uSeed, 41.1)),
        0.20 + 0.60 * hash12(vec2(uSeed, 73.7))
      );
      float rad = 0.045 + 0.06 * hash12(vec2(uSeed, 91.2));
      float d = length((vUv - sc) * vec2(1.0, 1.48));
      float wobble = (fbm5(vUv * 18.0 + seedOff) - 0.5) * 0.014;
      float ring = exp(-pow((d + wobble - rad) / 0.008, 2.0));
      float fill = smoothstep(rad + 0.01, rad - 0.02, d + wobble) * 0.25;
      col = mix(col, vec3(0.68, 0.51, 0.30), (ring * 0.16 + fill * 0.08));
    }

    // Marca de dedo engordurado perto da margem externa (onde se passa a página)
    float rThumb = hash12(vec2(uSeed, 131.7));
    if (rThumb < 0.14) {
      vec2 tc = vec2(uIsRight > 0.5 ? 0.92 : 0.08, 0.22 + 0.45 * hash12(vec2(uSeed, 157.0)));
      float td = length((vUv - tc) * vec2(1.0, 1.3));
      float thumb = smoothstep(0.11, 0.0, td) * (0.6 + 0.4 * fbm5(vUv * 24.0 + seedOff));
      col = mix(col, vec3(0.74, 0.64, 0.47), thumb * 0.14);
    }
  }

  // Sombra da calha (lombada)
  float gutter = smoothstep(0.13, 0.0, innerX);
  col *= (1.0 - gutter * gutter * 0.28);

  // Sombra sutil nas bordas externas (espessura do corte)
  float outerBevel = smoothstep(0.985, 1.0, outerX);
  col *= (1.0 - outerBevel * 0.09);

  fragColor = vec4(col, 1.0);
}
`;

// Passo 3: Uma iteração da simulação celular de absorção capilar (ping-pong).
// Estado RGBA: R = tinta preta/grafite, G = tinta Bic azul, B = tinta já fixada, A = halo de óleo.
export const INK_DIFFUSE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uState;
uniform sampler2D uCellField;
uniform vec2 uTexel;
uniform float uCapacityScale;
uniform float uSpreadBias;

const vec2 OFF[8] = vec2[8](
  vec2(-1.0,  0.0), vec2( 1.0,  0.0), vec2( 0.0, -1.0), vec2( 0.0,  1.0),
  vec2(-1.0, -1.0), vec2( 1.0, -1.0), vec2(-1.0,  1.0), vec2( 1.0,  1.0)
);

void main() {
  vec4 cur = texture(uState, vUv);
  vec4 cf = texture(uCellField, vUv);
  float cap = cf.r * 2.0 * uCapacityScale;
  vec2 fiber = normalize(cf.gb * 2.0 - 1.0);
  float h0 = cf.a;

  // Excesso que esta célula expulsa por saturação
  float exK = max(0.0, cur.r - cap);
  float exB = max(0.0, cur.g - cap * 0.92);

  // Fluxo recebido dos 8 vizinhos saturados
  float inK = 0.0;
  float inB = 0.0;
  float haloAcc = cur.a * 0.52;

  for (int i = 0; i < 8; i++) {
    vec2 uvN = vUv + OFF[i] * uTexel;
    vec4 nState = texture(uState, uvN);
    vec4 nCf = texture(uCellField, uvN);
    float nCap = nCf.r * 2.0 * uCapacityScale;
    vec2 nFiber = normalize(nCf.gb * 2.0 - 1.0);
    float nH = nCf.a;

    // Direção do vizinho para esta célula
    vec2 dir = normalize(-OFF[i]);
    float diagW = i < 4 ? 1.0 : 0.62;
    // Alinhamento com a fibra do vizinho -> capilaridade anisotrópica!
    float align = 0.55 + 0.95 * abs(dot(dir, nFiber));
    // Tinta prefere escorrer para vales do papel e células com capacidade livre
    float valley = 1.0 + clamp((nH - h0) * 1.4, -0.35, 0.45);
    float room = clamp((cap - cur.r) * 0.8 + 0.5, 0.25, 1.35);
    float w = diagW * align * valley * room * 0.145;

    float nExK = max(0.0, nState.r - nCap);
    float nExB = max(0.0, nState.g - nCap * 0.92);

    inK += nExK * w;
    inB += nExB * w;
    haloAcc += max(nState.a, max(nState.r, nState.g)) * (diagW * 0.075);
  }

  // Também há uma micro-difusão capilar nas bordas mesmo abaixo da saturação (feathering orgânico)
  // Retém mais massa no núcleo da haste para preservar nitidez e contraste de leitura
  float outFactor = 0.46 * uSpreadBias;
  float nextK = cur.r - exK * outFactor + inK * uSpreadBias * 0.92;
  float nextB = cur.g - exB * outFactor + inB * uSpreadBias * 0.92;
  float nextHalo = clamp(haloAcc, 0.0, 1.0);

  fragColor = vec4(clamp(nextK, 0.0, 2.5), clamp(nextB, 0.0, 2.5), cur.b, nextHalo);
}
`;

// Passo 4: Composição final (papel + tinta assentada nos vales + envelhecimento + halo de óleo + show-through do verso).
export const COMPOSITE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPaper;
uniform sampler2D uInk;
uniform sampler2D uCellField;
uniform sampler2D uBackInk;    // texto do verso (espelhado)
uniform float uHasBack;
uniform float uCleanPaper;

void main() {
  vec3 paper = texture(uPaper, vUv).rgb;
  vec4 ink = texture(uInk, vUv);
  vec4 cf = texture(uCellField, vUv);
  float height = cf.a;

  // Show-through do verso (espelhado em X, borrado 5-tap, 3-4.5% opacidade)
  if (uHasBack > 0.5 && uCleanPaper < 0.5) {
    vec2 buv = vec2(1.0 - vUv.x, vUv.y);
    float b = 0.0;
    b += texture(uBackInk, buv).r * 0.4;
    b += texture(uBackInk, buv + vec2(0.002, 0.0)).r * 0.15;
    b += texture(uBackInk, buv - vec2(0.002, 0.0)).r * 0.15;
    b += texture(uBackInk, buv + vec2(0.0, 0.0014)).r * 0.15;
    b += texture(uBackInk, buv - vec2(0.0, 0.0014)).r * 0.15;
    paper = mix(paper, paper * vec3(0.84, 0.81, 0.75), clamp(b, 0.0, 1.0) * 0.22);
  }

  // Halo de óleo castanho-amarelado (1-2px ao redor da tinta envelhecida)
  float halo = max(0.0, ink.a - max(ink.r, ink.g) * 0.85);
  paper = mix(paper, paper * vec3(0.92, 0.84, 0.68), clamp(halo, 0.0, 1.0) * 0.16);

  // Assentamento: tinta acumula mais nos vales (height baixo) e menos nos picos
  float valleyMod = mix(1.18, 0.88, height);
  float dK = clamp(ink.r * valleyMod * 1.48, 0.0, 2.4);
  float dB = clamp(ink.g * valleyMod * 1.35, 0.0, 2.4);

  // Curva não-linear densidade -> opacidade (contraste firme e legível, sem virar #000 digital)
  float alphaK = (1.0 - exp(-dK * 2.75)) * 0.96;
  float alphaB = (1.0 - exp(-dB * 2.25)) * 0.90;

  // Preto quente de offset antigo (#14110E) e azul caneta Bic (#1A47A6)
  vec3 colK = vec3(0.078, 0.067, 0.056);
  vec3 colB = vec3(0.102, 0.278, 0.651);

  // Multiplicação orgânica sobre o papel (a textura do papel transparece levemente na tinta!)
  vec3 res = mix(paper, paper * mix(vec3(1.0), colK * 1.08, 0.96), alphaK);
  res = mix(res, mix(colB, paper * colB * 1.3, 0.32), alphaB * 0.93);

  fragColor = vec4(res, 1.0);
}
`;
