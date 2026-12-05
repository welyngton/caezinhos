import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * ⏸️ Pausar animações: respeita a preferência do sistema
 * `prefers-reduced-motion` e ainda oferece um botão para parar tudo.
 * Com movimento reduzido o cão-guia deita e fica quietinho (velocidade 0).
 */
@Component({
  selector: 'app-guia-movimento',
  imports: [MiniCao],
  template: `
    <div class="caes">
      @for (a of acoes; track a) {
        <app-mini-cao [acao]="parado() ? 'deitar' : a" [velocidade]="parado() ? 0 : 1" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="64" acessorio="arreio-guia" orelhas="caidas" />
      }
    </div>
    <button type="button" [attr.aria-pressed]="parado()" (click)="parado.set(!parado())">
      {{ parado() ? '▶ Retomar animações' : '⏸ Pausar animações' }}
    </button>
    <small>{{ sistema ? 'Seu sistema pede menos movimento, então começamos pausados.' : 'Seu sistema não pede movimento reduzido.' }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    .caes { display: flex; gap: 10px; align-items: end; flex: 1; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 5px 14px; cursor: pointer; margin-top: 6px; }
    small { font-size: 11px; opacity: .75; margin-top: 4px; }
  `,
})
export class GuiaMovimento {
  /** Pelagem dos cães. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly acoes = ['trotar', 'abanar-rabo', 'brincar'] as const;
  protected readonly sistema = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  protected readonly parado = signal(this.sistema);
}
