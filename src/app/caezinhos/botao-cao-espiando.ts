import { Component, input } from '@angular/core';
import { CaoFrente } from '../compartilhado/cao-frente';
import { NomePelagem } from '../compartilhado/cores';
import { Orelhas } from '../compartilhado/pixel-cao';

/**
 * 🫣 Botão com cão espiando: ao passar o mouse (ou focar), a carinha do cão
 * sobe por trás do botão e fica olhando por cima dele.
 */
@Component({
  selector: 'app-botao-cao-espiando',
  imports: [CaoFrente],
  template: `
    <div class="pilha">
      <app-cao-frente class="cara" [pelagem]="pelagem()" [cor]="cor()" [orelhas]="orelhas()" [tamanho]="70" [olharY]="1" />
      <button type="button">{{ texto() }}</button>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    .pilha { position: relative; display: flex; flex-direction: column; align-items: center; }
    .cara { position: absolute; bottom: 10px; transform: translateY(40px); transition: transform .35s cubic-bezier(.3,1.6,.6,1); z-index: 0; }
    button { position: relative; z-index: 1; font: inherit; font-weight: 800; font-size: 15px; border: none; border-radius: 12px; background: #b45309; color: #fff; padding: 12px 22px; cursor: pointer; }
    .pilha:hover .cara, .pilha:focus-within .cara { transform: translateY(-6px); }
  `,
})
export class BotaoCaoEspiando {
  /** Texto do botão. */
  readonly texto = input('Adote um amigo');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Formato das orelhas. */
  readonly orelhas = input<Orelhas>('dobradas');
}
