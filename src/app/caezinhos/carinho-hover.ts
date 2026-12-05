import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🤚 Faça carinho: passe o mouse (ou o dedo) por cima do cão. Ele abana o
 * rabo, solta corações e, se o carinho continuar, deita de barriga para cima
 * pedindo mais. Também funciona pelo teclado (foco + Enter).
 */
@Component({
  selector: 'app-carinho-hover',
  imports: [MiniCao],
  template: `
    <button type="button" class="cao" (pointermove)="carinho()" (keydown.enter)="carinho(); carinho(); carinho()" aria-label="Fazer carinho no cão">
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="coleira" />
      @for (c of coracoes(); track c.id) { <span class="coracao" [style.left.%]="c.x">❤️</span> }
    </button>
    <small>{{ carinhos() > 40 ? 'Barriguinha! 🥰' : carinhos() ? 'Mais, mais!' : 'Passe o mouse para fazer carinho' }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; }
    .cao { position: relative; border: none; background: none; padding: 0; cursor: grab; }
    .coracao { position: absolute; bottom: 60%; font-size: 14px; animation: sobe 1s forwards; pointer-events: none; }
    @keyframes sobe { to { transform: translateY(-50px); opacity: 0; } }
    small { font-weight: 700; margin-top: 6px; }
  `,
})
export class CarinhoHover {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(110);

  protected readonly carinhos = signal(0);
  protected readonly coracoes = signal<{ id: number; x: number }[]>([]);
  protected readonly acao = computed<AcaoMini>(() => (this.carinhos() > 40 ? 'rolar' : this.carinhos() > 0 ? 'abanar-rabo' : 'sentar'));
  private id = 0;
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
    // o carinho "esfria" aos poucos
    this.timer = window.setInterval(() => this.carinhos.update((c) => Math.max(0, c - 4)), 300);
  }

  protected carinho(): void {
    this.carinhos.update((c) => Math.min(80, c + 2));
    if (Math.random() < 0.15) {
      const c = { id: this.id++, x: 20 + Math.random() * 60 };
      this.coracoes.update((l) => [...l.slice(-8), c]);
    }
  }
}
