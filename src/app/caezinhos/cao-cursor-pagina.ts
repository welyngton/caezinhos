import { Component, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🐕 Cãozinho de estimação da página: ao ligar, ele passa a seguir o seu
 * cursor pela página INTEIRA (fica num `position: fixed`). Anda pelo "chão"
 * da janela e sobe junto quando o mouse sobe. Desligue no botão ⏹.
 */
@Component({
  selector: 'app-cao-cursor-pagina',
  imports: [CaoPerfil],
  host: { '(document:pointermove)': 'mover($event)' },
  template: `
    <div class="fixo" [style.transform]="'translate(' + x() + 'px,' + y() + 'px)'">
      <app-cao-perfil [pxPorSegundo]="v()" [espelhar]="esquerda()" acaoParado="abanar-rabo" acessorio="lenco"
        [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    </div>
    <p>Mexa o mouse pela página 🐾</p>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    .fixo { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; }
  `,
})
export class CaoCursorPagina {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(70);

  protected readonly x = signal(innerWidth / 2);
  protected readonly y = signal(innerHeight - 80);
  protected readonly v = signal(0);
  protected readonly esquerda = signal(false);
  private alvo = { x: innerWidth / 2, y: innerHeight - 80 };

  protected mover(e: PointerEvent): void {
    this.alvo = { x: e.clientX, y: e.clientY };
  }

  constructor() {
    criarLoop((dt) => {
      const T = this.tamanho();
      // fica um pouco atrás do cursor, com os pés logo abaixo dele
      const destinoX = this.alvo.x - (this.esquerda() ? -20 : T + 20);
      const d = destinoX - this.x();
      const v = Math.abs(d) < 4 ? 0 : Math.sign(d) * Math.min(2.4 * T, Math.abs(d) * 1.8 + 10);
      if (Math.abs(this.alvo.x - (this.x() + T / 2)) > T * 0.8) this.esquerda.set(this.alvo.x < this.x() + T / 2);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
      this.y.update((y) => y + (this.alvo.y - (T * 26) / 36 + 6 - y) * Math.min(1, dt * 4));
    });
  }
}
