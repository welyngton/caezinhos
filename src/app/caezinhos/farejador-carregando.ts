import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ⏳ Carregando resultados: enquanto a busca "demora", o farejador vai e
 * volta de nariz no chão (no passo). Quando os resultados chegam, ele senta
 * orgulhoso. Use no lugar de um spinner comum.
 */
@Component({
  selector: 'app-farejador-carregando',
  imports: [CaoPerfil],
  template: `
    <button type="button" (click)="buscar()" [disabled]="carregando()">🔍 Buscar petiscos</button>
    <div class="area" [attr.aria-busy]="carregando()">
      @if (carregando()) { <span role="status">Farejando…</span> }
      @for (r of resultados(); track r) { <span class="res">{{ r }}</span> }
    </div>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="carregando() ? v : 0" [espelhar]="v < 0" acaoMovendo="farejar"
      [acaoParado]="carregando() ? 'farejar' : resultados().length ? 'abanar-rabo' : 'sentar'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="70" orelhas="caidas" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #0e7490; color: #fff; padding: 5px 14px; cursor: pointer; }
    button:disabled { opacity: .5; }
    .area { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
    .res { background: #fff; border-radius: 8px; padding: 2px 8px; animation: entra .3s; }
    @keyframes entra { from { transform: scale(0); } }
    .cao { position: absolute; left: 0; bottom: 8px; }
  `,
})
export class FarejadorCarregando {
  /** Pelagem do farejador. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Segundos que a busca falsa demora. */
  readonly demora = input(4);

  protected readonly carregando = signal(false);
  protected readonly resultados = signal<string[]>([]);
  protected readonly x = signal(20);
  protected v = 28;
  private timer = 0;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    criarLoop((dt) => {
      if (!this.carregando()) return;
      const W = (this.host.clientWidth || 400) - 80;
      if (this.x() > W) this.v = -28;
      if (this.x() < 10) this.v = 28;
      this.x.update((x) => x + this.v * dt);
    });
  }

  protected buscar(): void {
    this.resultados.set([]);
    this.carregando.set(true);
    this.timer = window.setTimeout(() => {
      this.carregando.set(false);
      this.resultados.set(['🦴 Osso de couro', '🍖 Bifinho', '🥕 Cenoura', '🧀 Queijinho']);
    }, this.demora() * 1000);
  }
}
