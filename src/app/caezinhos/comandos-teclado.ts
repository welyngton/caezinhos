import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { COMANDOS } from '../compartilhado/comandos';

/**
 * ⌨️ Comandos pelo teclado: clique na caixa e aperte uma letra
 * (S senta, D deita, R rola, M finge de morto, P dá a pata...).
 */
@Component({
  selector: 'app-comandos-teclado',
  imports: [MiniCao],
  host: { tabindex: '0', '(keydown)': 'tecla($event)', 'aria-label': 'Aperte uma letra para dar um comando' },
  template: `
    <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    <p class="teclas">
      @for (c of comandos; track c.tecla) { <kbd [class.ativa]="ultima() === c.tecla">{{ c.tecla.toUpperCase() }}</kbd> {{ c.nome }} &nbsp; }
    </p>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; width: 100%; height: 100%; outline: none; padding: 6px; box-sizing: border-box; }
    :host(:focus-visible) { box-shadow: inset 0 0 0 3px #f59e0b; }
    .teclas { font-size: 11px; text-align: center; margin: 6px 0 0; line-height: 1.8; }
    kbd { border: 1px solid #0004; border-bottom-width: 2px; border-radius: 4px; padding: 0 4px; background: #fff; font-weight: 800; }
    kbd.ativa { background: #f59e0b; color: #fff; }
  `,
})
export class ComandosTeclado {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(100);

  protected readonly comandos = COMANDOS;
  protected readonly acao = signal<AcaoMini>('sentar');
  protected readonly ultima = signal('');
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected tecla(e: KeyboardEvent): void {
    const c = COMANDOS.find((x) => x.tecla === e.key.toLowerCase());
    if (!c) return;
    e.preventDefault();
    clearTimeout(this.timer);
    this.ultima.set(c.tecla);
    this.acao.set(c.acao);
    if (c.duracao) this.timer = window.setTimeout(() => this.acao.set('sentar'), c.duracao * 1000);
  }
}
