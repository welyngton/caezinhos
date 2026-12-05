import { Component, ElementRef, inject, input, signal, viewChildren } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🪜 Passo a passo com cão-guia: um "stepper" acessível (`aria-current="step"`)
 * em que o cão-guia caminha até a etapa atual. Avançar e voltar fazem o cão
 * trotar para a frente ou para trás.
 */
@Component({
  selector: 'app-guia-passos',
  imports: [CaoPerfil],
  template: `
    <ol>
      @for (p of passos(); track p; let i = $index) {
        <li #passo [attr.aria-current]="i === atual() ? 'step' : null" [class.feito]="i < atual()">
          <span class="n">{{ i < atual() ? '✓' : i + 1 }}</span>{{ p }}
        </li>
      }
    </ol>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0"
      acaoParado="sentar" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="64" />
    <div class="botoes">
      <button type="button" (click)="ir(-1)" [disabled]="atual() === 0">← Voltar</button>
      <button type="button" (click)="ir(1)" [disabled]="atual() === passos().length - 1">Avançar →</button>
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }
    ol { list-style: none; display: flex; justify-content: space-between; padding: 0; margin: 0; }
    li { display: flex; flex-direction: column; align-items: center; gap: 2px; font-weight: 700; opacity: .6; flex: 1; text-align: center; }
    li[aria-current] { opacity: 1; color: #1d4ed8; }
    .feito { opacity: .9; }
    .n { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: #fff; border: 2px solid currentColor; }
    .cao { position: absolute; left: 0; top: 70px; }
    .botoes { position: absolute; bottom: 8px; left: 10px; right: 10px; display: flex; justify-content: space-between; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 4px 12px; cursor: pointer; }
    button:disabled { opacity: .4; }
  `,
})
export class GuiaPassos {
  /** Nome de cada etapa. */
  readonly passos = input(['Dados', 'Endereço', 'Pagamento', 'Pronto']);
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly atual = signal(0);
  protected readonly x = signal(0);
  protected readonly v = signal(0);
  private readonly itens = viewChildren<ElementRef<HTMLElement>>('passo');
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected ir(d: number): void {
    this.atual.update((a) => Math.max(0, Math.min(this.passos().length - 1, a + d)));
  }

  constructor() {
    criarLoop((dt) => {
      const el = this.itens()[this.atual()]?.nativeElement;
      if (!el) return;
      const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();
      const alvo = r.left - h.left + r.width / 2 - 32;
      const d = alvo - this.x();
      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(110, Math.abs(d) * 2 + 15);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
