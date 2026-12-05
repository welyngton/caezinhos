import { Component, computed, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 📜 Indicador de leitura: role o texto e o cão caminha na barrinha do
 * topo, do começo ao fim do artigo. No fim, ele senta.
 */
@Component({
  selector: 'app-rolagem-progresso',
  imports: [MiniCao],
  template: `
    <div class="barra"><app-mini-cao class="cao" [style.left]="'calc(' + pct() + '% - ' + pct() * 0.4 + 'px)'" [acao]="acao()" [velocidade]="mexendo() ? 1 : 0" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="40" /></div>
    <article (scroll)="rolou($event)" tabindex="0">
      @for (p of paragrafos; track $index) { <p>{{ p }}</p> }
    </article>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; }
    .barra { position: relative; height: 34px; border-bottom: 3px solid #f59e0b; }
    .cao { position: absolute; bottom: 0; }
    article { flex: 1; overflow: auto; padding: 0 12px; font-size: 13px; line-height: 1.5; }
  `,
})
export class RolagemProgresso {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly paragrafos = [
    'O vira-lata caramelo é quase um símbolo nacional: está nas praças, nos postos de gasolina e até em notas de dinheiro em memes.',
    'Ele é resultado de muitas misturas de raças ao longo de gerações, o que costuma dar uma saúde de ferro.',
    'Pelo curto, orelhas meio dobradas e rabo em foice são as marcas mais comuns.',
    'Adotar um caramelo é ganhar um amigo esperto, leal e adaptável.',
    'Role até o fim para ver o cãozinho chegar!',
  ];
  protected readonly pct = signal(0);
  protected readonly mexendo = signal(false);
  protected readonly acao = computed(() => (this.pct() >= 99 ? 'sentar' : 'andar'));
  private timer = 0;

  protected rolou(e: Event): void {
    const el = e.target as HTMLElement;
    this.pct.set((el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100);
    this.mexendo.set(true);
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.mexendo.set(false), 150);
  }
}
