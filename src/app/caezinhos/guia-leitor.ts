import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔊 Leitor em voz alta com cão-guia: o texto é lido pelo navegador
 * (`speechSynthesis`, em pt-BR) e o cão-guia caminha pelas palavras,
 * destacando a que está sendo falada. Sem voz disponível, ele lê no ritmo
 * de 3 palavras por segundo só com o destaque.
 */
@Component({
  selector: 'app-guia-leitor',
  imports: [MiniCao],
  template: `
    <p class="texto" aria-live="off">
      @for (p of palavras(); track $index) {
        <span [class.lida]="$index === atual()" [class.ja]="$index < atual()">{{ p }}
          @if ($index === atual()) { <app-mini-cao class="cao" acao="andar" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="40" /> }
        </span>{{ ' ' }}
      }
    </p>
    <button type="button" (click)="lendo() ? parar() : ler()">{{ lendo() ? '⏹ Parar' : '🔊 Ler em voz alta' }}</button>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    .texto { font-size: 15px; line-height: 2.6; margin: 0; }
    span { position: relative; border-radius: 4px; }
    .ja { opacity: .6; }
    .lida { background: #fde68a; }
    .cao { position: absolute; left: 50%; bottom: -14px; transform: translateX(-50%); pointer-events: none; }
    button { align-self: start; font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 5px 14px; cursor: pointer; }
  `,
})
export class GuiaLeitor {
  /** Texto a ser lido. */
  readonly texto = input('O cão-guia conduz a pessoa pelo caminho, desviando de obstáculos e parando nas escadas e calçadas.');
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Velocidade da fala (1 = normal). */
  readonly ritmo = input(1);

  protected readonly palavras = computed(() => this.texto().split(/\s+/));
  protected readonly atual = signal(-1);
  protected readonly lendo = signal(false);
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.parar());
  }

  protected ler(): void {
    this.lendo.set(true);
    this.atual.set(0);
    const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
    if (synth) {
      const fala = new SpeechSynthesisUtterance(this.texto());
      fala.lang = 'pt-BR';
      fala.rate = this.ritmo();
      // `boundary` avisa o começo de cada palavra
      fala.onboundary = (e) => {
        if (e.name && e.name !== 'word') return;
        this.atual.set(this.texto().slice(0, e.charIndex).split(/\s+/).filter(Boolean).length);
      };
      fala.onend = () => this.parar();
      synth.cancel();
      synth.speak(fala);
    }
    // plano B (e garantia de que o cão anda mesmo se o navegador não avisar as palavras)
    const passo = () => {
      if (!this.lendo()) return;
      if (!synth || !synth.speaking) this.atual.update((i) => i + 1);
      if (this.atual() >= this.palavras().length) return this.parar();
      this.timer = window.setTimeout(passo, 330 / this.ritmo());
    };
    this.timer = window.setTimeout(passo, 330);
  }

  protected parar(): void {
    clearTimeout(this.timer);
    if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
    this.lendo.set(false);
    this.atual.set(-1);
  }
}
