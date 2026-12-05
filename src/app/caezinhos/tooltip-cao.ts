import { Component, input, signal } from '@angular/core';
import { CaoFrente } from '../compartilhado/cao-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 💭 Dicas (tooltips) faladas pelo cão: ao passar o mouse ou focar um item,
 * a carinha do cão aparece com um balão explicando. Usa `aria-describedby`.
 */
@Component({
  selector: 'app-tooltip-cao',
  imports: [CaoFrente],
  template: `
    <div class="itens">
      @for (d of dicas(); track d.rotulo; let i = $index) {
        <button type="button" (mouseenter)="atual.set(i)" (mouseleave)="atual.set(-1)" (focus)="atual.set(i)" (blur)="atual.set(-1)"
          [attr.aria-describedby]="atual() === i ? 'dica-cao' : null">{{ d.rotulo }}</button>
      }
    </div>
    <div class="dica" [class.visivel]="atual() >= 0">
      <app-cao-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="56" />
      <span id="dica-cao" role="tooltip" class="balao">{{ atual() >= 0 ? dicas()[atual()].texto : '' }}</span>
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; }
    .itens { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
    button { font: inherit; font-weight: 800; border: 2px solid #b45309; border-radius: 10px; background: #fff; color: #7c2d12; padding: 6px 12px; cursor: help; }
    .dica { display: flex; align-items: center; gap: 8px; opacity: 0; transform: translateY(20px); transition: all .25s; }
    .dica.visivel { opacity: 1; transform: none; }
    .balao { background: #fff; border-radius: 12px; padding: 6px 10px; font-size: 13px; font-weight: 700; position: relative; }
    .balao::before { content: ''; position: absolute; left: -8px; top: 50%; border: 6px solid transparent; border-right-color: #fff; transform: translateY(-50%); }
  `,
})
export class TooltipCao {
  /** Itens e o texto de cada dica. */
  readonly dicas = input([
    { rotulo: '💉 Vacinas', texto: 'A antirrábica é anual!' },
    { rotulo: '🛁 Banho', texto: 'A cada 15 dias está ótimo.' },
    { rotulo: '🦴 Petisco', texto: 'Só depois do truque, hein!' },
  ]);
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly atual = signal(-1);
}
