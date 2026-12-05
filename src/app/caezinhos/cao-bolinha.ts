import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { Bolinha } from '../compartilhado/bolinha';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ACAO_DA_MARCHA, marchaPara, ritmoDasPatas } from '../compartilhado/cao-perfil';
import { AcaoMini } from '../compartilhado/pixel-cao';

type Estado = 'esperando' | 'correndo' | 'voltando' | 'entregando';

/**
 * 🎾 Cão buscando a bolinha. A bolinha tem física de verdade (gravidade,
 * quique e atrito) e o cão escolhe a marcha pela velocidade: galopa atrás
 * dela, pega com a boca, volta trotando com a bolinha e entrega.
 *
 * `modo`:
 * - `automatico`: ele mesmo "joga" a bolinha de novo, para sempre;
 * - `clique`: clique em qualquer lugar da caixa para arremessar até lá;
 * - `arrastar`: arraste a bolinha e solte (a força do arremesso vem do gesto).
 */
@Component({
  selector: 'app-cao-bolinha',
  imports: [MiniCao, Bolinha],
  host: { '(pointerdown)': 'apertou($event)', '(pointermove)': 'arrastou($event)', '(pointerup)': 'soltou()', '(pointerleave)': 'soltou()' },
  template: `
    <app-mini-cao class="cao" [style.transform]="'translateX(' + caoX() + 'px)'" [acao]="acao()" [velocidade]="ritmo()"
      [espelhar]="olhaEsquerda()" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="coleira" />
    @if (!naBoca()) {
      <app-bolinha class="bola" [class.pega]="modo() === 'arrastar'" [style.transform]="'translate(' + (bola().x - 8) + 'px,' + -bola().y + 'px)'" [tamanho]="16" [girando]="Math.abs(bola().vx) > 20" />
    }
    @if (dica()) { <span class="dica">{{ dica() }}</span> }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: none; user-select: none; }
    .cao { position: absolute; left: 0; bottom: 12px; }
    .bola { position: absolute; left: 0; bottom: 12px; }
    .bola.pega { cursor: grab; }
    .dica { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); font-size: 12px; font-weight: 800; opacity: .7; white-space: nowrap; }
  `,
})
export class CaoBolinha {
  /** Como a bolinha é jogada: `automatico`, `clique` ou `arrastar`. */
  readonly modo = input<'automatico' | 'clique' | 'arrastar'>('automatico');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(80);
  /** Velocidade máxima da corrida, em corpos por segundo. */
  readonly corrida = input(2.4);

  protected readonly Math = Math;
  protected readonly bola = signal({ x: 200, y: 0, vx: 0, vy: 0 });
  protected readonly caoX = signal(10);
  protected readonly estado = signal<Estado>('entregando');
  protected readonly naBoca = computed(() => this.estado() === 'voltando');
  protected readonly olhaEsquerda = signal(false);
  private readonly vCao = signal(0);
  private espera = 0.6;
  private arrastando = false;
  private ultimo = { x: 0, y: 0, t: 0, vx: 0, vy: 0 };
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected readonly acao = computed<AcaoMini>(() => {
    const e = this.estado(), v = Math.abs(this.vCao());
    if (e === 'voltando') return v < 1 ? 'parado' : 'carregar-bola';
    if (e === 'correndo') return v < 1 ? 'farejar' : ACAO_DA_MARCHA[marchaPara(v, this.tamanho())];
    return this.modo() === 'automatico' ? 'abanar-rabo' : 'sentar';
  });
  protected readonly ritmo = computed(() => {
    const v = Math.abs(this.vCao());
    if (v < 1) return 1;
    return this.estado() === 'voltando' ? ritmoDasPatas(v, this.tamanho(), 'trote') : ritmoDasPatas(v, this.tamanho(), marchaPara(v, this.tamanho()));
  });
  protected readonly dica = computed(() =>
    this.estado() !== 'entregando' || this.modo() === 'automatico' ? '' : this.modo() === 'clique' ? 'Clique para jogar a bolinha' : 'Arraste e solte a bolinha',
  );

