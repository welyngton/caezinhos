import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { CaoFrente } from '../compartilhado/cao-frente';
import { NomePelagem } from '../compartilhado/cores';
import { Orelhas } from '../compartilhado/pixel-cao';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 👀 Carinha de frente com olhos que seguem o mouse pela página inteira.
 * De vez em quando pisca. Ótimo para cabeçalhos e páginas de login.
 */
@Component({
  selector: 'app-olhos-seguem-mouse',
  imports: [CaoFrente],
  host: { '(document:pointermove)': 'mover($event)' },
  template: `<app-cao-frente [pelagem]="pelagem()" [cor]="cor()" [orelhas]="orelhas()" [tamanho]="tamanho()" [olharX]="ox()" [olharY]="oy()" [fechado]="piscando()" />`,
  styles: `:host { display: inline-flex; align-items: center; justify-content: center; }`,
})
export class OlhosSeguemMouse {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Formato das orelhas. */
  readonly orelhas = input<Orelhas>('dobradas');
  /** Largura em pixels. */
  readonly tamanho = input(110);

  protected readonly ox = signal(0);
  protected readonly oy = signal(0);
  protected readonly piscando = signal(false);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private proximaPiscada = 2;

  protected mover(e: PointerEvent): void {
    const r = this.host.getBoundingClientRect();
    this.ox.set((e.clientX - (r.left + r.width / 2)) / 200);
    this.oy.set((e.clientY - (r.top + r.height / 2)) / 200);
  }

  constructor() {
    criarLoop((dt) => {
      this.proximaPiscada -= dt;
      if (this.proximaPiscada < 0) {
        this.piscando.set(!this.piscando());
        this.proximaPiscada = this.piscando() ? 0.15 : 2 + Math.random() * 3;
      }
    });
  }
}
