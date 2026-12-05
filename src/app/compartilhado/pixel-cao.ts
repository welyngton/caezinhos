/**
 * 👾 MINI CÃEZINHOS EM PIXEL ART — o "motor" dos sprites.
 *
 * Cada pose é descrita com formas simples (elipses para tronco, peito e
 * cabeça, "cápsulas" para pescoço, pernas e rabo) e depois RASTERIZADA numa
 * grade pequena de 36 × 26 pixels, como um sprite de videogame. Um contorno
 * de 1 pixel é adicionado no final.
 *
 * Os movimentos seguem cães reais fotografados por Muybridge (1887,
 * "Animal Locomotion", domínio público):
 * - andar (prancha 704, o mastim Dread): as 4 patas em sequência lateral
 *   (traseira esquerda, dianteira esquerda, traseira direita, dianteira direita);
 * - trote (prancha 705): pares diagonais juntos, com um instante no ar;
 * - galope (prancha 709, a galga Maggie): galope rotatório com DOIS voos,
 *   um esticado e outro encolhido.
 *
 * Este arquivo não depende do Angular: ele só devolve grades de números
 * (um "material" por pixel). Quem pinta é o componente `MiniCao`.
 */

export const LARGURA = 36;
export const ALTURA = 26;
const CHAO = 25;
const PE = CHAO - 0.6;

/** Material de cada pixel. 0 = vazio. */
export enum Mat {
  Vazio = 0,
  Pelo = 1,
  Mancha = 2, // manchas, máscara, capa preta
  Claro = 3, // peito, patinhas e focinho claros
  Longe = 4, // pernas do lado de lá (um pouco mais escuras)
  LongeMancha = 5,
  LongeClaro = 6,
  Olho = 7,
  Nariz = 8,
  Lingua = 9,
  Boca = 10,
  Contorno = 11,
  Coleira = 12,
  Arreio = 13,
  Dente = 14,
  Bola = 15,
  Terra = 16,
  Agua = 17,
}

/** Todas as ações que um mini cãozinho sabe fazer. */
export const ACOES = [
  'andar', 'trotar', 'galopar', 'pular', 'parado', 'ofegar', 'abanar-rabo', 'sentar', 'deitar',
  'rolar', 'fingir-de-morto', 'dar-pata', 'pedir', 'latir', 'rosnar', 'uivar', 'farejar', 'cavar',
  'cocar', 'brincar', 'dormir', 'sacudir', 'espreguicar', 'carregar-bola', 'inclinar-cabeca', 'lamber',
] as const;
export type AcaoMini = (typeof ACOES)[number];

/** Quadros por segundo sugeridos para cada ação. */
export const FPS: Record<AcaoMini, number> = {
  andar: 8, trotar: 11, galopar: 14, pular: 10, parado: 3, ofegar: 8, 'abanar-rabo': 12, sentar: 3,
  deitar: 2, rolar: 5, 'fingir-de-morto': 3, 'dar-pata': 4, pedir: 5, latir: 8, rosnar: 10, uivar: 3,
  farejar: 6, cavar: 12, cocar: 14, brincar: 7, dormir: 2, sacudir: 14, espreguicar: 2,
  'carregar-bola': 11, 'inclinar-cabeca': 2, lamber: 6,
};

/** Número de quadros de cada ação (o ciclo é dividido igualmente). */
export const QUADROS: Record<AcaoMini, number> = {
  andar: 8, trotar: 6, galopar: 6, pular: 8, parado: 10, ofegar: 4, 'abanar-rabo': 4, sentar: 8,
  deitar: 8, rolar: 8, 'fingir-de-morto': 8, 'dar-pata': 4, pedir: 4, latir: 4, rosnar: 4, uivar: 8,
  farejar: 8, cavar: 4, cocar: 4, brincar: 6, dormir: 6, sacudir: 6, espreguicar: 4,
  'carregar-bola': 6, 'inclinar-cabeca': 6, lamber: 6,
};

/** Formato das orelhas. */
export type Orelhas = 'dobradas' | 'em-pe' | 'caidas';
/** Desenho do pelo. */
export type Padrao = 'liso' | 'peito-branco' | 'mascara' | 'malhado' | 'capa-preta';
/** Acessório desenhado no próprio sprite. */
export type Acessorio = 'nenhum' | 'coleira' | 'lenco' | 'arreio-guia';

type P = { x: number; y: number };
const p = (x: number, y: number): P => ({ x, y });

// ───────────────────────── formas ─────────────────────────

/** Parte do corpo (decide manchas, peito branco, capa preta...). */
type Parte =
  | 'corpo' | 'anca' | 'peito' | 'barriga' | 'pescoco' | 'cabeca' | 'focinho' | 'orelha'
  | 'rabo' | 'perna' | 'pata' | 'detalhe';

type Forma = (
  | { t: 'elipse'; c: P; rx: number; ry: number; ang: number }
  | { t: 'linha'; pts: P[]; r: number | number[] }
  | { t: 'tri'; a: P; b: P; c: P }
) & { mat: Mat; parte: Parte; longe?: boolean };

function distSeg(q: P, a: P, b: P): { d: number; t: number } {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l2 = dx * dx + dy * dy || 1e-6;
  const t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l2));
  return { d: Math.hypot(q.x - (a.x + t * dx), q.y - (a.y + t * dy)), t };
}

/** Coordenadas locais normalizadas de um ponto numa elipse (u, v entre -1 e 1). */
function local(f: { c: P; rx: number; ry: number; ang: number }, q: P): { u: number; v: number } {
  const r = (f.ang * Math.PI) / 180;
  const dx = q.x - f.c.x, dy = q.y - f.c.y;
  return { u: (dx * Math.cos(r) + dy * Math.sin(r)) / f.rx, v: (-dx * Math.sin(r) + dy * Math.cos(r)) / f.ry };
}