  /** Ponto da boca do cão (a boca fica a 92% do sprite, do lado para onde ele olha). */
  private boca(): number {
    return this.caoX() + this.tamanho() * (this.olhaEsquerda() ? 0.08 : 0.92);
  }

  private jogar(vx: number, vy: number, x = this.boca(), y = this.tamanho() * 0.5): void {
    this.bola.set({ x, y, vx, vy });
    this.estado.set('correndo');
  }

  protected apertou(e: PointerEvent): void {
    if (this.estado() !== 'entregando') return;
    const r = this.host.getBoundingClientRect();
    const px = e.clientX - r.left, py = r.bottom - 12 - e.clientY;
    if (this.modo() === 'clique') {
      // arremesso balístico até o ponto clicado
      const dx = px - this.boca();
      this.jogar(Math.sign(dx) * Math.min(Math.abs(dx) * 1.1, 520), 380);
    } else if (this.modo() === 'arrastar' && Math.hypot(px - this.bola().x, py - this.bola().y) < 30) {
      this.arrastando = true;
      this.ultimo = { x: px, y: py, t: performance.now(), vx: 0, vy: 0 };
      (e.target as Element).setPointerCapture?.(e.pointerId);
    }
  }

  protected arrastou(e: PointerEvent): void {
    if (!this.arrastando) return;
    const r = this.host.getBoundingClientRect();
    const px = e.clientX - r.left, py = Math.max(0, r.bottom - 12 - e.clientY);
    const t = performance.now(), dt = Math.max((t - this.ultimo.t) / 1000, 0.001);
    this.ultimo = { x: px, y: py, t, vx: (px - this.ultimo.x) / dt, vy: (py - this.ultimo.y) / dt };
    this.bola.set({ x: px, y: py, vx: 0, vy: 0 });
  }

  protected soltou(): void {
    if (!this.arrastando) return;
    this.arrastando = false;
    const lim = (v: number) => Math.max(-700, Math.min(700, v));
    this.jogar(lim(this.ultimo.vx), lim(this.ultimo.vy), this.bola().x, this.bola().y);
  }

  constructor() {
    criarLoop((dt) => {
      const W = this.host.clientWidth || 400;
      const T = this.tamanho();
      // ── física da bolinha ──
      if (this.estado() !== 'voltando' && !this.arrastando) {
        let { x, y, vx, vy } = this.bola();
        vy -= 900 * dt;
        x += vx * dt;
        y += vy * dt;
        if (y <= 0) { y = 0; vy = Math.abs(vy) > 60 ? -vy * 0.55 : 0; vx *= 0.8; }
        if (y === 0 && !vy) vx *= Math.pow(0.15, dt); // rola e para
        if (x < 8) { x = 8; vx = Math.abs(vx) * 0.6; }
        if (x > W - 8) { x = W - 8; vx = -Math.abs(vx) * 0.6; }
        this.bola.set({ x, y, vx, vy });
      }
      // ── o cão ──
      const e = this.estado();
      let v = 0;
      if (e === 'correndo') {
        const b = this.bola();
        const esquerda = b.x < this.caoX() + T / 2;
        this.olhaEsquerda.set(esquerda);
        const alvo = b.x - T * (esquerda ? 0.08 : 0.92);
        const d = alvo - this.caoX();
        v = Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(this.corrida() * T, Math.abs(d) * 4 + 20);
        if (Math.abs(d) < 6 && b.y < T * 0.3) this.estado.set('voltando');
      } else if (e === 'voltando') {
        const casa = W * 0.12;
        const d = casa - this.caoX();
        this.olhaEsquerda.set(d < 0);
        v = Math.abs(d) < 3 ? 0 : Math.sign(d) * 0.75 * T;
        if (!v) {
          this.olhaEsquerda.set(false);
          this.estado.set('entregando');
          this.bola.set({ x: this.boca() + 6, y: 0, vx: 30, vy: 0 });
          this.espera = 1.2;
        }
      } else if (this.modo() === 'automatico') {
        this.espera -= dt;
        if (this.espera <= 0) this.jogar(220 + Math.random() * 260, 260 + Math.random() * 200);
      }
      this.vCao.set(v);
      this.caoX.update((x) => x + v * dt);
    });
  }
}
