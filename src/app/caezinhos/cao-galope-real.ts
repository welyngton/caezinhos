import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { NomePelagem, montarPelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ALTURA_GALOPE_REAL, GALOPE_REAL, LARGURA_GALOPE_REAL } from '../compartilhado/galope-real';

/**
 * 📷 Galope de um cão DE VERDADE: as silhuetas vêm das fotos de Muybridge
 * (prancha 709, a galga Maggie, 1887), quadro a quadro. Nada aqui é
 * inventado: é o movimento real, só pintado com a cor da pelagem.
 *
 * Repare nos DOIS voos do galope rotatório: um com o corpo esticado e
 * outro com as patas todas encolhidas embaixo da barriga.
 */
@Component({
  selector: 'app-cao-galope-real',
  template: `
    <div class="pista" [style.transform]="'translateX(' + x() + 'px)' + (esquerda() ? ' scaleX(-1)' : '')">
      <svg [attr.viewBox]="'-4 -4 ' + (LG + 8) + ' ' + (AG + 8)" [attr.width]="tamanho()" [attr.height]="(tamanho() * (AG + 8)) / (LG + 8)">
        <path [attr.d]="quadroAtual()" [attr.fill]="p().cor" [attr.stroke]="p().contorno" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .pista { position: absolute; left: 0; bottom: 6px; line-height: 0; }
    svg { display: block; }
  `,
})
export class CaoGalopeReal {
  /** Pelagem (só a cor do pelo é usada: é uma silhueta). */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(170);
  /** Quadros por segundo (um ciclo de galope tem uns 6 quadros). */
  readonly fps = input(14);
  /** Se `true`, o cão fica no lugar (só as patas se movem). */
  readonly noLugar = input(false);
  /** Sentido da corrida. */
  readonly direcao = input<'direita' | 'esquerda'>('direita');

  protected readonly LG = LARGURA_GALOPE_REAL;
  protected readonly AG = ALTURA_GALOPE_REAL;
  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));
  protected readonly esquerda = computed(() => this.direcao() === 'esquerda');
  private readonly tempo = signal(0);
  protected readonly quadroAtual = computed(() => GALOPE_REAL[Math.floor(this.tempo() * this.fps()) % GALOPE_REAL.length]);
  protected readonly x = signal(0);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private largura = 400;

  constructor() {
    afterNextRender(() => (this.largura = this.host.clientWidth || 400));
    criarLoop((dt) => {
      this.tempo.update((t) => t + dt);
      if (this.noLugar()) return this.x.set((this.largura - this.tamanho()) / 2);
      // 12 fotos ≈ 2 ciclos; cada ciclo avança ~1,5 comprimento do cão
      const v = (1.5 * this.tamanho() * this.fps()) / 6;
      let x = this.x() + v * dt * (this.esquerda() ? -1 : 1);
      if (x > this.largura) x = -this.tamanho();
      if (x < -this.tamanho()) x = this.largura;
      this.x.set(x);
    });
  }
}
