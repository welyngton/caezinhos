import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🌧️ Chuva e chacoalhada: começa a chover, o cão fica parado se molhando;
 * a chuva para e ele SACODE o corpo espirrando gotas para todo lado.
 */
@Component({
  selector: 'app-banho-chuva',
  imports: [MiniCao],
  template: `
    @if (chovendo()) {
      @for (g of gotas; track $index) { <span class="gota" [style.left.%]="g[0]" [style.animation-delay.s]="g[1]"></span> }
    }
    <app-mini-cao class="cao" [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
  `,
  styles: `
    :host { display: flex; justify-content: center; align-items: end; width: 100%; height: 100%; overflow: hidden; position: relative; padding-bottom: 12px; box-sizing: border-box; }
    .gota { position: absolute; top: -10px; width: 2px; height: 10px; background: #3b82f6aa; animation: cai .6s linear infinite; }
    @keyframes cai { to { transform: translateY(260px); } }
  `,
})
export class BanhoChuva {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(100);

  protected readonly gotas = Array.from({ length: 30 }, () => [Math.random() * 100, Math.random() * 0.6]);
  private readonly t = signal(0);
  // ciclo: 4 s de chuva, 2 s sacudindo, 2 s abanando o rabo seco
  protected readonly chovendo = computed(() => this.t() % 8 < 4);
  protected readonly acao = computed<AcaoMini>(() => {
    const f = this.t() % 8;
    return f < 4 ? 'parado' : f < 6 ? 'sacudir' : 'abanar-rabo';
  });

  constructor() {
    criarLoop((dt) => this.t.update((t) => t + dt));
  }
}
