import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🙈 Mostrar senha com discrição: quando a senha fica visível, o cão vira
 * de costas e deita para "não olhar". O botão usa `aria-pressed` e troca o
 * `type` do campo entre `password` e `text`.
 */
@Component({
  selector: 'app-guarda-privacidade',
  imports: [MiniCao],
  template: `
    <div class="campo">
      <input [type]="visivel() ? 'text' : 'password'" value="biscoito-de-carne" aria-label="Senha" />
      <button type="button" [attr.aria-pressed]="visivel()" (click)="visivel.set(!visivel())">{{ visivel() ? '🙈 Esconder' : '👁️ Mostrar' }}</button>
    </div>
    <app-mini-cao [acao]="visivel() ? 'deitar' : 'sentar'" [espelhar]="visivel()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" [tamanho]="90" />
    <small>{{ visivel() ? 'Pode digitar, eu não estou olhando!' : 'Senha escondida.' }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    .campo { display: flex; gap: 6px; width: 100%; }
    input { flex: 1; font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; min-width: 0; }
    button { font: inherit; font-weight: 800; border: 2px solid #7c2d12; border-radius: 8px; background: #fff; color: #7c2d12; cursor: pointer; }
    small { font-weight: 700; }
  `,
})
export class GuardaPrivacidade {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly visivel = signal(false);
}
