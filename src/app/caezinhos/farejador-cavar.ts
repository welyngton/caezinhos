import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * ⛏️ "Carregar mais" cavando: ao clicar, o cão cava um buraco e novos
 * itens brotam da terra, um por um, no fim da lista.
 */
@Component({
  selector: 'app-farejador-cavar',
  imports: [MiniCao],
  template: `
    <ul>
      @for (i of itens(); track i) { <li>{{ i }}</li> }
    </ul>
    <div class="chao">
      <app-mini-cao [acao]="cavando() ? 'cavar' : 'sentar'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="72" />
      <button type="button" (click)="cavar()" [disabled]="cavando()">{{ cavando() ? 'Cavando…' : '⛏️ Carregar mais' }}</button>
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }
    ul { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 0; overflow: auto; }
    li { background: #fff; border-radius: 6px; padding: 2px 8px; animation: brota .4s; }
    @keyframes brota { from { transform: translateY(20px) scale(.3); opacity: 0; } }
    .chao { display: flex; align-items: end; justify-content: space-between; border-bottom: 6px solid #8a5a2b; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #8a5a2b; color: #fff; padding: 4px 12px; margin-bottom: 6px; cursor: pointer; }
  `,
})
export class FarejadorCavar {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Quantos itens aparecem a cada "cavada". */
  readonly porVez = input(4);

  protected readonly itens = signal(['🦴 1', '🦴 2', '🦴 3', '🦴 4']);
  protected readonly cavando = signal(false);
  private timers: number[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected cavar(): void {
    this.cavando.set(true);
    for (let k = 0; k < this.porVez(); k++) {
      this.timers.push(window.setTimeout(() => this.itens.update((l) => [...l.length > 20 ? [] : l, `🦴 ${l.length > 20 ? 1 : l.length + 1}`]), 900 + k * 300));
    }
    this.timers.push(window.setTimeout(() => this.cavando.set(false), 900 + this.porVez() * 300));
  }
}
