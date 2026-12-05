import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { COMANDOS, Comando } from '../compartilhado/comandos';

/**
 * 🦴 Painel de comandos: cada botão é um comando de adestramento (senta,
 * deita, rola, finge de morto, dá a pata...). O cão faz o truque e, quando
 * o truque acaba, volta a sentar esperando o próximo.
 */
@Component({
  selector: 'app-cao-comandos',
  imports: [MiniCao],
  template: `
    <div class="palco">
      @if (fala()) { <span class="balao">{{ fala() }}</span> }
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="coleira" />
    </div>
    <div class="botoes" role="group" aria-label="Comandos">
      @for (c of comandos(); track c.nome) {
        <button type="button" (click)="mandar(c)" [class.ativo]="atual() === c">{{ c.emoji }} {{ c.nome }}</button>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }
    .palco { flex: 1; display: flex; align-items: end; justify-content: center; position: relative; }
    .balao { position: absolute; top: 4px; background: #fff; border-radius: 10px; padding: 2px 10px; font-weight: 800; box-shadow: 0 2px 0 #0002; }
    .botoes { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
    button { border: 2px solid #b45309; background: #fff7ed; color: #7c2d12; border-radius: 999px; padding: 3px 9px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
    button.ativo { background: #f59e0b; color: #fff; }
  `,
})
export class CaoComandos {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(110);
  /** Comandos que aparecem como botões. */
  readonly comandos = input<Comando[]>(COMANDOS);

  protected readonly acao = signal<AcaoMini>('sentar');
  protected readonly atual = signal<Comando | null>(null);
  protected readonly fala = signal('');
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected mandar(c: Comando): void {
    clearTimeout(this.timer);
    this.atual.set(c);
    this.fala.set(c.nome + '!');
    this.acao.set(c.acao);
    if (c.duracao) {
      this.timer = window.setTimeout(() => {
        this.acao.set('sentar');
        this.atual.set(null);
        this.fala.set('');
      }, c.duracao * 1000);
    }
  }
}
