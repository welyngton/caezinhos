import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 📶 Barra de progresso com cão: ele trota em cima da barra acompanhando o
 * progresso (o ritmo das patas casa com a velocidade). Em 100% senta e
 * abana o rabo. Usa `role="progressbar"` com `aria-valuenow`.
 */
@Component({
  selector: 'app-barra-progresso',
  imports: [MiniCao],
  template: `
    <div class="trilho" role="progressbar" aria-label="Progresso" [attr.aria-valuenow]="Math.round(valor())" aria-valuemin="0" aria-valuemax="100">
      <div class="cheio" [style.width.%]="valor()"></div>
      <app-mini-cao class="cao" [style.left]="'calc(' + valor() + '% - ' + tamanho() * 0.9 + 'px)'" [acao]="acao()" [velocidade]="ritmo()"
        [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    </div>
    <span>{{ valor() >= 100 ? 'Pronto! 🦴' : Math.round(valor()) + '%' }}</span>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; gap: 6px; width: 100%; height: 100%; padding: 0 24px 0 60px; box-sizing: border-box; font-weight: 800; }
    .trilho { position: relative; height: 14px; border-radius: 999px; background: #0001; }
    .cheio { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #f59e0b, #d97706); }
    .cao { position: absolute; bottom: 12px; }
    span { text-align: right; }
  `,
})
export class BarraProgresso {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(56);
  /** Segundos para ir de 0 a 100% (depois recomeça). */
  readonly duracao = input(8);

  protected readonly Math = Math;
  private readonly t = signal(0);
  protected readonly valor = computed(() => Math.min(100, (this.t() / this.duracao()) * 100));
  protected readonly acao = computed<AcaoMini>(() => (this.valor() >= 100 ? 'abanar-rabo' : 'trotar'));
  protected readonly ritmo = computed(() => ritmoDasPatas(260 / this.duracao(), this.tamanho(), 'trote'));

  constructor() {
    criarLoop((dt) => this.t.update((t) => (t > this.duracao() + 2 ? 0 : t + dt)));
  }
}
