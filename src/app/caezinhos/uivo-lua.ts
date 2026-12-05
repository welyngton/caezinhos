import { Component, input } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🌕 Uivando para a lua: cena noturna com estrelas piscando e o cão
 * sentado no morro uivando. O "Auuuu" sobe e some junto com o uivo.
 */
@Component({
  selector: 'app-uivo-lua',
  imports: [MiniCao],
  template: `
    <span class="lua"></span>
    @for (e of estrelas; track $index) { <span class="estrela" [style.left.%]="e[0]" [style.top.%]="e[1]" [style.animation-delay.s]="e[2]"></span> }
    <div class="morro">
      <span class="auu">Auuuu…</span>
      <app-mini-cao acao="uivar" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [orelhas]="orelhas()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#0b1026, #24305e); }
    .lua { position: absolute; right: 18%; top: 14%; width: 46px; height: 46px; border-radius: 50%; background: #fef9c3; box-shadow: 0 0 30px #fef9c3aa; }
    .estrela { position: absolute; width: 3px; height: 3px; background: #fff; animation: pisca 2s infinite; }
    @keyframes pisca { 50% { opacity: .2; } }
    .morro { position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: #111827; border-radius: 50% 50% 0 0 / 30px 30px 0 0; display: flex; justify-content: center; }
    .morro app-mini-cao { position: absolute; bottom: 30px; }
    .auu { position: absolute; bottom: 110px; left: 52%; color: #e0e7ff; font-weight: 800; font-style: italic; animation: auu 2.7s infinite; }
    @keyframes auu { 0%, 25% { opacity: 0; transform: translateY(10px); } 50% { opacity: 1; } 100% { opacity: 0; transform: translate(20px, -24px); } }
  `,
})
export class UivoLua {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(90);
  /** Formato das orelhas. */
  readonly orelhas = input<'dobradas' | 'em-pe' | 'caidas'>('em-pe');

  protected readonly estrelas = Array.from({ length: 18 }, () => [Math.random() * 100, Math.random() * 55, Math.random() * 2]);
}
