import { Component, input, signal } from '@angular/core';
import { Pegada } from '../compartilhado/pegada';

/**
 * ⌨️ Pegadas digitando: cada tecla apertada no campo deixa uma patinha
 * carimbada embaixo do texto, alternando pata esquerda e direita.
 */
@Component({
  selector: 'app-pegadas-digitando',
  imports: [Pegada],
  template: `
    <textarea placeholder="Escreva aqui…" (keydown)="carimbar()" aria-label="Escreva algo"></textarea>
    <div class="trilha" aria-hidden="true">
      @for (p of pegadas(); track p.id) {
        <app-pegada [style.transform]="'translateY(' + (p.id % 2 ? 6 : -6) + 'px) rotate(90deg)'" [tamanho]="14" [cor]="cor()" />
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    textarea { flex: 1; font: inherit; padding: 8px; border-radius: 8px; border: 2px solid #0003; resize: none; }
    .trilha { display: flex; gap: 3px; min-height: 30px; align-items: center; overflow: hidden; }
    app-pegada { animation: carimba .2s; }
    @keyframes carimba { from { transform: scale(1.8); opacity: 0; } }
  `,
})
export class PegadasDigitando {
  /** Cor das pegadas. */
  readonly cor = input('#7c4a1e');
  /** Quantas pegadas ficam visíveis no máximo. */
  readonly maximo = input(24);

  protected readonly pegadas = signal<{ id: number }[]>([]);
  private id = 0;

  protected carimbar(): void {
    this.pegadas.update((l) => [...l.slice(-(this.maximo() - 1)), { id: this.id++ }]);
  }
}
