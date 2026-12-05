import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ⏲️ Sessão expirando: enquanto você mexe o mouse ou digita, o cão vigia
 * deitado. Parado demais, ele cochila; perto do fim, LATE avisando que a
 * sessão vai expirar (como pede a WCAG 2.2.1, há um botão para continuar).
 */
@Component({
  selector: 'app-guarda-sessao',
  imports: [MiniCao],
  host: { '(mousemove)': 'mexeu()', '(keydown)': 'mexeu()', '(pointerdown)': 'mexeu()' },
  template: `
    <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" acessorio="coleira" corColeira="#111" [tamanho]="96" />
    <div class="tempo" [class.aviso]="resta() <= aviso()">
      @if (resta() > 0) { Sessão expira em <strong>{{ resta() }} s</strong> } @else { <strong>Sessão expirada 💤</strong> }
    </div>
    @if (resta() <= aviso()) {
      <button type="button" (click)="mexeu()" role="alert">Continuar conectado</button>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; font-size: 13px; }
    .tempo.aviso { color: #b91c1c; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #7c2d12; color: #fff; padding: 4px 14px; cursor: pointer; }
  `,
})
export class GuardaSessao {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Segundos de inatividade até expirar. */
  readonly duracao = input(20);
  /** Faltando quantos segundos ele começa a latir. */
  readonly aviso = input(6);

  private readonly parado = signal(0);
  protected readonly resta = computed(() => Math.max(0, Math.ceil(this.duracao() - this.parado())));
  protected readonly acao = computed<AcaoMini>(() => {
    const r = this.resta();
    return r === 0 ? 'dormir' : r <= this.aviso() ? 'latir' : this.parado() > 3 ? 'deitar' : 'sentar';
  });

  constructor() {
    criarLoop((dt) => this.parado.update((p) => p + dt));
  }

  protected mexeu(): void {
    if (this.resta() > 0) this.parado.set(0);
  }
}
