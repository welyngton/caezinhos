import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🚧 Área restrita com patrulha: o cão de guarda anda de um lado para o
 * outro na frente da cerca. Se o mouse entra na área restrita, ele corre
 * até lá e late; quando o mouse sai, volta a patrulhar.
 */
@Component({
  selector: 'app-guarda-patrulha',
  imports: [CaoPerfil],
  host: { '(mousemove)': 'mover($event)', '(mouseleave)': 'intruso.set(null)' },
  template: `
    <div class="restrita" [class.alerta]="intruso() !== null">🔒 Área restrita</div>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="olhaEsquerda()"
      [acaoParado]="intruso() !== null ? 'latir' : 'parado'" orelhas="em-pe" acessorio="coleira" corColeira="#111" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden;
      background: repeating-linear-gradient(90deg, transparent 0 22px, #8b5e3c55 22px 26px) bottom 40px left 0 / 100% 50px no-repeat; }
    .restrita { position: absolute; right: 0; top: 0; bottom: 0; width: 35%; display: grid; place-items: start center; padding-top: 40px; font-weight: 800; background: #fef3c7aa; border-left: 3px dashed #b45309; }
    .restrita.alerta { background: #fecaca; color: #991b1b; }
    .cao { position: absolute; left: 0; bottom: 12px; }
  `,
})
export class GuardaPatrulha {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(84);

  protected readonly x = signal(10);
  protected readonly v = signal(0);
  protected readonly olhaEsquerda = signal(false);
  protected readonly intruso = signal<number | null>(null);
  private sentido = 1;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected mover(e: MouseEvent): void {
    const r = this.host.getBoundingClientRect();
    const x = e.clientX - r.left;
    this.intruso.set(x > r.width * 0.65 ? x : null);
  }

  constructor() {
    criarLoop((dt) => {
      const W = this.host.clientWidth || 400;
      const alvo = this.intruso();
      let v: number;
      if (alvo !== null) {
        const d = alvo - this.tamanho() / 2 - this.x();
        v = Math.abs(d) < 6 ? 0 : Math.sign(d) * Math.min(260, Math.abs(d) * 3);
        if (!v) this.olhaEsquerda.set(false);
      } else {
        // patrulha devagar, no passo, entre a borda e a cerca
        if (this.x() > W * 0.55 - this.tamanho()) this.sentido = -1;
        if (this.x() < 10) this.sentido = 1;
        v = 30 * this.sentido;
      }
      if (v) this.olhaEsquerda.set(v < 0);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
