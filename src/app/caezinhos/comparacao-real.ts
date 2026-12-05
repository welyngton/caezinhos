import { Component, computed, input, signal } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ALTURA_GALOPE_REAL, GALOPE_REAL, LARGURA_GALOPE_REAL } from '../compartilhado/galope-real';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';

/**
 * 🔍 Sprite × foto: o mini cão em pixel art ao lado da silhueta real de
 * Muybridge, no mesmo ritmo, para comparar o movimento das patas.
 */
@Component({
  selector: 'app-comparacao-real',
  imports: [MiniCao],
  template: `
    <figure>
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [tamanho]="tamanho()" [velocidade]="velocidade()" />
      <figcaption>Sprite 36 × 26</figcaption>
    </figure>
    <figure>
      <svg [attr.viewBox]="'-4 -4 ' + (LG + 8) + ' ' + (AG + 8)" [attr.width]="tamanho() * 1.3">
        <path [attr.d]="real()" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2.5" />
      </svg>
      <figcaption>Foto de Muybridge (1887)</figcaption>
    </figure>
  `,
  styles: `
    :host { display: flex; align-items: end; justify-content: center; gap: 24px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; }
    figcaption { font-size: 12px; opacity: .75; }
    svg { display: block; }
  `,
})
export class ComparacaoReal {
  /** Ação do sprite comparada com a foto (o galope é a que bate com a prancha 709). */
  readonly acao = input<AcaoMini>('galopar');
  /** Pelagem dos dois. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Largura do sprite em pixels. */
  readonly tamanho = input(130);
  /** Velocidade das duas animações (1 = normal). */
  readonly velocidade = input(0.6);

  protected readonly LG = LARGURA_GALOPE_REAL;
  protected readonly AG = ALTURA_GALOPE_REAL;
  protected readonly p = computed(() => montarPelagem(this.pelagem()));
  private readonly t = signal(0);
  protected readonly real = computed(() => GALOPE_REAL[Math.floor(this.t() * 14) % GALOPE_REAL.length]);

  constructor() {
    criarLoop((dt) => this.t.update((x) => x + dt * this.velocidade()));
  }
}
