import { Component, input } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 📏 Do filhotinho ao grandão: o mesmo sprite em vários tamanhos.
 * Como é pixel art, ele continua nítido em qualquer escala.
 */
@Component({
  selector: 'app-mini-tamanhos',
  imports: [MiniCao],
  template: `
    @for (t of tamanhos(); track t) {
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [tamanho]="t" />
    }
  `,
  styles: `:host { display: flex; align-items: end; justify-content: center; gap: 10px; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }`,
})
export class MiniTamanhos {
  /** Larguras, em pixels, de cada cão. */
  readonly tamanhos = input([36, 54, 72, 108, 144]);
  /** O que todos estão fazendo. */
  readonly acao = input<AcaoMini>('abanar-rabo');
  /** Pelagem. */
  readonly pelagem = input<NomePelagem>('caramelo');
}
