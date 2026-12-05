import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🌓 Botão de alto contraste com cão-guia. Um `role="switch"` com
 * `aria-checked` liga o modo de alto contraste (fundo preto, texto amarelo,
 * bordas grossas). O cão-guia senta ao lado do botão e se levanta quando muda.
 */
@Component({
  selector: 'app-guia-contraste',
  imports: [MiniCao],
  template: `
    <div class="cartao" [class.alto]="ligado()">
      <strong>Consulta no veterinário</strong>
      <p>Terça, 14h · Vacina anual e vermífugo.</p>
      <a href="#" (click)="$event.preventDefault()">Ver endereço</a>
    </div>
    <div class="linha">
      <button type="button" role="switch" [attr.aria-checked]="ligado()" (click)="trocar()">
        <span class="trilho"><span class="bolinha"></span></span> Alto contraste
      </button>
      <app-mini-cao [acao]="mexeu() ? 'abanar-rabo' : 'sentar'" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="70" />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    .cartao { padding: 10px; border-radius: 10px; background: #fff; color: #555; border: 1px solid #ddd; transition: all .2s; }
    .cartao p { margin: 4px 0; }
    .cartao a { color: #6b8; }
    .cartao.alto { background: #000; color: #ffeb3b; border: 3px solid #ffeb3b; font-size: 15px; }
    .cartao.alto a { color: #00e5ff; text-decoration: underline 2px; }
    .linha { display: flex; align-items: end; justify-content: space-between; }
    button { display: flex; align-items: center; gap: 8px; font: inherit; font-weight: 800; border: none; background: none; cursor: pointer; }
    button:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; border-radius: 8px; }
    .trilho { width: 40px; height: 22px; border-radius: 999px; background: #999; position: relative; transition: background .2s; }
    .bolinha { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: left .2s; }
    [aria-checked=true] .trilho { background: #1d4ed8; }
    [aria-checked=true] .bolinha { left: 21px; }
  `,
})
export class GuiaContraste {
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly ligado = signal(false);
  protected readonly mexeu = signal(false);

  protected trocar(): void {
    this.ligado.update((v) => !v);
    this.mexeu.set(true);
    setTimeout(() => this.mexeu.set(false), 1200);
  }
}
