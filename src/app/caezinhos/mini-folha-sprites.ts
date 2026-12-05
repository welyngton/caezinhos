import { Component, input } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { QUADROS } from '../compartilhado/pixel-cao';

/**
 * 🎞️ Folha de sprites: todos os quadros de uma ação lado a lado (como nas
 * folhas de sprite de videogame), com a animação rodando no começo da linha.
 */
@Component({
  selector: 'app-mini-folha-sprites',
  imports: [MiniCao],
  template: `
    @for (a of acoes(); track a) {
      <div class="linha">
        <app-mini-cao class="vivo" [acao]="a" [pelagem]="pelagem()" [tamanho]="tamanho()" />
        @for (q of quadros(a); track q) {
          <app-mini-cao [acao]="a" [quadro]="q" [pelagem]="pelagem()" [tamanho]="tamanho()" />
        }
      </div>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; gap: 4px; width: 100%; height: 100%; padding: 6px; box-sizing: border-box; overflow: auto; }
    .linha { display: flex; gap: 3px; align-items: end; }
    .vivo { background: #fff6e6; border-radius: 4px; margin-right: 6px; }
  `,
})
export class MiniFolhaSprites {
  /** Ações mostradas, uma por linha. */
  readonly acoes = input<AcaoMini[]>(['andar', 'trotar', 'galopar', 'pular']);
  /** Pelagem dos quadros. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Largura de cada quadro em pixels. */
  readonly tamanho = input(40);

  protected readonly quadros = (a: AcaoMini) => Array.from({ length: QUADROS[a] }, (_, i) => i);
}
