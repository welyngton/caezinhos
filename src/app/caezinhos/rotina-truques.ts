import { Component, computed, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { COMANDOS } from '../compartilhado/comandos';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🎪 Apresentação de truques: o cão faz todos os comandos em sequência,
 * sozinho, com a plaquinha dizendo qual é o truque da vez.
 */
@Component({
  selector: 'app-rotina-truques',
  imports: [MiniCao],
  template: `
    <span class="placa">{{ atual().emoji }} {{ atual().nome }}!</span>
    <app-mini-cao [acao]="atual().acao" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="lenco" />
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 8px; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }
    .placa { background: #7c2d12; color: #fff; padding: 3px 12px; border-radius: 6px; font-weight: 800; }
  `,
})
export class RotinaTruques {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(110);
  /** Segundos em cada truque. */
  readonly segundos = input(3);

  private readonly t = signal(0);
  protected readonly atual = computed(() => COMANDOS[Math.floor(this.t() / this.segundos()) % COMANDOS.length]);

  constructor() {
    criarLoop((dt) => this.t.update((x) => x + dt));
  }
}
