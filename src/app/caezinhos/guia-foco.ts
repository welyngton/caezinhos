import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🦮 Cão-guia do foco: navegue pelos campos com Tab (ou clique) e o cão-guia,
 * de arreio, caminha até ficar embaixo do campo que está com o foco.
 * Ajuda quem usa teclado a não se perder na página. Usa `focusin`, então
 * funciona com qualquer elemento focável dentro dele.
 */
@Component({
  selector: 'app-guia-foco',
  imports: [CaoPerfil],
  host: { '(focusin)': 'focou($event)' },
  template: `
    <div class="campos">
      <label>Nome <input /></label>
      <label>E-mail <input type="email" /></label>
      <label>Cidade <input /></label>
      <button type="button">Enviar</button>
    </div>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0"
      acaoParado="sentar" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }
    .campos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; align-items: end; font-size: 12px; font-weight: 700; }
    label { display: flex; flex-direction: column; gap: 2px; }
    input, button { font: inherit; padding: 5px; border-radius: 6px; border: 2px solid #0003; min-width: 0; }
    input:focus-visible, button:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
    button { background: #1d4ed8; color: #fff; border-color: #1d4ed8; cursor: pointer; }
    .cao { position: absolute; left: 0; bottom: 10px; }
  `,
})
export class GuiaFoco {
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(80);
  /** Velocidade máxima em px/s. */
  readonly velocidadeMax = input(140);

  protected readonly x = signal(10);
  protected readonly v = signal(0);
  private alvo = 10;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected focou(e: FocusEvent): void {
    const el = e.target as HTMLElement;
    const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();
    this.alvo = r.left - h.left + r.width / 2 - this.tamanho() / 2;
  }

  constructor() {
    criarLoop((dt) => {
      const d = this.alvo - this.x();
      // desacelera chegando perto, como um cão-guia de verdade
      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(this.velocidadeMax(), Math.abs(d) * 2.2 + 20);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
