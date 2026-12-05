import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🐕‍🦺 Desfile de pelagens: todas as cores de vira-lata passando em fila,
 * no passo, com o ritmo das patas casado com o chão.
 */
@Component({
  selector: 'app-desfile-pelagens',
  imports: [MiniCao],
  template: `
    @for (p of pelagens(); track p; let i = $index) {
      <app-mini-cao class="cao" [style.transform]="'translateX(' + pos(i) + 'px)'" acao="andar"
        [pelagem]="p" [tamanho]="tamanho()" [velocidade]="ritmo" [orelhas]="i % 3 === 1 ? 'em-pe' : i % 3 === 2 ? 'caidas' : 'dobradas'" />
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .cao { position: absolute; left: 0; bottom: 16px; }
  `,
})
export class DesfilePelagens {
  /** Pelagens que desfilam, na ordem. */
  readonly pelagens = input<NomePelagem[]>(NOMES_PELAGENS);
  /** Largura de cada cão. */
  readonly tamanho = input(64);
  /** Velocidade em px/s. */
  readonly pxPorSegundo = input(26);

  protected ritmo = 1;
  private readonly x = signal(0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected pos(i: number): number {
    const passo = this.tamanho() * 1.1;
    const total = this.pelagens().length * passo + (this.host.clientWidth || 400);
    return ((this.x() - i * passo) % total + total) % total - passo;
  }

  constructor() {
    criarLoop((dt) => {
      this.ritmo = ritmoDasPatas(this.pxPorSegundo(), this.tamanho(), 'andar');
      this.x.update((x) => x + this.pxPorSegundo() * dt);
    });
  }
}
