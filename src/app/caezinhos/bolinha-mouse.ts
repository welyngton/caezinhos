import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { Bolinha } from '../compartilhado/bolinha';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🖱️ Bolinha no cursor: a bolinha segue o mouse pelo chão e o cão vai
 * atrás. Perto, ele anda; longe, trota; muito longe, galopa. Quando alcança,
 * fica parado abanando o rabo, pedindo para você jogar.
 */
@Component({
  selector: 'app-bolinha-mouse',
  imports: [CaoPerfil, Bolinha],
  host: { '(pointermove)': 'mover($event)' },
  template: `
    <app-bolinha class="bola" [style.transform]="'translateX(' + (alvo() - 8) + 'px)'" [tamanho]="16" />
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="esquerda()"
      acaoParado="abanar-rabo" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: none; }
    .bola, .cao { position: absolute; left: 0; bottom: 14px; }
  `,
})
export class BolinhaMouse {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(80);

  protected readonly alvo = signal(300);
  protected readonly x = signal(10);
  protected readonly v = signal(0);
  protected readonly esquerda = signal(false);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected mover(e: PointerEvent): void {
    this.alvo.set(e.clientX - this.host.getBoundingClientRect().left);
  }

  constructor() {
    criarLoop((dt) => {
      const T = this.tamanho();
      const esq = this.alvo() < this.x() + T / 2;
      const destino = this.alvo() - T * (esq ? 0.02 : 0.98);
      const d = destino - this.x();
      const v = Math.abs(d) < 4 ? 0 : Math.sign(d) * Math.min(2.4 * T, Math.abs(d) * 1.6 + 10);
      if (v) this.esquerda.set(v < 0);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
