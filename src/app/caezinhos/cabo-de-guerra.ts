import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🪢 Cabo de guerra para atualizar ("puxe para atualizar"): arraste a corda
 * para a esquerda. O cão puxa de volta (inspirado na prancha 715 de
 * Muybridge, cães puxando uma toalha). Se você vencer a força dele, a lista
 * atualiza; se soltar antes, ele leva a corda de volta.
 */
@Component({
  selector: 'app-cabo-de-guerra',
  imports: [MiniCao],
  template: `
    <div class="topo"><span role="status">{{ status() }}</span></div>
    <div class="arena" (pointermove)="mover($event)" (pointerup)="soltar()" (pointerleave)="soltar()">
      <div class="corda" [style.left.px]="pegaX()" [style.right.px]="caoDireita + recuo()"></div>
      <span class="pegador" [style.left.px]="pegaX() - 14" (pointerdown)="pegar($event)" role="slider" tabindex="0"
        aria-label="Puxe a corda" [attr.aria-valuenow]="Math.round(forca() * 100)" aria-valuemin="0" aria-valuemax="100"
        (keydown.arrowleft)="puxarTeclado()">✊</span>
      <app-mini-cao class="cao" [style.right.px]="caoDireita - 74 + recuo()" acao="rosnar" [espelhar]="true" [velocidade]="puxando() ? 2 : 1"
        [pelagem]="pelagem()" [cor]="cor()" [tamanho]="80" />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; user-select: none; }
    .topo { padding: 8px; font-weight: 800; text-align: center; font-size: 13px; }
    .arena { position: relative; flex: 1; touch-action: none; }
    .corda { position: absolute; bottom: 38px; height: 4px; background: repeating-linear-gradient(90deg, #a16207 0 6px, #ca8a04 6px 12px); border-radius: 2px; }
    .pegador { position: absolute; bottom: 24px; font-size: 24px; cursor: grab; }
    .cao { position: absolute; bottom: 12px; }
  `,
})
export class CaboDeGuerra {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Quanto é preciso puxar (px) para atualizar. */
  readonly distancia = input(150);

  protected readonly Math = Math;
  protected readonly caoDireita = 80;
  private readonly inicio = 170;
  protected readonly pegaX = signal(this.inicio);
  protected readonly puxando = signal(false);
  protected readonly atualizado = signal(0);
  protected readonly forca = computed(() => Math.max(0, Math.min(1, (this.inicio - this.pegaX()) / this.distancia())));
  protected readonly recuo = computed(() => this.forca() * 30);
  protected readonly status = computed(() =>
    this.forca() >= 1 ? '🔄 Atualizando…' : this.puxando() ? `Puxa! ${Math.round(this.forca() * 100)}%` : `← Puxe a corda para atualizar (${this.atualizado()}×)`,
  );
  private dx = 0;
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    // o cão puxa de volta quando você solta
    criarLoop((dt) => {
      if (this.puxando() || this.forca() >= 1) return;
      this.pegaX.update((x) => Math.min(this.inicio, x + 220 * dt));
    });
  }

  protected pegar(e: PointerEvent): void {
    this.puxando.set(true);
    this.dx = e.clientX - this.pegaX();
    (e.target as Element).setPointerCapture?.(e.pointerId);
  }

  protected mover(e: PointerEvent): void {
    if (!this.puxando() || this.forca() >= 1) return;
    // o cão resiste: quanto mais longe, mais difícil puxar
    const desejado = e.clientX - this.dx;
    this.pegaX.set(Math.min(this.inicio, this.pegaX() + (desejado - this.pegaX()) * (1 - this.forca() * 0.6)));
    if (this.forca() >= 1) this.venceu();
  }

  protected puxarTeclado(): void {
    this.pegaX.update((x) => x - 25);
    if (this.forca() >= 1) this.venceu();
  }

  protected soltar(): void {
    this.puxando.set(false);
  }

  private venceu(): void {
    this.puxando.set(false);
    this.timer = window.setTimeout(() => {
      this.atualizado.update((n) => n + 1);
      this.pegaX.set(this.inicio - this.distancia() + 1);
    }, 1200);
  }
}
