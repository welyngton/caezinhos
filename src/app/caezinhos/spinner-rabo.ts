import { Component, input } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🌀 Carregando = correndo atrás do rabo! O cão galopa em círculo, girando
 * em volta do centro (o sprite é rotacionado ao longo do círculo).
 */
@Component({
  selector: 'app-spinner-rabo',
  imports: [MiniCao],
  template: `
    <div class="roda" [style.animation-duration.s]="volta()" role="status" aria-label="Carregando">
      <app-mini-cao class="cao" [style.transform]="'translate(-50%, -100%) translateY(' + -raio() + 'px)'" acao="galopar" [velocidade]="0.9"
        [espelhar]="true" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    </div>
    <span>{{ texto() }}</span>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; font-weight: 800; }
    .roda { position: relative; width: 0; height: 0; margin: 70px 0 60px; animation: gira linear infinite reverse; }
    .cao { position: absolute; left: 0; top: 0; transform-origin: 50% 100%; }
    @keyframes gira { to { transform: rotate(360deg); } }
  `,
})
export class SpinnerRabo {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(60);
  /** Raio do círculo em pixels. */
  readonly raio = input(26);
  /** Segundos por volta. */
  readonly volta = input(1.2);
  /** Texto embaixo. */
  readonly texto = input('Carregando…');
}
