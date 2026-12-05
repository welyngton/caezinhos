import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🏠 Casinha: o cão dorme lá dentro. Clique na casinha (ou aperte Enter)
 * para chamar: ele sai trotando, dá uma voltinha, e depois volta a dormir.
 */
@Component({
  selector: 'app-casinha',
  imports: [CaoPerfil],
  template: `
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0"
      [acaoParado]="dentro() ? 'dormir' : 'abanar-rabo'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="72" />
    <button type="button" class="casa" (click)="chamar()" aria-label="Chamar o cão"><span class="nome">{{ nome() }}</span></button>
    @if (dentro()) { <span class="zzz">z z z</span> }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .casa { position: absolute; left: 20px; bottom: 10px; width: 110px; height: 90px; border: none; cursor: pointer; padding: 0;
      background: radial-gradient(ellipse 24px 30px at 50% 100%, #1c1917 98%, transparent) bottom / 100% 60% no-repeat, linear-gradient(#7f1d1d 0 36%, #b91c1c 36%);
      clip-path: polygon(50% 0, 100% 36%, 100% 100%, 0 100%, 0 36%); }
    .nome { position: absolute; top: 38%; left: 0; right: 0; color: #fff; font-weight: 900; font-size: 12px; }
    .cao { position: absolute; left: 0; bottom: 10px; }
    .zzz { position: absolute; left: 110px; bottom: 90px; font-weight: 900; color: #64748b; animation: zzz 2s infinite; }
    @keyframes zzz { 50% { transform: translate(6px, -8px); opacity: .5; } }
  `,
})
export class Casinha {
  /** Nome escrito na casinha. */
  readonly nome = input('CARAMELO');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly x = signal(38);
  protected readonly v = signal(0);
  private alvo = 38;
  private passeio = 0;
  protected readonly dentro = computed(() => this.x() < 45 && this.v() === 0);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected chamar(): void {
    this.alvo = (this.host.clientWidth || 400) - 100;
    this.passeio = 4;
  }

  constructor() {
    criarLoop((dt) => {
      const d = this.alvo - this.x();
      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * 70;
      this.v.set(v);
      this.x.update((x) => x + v * dt);
      if (!v && this.alvo > 38) {
        this.passeio -= dt;
        if (this.passeio <= 0) this.alvo = 38;
      }
    });
  }
}
