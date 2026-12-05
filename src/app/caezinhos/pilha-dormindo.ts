import { Component, input } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 💤 Filhotes dormindo amontoados numa caminha, cada um respirando no seu
 * próprio ritmo, com os "z" subindo.
 */
@Component({
  selector: 'app-pilha-dormindo',
  imports: [MiniCao],
  template: `
    <div class="cama">
      @for (p of pelagens(); track $index; let i = $index) {
        <app-mini-cao class="f" [style.left.px]="(i % 3) * 46" [style.bottom.px]="14 + Math.floor(i / 3) * 18" [espelhar]="i % 2 === 1"
          acao="dormir" [velocidade]="0.7 + (i % 3) * 0.15" [pelagem]="p" [tamanho]="64" />
      }
      <span class="z">z</span><span class="z dois">z</span>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: end; justify-content: center; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }
    .cama { position: relative; width: 160px; height: 90px; border-radius: 50% / 40%; background: radial-gradient(ellipse at 50% 70%, #fda4af, #be123c); }
    .f { position: absolute; }
    .z { position: absolute; right: -10px; top: -10px; font-weight: 900; color: #64748b; animation: z 2.4s infinite; }
    .z.dois { animation-delay: 1.2s; }
    @keyframes z { from { opacity: 0; transform: translate(0, 10px) scale(.6); } 50% { opacity: 1; } to { opacity: 0; transform: translate(14px, -24px) scale(1.2); } }
  `,
})
export class PilhaDormindo {
  /** Pelagens dos filhotes. */
  readonly pelagens = input<NomePelagem[]>(['caramelo', 'preto', 'malhado', 'branco', 'chocolate']);

  protected readonly Math = Math;
}
