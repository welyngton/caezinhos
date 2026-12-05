import { Component, computed, input } from '@angular/core';
import { NomePelagem, montarPelagem } from './cores';
import { Orelhas } from './pixel-cao';

const L = 26;
const A = 24;

type Forma = { t: 'e'; x: number; y: number; rx: number; ry: number; c: string } | { t: 'tri'; p: number[]; c: string };

/**
 * 🐶 Carinha de cão DE FRENTE em pixel art (26 × 24), com olhos que podem
 * olhar para qualquer lado (`olharX`, `olharY` de -1 a 1), língua para fora,
 * orelhas configuráveis e piscadinha.
 */
@Component({
  selector: 'app-cao-frente',
  template: `
    <svg [attr.viewBox]="'0 0 ' + L + ' ' + A" [attr.width]="tamanho()" [attr.height]="tamanho() * A / L" shape-rendering="crispEdges" role="img" aria-label="Carinha de cachorro">
      @for (c of camadas(); track c.cor) {
        <path [attr.d]="c.d" [attr.fill]="c.cor" />
      }
    </svg>
  `,
  styles: `:host { display: inline-block; line-height: 0; } svg { display: block; image-rendering: pixelated; }`,
})
export class CaoFrente {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Formato das orelhas: `dobradas`, `em-pe` ou `caidas`. */
  readonly orelhas = input<Orelhas>('dobradas');
  /** Largura em pixels. */
  readonly tamanho = input(96);
  /** Para onde as pupilas olham na horizontal (-1 esquerda, 1 direita). */
  readonly olharX = input(0);
  /** Para onde as pupilas olham na vertical (-1 cima, 1 baixo). */
  readonly olharY = input(0);
  /** Olhos fechados (piscando ou dormindo). */
  readonly fechado = input(false);
  /** Língua para fora. */
  readonly lingua = input(true);

  protected readonly L = L;
  protected readonly A = A;

  protected readonly camadas = computed(() => {
    const p = montarPelagem(this.pelagem(), this.cor());
    const claro = p.padrao === 'peito-branco' || p.padrao === 'liso' ? p.detalhe : p.padrao === 'capa-preta' ? p.cor : p.cor;
    const pelo = p.padrao === 'capa-preta' ? p.detalhe : p.cor;
    const orelha = p.padrao === 'mascara' || p.padrao === 'malhado' || p.padrao === 'capa-preta' ? p.detalhe : p.cor;
    const focinho = p.padrao === 'mascara' ? p.detalhe : claro;
    const f: Forma[] = [];
    const o = this.orelhas();
    if (o === 'em-pe') {
      f.push({ t: 'tri', p: [4, 9, 6, 0.5, 11, 6], c: orelha }, { t: 'tri', p: [22, 9, 20, 0.5, 15, 6], c: orelha });
    } else if (o === 'dobradas') {
      f.push({ t: 'tri', p: [4, 9, 5.5, 2, 11, 6], c: orelha }, { t: 'tri', p: [22, 9, 20.5, 2, 15, 6], c: orelha });
      f.push({ t: 'tri', p: [5, 2.4, 9, 3.6, 6.4, 6], c: orelha }, { t: 'tri', p: [21, 2.4, 17, 3.6, 19.6, 6], c: orelha });
    }
    f.push({ t: 'e', x: 13, y: 11, rx: 8.4, ry: 7.6, c: pelo });
    if (o === 'caidas') {
      f.push({ t: 'e', x: 4.6, y: 11, rx: 2.4, ry: 5.4, c: orelha }, { t: 'e', x: 21.4, y: 11, rx: 2.4, ry: 5.4, c: orelha });
    }
    if (p.padrao === 'malhado') f.push({ t: 'e', x: 9, y: 9, rx: 3.4, ry: 3.2, c: p.detalhe });
    if (p.padrao === 'capa-preta') f.push({ t: 'e', x: 13, y: 15.4, rx: 6, ry: 4.6, c: p.cor });
    f.push({ t: 'e', x: 13, y: 16, rx: 5.2, ry: 4, c: focinho });
    // olhos
    const ox = Math.max(-1, Math.min(1, this.olharX())) * 0.9;
    const oy = Math.max(-1, Math.min(1, this.olharY())) * 0.7;
    if (this.fechado()) {
      f.push({ t: 'e', x: 9, y: 10.2, rx: 1.6, ry: 0.4, c: p.contorno }, { t: 'e', x: 17, y: 10.2, rx: 1.6, ry: 0.4, c: p.contorno });
    } else {
      f.push({ t: 'e', x: 9, y: 10, rx: 1.9, ry: 2, c: '#ffffff' }, { t: 'e', x: 17, y: 10, rx: 1.9, ry: 2, c: '#ffffff' });
      f.push({ t: 'e', x: 9 + ox, y: 10 + oy, rx: 1.1, ry: 1.3, c: p.olhos }, { t: 'e', x: 17 + ox, y: 10 + oy, rx: 1.1, ry: 1.3, c: p.olhos });
    }
    // nariz e boca
    f.push({ t: 'e', x: 13, y: 14, rx: 2.2, ry: 1.4, c: p.nariz });
    f.push({ t: 'e', x: 11.4, y: 17.6, rx: 1.6, ry: 0.4, c: p.contorno }, { t: 'e', x: 14.6, y: 17.6, rx: 1.6, ry: 0.4, c: p.contorno });
    f.push({ t: 'e', x: 13, y: 16.4, rx: 0.4, ry: 1.2, c: p.contorno });
    if (this.lingua()) f.push({ t: 'e', x: 13, y: 19.6, rx: 1.6, ry: 2, c: '#ec7a8c' });

    const g: string[] = new Array(L * A).fill('');
    const dentro = (s: Forma, x: number, y: number) => {
      if (s.t === 'e') return ((x - s.x) / s.rx) ** 2 + ((y - s.y) / s.ry) ** 2 <= 1;
      const [ax, ay, bx, by, cx, cy] = s.p;
      const lado = (px: number, py: number, qx: number, qy: number) => (x - qx) * (py - qy) - (px - qx) * (y - qy);
      const d1 = lado(ax, ay, bx, by), d2 = lado(bx, by, cx, cy), d3 = lado(cx, cy, ax, ay);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    };
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) for (const s of f) if (dentro(s, x + 0.5, y + 0.5)) g[y * L + x] = s.c;
    // contorno
    const out = g.slice();
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) {
      if (g[y * L + x]) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[(y + dy) * L + x + dx] && x + dx >= 0 && x + dx < L && y + dy >= 0 && y + dy < A)) out[y * L + x] = p.contorno;
    }
    const caminhos = new Map<string, string>();
    for (let y = 0; y < A; y++) {
      let x = 0;
      while (x < L) {
        const c = out[y * L + x];
        if (!c) { x++; continue; }
        let fim = x + 1;
        while (fim < L && out[y * L + fim] === c) fim++;
        caminhos.set(c, (caminhos.get(c) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);
        x = fim;
      }
    }
    return [...caminhos].map(([cor, d]) => ({ cor, d }));
  });
}
