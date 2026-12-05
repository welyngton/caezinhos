import { Component, input } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔬 Pixels gigantes: o sprite ampliado com uma grade por cima, para ver
 * cada um dos 36 × 26 pixels mudando quadro a quadro.
 */
@Component({
  selector: 'app-mini-pixels-gigantes',
  imports: [MiniCao],
  template: `
    <div class="zoom" [style.width.px]="36 * escala()" [style.height.px]="26 * escala()" [style.--e.px]="escala()">
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [tamanho]="36 * escala()" [velocidade]="velocidade()" />
    </div>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    .zoom { position: relative; }
    .zoom::after { content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: linear-gradient(#0002 1px, transparent 1px), linear-gradient(90deg, #0002 1px, transparent 1px);
      background-size: var(--e) var(--e); }
  `,
})
export class MiniPixelsGigantes {
  /** Ação ampliada. */
  readonly acao = input<AcaoMini>('trotar');
  /** Pelagem. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Tamanho de cada pixel do sprite na tela. */
  readonly escala = input(8);
  /** Velocidade (devagar ajuda a ver os quadros). */
  readonly velocidade = input(0.35);
}