function dentro(f: Forma, q: P): boolean {
  if (f.t === 'elipse') {
    const { u, v } = local(f, q);
    return u * u + v * v <= 1;
  }
  if (f.t === 'linha') {
    const rs = Array.isArray(f.r) ? f.r : [f.r, f.r];
    for (let i = 0; i < f.pts.length - 1; i++) {
      const { d, t } = distSeg(q, f.pts[i], f.pts[i + 1]);
      const r0 = rs[Math.min(i, rs.length - 1)], r1 = rs[Math.min(i + 1, rs.length - 1)];
      if (d <= r0 + (r1 - r0) * t) return true;
    }
    return false;
  }
  const s = (a: P, b: P) => (q.x - b.x) * (a.y - b.y) - (a.x - b.x) * (q.y - b.y);
  const d1 = s(f.a, f.b), d2 = s(f.b, f.c), d3 = s(f.c, f.a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

// ───────────────────────── esqueleto da pose ─────────────────────────

/** Uma perna: lista de pontos (raiz → pata). */
type Perna = P[];

type Olhos = 'aberto' | 'fechado' | 'morto';

interface Pose {
  /** Tronco (elipse). */
  corpo: { c: P; rx: number; ry: number; ang: number };
  /** Anca (garupa) e peito, que dão o formato de cachorro. */
  anca: P;
  peito: P;
  /** Pescoço: do peito até a base da cabeça. */
  pescoco?: [P, P];
  cabeca: { c: P; ang: number };
  rabo: P[];
  /** tl/tp = traseira longe/perto; fl/fp = dianteira longe/perto. */
  pernas: { tl?: Perna; tp?: Perna; fl?: Perna; fp?: Perna };
  olhos?: Olhos;
  /** 0 fechada, 1 entreaberta, 2 aberta, 3 rosnando (dentes à mostra). */
  boca?: 0 | 1 | 2 | 3;
  lingua?: number; // comprimento da língua para fora (0 = sem)
  /** Pelos do lombo arrepiados (cão bravo). */
  arrepiado?: boolean;
  /** Bolinha na boca. */
  bola?: boolean;
  /** Partículas extras (terra, gotas...). */
  particulas?: { c: P; mat: Mat }[];
  /** Gira e sobe a pose inteira. */
  giro?: number;
  sobe?: number;
  /** Barriga para cima (inverte as orelhas). */
  deCostas?: boolean;
}

/** Cinemática inversa de 2 ossos (devolve a articulação do meio). */
function joelho(raiz: P, alvo: P, a: number, b: number, dobra: 1 | -1): P {
  const dx = alvo.x - raiz.x, dy = alvo.y - raiz.y;
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.01);
  const ang = Math.atan2(dy, dx);
  const abre = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const t = ang + dobra * abre;
  return p(raiz.x + a * Math.cos(t), raiz.y + a * Math.sin(t));
}

/** Perna traseira: quadril → joelho (para a frente) → jarrete (para trás) → pata. */
function traseira(quadril: P, pata: P, inclina = 0.28): Perna {
  const jarrete = p(pata.x - 3 * Math.sin(inclina), pata.y - 3 * Math.cos(inclina));
  return [quadril, joelho(quadril, jarrete, 4.6, 4.2, -1), jarrete, pata];
}

/** Perna dianteira: ombro → cotovelo (para trás) → punho → pata. */
function dianteira(ombro: P, pata: P, dobraPunho = 0): Perna {
  const punho = p(pata.x - 0.3 - dobraPunho, pata.y - 1.6 + Math.abs(dobraPunho) * 0.4);
  return [ombro, joelho(ombro, punho, 4.4, 4.6, 1), punho, pata];
}

const suave = (t: number) => t * t * (3 - 2 * t);
const frac = (t: number) => t - Math.floor(t);
const onda = (t: number, n = 1) => Math.sin(2 * Math.PI * n * t);

/** Onde está uma pata na fase `u` do passo (apoio no chão, depois arco no ar). */
function pisada(u: number, x0: number, apoio: number, passada: number, altura: number): P {
  if (u < apoio) return p(x0 + passada * (0.5 - u / apoio), PE);
  const w = (u - apoio) / (1 - apoio);
  return p(x0 + passada * (-0.5 + suave(w)), PE - altura * Math.sin(Math.PI * w));
}

/** Rabo como curva: base, direção inicial (graus), curvatura por segmento. */
function rabo(base: P, ang: number, curva: number, seg = 4, comp = 2.3): P[] {
  const pts = [base];
  let a = (ang * Math.PI) / 180;
  for (let i = 0; i < seg; i++) {
    const u = pts[pts.length - 1];
    pts.push(p(u.x + comp * Math.cos(a), u.y + comp * Math.sin(a)));
    a += (curva * Math.PI) / 180;
  }
  return pts;
}

// Proporções do cão em pé (olhando para a direita)
const QUADRIL = p(10.6, 13.6);
const OMBRO = p(22.6, 14.2);

/** Rabo de vira-lata: sobe e faz uma curva para a frente ("foice"). `abano` de -1 a 1. */
const raboFoice = (base: P, abano = 0, alto = 1) => rabo(base, 232 + 16 * abano - 24 * (1 - alto), (30 + 8 * abano) * alto, 4, 2.2);

function emPe(extra: Partial<Pose> = {}): Pose {
  return {
    corpo: { c: p(16.4, 12.8), rx: 8, ry: 3.3, ang: 0 },
    anca: p(10.8, 12.6),
    peito: p(22, 14),
    pescoco: [p(22.6, 12.4), p(26.4, 8)],
    cabeca: { c: p(27.6, 6.6), ang: 0 },
    rabo: raboFoice(p(7.4, 10.6)),
    pernas: {
      tl: traseira(p(11.2, 13.6), p(12.2, PE)),
      tp: traseira(QUADRIL, p(9.8, PE)),
      fl: dianteira(p(23.2, 14.2), p(23.9, PE)),
      fp: dianteira(OMBRO, p(22.2, PE)),
    },
    ...extra,
  };
}

/** Andar (sequência lateral) e trote (pares diagonais), com a cabeça balançando. */
function marcha(t: number, trote: boolean, extra: Partial<Pose> = {}, nariz = 0): Pose {
  const apoio = trote ? 0.44 : 0.66;
  const passada = trote ? 9 : 7;
  const altura = trote ? 2.2 : 1.4;
  // ordem: tp, tl, fp, fl
  const fases = trote ? [0, 0.5, 0.5, 0] : [0, 0.5, 0.25, 0.75];
  const f = (i: number) => frac(t - fases[i]);
  const tp = pisada(f(0), 10.6, apoio, passada, altura);
  const tl = pisada(f(1), 11.8, apoio, passada, altura);
  const fp = pisada(f(2), 22.9, apoio, passada, altura);
  const fl = pisada(f(3), 24, apoio, passada, altura);
  // o corpo sobe quando as patas de apoio passam embaixo dele
  const sobe = (trote ? 0.5 : 0.35) * Math.cos(4 * Math.PI * t);
  const cab = nariz ? 0 : (trote ? 0.2 : 0.5) * Math.cos(4 * Math.PI * t + 1); // cabeça balança no passo
  const q = p(QUADRIL.x, QUADRIL.y - sobe);
  const o = p(OMBRO.x, OMBRO.y - sobe * 0.7);
  const cabeca = nariz
    ? { c: p(29.2, 14.6 + nariz + 0.4 * onda(t, 2)), ang: 52 }
    : { c: p(27.8 + (trote ? 0.6 : 0), 6.8 - sobe * 0.5 + cab + (trote ? 0.6 : 0)), ang: trote ? 6 : 0 };
  return {
    ...emPe(),
    corpo: { c: p(16.4, 12.8 - sobe * 0.8), rx: 8, ry: 3.3, ang: 0 },
    anca: p(10.8, 12.6 - sobe),
    peito: p(22, 14 - sobe * 0.7),
    pescoco: nariz ? [p(22.6, 12.6), p(27.4, 13.2 + nariz)] : [p(22.6, 12.4 - sobe * 0.6), p(cabeca.c.x - 1.2, cabeca.c.y + 1.4)],
    cabeca,
    rabo: raboFoice(p(7.4, 10.6 - sobe), 0.6 * onda(t, trote ? 2 : 1), trote ? 0.7 : 1),
    pernas: {
      tl: traseira(p(q.x + 0.6, q.y), tl, tl.y < PE - 0.1 ? 0.75 : 0.28),
      tp: traseira(q, tp, tp.y < PE - 0.1 ? 0.75 : 0.28),
      fl: dianteira(p(o.x + 0.6, o.y), fl, fl.y < PE - 0.1 ? 1.4 : 0),
      fp: dianteira(o, fp, fp.y < PE - 0.1 ? 1.4 : 0),
    },
    ...extra,
  };
}

/**
 * Galope rotatório em 6 quadros-chave, copiados das fotos da galga Maggie
 * (Muybridge, prancha 709): encolhido com a traseira pousando → traseiras
 * empurram → voo ESTICADO → dianteira pousa → dianteiras empurram → voo ENCOLHIDO.
 * Os números são a posição de cada pata em relação ao quadril/ombro (x) e
 * ao chão (y; 0 = apoiada).
 */
const GALOPE: { sobe: number; estica: number; tl: P; tp: P; fl: P; fp: P }[] = [
  { sobe: 0.2, estica: -0.6, tp: p(4.2, 0), tl: p(2.6, -1.8), fp: p(-4.8, -0.8), fl: p(-3.2, -2.6) },
  { sobe: 0.5, estica: 0.2, tp: p(-1.6, 0), tl: p(0.2, 0), fp: p(4.6, -3.6), fl: p(6.2, -4.6) },
  { sobe: 1.5, estica: 1, tp: p(-7.8, -3), tl: p(-6.4, -2.2), fp: p(7.6, -3.4), fl: p(6.2, -2.4) },
  { sobe: 0.7, estica: 0.6, tp: p(-6.2, -4.2), tl: p(-4.8, -4.8), fp: p(4.4, 0), fl: p(6, -1.8) },
  { sobe: 0.1, estica: -0.2, tp: p(-1.8, -4.4), tl: p(-0.4, -5), fp: p(-1.6, 0), fl: p(0.6, 0) },
  { sobe: 1.3, estica: -0.8, tp: p(3, -4.2), tl: p(4.2, -4.8), fp: p(-3.4, -4.4), fl: p(-2, -5) },
];

function galope(t: number, extra: Partial<Pose> = {}): Pose {
  const k = Math.floor(frac(t) * GALOPE.length);
  const g = GALOPE[k];
  const q = p(QUADRIL.x - 0.9 * g.estica + 0.3, QUADRIL.y - 0.6 - g.sobe);
  const o = p(OMBRO.x + 0.9 * g.estica - 0.3, OMBRO.y - 0.6 - g.sobe);
  const chao = (b: P, d: P) => p(b.x + d.x, PE + d.y);
  const meio = (q.x + o.x) / 2;
  const cab = { c: p(o.x + 6.6 + g.estica * 0.4, 9 - g.sobe), ang: 14 };
  return {
    corpo: { c: p(meio, 12.6 - g.sobe), rx: 7.4 + 0.9 * g.estica, ry: 3.1 - 0.3 * g.estica, ang: g.estica < 0 ? 3 : 0 },
    anca: p(q.x + 0.2, q.y - 1 + (g.estica < 0 ? -0.6 : 0)),
    peito: p(o.x - 0.6, o.y - 0.2),
    pescoco: [p(o.x, o.y - 1.6), p(cab.c.x - 1.6, cab.c.y + 1.2)],
    cabeca: cab,
    rabo: rabo(p(q.x - 3.2, q.y - 2), 188 + 18 * g.estica, -10 - 6 * g.estica, 4, 2.4),
    boca: 1,
    lingua: 1.2,
    pernas: {
      tl: traseira(p(q.x + 0.6, q.y), chao(q, g.tl), g.tl.y === 0 ? 0.5 : 1.2),
      tp: traseira(q, chao(q, g.tp), g.tp.y === 0 ? 0.5 : 1.2),
      fl: dianteira(p(o.x + 0.6, o.y), chao(o, g.fl), g.fl.y === 0 ? 0 : g.fl.x < 0 ? -1.4 : 1.2),
      fp: dianteira(o, chao(o, g.fp), g.fp.y === 0 ? 0 : g.fp.x < 0 ? -1.4 : 1.2),
    },
    ...extra,
  };
}

/** Quanto o cão está no ar em cada quadro do pulo (0–1). O componente faz a subida. */
export const ALTURA_PULO = [0, 0, 0.3, 0.9, 1, 0.6, 0.05, 0];

/** Pulo em 8 quadros (como o mastim Dread saltando, prancha 712). */
function pulo(t: number): Pose {
  const k = Math.floor(frac(t) * 8);
  const agachado = (fundo: number): Pose =>
    emPe({
      corpo: { c: p(16.4, 14 + fundo), rx: 7.8, ry: 3.3, ang: -5 },
      anca: p(10.8, 14.4 + fundo),
      peito: p(22, 15 + fundo * 0.6),
      pescoco: [p(22.6, 13.4 + fundo * 0.6), p(26.4, 9.2 + fundo * 0.5)],
      cabeca: { c: p(27.6, 7.8 + fundo * 0.5), ang: 0 },
      rabo: raboFoice(p(7.4, 12 + fundo), 0, 0.6),
      pernas: {
        tl: traseira(p(11.2, 15.4 + fundo), p(13.2, PE), 1.1),
        tp: traseira(p(10.6, 15.4 + fundo), p(12.2, PE), 1.1),
        fl: dianteira(p(23.2, 15.2 + fundo), p(24.4, PE)),
        fp: dianteira(p(22.6, 15.2 + fundo), p(23.4, PE)),
      },
    });
  switch (k) {
    case 0: return agachado(0.6);
    case 1: return agachado(1.8);
    case 2: // impulso: traseiras esticadas, corpo apontando para cima
      return {
        corpo: { c: p(16.6, 12), rx: 8.4, ry: 3.1, ang: -26 },
        anca: p(10.6, 15.2), peito: p(22, 10),
        pescoco: [p(22.4, 9), p(25.2, 4.4)], cabeca: { c: p(26.4, 3), ang: -16 },
        rabo: rabo(p(7.6, 15.4), 170, -8),
        pernas: {
          tl: traseira(p(11, 16), p(7.2, PE), 0.1), tp: traseira(p(10.4, 16), p(6.4, PE - 0.2), 0.1),
          fl: dianteira(p(22.8, 10.6), p(27.2, 10.2), 1.6), fp: dianteira(p(22.2, 10.8), p(26.4, 11.4), 1.6),
        },
        sobe: -2,
      };
    case 3: case 4: // voo: estica e depois encolhe as patas
      return {
        corpo: { c: p(16.6, 11.4), rx: k === 3 ? 8.6 : 7.8, ry: 3.2, ang: k === 3 ? -8 : 2 },
        anca: p(10.6, 11.6), peito: p(22.4, 12),
        pescoco: [p(22.8, 10.6), p(26.6, 6.8)], cabeca: { c: p(27.8, 5.6), ang: 4 },
        rabo: rabo(p(7.2, 10.6), 190, k === 3 ? -4 : 10),
        pernas: k === 3
          ? {
            tl: traseira(p(11, 13), p(5.6, 16.6), 1.5), tp: traseira(p(10.4, 13.2), p(4.6, 17.4), 1.5),
            fl: dianteira(p(23, 12.8), p(29, 14), 1.6), fp: dianteira(p(22.4, 13), p(28.2, 15), 1.6),
          }
          : {
            tl: traseira(p(11, 13.2), p(14.2, 18.4), 1.5), tp: traseira(p(10.4, 13.4), p(13.2, 19), 1.5),
            fl: dianteira(p(23, 13), p(25, 19.4), -1.2), fp: dianteira(p(22.4, 13.2), p(24, 19.8), -1.2),
          },
        sobe: -2,
      };
    case 5: // descendo: dianteiras procuram o chão
      return {
        corpo: { c: p(16.4, 12.2), rx: 8.4, ry: 3.2, ang: 16 },
        anca: p(10.6, 10.6), peito: p(22.4, 15),
        pescoco: [p(22.6, 13.6), p(27, 11)], cabeca: { c: p(28.4, 10.4), ang: 14 },
        rabo: rabo(p(7.4, 9), 206, 12),
        pernas: {
          tl: traseira(p(11, 10.6), p(8.6, 14.6), 1.4), tp: traseira(p(10.4, 10.8), p(7.6, 15.2), 1.4),
          fl: dianteira(p(23.2, 16), p(26, 24), 0.4), fp: dianteira(p(22.6, 16.2), p(25.2, 24.2), 0.4),
        },
        sobe: -1,
      };
    case 6: // pouso
      return {
        corpo: { c: p(16.2, 14), rx: 8, ry: 3.3, ang: 8 },
        anca: p(10.6, 13.4), peito: p(22.4, 15.6),
        pescoco: [p(22.8, 14), p(26.8, 10.6)], cabeca: { c: p(28, 9.6), ang: 8 },
        rabo: raboFoice(p(7.4, 12), 0, 0.5),
        pernas: {
          tl: traseira(p(11, 14.4), p(13.4, 21.2), 1.2), tp: traseira(p(10.4, 14.6), p(12.4, 21.8), 1.2),
          fl: dianteira(p(23.4, 16.4), p(24.6, PE)), fp: dianteira(p(22.8, 16.6), p(23.6, PE)),
        },
      };
    default:
      return agachado(1.2);
  }
}

// ── sentado, deitado e de costas ──

function sentado(extra: Partial<Pose> & { pataErguida?: P } = {}): Pose {
  const pata = extra.pataErguida;
  const ombro = p(20.4, 12);
  return {
    corpo: { c: p(16.4, 15.2), rx: 3.8, ry: 6.4, ang: 26 },
    anca: p(13.4, 19.4),
    peito: p(20, 12.6),
    pescoco: [p(20.4, 10.6), p(22.4, 7)],
    cabeca: { c: p(23.4, 5.2), ang: 0 },
    rabo: [p(10.4, 22.6), p(7.6, 23.8), p(4.8, 24), p(2.6, 23)],
    pernas: {
      tl: [p(14.6, 19), p(18, 19.6), p(16.6, 23.4), p(18.4, PE)],
      tp: [p(13.8, 19.4), p(17.4, 20.2), p(15.8, 23.6), p(17.6, PE)],
      fl: dianteira(p(21, 12), p(21.6, PE)),
      fp: pata ? [ombro, joelho(ombro, pata, 4, 3.6, 1), pata] : dianteira(ombro, p(20.8, PE)),
    },
    ...extra,
  };
}

function deitado(extra: Partial<Pose> = {}): Pose {
  return {
    corpo: { c: p(15.6, 20.6), rx: 8.4, ry: 3.4, ang: 0 },
    anca: p(10.4, 20.8),
    peito: p(21.6, 20.6),
    pescoco: [p(22, 19), p(24.6, 14.6)],
    cabeca: { c: p(25.8, 13.2), ang: 0 },
    rabo: [p(7.6, 21.4), p(5.2, 23.2), p(2.8, 23.8), p(0.8, 23.6)],
    pernas: {
      tp: [p(11, 20.6), p(15, 22), p(11.6, 23.8), p(14, PE)],
      fl: [p(22.2, 21.6), p(26, 23.6), p(30.4, 23.9)],
      fp: [p(21.6, 22), p(25.2, 24), p(29.6, PE)],
    },
    ...extra,
  };
}

/** Deitado de lado (dormindo de lado, fingindo de morto...). */
function deLado(extra: Partial<Pose> = {}, patas = 0): Pose {
  return {
    corpo: { c: p(16, 21.4), rx: 8.6, ry: 3, ang: 0 },
    anca: p(10.4, 21),
    peito: p(21.4, 21.4),
    pescoco: [p(22, 21.4), p(25.4, 21.6)],
    cabeca: { c: p(27.4, 21.6), ang: 78 },
    rabo: [p(7.4, 21.6), p(4.8, 22.6), p(2.4, 23)],
    pernas: {
      tp: [p(11, 22), p(14.4 + patas, 23.2), p(16.6 + patas, 24.2)],
      tl: [p(11.4, 22.2), p(14.8 - patas, 23.6), p(17.4 - patas, 24.4)],
      fp: [p(21.6, 22.4), p(24.4 + patas, 23.6), p(27 + patas, 24)],
      fl: [p(21.2, 22.8), p(24.2 - patas, 24), p(26.6 - patas, PE)],
    },
    olhos: 'fechado',
    ...extra,
  };
}

/** De barriga para cima, patas para o ar (`mexe` balança as patinhas). */
function deCostas(mexe: number, extra: Partial<Pose> = {}): Pose {
  return {
    corpo: { c: p(16.2, 21), rx: 8.4, ry: 3.2, ang: 0 },
    anca: p(10.8, 21.2),
    peito: p(21.6, 21),
    pescoco: [p(22.2, 21.6), p(25.6, 22.4)],
    cabeca: { c: p(27.8, 21.6), ang: 0 },
    rabo: [p(7.6, 21.4), p(5, 22.8), p(2.6, 23.6)],
    pernas: {
      tl: [p(11.6, 19), p(10.2 + mexe, 15), p(12.4 + mexe, 12.4), p(13.4 + mexe, 11.4)],
      tp: [p(11, 19.2), p(8.8 - mexe, 15.4), p(10.8 - mexe, 12.8), p(11.8 - mexe, 11.8)],
      fl: [p(21.4, 18.8), p(23 - mexe, 15), p(22.6 - mexe, 12.4), p(21.4 - mexe, 11.6)],
      fp: [p(20.8, 19), p(22 + mexe, 15.2), p(21.4 + mexe, 12.8), p(20.2 + mexe, 12)],
    },
    deCostas: true,
    ...extra,
  };
}

/** Monta a pose de uma ação num instante `t` (0–1 = um ciclo completo). */
export function pose(acao: AcaoMini, t: number): Pose {
  t = frac(t);
  const k = (n: number) => Math.floor(t * n);
  switch (acao) {
    case 'andar': return marcha(t, false);
    case 'trotar': return marcha(t, true);
    case 'galopar': return galope(t);
    case 'carregar-bola': return { ...marcha(t, true), bola: true, boca: 1 };
    case 'farejar': return marcha(t / 1, false, {}, 0.4);
    case 'pular': return pulo(t);
    case 'parado': return emPe({ olhos: t > 0.85 ? 'fechado' : 'aberto', rabo: raboFoice(p(7.4, 10.6), 0.3 * onda(t)) });
    case 'ofegar': {
      const r = k(4) % 2;
      return emPe({ boca: 2, lingua: 2.2 + r * 0.5, corpo: { c: p(16.4, 12.8 - r * 0.25), rx: 8, ry: 3.3 + r * 0.25, ang: 0 }, rabo: raboFoice(p(7.4, 10.6), r ? 0.5 : -0.5) });
    }
    case 'abanar-rabo': {
      const a = [1, 0, -1, 0][k(4)];
      return emPe({ rabo: rabo(p(7.4, 10.6), 232 - 30 * a, 14 - 12 * a, 4, 2.3), anca: p(10.8 - 0.3 * a, 12.6), boca: 2, lingua: 1.4 });
    }
    case 'sentar': return sentado({ olhos: t > 0.85 ? 'fechado' : 'aberto', boca: 0 });
    case 'deitar': return deitado({ olhos: t > 0.85 ? 'fechado' : 'aberto' });
    case 'dormir': {
      // deitado com a cabeça apoiada nas patas, respirando devagar
      const r = 0.3 * onda(t);
      return deitado({
        corpo: { c: p(15.6, 20.6 - r), rx: 8.4, ry: 3.4 + r, ang: 0 },
        pescoco: [p(22, 19.6), p(25, 20.2)], cabeca: { c: p(26.6, 20.6), ang: 6 }, olhos: 'fechado',
      });
    }
    case 'rolar': {
      // deitado → de lado → barriga para cima → do outro lado → deitado
      const f = k(8);
      if (f < 2) return deitado();
      if (f === 2) return deLado({ olhos: 'aberto' }, 1);
      if (f === 3 || f === 4) return deCostas(f === 3 ? 1 : -1, { boca: 2, lingua: 1.2, olhos: 'aberto' });
      if (f === 5) return { ...deLado({ olhos: 'aberto' }, -1), giro: 0, pernas: {} };
      return deitado({ olhos: 'aberto' });
    }
    case 'fingir-de-morto': {
      const f = k(8);
      if (f === 0) return emPe();
      if (f === 1) return { ...emPe(), giro: 40, sobe: -2 };
      if (f === 2) return deLado({ olhos: 'morto', boca: 2, lingua: 1.8 });
      // morto, de patas para o ar; no fim espia com um olho
      return deCostas(0, { olhos: f === 6 ? 'aberto' : 'morto', boca: 2, lingua: 2 });
    }
    case 'dar-pata': {
      const y = [14.2, 13.4, 14.2, 15][k(4)];
      return sentado({ pataErguida: p(26, y), boca: 2, lingua: 1.2 });
    }
    case 'pedir': {
      // sentado nas patas de trás, com as dianteiras dobradas na frente do peito
      const s = 0.6 * [0, 1, 0, -1][k(4)];
      return {
        corpo: { c: p(15.6, 15.4 - s), rx: 3.4, ry: 6.6, ang: 8 },
        anca: p(13.4, 19.6), peito: p(17.4, 11.4 - s),
        pescoco: [p(17.6, 9.4 - s), p(18.6, 5 - s)], cabeca: { c: p(19.6, 3.6 - s), ang: -6 },
        rabo: [p(10.4, 22.6), p(7.6, 23.8), p(4.8, 24), p(2.6, 23)],
        pernas: {
          tl: [p(14.6, 19), p(18, 19.6), p(16.6, 23.4), p(18.4, PE)],
          tp: [p(13.8, 19.4), p(17.4, 20.2), p(15.8, 23.6), p(17.6, PE)],
          fl: [p(18, 11.6 - s), p(21, 12.6 - s), p(21.6, 14.6 - s)],
          fp: [p(17.4, 12 - s), p(20.4, 13.2 - s), p(20.8, 15.2 - s)],
        },
        boca: 2, lingua: 1.4,
      };
    }
    case 'latir': {
      const f = k(4);
      const aberta = f === 1 || f === 2;
      return emPe({
        corpo: { c: p(16.4, 12.8 + (aberta ? -0.3 : 0)), rx: 8, ry: 3.3, ang: -2 },
        pescoco: [p(22.6, 12.4), p(26.8, 8.4)],
        cabeca: { c: p(28.2, 7.2 - (f === 1 ? 0.6 : 0)), ang: aberta ? -12 : 0 },
        boca: aberta ? 2 : 0,
        rabo: raboFoice(p(7.4, 10.6), 0, 1.1),
        pernas: {
          tl: traseira(p(11.2, 13.6), p(12.6, PE)), tp: traseira(QUADRIL, p(10.2, PE)),
          fl: dianteira(p(23.2, 14.2), p(25.4, PE)), fp: dianteira(OMBRO, p(24.4, PE)),
        },
      });
    }
    case 'rosnar': {
      const tremor = k(4) % 2 ? 0.25 : -0.25;
      return {
        corpo: { c: p(16.6, 13.6), rx: 8, ry: 3.4, ang: 6 },
        anca: p(10.8, 12.4), peito: p(22.4, 15.2),
        pescoco: [p(22.8, 14), p(27, 12.6)], cabeca: { c: p(28.4 + tremor, 12.4), ang: 10 },
        rabo: rabo(p(7.4, 10.6), 250, 4, 4, 2.4),
        pernas: {
          tl: traseira(p(11.2, 13.6), p(12.2, PE), 0.5), tp: traseira(QUADRIL, p(9.4, PE), 0.5),
          fl: dianteira(p(23.2, 15.6), p(26, PE)), fp: dianteira(p(22.6, 15.8), p(24.8, PE)),
        },
        boca: 3, arrepiado: true,
      };
    }
    case 'uivar': {
      const aberta = t > 0.25;
      return sentado({
        pescoco: [p(20.4, 10.4), p(22, 5)],
        cabeca: { c: p(22.4, 3.4), ang: -44 }, olhos: 'fechado', boca: aberta ? 2 : 0,
      });
    }
    case 'cavar': {
      const f = k(4);
      const terra = f % 2 === 0
        ? [{ c: p(4, 17), mat: Mat.Terra }, { c: p(6.5, 14.5), mat: Mat.Terra }, { c: p(2.4, 20.6), mat: Mat.Terra }]
        : [{ c: p(3, 15.6), mat: Mat.Terra }, { c: p(5.4, 19.2), mat: Mat.Terra }, { c: p(1.6, 12.6), mat: Mat.Terra }];
      return {
        corpo: { c: p(17, 15.4), rx: 8, ry: 3.2, ang: 18 },
        anca: p(10.6, 12.2), peito: p(22.6, 18.2),
        pescoco: [p(23, 17), p(27, 18.4)], cabeca: { c: p(28.8, 19.4), ang: 34 },
        rabo: raboFoice(p(7.2, 10.2), f % 2 ? 0.8 : -0.8),
        pernas: {
          tl: traseira(p(11.2, 13), p(12.4, PE), 0.4), tp: traseira(p(10.6, 13.2), p(10, PE), 0.4),
          fl: dianteira(p(23.4, 18.6), f < 2 ? p(26.4, PE) : p(24.6, 21.6), 1),
          fp: dianteira(p(22.8, 18.8), f < 2 ? p(23.8, 22) : p(26, PE), 1),
        },
        particulas: terra,
      };
    }
    case 'cocar': {
      const y = k(4) % 2 ? 7.2 : 8.6;
      return sentado({
        cabeca: { c: p(23, 5.2), ang: 18 }, olhos: 'fechado', boca: 1, lingua: 0.8,
        pernas: {
          tp: [p(13.8, 18.8), p(18.6, 16.2), p(19.4, 11.6), p(21.4, y)],
          fl: dianteira(p(21, 12), p(21.6, PE)),
          fp: dianteira(p(20.4, 12), p(20.8, PE)),
        },
      });
    }
    case 'brincar': {
      // "reverência" de brincadeira: frente no chão, bumbum para cima, rabo abanando
      const f = k(6);
      const pula = f === 2 || f === 3 ? 1 : 0;
      return {
        corpo: { c: p(16.6, 15.4 - pula), rx: 8.2, ry: 3.2, ang: 22 },
        anca: p(10.6, 11.6 - pula), peito: p(22.6, 18.6 - pula),
        pescoco: [p(23, 17.6 - pula), p(26.6, 15.8 - pula)], cabeca: { c: p(28, 15 - pula), ang: 0 },
        rabo: rabo(p(7.6, 9.6 - pula), 240 + 26 * (f % 2 ? 1 : -1), 10, 4, 2.3),
        pernas: {
          tl: traseira(p(11.2, 12.6 - pula), p(12, PE), 0.3), tp: traseira(p(10.6, 12.8 - pula), p(9.6, PE), 0.3),
          fl: [p(23.2, 20 - pula), p(27.4, 23.6), p(31.2, PE)], fp: [p(22.6, 20.2 - pula), p(26.6, 24), p(30.2, PE)],
        },
        boca: 2, lingua: 1.4,
      };
    }
    case 'sacudir': {
      const f = k(6);
      const lado = f % 2 ? 1 : -1;
      const gotas = [
        { c: p(4 + lado, 8 + f), mat: Mat.Agua }, { c: p(31 - lado, 3 + (f % 3)), mat: Mat.Agua },
        { c: p(16 + 2 * lado, 6 - (f % 2)), mat: Mat.Agua }, { c: p(9 - lado, 4 + (f % 3)), mat: Mat.Agua },
      ];
      return emPe({
        corpo: { c: p(16.4 + 0.4 * lado, 12.8), rx: 8, ry: 3.5, ang: 3 * lado },
        anca: p(10.8 - 0.4 * lado, 12.4), pescoco: [p(22.6, 12.4), p(26.4 + 0.6 * lado, 8)],
        cabeca: { c: p(27.6 + 0.6 * lado, 6.8), ang: 14 * lado }, olhos: 'fechado',
        rabo: raboFoice(p(7.4, 10.6), lado), particulas: gotas,
      });
    }
    case 'espreguicar': {
      const f = k(4);
      if (f < 2) return pose('brincar', 0);
      // depois estica as patas de trás
      return emPe({
        corpo: { c: p(17, 12.8), rx: 8, ry: 3.2, ang: -4 },
        anca: p(11.4, 13.6), olhos: 'fechado', boca: f === 3 ? 2 : 0,
        pescoco: [p(22.8, 12), p(27.4, 7.4)], cabeca: { c: p(28.8, 6), ang: -14 },
        pernas: {
          tl: traseira(p(12, 14), p(6.6, PE), -0.6), tp: traseira(p(11.4, 14.2), p(5.4, PE), -0.6),
          fl: dianteira(p(23.2, 14.2), p(23.9, PE)), fp: dianteira(OMBRO, p(22.2, PE)),
        },
      });
    }
    case 'inclinar-cabeca': {
      const ang = [0, -18, -18, 0, 16, 16][k(6)];
      return sentado({ cabeca: { c: p(23.4, 4.4), ang }, boca: 0 });
    }
    case 'lamber': {
      const f = k(6);
      return sentado({ boca: f % 2 ? 2 : 1, lingua: f % 2 ? 1.6 : 0.6, olhos: f > 3 ? 'fechado' : 'aberto' });
    }
  }
}

// ───────────────────────── rasterização ─────────────────────────

/** Cabeça: crânio, focinho, orelhas, olho, nariz, boca e língua (relativos ao centro, girados). */
function formasCabeca(ps: Pose, orelhas: Orelhas, acessorio: Acessorio): { atras: Forma[]; frente: Forma[] } {
  const { c, ang } = ps.cabeca;
  const r = (ang * Math.PI) / 180;
  const inv = ps.deCostas ? -1 : 1; // de barriga para cima, a cabeça fica de ponta-cabeça
  const g = (x: number, y0: number) => {
    const y = y0 * inv;
    return p(c.x + x * Math.cos(r) - y * Math.sin(r), c.y + x * Math.sin(r) + y * Math.cos(r));
  };
  const olhos = ps.olhos ?? 'aberto';
  const boca = ps.boca ?? 0;
  const atras: Forma[] = [];
  const f: Forma[] = [];
  // orelha do lado de lá aparece só um pouquinho atrás da cabeça
  if (orelhas !== 'caidas') atras.push({ t: 'tri', a: g(0.2, -1.6), b: g(1.4, -4.6), c: g(2.4, -1.4), mat: Mat.Pelo, parte: 'orelha', longe: true });
  f.push({ t: 'elipse', c: g(0, 0), rx: 3.2, ry: 2.8, ang, mat: Mat.Pelo, parte: 'cabeca' });
  // focinho comprido, com a mandíbula embaixo
  const queixo = boca >= 2 ? 1.2 : boca === 1 ? 0.5 : 0;
  f.push({ t: 'elipse', c: g(3.3, 0.9), rx: 2.5, ry: 1.45, ang, mat: Mat.Pelo, parte: 'focinho' });
  f.push({ t: 'elipse', c: g(2.8 + queixo * 0.2, 1.9 + queixo), rx: 2.1, ry: 0.8, ang: ang + inv * queixo * 12, mat: Mat.Pelo, parte: 'focinho' });
  if (boca >= 2) f.push({ t: 'elipse', c: g(3.4, 1.6 + queixo / 2), rx: 1.6, ry: 0.4 + queixo / 2.4, ang, mat: Mat.Boca, parte: 'detalhe' });
  if (boca === 3) {
    f.push({ t: 'linha', pts: [g(2.6, 1.6), g(5.2, 1.4)], r: 0.45, mat: Mat.Dente, parte: 'detalhe' });
    f.push({ t: 'linha', pts: [g(2, -0.2), g(3.4, -0.6)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' }); // focinho franzido
  }
  if (ps.lingua) {
    const L = ps.lingua;
    f.push({ t: 'linha', pts: [g(2.8, 1.9), g(3.2 + L * 0.2, 2.2 + L)], r: [0.6, 0.55], mat: Mat.Lingua, parte: 'detalhe' });
  }
  if (ps.bola) f.push({ t: 'elipse', c: g(5.2, 1.6), rx: 1.6, ry: 1.6, ang: 0, mat: Mat.Bola, parte: 'detalhe' });
  // nariz na ponta do focinho
  f.push({ t: 'elipse', c: g(5.6, 0.1), rx: 0.75, ry: 0.7, ang: 0, mat: Mat.Nariz, parte: 'detalhe' });
  // olho
  if (olhos === 'aberto') f.push({ t: 'elipse', c: g(1.4, -0.7), rx: 0.6, ry: 0.75, ang: 0, mat: Mat.Olho, parte: 'detalhe' });
  else if (olhos === 'fechado') f.push({ t: 'linha', pts: [g(0.6, -0.4), g(1.8, -0.4)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' });
  else {
    // olhinho em "X" de desenho animado
    f.push({ t: 'linha', pts: [g(0.6, -1.2), g(1.8, 0.1)], r: 0.28, mat: Mat.Contorno, parte: 'detalhe' });
    f.push({ t: 'linha', pts: [g(0.6, 0.1), g(1.8, -1.2)], r: 0.28, mat: Mat.Contorno, parte: 'detalhe' });
  }
  // orelha do lado de cá
  if (orelhas === 'em-pe') f.push({ t: 'tri', a: g(-2, -1.2), b: g(-1.2, -5.2), c: g(0.4, -1.8), mat: Mat.Pelo, parte: 'orelha' });
  else if (orelhas === 'dobradas') {
    f.push({ t: 'tri', a: g(-2.2, -1.2), b: g(-1.4, -4.2), c: g(0.4, -1.8), mat: Mat.Pelo, parte: 'orelha' });
    f.push({ t: 'tri', a: g(-1.6, -4.3), b: g(0.2, -3.6), c: g(-0.6, -2.8), mat: Mat.Pelo, parte: 'orelha' }); // pontinha dobrada para a frente
  } else {
    f.push({ t: 'elipse', c: g(-1.4, 0.9), rx: 1.15, ry: 2.5, ang: ang + 14 * inv, mat: Mat.Pelo, parte: 'orelha' });
  }
  if (acessorio === 'lenco') {
    f.push({ t: 'tri', a: g(-2.4, 2), b: g(0.8, 2.6), c: g(-1.6, 5.4), mat: Mat.Coleira, parte: 'detalhe' });
  }
  return { atras, frente: f };
}

function formasPose(ps: Pose, orelhas: Orelhas, acessorio: Acessorio): Forma[] {
  const f: Forma[] = [];
  const perna = (pts: Perna | undefined, longe: boolean, traseiraGrossa: boolean) => {
    if (!pts) return;
    f.push({ t: 'linha', pts, r: traseiraGrossa ? [1.7, 1.05, 0.8, 0.75] : [1.2, 0.9, 0.8, 0.8], mat: Mat.Pelo, parte: 'perna', longe });
    const fim = pts[pts.length - 1];
    f.push({ t: 'elipse', c: p(fim.x + 0.5, fim.y), rx: 1.15, ry: 0.7, ang: 0, mat: Mat.Pelo, parte: 'pata', longe });
  };
  const cab = formasCabeca(ps, orelhas, acessorio);
  perna(ps.pernas.tl, true, true);
  perna(ps.pernas.fl, true, false);
  f.push(...cab.atras);
  f.push({ t: 'linha', pts: ps.rabo, r: [1.15, 0.95, 0.8, 0.7, 0.6], mat: Mat.Pelo, parte: 'rabo' });
  const cp = ps.corpo;
  if (ps.arrepiado) {
    // pelos do lombo em pé: dentinhos de serra nas costas
    for (let i = -2; i <= 2; i++) {
      const x = cp.c.x + i * 2.2, y = cp.c.y - cp.ry - 0.1 + Math.abs(i) * 0.2;
      f.push({ t: 'tri', a: p(x - 1, y + 1), b: p(x + 0.3, y - 1.4), c: p(x + 1, y + 1), mat: Mat.Pelo, parte: 'corpo' });
    }
  }
  f.push({ t: 'elipse', c: ps.anca, rx: 3.3, ry: 3.3, ang: 0, mat: Mat.Pelo, parte: 'anca' });
  f.push({ t: 'elipse', ...cp, mat: Mat.Pelo, parte: 'corpo' });
  f.push({ t: 'elipse', c: ps.peito, rx: 2.8, ry: 3.4, ang: cp.ang, mat: Mat.Pelo, parte: 'peito' });
  // barriga (clara no "peito branco")
  const rb = (cp.ang * Math.PI) / 180;
  f.push({
    t: 'elipse', c: p(cp.c.x + 2 * Math.cos(rb) - cp.ry * 0.6 * Math.sin(rb), cp.c.y + 2 * Math.sin(rb) + cp.ry * 0.6 * Math.cos(rb)),
    rx: cp.rx * 0.5, ry: cp.ry * 0.42, ang: cp.ang, mat: Mat.Pelo, parte: 'barriga',
  });
  if (ps.pescoco) f.push({ t: 'linha', pts: ps.pescoco, r: [2.4, 1.9], mat: Mat.Pelo, parte: 'pescoco' });
  perna(ps.pernas.tp, false, true);
  perna(ps.pernas.fp, false, false);
  // acessórios no pescoço / no corpo
  if (ps.pescoco && (acessorio === 'coleira' || acessorio === 'lenco' || acessorio === 'arreio-guia')) {
    const [a, b] = ps.pescoco;
    const m = p(a.x + (b.x - a.x) * 0.72, a.y + (b.y - a.y) * 0.72);
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l;
    f.push({ t: 'linha', pts: [p(m.x + nx * 2.1, m.y + ny * 2.1), p(m.x - nx * 2.1, m.y - ny * 2.1)], r: 0.55, mat: acessorio === 'arreio-guia' ? Mat.Arreio : Mat.Coleira, parte: 'detalhe' });
  }
  if (acessorio === 'arreio-guia') {
    // cinta atrás das patas da frente + alça rígida para a mão do dono
    const x = cp.c.x + cp.rx * 0.4;
    const top = p(x, cp.c.y - cp.ry - 0.2), bot = p(x - 0.4, cp.c.y + cp.ry + 0.2);
    const giraTopo = (q: P) => p(cp.c.x + (q.x - cp.c.x) * Math.cos(rb) - (q.y - cp.c.y) * Math.sin(rb), cp.c.y + (q.x - cp.c.x) * Math.sin(rb) + (q.y - cp.c.y) * Math.cos(rb));
    f.push({ t: 'linha', pts: [giraTopo(top), giraTopo(bot)], r: 0.6, mat: Mat.Arreio, parte: 'detalhe' });
    const t0 = giraTopo(top);
    f.push({ t: 'linha', pts: [t0, p(t0.x - 3, t0.y - 4.6), p(t0.x - 5.4, t0.y - 4.6)], r: 0.45, mat: Mat.Arreio, parte: 'detalhe' });
  }
  f.push(...cab.frente);
  for (const q of ps.particulas ?? []) f.push({ t: 'elipse', c: q.c, rx: 0.7, ry: 0.7, ang: 0, mat: q.mat, parte: 'detalhe' });
  return f;
}

/** Aplica giro/subida em todas as formas. */
function transformar(f: Forma[], giro: number, sobe: number): Forma[] {
  if (!giro && !sobe) return f;
  const r = (giro * Math.PI) / 180, c = p(LARGURA / 2, CHAO);
  const g = (q: P) => p(c.x + (q.x - c.x) * Math.cos(r) - (q.y - c.y) * Math.sin(r), c.y + (q.x - c.x) * Math.sin(r) + (q.y - c.y) * Math.cos(r) - sobe);
  return f.map((x) =>
    x.t === 'elipse' ? { ...x, c: g(x.c), ang: x.ang + giro }
      : x.t === 'linha' ? { ...x, pts: x.pts.map(g) }
        : { ...x, a: g(x.a), b: g(x.b), c: g(x.c) },
  );
}

/** Decide se um pixel de pelo vira mancha, claro ou continua pelo, conforme o padrão. */
function pintarPelo(f: Forma, q: P, padrao: Padrao, ps: Pose): Mat {
  const parte = f.parte;
  const lc = f.t === 'elipse' ? local(f, q) : { u: 0, v: 0 };
  switch (padrao) {
    case 'peito-branco':
      if (parte === 'peito' || parte === 'barriga' || parte === 'pata') return Mat.Claro;
      if (parte === 'focinho' && lc.v > -0.1 && !ps.deCostas) return Mat.Claro;
      if (parte === 'pescoco' && f.t === 'linha') {
        // frente do pescoço clara
        const [a, b] = f.pts;
        const lado = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);
        if (lado > 0.6) return Mat.Claro;
      }
      return Mat.Pelo;
    case 'mascara':
      if (parte === 'focinho' || parte === 'orelha') return Mat.Mancha;
      return Mat.Pelo;
    case 'malhado':
      if (parte === 'orelha') return Mat.Mancha;
      if (parte === 'cabeca' && lc.u < 0.1 && lc.v < 0.4) return Mat.Mancha;
      if (parte === 'corpo' && ((lc.u + 0.35) ** 2 * 4 + (lc.v + 0.35) ** 2 * 1.6 < 0.5 || (lc.u - 0.45) ** 2 * 5 + (lc.v + 0.5) ** 2 * 2 < 0.4)) return Mat.Mancha;
      if (parte === 'anca' && lc.v < 0) return Mat.Mancha;
      if (parte === 'rabo') return Mat.Mancha;
      return Mat.Pelo;
    case 'capa-preta':
      if (parte === 'corpo' || parte === 'anca') return lc.v < 0.3 ? Mat.Mancha : Mat.Pelo;
      if (parte === 'cabeca') return lc.v < 0.15 && lc.u < 0.75 ? Mat.Mancha : Mat.Pelo;
      if (parte === 'orelha' || parte === 'rabo') return Mat.Mancha;
      if (parte === 'pescoco' && f.t === 'linha') {
        const [a, b] = f.pts;
        const lado = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);
        return lado < 0.8 ? Mat.Mancha : Mat.Pelo;
      }
      return Mat.Pelo;
    default:
      return Mat.Pelo;
  }
}

const LONGE: Partial<Record<Mat, Mat>> = { [Mat.Pelo]: Mat.Longe, [Mat.Mancha]: Mat.LongeMancha, [Mat.Claro]: Mat.LongeClaro };

/**
 * Desenha um quadro: devolve um array LARGURA × ALTURA com o material de
 * cada pixel (veja `Mat`).
 */
export function rasterizar(ps: Pose, padrao: Padrao, orelhas: Orelhas = 'dobradas', acessorio: Acessorio = 'nenhum'): Uint8Array {
  const formas = transformar(formasPose(ps, orelhas, acessorio), ps.giro ?? 0, ps.sobe ?? 0);
  const g = new Uint8Array(LARGURA * ALTURA);
  for (let y = 0; y < ALTURA; y++) {
    for (let x = 0; x < LARGURA; x++) {
      const q = p(x + 0.5, y + 0.5);
      for (const f of formas) {
        if (!dentro(f, q)) continue;
        let m = f.mat === Mat.Pelo ? pintarPelo(f, q, padrao, ps) : f.mat;
        if (f.longe) m = LONGE[m] ?? m;
        g[y * LARGURA + x] = m; // formas seguintes ficam por cima
      }
    }
  }
  // Contorno de 1 pixel em volta de tudo
  const out = g.slice();
  for (let y = 0; y < ALTURA; y++) {
    for (let x = 0; x < LARGURA; x++) {
      if (g[y * LARGURA + x]) continue;
      const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => {
        const nx = x + dx, ny = y + dy;
        const v = nx >= 0 && ny >= 0 && nx < LARGURA && ny < ALTURA ? g[ny * LARGURA + nx] : 0;
        return v && v !== Mat.Contorno && v !== Mat.Terra && v !== Mat.Agua;
      });
      if (viz) out[y * LARGURA + x] = Mat.Contorno;
    }
  }
  return out;
}

const cache = new Map<string, Uint8Array[]>();

/** Todos os quadros de uma ação (guardados em cache). */
export function quadros(acao: AcaoMini, padrao: Padrao, orelhas: Orelhas = 'dobradas', acessorio: Acessorio = 'nenhum'): Uint8Array[] {
  const chave = [acao, padrao, orelhas, acessorio].join('|');
  let q = cache.get(chave);
  if (!q) {
    const n = QUADROS[acao];
    q = Array.from({ length: n }, (_, i) => rasterizar(pose(acao, i / n), padrao, orelhas, acessorio));
    cache.set(chave, q);
  }
  return q;
}
