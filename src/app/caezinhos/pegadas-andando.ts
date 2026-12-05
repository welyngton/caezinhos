import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { Pegada } from '../compartilhado/pegada';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐾 Trilha de pegadas: patinhas aparecem em zigue-zague (esquerda,
 * direita) atravessando a caixa e vão sumindo, como um cão invisível
 * passeando. Bom como fundo de seção ou tela de carregamento.
 */
@Component({
  selector: 'app-pegadas-andando',
  imports: [Pegada],
  template: `
    @for (p of pegadas(); track p.id) {
      <app-pegada class="p" [style.left.px]="p.x" [style.top.px]="p.y" [style.transform]="'rotate(' + p.ang + 'deg)'" [tamanho]="tamanho()" [cor]="cor()" />
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .p { position: absolute; animation: some 3s forwards; }
    @keyframes some { 0% { opacity: 0; } 10% { opacity: 1; } 100% { opacity: 0; } }
  `,
})
export class PegadasAndando {
  /** Cor das pegadas. */
  readonly cor = input('#7c4a1e');
  /** Tamanho de cada pegada. */
  readonly tamanho = input(16);
  /** Passos por segundo. */
  readonly ritmo = input(3);

  protected readonly pegadas = signal<{ id: number; x: number; y: number; ang: number }[]>([]);
  private id = 0;
  private acum = 0;
  private x = -20;
  private y = 100;
  private dir = 0;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => {
      this.acum += dt;
      if (this.acum < 1 / this.ritmo()) return;
      this.acum = 0;
      const W = this.host.clientWidth || 400, H = this.host.clientHeight || 200;
      this.dir += (Math.random() - 0.5) * 0.5 - (this.y - H / 2) / H * 0.3;
      this.x += 22 * Math.cos(this.dir);
      this.y += 22 * Math.sin(this.dir);
      if (this.x > W + 20) { this.x = -20; this.y = H / 2; this.dir = 0; }
      const lado = this.id % 2 ? 1 : -1;
      const p = { id: this.id++, x: this.x - 8 * Math.sin(this.dir) * lado, y: this.y + 8 * Math.cos(this.dir) * lado, ang: (this.dir * 180) / Math.PI + 90 };
      this.pegadas.update((l) => [...l.slice(-14), p]);
    });
  }
}
