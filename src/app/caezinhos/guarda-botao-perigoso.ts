import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * ⚠️ Botão perigoso vigiado: o cão de guarda rosna quando o mouse (ou o foco)
 * chega no botão "Excluir conta". Para confirmar é preciso SEGURAR o botão
 * (mouse, toque ou Espaço/Enter) até a barra encher, evitando cliques sem querer.
 */
@Component({
  selector: 'app-guarda-botao-perigoso',
  imports: [MiniCao],
  template: `
    <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" acessorio="coleira" corColeira="#111" [tamanho]="96" />
    <button type="button" (mouseenter)="perto.set(true)" (mouseleave)="perto.set(false); soltar()" (focus)="perto.set(true)" (blur)="perto.set(false); soltar()"
      (pointerdown)="segurando.set(true)" (pointerup)="soltar()" (keydown.space)="segurando.set(true); $event.preventDefault()" (keyup.space)="soltar()"
      (keydown.enter)="segurando.set(true)" (keyup.enter)="soltar()" [attr.aria-describedby]="'dica-excluir'">
      <span class="enche" [style.width.%]="progresso() * 100"></span>
      <span class="txt">{{ feito() ? '✔ Conta excluída' : '🗑️ Excluir conta' }}</span>
    </button>
    <small id="dica-excluir">Segure por {{ segundos() }} s para confirmar.</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; }
    button { position: relative; overflow: hidden; font: inherit; font-weight: 800; border: 2px solid #dc2626; background: #fff; color: #dc2626; border-radius: 10px; padding: 8px 18px; cursor: pointer; user-select: none; touch-action: none; }
    .enche { position: absolute; inset: 0 auto 0 0; background: #dc2626; }
    .txt { position: relative; mix-blend-mode: difference; color: #fff; }
    small { font-size: 11px; opacity: .75; }
  `,
})
export class GuardaBotaoPerigoso {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Segundos segurando para confirmar. */
  readonly segundos = input(1.5);

  protected readonly perto = signal(false);
  protected readonly segurando = signal(false);
  protected readonly progresso = signal(0);
  protected readonly feito = signal(false);
  protected readonly acao = computed<AcaoMini>(() => (this.feito() ? 'fingir-de-morto' : this.segurando() ? 'latir' : this.perto() ? 'rosnar' : 'sentar'));
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    criarLoop((dt) => {
      if (this.feito()) return;
      const p = this.progresso() + (this.segurando() ? dt / this.segundos() : -dt * 2);
      this.progresso.set(Math.max(0, Math.min(1, p)));
      if (p >= 1) {
        this.feito.set(true);
        this.timer = window.setTimeout(() => { this.feito.set(false); this.progresso.set(0); this.segurando.set(false); }, 4000);
      }
    });
  }

  protected soltar(): void {
    this.segurando.set(false);
  }
}
