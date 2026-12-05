import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐾 Cão que segue o mouse dentro da caixa, sempre no chão. A velocidade
 * cresce com a distância e a marcha muda sozinha (passo → trote → galope).
 * Quando chega, senta e espera.
 */
@Component({
  selector: 'app-cao-segue-mouse',
  imports: [CaoPerfil],
  host: { '(pointermove)': 'mover($event)' },
  template: `
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="esquerda()"
      acaoParado="sentar" acessorio="coleira" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .cao { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class CaoSegueMouse {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(84);
  /** Distância (px) em que ele para do mouse. */
  readonly folga = input(20);

  protected readonly x = signal(10);
  protected readonly v = signal(0);
  protected readonly esquerda = signal(false);
  private alvo = 10;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected mover(e: PointerEvent): void {
    this.alvo = e.clientX - this.host.getBoundingClientRect().left;
  }

  constructor() {
    criarLoop((dt) => {
      const T = this.tamanho();
      const centro = this.x() + T / 2;
      const d = this.alvo - centro;
      const dist = Math.abs(d) - T / 2 - this.folga();
      const v = dist <= 0 ? 0 : Math.sign(d) * Math.min(2.4 * T, dist * 1.5 + 12);
      if (v) this.esquerda.set(v < 0);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
