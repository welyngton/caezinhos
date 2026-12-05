import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🦴 Avaliação com ossinhos (em vez de estrelas): o cão reage à nota.
 * 1 = deita triste, 3 = senta, 5 = pula de alegria. Os ossinhos são um
 * grupo de rádios (`role="radiogroup"`), navegável pelas setas.
 */
@Component({
  selector: 'app-avaliacao-ossos',
  imports: [MiniCao],
  template: `
    <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="90" />
    <div class="ossos" role="radiogroup" aria-label="Nota">
      @for (n of [1, 2, 3, 4, 5]; track n) {
        <button type="button" role="radio" [attr.aria-checked]="nota() === n" [attr.aria-label]="n + (n > 1 ? ' ossos' : ' osso')"
          [class.cheio]="n <= (passando() || nota())" (click)="nota.set(n)" (mouseenter)="passando.set(n)" (mouseleave)="passando.set(0)"
          (keydown.arrowright)="nota.set(Math.min(5, nota() + 1))" (keydown.arrowleft)="nota.set(Math.max(1, nota() - 1))">🦴</button>
      }
    </div>
    <small>{{ textos[(passando() || nota())] }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; }
    .ossos { display: flex; gap: 2px; }
    button { font-size: 24px; background: none; border: none; cursor: pointer; filter: grayscale(1) opacity(.35); transition: transform .15s, filter .15s; }
    button.cheio { filter: none; }
    button:hover { transform: scale(1.2) rotate(-10deg); }
    small { font-weight: 800; min-height: 1.2em; }
  `,
})
export class AvaliacaoOssos {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly Math = Math;
  protected readonly textos = ['Dê sua nota', 'Que pena…', 'Hmm.', 'Legal!', 'Muito bom!', 'Melhor dia da vida!'];
  protected readonly nota = signal(0);
  protected readonly passando = signal(0);
  protected readonly acao = computed<AcaoMini>(() => {
    const n = this.passando() || this.nota();
    return (['sentar', 'deitar', 'inclinar-cabeca', 'sentar', 'abanar-rabo', 'pular'] as AcaoMini[])[n];
  });
}
