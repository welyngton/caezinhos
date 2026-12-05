import { Component, input } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🕳️ Página 404 "o cão enterrou": ele cava sem parar, jogando terra para
 * trás, e o 404 aparece meio enterrado no monte de terra.
 */
@Component({
  selector: 'app-pagina-404',
  imports: [MiniCao],
  template: `
    <div class="cena">
      <strong class="num">4<span>🦴</span>4</strong>
      <app-mini-cao [acao]="'cavar'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="96" [espelhar]="true" />
    </div>
    <p>{{ texto() }}</p>
    <a href="#" (click)="$event.preventDefault()">Voltar para o início</a>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; text-align: center; }
    .cena { display: flex; align-items: end; gap: 6px; border-bottom: 8px solid #8a5a2b; }
    .num { font-size: 52px; line-height: .8; color: #8a5a2b; letter-spacing: -2px; clip-path: inset(0 0 18% 0); }
    .num span { font-size: 36px; }
    p { margin: 8px 0 2px; font-weight: 800; }
    a { color: #b45309; font-weight: 700; font-size: 13px; }
  `,
})
export class Pagina404 {
  /** Mensagem embaixo. */
  readonly texto = input('Ops! O cachorro enterrou esta página.');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
}
