import { Component, computed, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { Bolinha } from '../compartilhado/bolinha';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ALTURA_PULO } from '../compartilhado/pixel-cao';

/**
 * 🦘 Pega no ar! A bolinha é jogada para cima, o cão espera, agacha no
 * tempo certo e pula para abocanhar. O pulo usa os 8 quadros do sprite e a
 * altura de cada quadro (`ALTURA_PULO`) para casar o corpo com a bolinha.
 */
@Component({
  selector: 'app-bolinha-pulo',
  imports: [MiniCao, Bolinha],
  template: `
    <div class="cena" [style.width.px]="tamanho()">
      @if (!pegou()) {
        <app-bolinha class="bola" [style.transform]="'translate(' + (bolaX() - 8) + 'px,' + -bolaY() + 'px)'" [tamanho]="16" [girando]="true" />
      }
      <div class="cao" [style.transform]="'translateY(' + -subida() + 'px)'">
        <app-mini-cao [acao]="pulando() ? 'pular' : pegou() ? 'carregar-bola' : 'sentar'" [quadro]="quadro()"
          [velocidade]="pegou() ? 0 : 1" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
      </div>
    </div>
  `,
  styles: `
    :host { display: flex; justify-content: center; align-items: end; width: 100%; height: 100%; overflow: hidden; padding-bottom: 12px; box-sizing: border-box; }
    .cena { position: relative; }
    .cao { line-height: 0; }
    .bola { position: absolute; left: 0; bottom: 0; }
  `,
})
export class BolinhaPulo {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(80);
  /** Altura máxima do pulo em pixels. */
  readonly alturaPulo = input(70);

  private readonly t = signal(0);
  // ciclo de 4 s: bolinha sobe e desce (0–1,6 s), pulo (1,1–1,9 s), comemora
  private readonly fase = computed(() => this.t() % 4);
  protected readonly pulando = computed(() => this.fase() > 1.1 && this.fase() < 1.9);
  protected readonly pegou = computed(() => this.fase() >= 1.5);
  protected readonly quadro = computed(() => (this.pulando() ? Math.min(7, Math.floor(((this.fase() - 1.1) / 0.8) * 8)) : -1));
  protected readonly subida = computed(() => (this.pulando() ? this.alturaPulo() * ALTURA_PULO[this.quadro()] : 0));
  /** Onde a boca do cão estará no topo do pulo (x, y a partir do chão). */
  private readonly boca = computed(() => ({ x: this.tamanho() * 0.9, y: this.tamanho() * 0.55 + this.alturaPulo() }));
  protected readonly bolaX = computed(() => {
    const f = Math.min(this.fase(), 1.5) / 1.5;
    return -150 + f * (this.boca().x + 150);
  });
  protected readonly bolaY = computed(() => {
    // parábola (gravidade 600 px/s²) que chega na boca do cão aos 1,5 s
    const s = Math.min(this.fase(), 1.5), y0 = 20, g = 600;
    const vy = (this.boca().y - y0 + 0.5 * g * 1.5 * 1.5) / 1.5;
    return y0 + vy * s - 0.5 * g * s * s;
  });

  constructor() {
    criarLoop((dt) => this.t.update((x) => x + dt));
  }
}
