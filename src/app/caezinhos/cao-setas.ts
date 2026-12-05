import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ALTURA_PULO } from '../compartilhado/pixel-cao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🎮 Controle pelo teclado, como num joguinho: ← → andam, segurar Shift
 * corre (galope), ↑ ou Espaço pula e ↓ deita. Clique na caixa para dar foco.
 */
@Component({
  selector: 'app-cao-setas',
  imports: [MiniCao],
  host: { tabindex: '0', '(keydown)': 'tecla($event, true)', '(keyup)': 'tecla($event, false)', '(blur)': 'teclas.set({})', 'aria-label': 'Controle o cão com as setas' },
  template: `
    <div class="cao" [style.transform]="'translate(' + x() + 'px,' + -subida() + 'px)'">
      <app-mini-cao [acao]="acao()" [quadro]="pulo() >= 0 ? Math.min(7, Math.floor(pulo() * 8)) : -1" [velocidade]="ritmo()" [espelhar]="esquerda()"
        [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="coleira" />
    </div>
    <small>← → andar · Shift correr · ↑ pular · ↓ deitar</small>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; outline: none; }
    :host(:focus-visible) { box-shadow: inset 0 0 0 3px #f59e0b; }
    .cao { position: absolute; left: 0; bottom: 14px; }
    small { position: absolute; top: 6px; left: 0; right: 0; text-align: center; font-size: 11px; font-weight: 700; opacity: .7; }
  `,
})
export class CaoSetas {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(72);

  protected readonly Math = Math;
  protected readonly teclas = signal<Record<string, boolean>>({});
  protected readonly x = signal(40);
  protected readonly esquerda = signal(false);
  protected readonly pulo = signal(-1);
  private readonly v = signal(0);
  protected readonly subida = computed(() => (this.pulo() >= 0 ? 60 * ALTURA_PULO[Math.min(7, Math.floor(this.pulo() * 8))] : 0));
  protected readonly acao = computed<AcaoMini>(() => {
    if (this.pulo() >= 0) return 'pular';
    if (this.teclas()['ArrowDown']) return 'deitar';
    const v = Math.abs(this.v());
    return v === 0 ? 'parado' : v > this.tamanho() ? 'galopar' : 'andar';
  });
  protected readonly ritmo = computed(() => (this.v() === 0 ? 1 : ritmoDasPatas(Math.abs(this.v()), this.tamanho(), this.acao() === 'galopar' ? 'galope' : 'andar')));

  protected tecla(e: KeyboardEvent, apertada: boolean): void {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Shift'].includes(e.key)) return;
    e.preventDefault();
    this.teclas.update((t) => ({ ...t, [e.key]: apertada }));
    if (apertada && (e.key === 'ArrowUp' || e.key === ' ') && this.pulo() < 0) this.pulo.set(0);
  }

  constructor() {
    criarLoop((dt) => {
      const t = this.teclas();
      const dir = (t['ArrowRight'] ? 1 : 0) - (t['ArrowLeft'] ? 1 : 0);
      const v = t['ArrowDown'] ? 0 : dir * (t['Shift'] ? 2.2 : 0.4) * this.tamanho();
      if (dir) this.esquerda.set(dir < 0);
      this.v.set(v);
      this.x.update((x) => Math.max(-10, Math.min(x + v * dt, 2000)));
      if (this.pulo() >= 0) this.pulo.update((p) => (p + dt / 0.8 >= 1 ? -1 : p + dt / 0.8));
    });
  }
}
