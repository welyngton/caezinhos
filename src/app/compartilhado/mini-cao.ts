import { Component, computed, input, signal } from '@angular/core';
import { NomePelagem, ajustarCor, ehCorEscura, montarPelagem } from './cores';
import { criarLoop } from './animacao';
import { ACOES, ALTURA, AcaoMini, Acessorio, FPS, LARGURA, Mat, Orelhas, quadros } from './pixel-cao';

export { ACOES };
export type { AcaoMini, Acessorio, Orelhas };

/**
 * 👾 MINI CÃOZINHO em pixel art (36 × 26 pixels), como um sprite de videogame.
 *
 * Ele sabe fazer várias ações (`acao`): andar, trotar, galopar, pular, sentar,
 * deitar, rolar, fingir de morto, dar a pata, latir, rosnar, farejar, cavar...
 * Os quadros são gerados por `pixel-cao.ts` e pintados aqui com as cores da pelagem.
 *
 * Cada cor vira um único `<path>` (um retângulo por sequência de pixels),
 * então mesmo dezenas de cães na tela continuam leves.
 */
@Component({
  selector: 'app-mini-cao',
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + L + ' ' + A"
      [attr.width]="tamanho()"
      [attr.height]="tamanho() * A / L"
      [class.espelhado]="espelhar()"
      shape-rendering="crispEdges"
      role="img"
      [attr.aria-label]="'Cãozinho: ' + acao()"
    >
      @for (c of camadas(); track c.cor) {
        <path [attr.d]="c.d" [attr.fill]="c.cor" />
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { display: block; overflow: visible; image-rendering: pixelated; }
    .espelhado { transform: scaleX(-1); }
  `,
})
export class MiniCao {
  /** O que o cãozinho está fazendo (veja a lista `ACOES`). */
  readonly acao = input<AcaoMini>('andar');
  /** Pelagem: `caramelo`, `mascarado`, `preto`, `branco`, `malhado`, `capa-preta`, `chocolate` ou `cinza`. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Cor personalizada do peito / manchas / capa. */
  readonly corDetalhe = input('');
  /** Cor personalizada dos olhos. */
  readonly corOlhos = input('');
  /** Formato das orelhas: `dobradas` (vira-lata), `em-pe` ou `caidas`. */
  readonly orelhas = input<Orelhas>('dobradas');
  /** Acessório: `nenhum`, `coleira`, `lenco` ou `arreio-guia` (cão-guia). */
  readonly acessorio = input<Acessorio>('nenhum');
  /** Cor da coleira / lenço. */
  readonly corColeira = input('#e63946');
  /** Largura do sprite em pixels da tela (cada pixel do cão fica com tamanho/36). */
  readonly tamanho = input(72);
  /** Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela. */
  readonly velocidade = input(1);
  /** Se `true`, olha para a esquerda. */
  readonly espelhar = input(false);
  /** Mostra sempre este quadro (número), em vez de animar. -1 = anima. */
  readonly quadro = input(-1);

  protected readonly L = LARGURA;
  protected readonly A = ALTURA;

  private readonly tempo = signal(Math.random() * 10);

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));

  /** Lista de quadros já rasterizados (cache por ação + padrão + orelhas + acessório). */
  private readonly lista = computed(() => quadros(this.acao(), this.p().padrao, this.orelhas(), this.acessorio()));

  /** Índice do quadro atual. */
  protected readonly indice = computed(() => {
    const n = this.lista().length;
    const fixo = this.quadro();
    if (fixo >= 0) return Math.min(fixo, n - 1);
    const i = Math.floor(this.tempo() * FPS[this.acao()]) % n;
    return i < 0 ? i + n : i; // velocidade negativa = animação ao contrário
  });

  /** Paleta: material → cor. */
  private readonly paleta = computed(() => {
    const p = this.p();
    // patas do lado de lá: mais claras num cão escuro, mais escuras num cão claro
    const longe = (c: string) => ajustarCor(c, ehCorEscura(c) ? 1.6 : 0.8);
    return {
      [Mat.Pelo]: p.cor,
      [Mat.Mancha]: p.detalhe,
      [Mat.Claro]: p.detalhe,
      [Mat.Longe]: longe(p.cor),
      [Mat.LongeMancha]: longe(p.detalhe),
      [Mat.LongeClaro]: longe(p.detalhe),
      [Mat.Olho]: p.olhos,
      [Mat.Nariz]: p.nariz,
      [Mat.Lingua]: '#ec7a8c',
      [Mat.Boca]: '#5a1c22',
      [Mat.Contorno]: p.contorno,
      [Mat.Coleira]: this.corColeira(),
      [Mat.Arreio]: '#1d4ed8',
      [Mat.Dente]: '#ffffff',
      [Mat.Bola]: '#c6e03a',
      [Mat.Terra]: '#8a5a2b',
      [Mat.Agua]: '#5ab4e8',
    } as Record<number, string>;
  });

  /** Um `<path>` por cor, juntando pixels vizinhos da mesma linha. */
  protected readonly camadas = computed(() => {
    const g = this.lista()[this.indice()];
    if (!g) return [];
    const pal = this.paleta();
    const caminhos = new Map<string, string>();
    for (let y = 0; y < ALTURA; y++) {
      let x = 0;
      while (x < LARGURA) {
        const m = g[y * LARGURA + x];
        if (!m) { x++; continue; }
        let fim = x + 1;
        while (fim < LARGURA && g[y * LARGURA + fim] === m) fim++;
        const cor = pal[m];
        caminhos.set(cor, (caminhos.get(cor) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);
        x = fim;
      }
    }
    return [...caminhos].map(([cor, d]) => ({ cor, d }));
  });

  constructor() {
    criarLoop((dt) => {
      if (this.quadro() < 0 && this.velocidade()) this.tempo.update((t) => t + dt * this.velocidade());
    });
  }
}
