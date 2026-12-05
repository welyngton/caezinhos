import { Component, input } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🤷 "Nada encontrado": estado vazio de busca com o cão inclinando a
 * cabeça, confuso, e uma sugestão do que tentar.
 */
@Component({
  selector: 'app-farejador-vazio',
  imports: [MiniCao],
  template: `
    <span class="interrogacao" aria-hidden="true">?</span>
    <app-mini-cao acao="inclinar-cabeca" [pelagem]="pelagem()" [cor]="cor()" orelhas="caidas" [tamanho]="100" />
    <strong>Nenhum resultado para “{{ termo() }}”</strong>
    <small>Tente outra palavra ou confira a ortografia.</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; font-size: 13px; text-align: center; }
    .interrogacao { font-size: 26px; font-weight: 900; color: #0e7490; animation: pisca 1.4s infinite; }
    @keyframes pisca { 50% { transform: translateY(-4px) rotate(10deg); } }
    small { opacity: .75; }
  `,
})
export class FarejadorVazio {
  /** O termo buscado que não deu resultado. */
  readonly termo = input('gato');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
}
