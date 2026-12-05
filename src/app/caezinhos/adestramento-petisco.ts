import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { COMANDOS } from '../compartilhado/comandos';

/**
 * 🍖 Adestramento com petisco: cada clique no petisco faz o cão mostrar um
 * truque diferente. O petisco voa até ele e o placar conta quantos ganhou.
 */
@Component({
  selector: 'app-adestramento-petisco',
  imports: [MiniCao],
  template: `
    <span class="placar">🍖 × {{ ganhos() }}</span>
    @if (voando()) { <span class="petisco voa">🍖</span> }
    <app-mini-cao class="cao" [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    <button type="button" (click)="dar()" [disabled]="ocupado()">Dar petisco 🍖</button>
    <small>{{ truque() }}</small>
  `,
  styles: `
    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 6px; width: 100%; height: 100%; position: relative; padding: 8px; box-sizing: border-box; }
    .placar { position: absolute; top: 8px; left: 10px; font-weight: 800; }
    .petisco { position: absolute; font-size: 22px; }
    .voa { animation: voa .6s ease-in forwards; bottom: 40px; }
    @keyframes voa { from { transform: translate(0, 0) rotate(0); } 50% { transform: translate(10px, -60px) rotate(180deg); } to { transform: translate(30px, -10px) rotate(360deg); opacity: 0; } }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 5px 14px; cursor: pointer; }
    button:disabled { opacity: .5; }
    small { min-height: 1.2em; font-weight: 700; }
  `,
})
export class AdestramentoPetisco {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(100);

  protected readonly acao = signal<AcaoMini>('sentar');
  protected readonly ganhos = signal(0);
  protected readonly voando = signal(false);
  protected readonly ocupado = signal(false);
  protected readonly truque = signal('');
  private timers: number[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected dar(): void {
    const c = COMANDOS.filter((x) => x.duracao)[this.ganhos() % COMANDOS.filter((x) => x.duracao).length];
    this.ocupado.set(true);
    this.voando.set(true);
    this.acao.set('abanar-rabo');
    this.timers.push(
      window.setTimeout(() => {
        this.voando.set(false);
        this.ganhos.update((g) => g + 1);
        this.acao.set(c.acao);
        this.truque.set(`${c.emoji} ${c.nome}!`);
      }, 600),
      window.setTimeout(() => {
        this.acao.set('sentar');
        this.ocupado.set(false);
      }, 600 + c.duracao * 1000),
    );
  }
}
