import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ALTURA_PULO } from '../compartilhado/pixel-cao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🏃 Agility: o cão galopa e salta os obstáculos (como o mastim Dread na
 * prancha 712 de Muybridge, "saltando a barreira"). O pulo começa a um
 * corpo de distância e o sprite troca de quadro conforme sobe e desce.
 */
@Component({
  selector: 'app-agility',
  imports: [MiniCao],
  template: `
    @for (o of obstaculos(); track $index) { <span class="barreira" [style.left.px]="o"></span> }
    <div class="cao" [style.transform]="'translate(' + x() + 'px,' + -subida() + 'px)'">
      <app-mini-cao [acao]="pulo() >= 0 ? 'pular' : 'galopar'" [quadro]="pulo() >= 0 ? Math.min(7, Math.floor(pulo() * 8)) : -1"
        [velocidade]="ritmo()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="lenco" corColeira="#2563eb" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(transparent calc(100% - 12px), #65a30d 0); }
    .barreira { position: absolute; bottom: 12px; width: 6px; height: 34px; background: repeating-linear-gradient(#dc2626 0 8px, #fff 8px 16px); }
    .barreira::before { content: ''; position: absolute; top: 0; left: -14px; width: 34px; height: 5px; background: #2563eb; }
    .cao { position: absolute; left: 0; bottom: 12px; }
  `,
})
export class Agility {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(70);
  /** Velocidade em px/s. */
  readonly pxPorSegundo = input(150);

  protected readonly Math = Math;
  protected readonly x = signal(-80);
  protected readonly pulo = signal(-1);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected readonly obstaculos = computed(() => {
    const W = this.host.clientWidth || 400;
    return [W * 0.38, W * 0.78];
  });
  protected readonly subida = computed(() => (this.pulo() >= 0 ? 52 * ALTURA_PULO[Math.min(7, Math.floor(this.pulo() * 8))] : 0));
  protected readonly ritmo = computed(() => ritmoDasPatas(this.pxPorSegundo(), this.tamanho(), 'galope'));

  constructor() {
    criarLoop((dt) => {
      const W = this.host.clientWidth || 400;
      const T = this.tamanho();
      this.x.update((x) => (x > W + 10 ? -T - 10 : x + this.pxPorSegundo() * dt));
      if (this.pulo() >= 0) {
        this.pulo.update((p) => (p + dt / 0.7 >= 1 ? -1 : p + dt / 0.7));
      } else {
        // começa o pulo quando o focinho está a ~1 corpo da barreira
        const focinho = this.x() + T * 0.9;
        if (this.obstaculos().some((o) => o - focinho > T * 0.35 && o - focinho < T * 0.35 + this.pxPorSegundo() * dt * 1.5)) this.pulo.set(0);
      }
    });
  }
}
