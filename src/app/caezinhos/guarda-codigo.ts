import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔢 Código de verificação (2 etapas) com cão de guarda: 4 caixinhas que
 * pulam sozinhas para a próxima. Código errado: o cão rosna e as caixas
 * tremem. Certo (`2468` na demonstração): ele dá a pata.
 */
@Component({
  selector: 'app-guarda-codigo',
  imports: [MiniCao],
  template: `
    <div #digitos class="digitos" [class.treme]="erro()" role="group" aria-label="Código de 4 dígitos">
      @for (i of [0, 1, 2, 3]; track i) {
        <input inputmode="numeric" maxlength="1" [attr.aria-label]="'Dígito ' + (i + 1)"
          (input)="digitou(i, $any($event.target), digitos)" (keydown.backspace)="voltar(i, $any($event.target), digitos)" />
      }
    </div>
    <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" acessorio="coleira" corColeira="#111" [tamanho]="86" />
    <small role="status">{{ ok() ? '✔ Verificado!' : erro() ? 'Grrr… código errado.' : 'Digite o código (2468).' }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 100%; }
    .digitos { display: flex; gap: 6px; }
    input { width: 34px; height: 40px; text-align: center; font: inherit; font-size: 20px; font-weight: 800; border-radius: 8px; border: 2px solid #0003; }
    .treme { animation: treme .3s 2; }
    @keyframes treme { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
    small { font-weight: 700; }
  `,
})
export class GuardaCodigo {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Código correto da demonstração. */
  readonly codigo = input('2468');

  protected readonly erro = signal(false);
  protected readonly ok = signal(false);
  protected readonly acao = computed<AcaoMini>(() => (this.ok() ? 'dar-pata' : this.erro() ? 'rosnar' : 'sentar'));
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected digitou(i: number, el: HTMLInputElement, pai: HTMLElement): void {
    el.value = el.value.replace(/\D/g, '');
    const campos = [...pai.querySelectorAll('input')] as HTMLInputElement[];
    if (el.value && i < 3) campos[i + 1].focus();
    const valor = campos.map((c) => c.value).join('');
    if (valor.length < 4) return;
    clearTimeout(this.timer);
    if (valor === this.codigo()) this.ok.set(true);
    else {
      this.erro.set(true);
      campos.forEach((c) => (c.value = ''));
      campos[0].focus();
    }
    this.timer = window.setTimeout(() => { this.erro.set(false); this.ok.set(false); }, 2500);
  }

  protected voltar(i: number, el: HTMLInputElement, pai: HTMLElement): void {
    if (!el.value && i > 0) ((pai.querySelectorAll('input')[i - 1]) as HTMLInputElement).focus();
  }
}
