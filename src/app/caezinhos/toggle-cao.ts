import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 💡 Interruptor "acordado / dormindo": um `role="switch"` em que o cão
 * dorme quando está desligado e acorda abanando o rabo quando liga.
 */
@Component({
  selector: 'app-toggle-cao',
  imports: [MiniCao],
  template: `
    <button type="button" role="switch" [attr.aria-checked]="ligado()" (click)="ligado.set(!ligado())" [class.on]="ligado()">
      <span class="trilho">
        <app-mini-cao class="cao" [acao]="ligado() ? 'abanar-rabo' : 'dormir'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="54" />
      </span>
      {{ ligado() ? rotuloLigado() : rotuloDesligado() }}
    </button>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    button { display: flex; align-items: center; gap: 12px; font: inherit; font-weight: 800; background: none; border: none; cursor: pointer; }
    .trilho { position: relative; width: 120px; height: 46px; border-radius: 999px; background: #334155; transition: background .3s; box-shadow: inset 0 3px 0 #0003; }
    .on .trilho { background: #f59e0b; }
    .cao { position: absolute; left: 4px; bottom: 4px; transition: left .4s; }
    .on .cao { left: 62px; }
    button:focus-visible .trilho { outline: 3px solid #1d4ed8; outline-offset: 3px; }
  `,
})
export class ToggleCao {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Texto quando ligado. */
  readonly rotuloLigado = input('Notificações ligadas');
  /** Texto quando desligado. */
  readonly rotuloDesligado = input('Modo soneca');

  protected readonly ligado = signal(false);
}
