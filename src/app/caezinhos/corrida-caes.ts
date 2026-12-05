import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🏁 Corrida de cães: cada raia tem um cão galopando com velocidade que
 * varia um pouco o tempo todo. Quem cruzar a linha primeiro ganha a medalha.
 */
@Component({
  selector: 'app-corrida-caes',
  imports: [MiniCao],
  template: `
    @for (c of corredores(); track c.p; let i = $index) {
      <div class="raia">
        <app-mini-cao class="cao" [style.transform]="'translateX(' + c.x + 'px)'" acao="galopar" [velocidade]="c.ritmo" [pelagem]="c.p" [tamanho]="tamanho()" />
        @if (vencedor() === i) { <span class="medalha">🥇</span> }
      </div>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; position: relative; overflow: hidden;
      background: linear-gradient(90deg, transparent calc(100% - 24px), #0002 calc(100% - 24px), #0002 calc(100% - 18px), transparent 0); }
    .raia { flex: 1; position: relative; border-bottom: 2px dashed #0002; }
    .cao { position: absolute; left: 0; bottom: 2px; }
    .medalha { position: absolute; right: 30px; top: 4px; font-size: 20px; }
  `,
})
export class CorridaCaes {
  /** Pelagens dos corredores (uma raia para cada). */
  readonly pelagens = input<NomePelagem[]>(NOMES_PELAGENS.slice(0, 4));
  /** Largura de cada cão. */
  readonly tamanho = input(50);

  protected readonly corredores = signal<{ p: NomePelagem; x: number; v: number; ritmo: number }[]>([]);
  protected readonly vencedor = signal(-1);
  private pausa = 0;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  private largar(): void {
    this.vencedor.set(-1);
    this.corredores.set(this.pelagens().map((p) => ({ p, x: -this.tamanho(), v: 100, ritmo: 1 })));
  }

  constructor() {
    queueMicrotask(() => this.largar());
    criarLoop((dt) => {
      const W = (this.host.clientWidth || 400) - 24;
      if (this.vencedor() >= 0) {
        this.pausa -= dt;
        if (this.pausa <= 0) this.largar();
        return;
      }
      this.corredores.update((l) =>
        l.map((c, i) => {
          const v = Math.max(70, Math.min(150, c.v + (Math.random() - 0.5) * 120 * dt * 10));
          const x = c.x + v * dt;
          if (x + this.tamanho() > W && this.vencedor() < 0) { this.vencedor.set(i); this.pausa = 2; }
          return { ...c, v, x, ritmo: ritmoDasPatas(v, this.tamanho(), 'galope') };
        }),
      );
    });
  }
}
