import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { acharComando } from '../compartilhado/comandos';

/**
 * 💬 Fale com o cão: escreva o comando ("senta", "finge de morto",
 * "dá a pata"...) e aperte Enter. Se ele não entender, inclina a cabeça.
 */
@Component({
  selector: 'app-comando-texto',
  imports: [MiniCao],
  template: `
    <div class="palco">
      <span class="balao">{{ resposta() }}</span>
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="lenco" corColeira="#2a9d8f" />
    </div>
    <form (submit)="enviar($event, campo.value); campo.value = ''">
      <input #campo [placeholder]="'Ex.: ' + exemplo()" aria-label="Comando para o cão" />
      <button type="submit">Mandar</button>
    </form>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }
    .palco { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: end; }
    .balao { font-weight: 800; min-height: 1.4em; }
    form { display: flex; gap: 6px; }
    input { flex: 1; font: inherit; padding: 5px 8px; border-radius: 8px; border: 2px solid #b45309; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 8px; background: #b45309; color: #fff; padding: 0 12px; cursor: pointer; }
  `,
})
export class ComandoTexto {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(100);
  /** Exemplo mostrado no campo vazio. */
  readonly exemplo = input('finge de morto');

  protected readonly acao = signal<AcaoMini>('sentar');
  protected readonly resposta = signal('Au? Manda um comando!');
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected enviar(e: Event, texto: string): void {
    e.preventDefault();
    clearTimeout(this.timer);
    const c = acharComando(texto);
    if (!c) {
      this.acao.set('inclinar-cabeca');
      this.resposta.set('🤔 Hã?');
      this.timer = window.setTimeout(() => this.acao.set('sentar'), 3000);
      return;
    }
    this.acao.set(c.acao);
    this.resposta.set(`${c.emoji} ${c.nome}!`);
    if (c.duracao) this.timer = window.setTimeout(() => this.acao.set('sentar'), c.duracao * 1000);
  }
}
