import { Component, computed, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔠 A− / A+ com cão-guia: aumenta e diminui o tamanho do texto (em `rem`,
 * para respeitar o zoom do navegador). O cão cresce junto e o nível atual
 * é anunciado para leitores de tela com `aria-live`.
 */
@Component({
  selector: 'app-guia-tamanho-texto',
  imports: [MiniCao],
  template: `
    <div class="barra">
      <button type="button" (click)="mudar(-1)" [disabled]="nivel() === 0" aria-label="Diminuir texto">A−</button>
      <span aria-live="polite">Texto {{ rotulo() }}</span>
      <button type="button" (click)="mudar(1)" [disabled]="nivel() === tamanhos.length - 1" aria-label="Aumentar texto">A+</button>
    </div>
    <p [style.font-size.rem]="tamanhos[nivel()]">Passear todo dia faz bem para o cão e para você.</p>
    <app-mini-cao class="cao" acao="ofegar" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="40 + nivel() * 14" />
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; position: relative; }
    .barra { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 13px; }
    button { font: inherit; font-weight: 900; width: 38px; height: 32px; border-radius: 8px; border: 2px solid #1d4ed8; background: #fff; color: #1d4ed8; cursor: pointer; }
    button:disabled { opacity: .4; }
    p { margin: 8px 0; line-height: 1.3; transition: font-size .2s; max-width: 75%; }
    .cao { position: absolute; right: 10px; bottom: 10px; }
  `,
})
export class GuiaTamanhoTexto {
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly tamanhos = [0.85, 1, 1.25, 1.5, 1.8];
  private readonly nomes = ['pequeno', 'normal', 'grande', 'maior', 'enorme'];
  protected readonly nivel = signal(1);
  protected readonly rotulo = computed(() => this.nomes[this.nivel()]);

  protected mudar(d: number): void {
    this.nivel.update((n) => Math.max(0, Math.min(this.tamanhos.length - 1, n + d)));
  }
}
