import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem, pelagemAleatoria } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🐕🐶🐶 Mãe e filhotes: a mãe caramelo trota na frente e os filhotes, cada
 * um de uma cor, vão atrás em fila. Os filhotes têm pernas mais curtas, então
 * dão passos mais rápidos para acompanhar (o ritmo é calculado pelo tamanho).
 */
@Component({
  selector: 'app-matilha',
  imports: [MiniCao],
  template: `
    <app-mini-cao class="cao" [style.transform]="'translateX(' + pos(0) + 'px)'" acao="trotar" [velocidade]="ritmo(tamanho())" [pelagem]="pelagemMae()" [tamanho]="tamanho()" acessorio="coleira" />
    @for (p of cores; track $index; let i = $index) {
      <app-mini-cao class="cao" [style.transform]="'translateX(' + pos(i + 1) + 'px)'" acao="trotar" [velocidade]="ritmo(tamanho() * 0.55)" [pelagem]="p" [tamanho]="tamanho() * 0.55" />
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .cao { position: absolute; left: 0; bottom: 8px; }
  `,
})
export class Matilha {
  /** Pelagem da mãe. */
  readonly pelagemMae = input<NomePelagem>('caramelo');
  /** Quantos filhotes. */
  readonly filhotes = input(4);
  /** Largura da mãe em pixels. */
  readonly tamanho = input(84);
  /** Velocidade em px/s. */
  readonly pxPorSegundo = input(50);

  protected cores: NomePelagem[] = [];
  private readonly x = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected ritmo(t: number): number {
    return ritmoDasPatas(this.pxPorSegundo(), t, 'trote');
  }

  protected pos(i: number): number {
    const W = this.host.clientWidth || 400;
    const total = W + this.tamanho() * (1 + this.filhotes() * 0.7) + 40;
    const atras = i === 0 ? 0 : this.tamanho() * 0.3 + i * this.tamanho() * 0.62;
    return ((this.x() - atras) % total + total) % total - this.tamanho();
  }

  constructor() {
    queueMicrotask(() => (this.cores = Array.from({ length: this.filhotes() }, (_, i) => (i === 0 ? this.pelagemMae() : pelagemAleatoria()))));
    criarLoop((dt) => this.x.update((x) => x + this.pxPorSegundo() * dt));
  }
}
