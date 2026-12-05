import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 👍 Botão "curtir" com pulo: cada clique faz o cão dar um pulo de alegria
 * e soltar um ossinho. O contador usa `aria-pressed` e `aria-live`.
 */
@Component({
  selector: 'app-botao-curtir',
  imports: [MiniCao],
  template: `
    <div class="cao">
      <app-mini-cao [acao]="pulando() ? 'pular' : 'abanar-rabo'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="80" />
      @for (o of ossos(); track o) { <span class="osso">🦴</span> }
    </div>
    <button type="button" [attr.aria-pressed]="curtidas() > 0" (click)="curtir()">❤️ Curtir <span aria-live="polite">{{ curtidas() }}</span></button>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 6px; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }
    .cao { position: relative; }
    .osso { position: absolute; left: 50%; top: 0; animation: voa 1s forwards; pointer-events: none; }
    @keyframes voa { to { transform: translate(30px, -60px) rotate(360deg); opacity: 0; } }
    button { font: inherit; font-weight: 800; border: 2px solid #be123c; border-radius: 999px; background: #fff; color: #be123c; padding: 5px 16px; cursor: pointer; }
    button[aria-pressed=true] { background: #be123c; color: #fff; }
  `,
})
export class BotaoCurtir {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly curtidas = signal(0);
  protected readonly pulando = signal(false);
  protected readonly ossos = signal<number[]>([]);
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected curtir(): void {
    this.curtidas.update((c) => c + 1);
    this.ossos.update((l) => [...l.slice(-5), this.curtidas()]);
    this.pulando.set(true);
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.pulando.set(false), 800);
  }
}
