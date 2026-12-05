import { Component, ElementRef, inject, input, signal, viewChildren } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🗂️ Abas com cão indicador: no lugar do sublinhado, o cão trota até a aba
 * escolhida e senta embaixo dela. Segue o padrão ARIA de abas (`tablist`,
 * `tab`, `tabpanel`) com setas do teclado.
 */
@Component({
  selector: 'app-abas-cao',
  imports: [CaoPerfil],
  template: `
    <div role="tablist" aria-label="Seções">
      @for (a of abas(); track a; let i = $index) {
        <button #aba role="tab" type="button" [attr.aria-selected]="i === atual()" [tabindex]="i === atual() ? 0 : -1" (click)="atual.set(i)"
          (keydown.arrowright)="mover(1, $event)" (keydown.arrowleft)="mover(-1, $event)">{{ a }}</button>
      }
    </div>
    <div class="pista">
      <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0"
        acaoParado="sentar" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="54" />
    </div>
    <div role="tabpanel" class="painel">{{ conteudos()[atual()] }}</div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    [role=tablist] { display: flex; justify-content: space-around; }
    [role=tab] { font: inherit; font-weight: 800; border: none; background: none; padding: 4px 8px; cursor: pointer; opacity: .6; }
    [aria-selected=true] { opacity: 1; color: #b45309; }
    .pista { position: relative; height: 42px; border-bottom: 2px solid #0002; }
    .cao { position: absolute; left: 0; bottom: 0; }
    .painel { padding-top: 8px; }
  `,
})
export class AbasCao {
  /** Títulos das abas. */
  readonly abas = input(['Passeios', 'Vacinas', 'Petiscos']);
  /** Conteúdo de cada aba. */
  readonly conteudos = input(['Hoje: parque às 17h.', 'Antirrábica em dia ✔', 'Restam 12 biscoitos.']);
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly atual = signal(0);
  protected readonly x = signal(0);
  protected readonly v = signal(0);
  private readonly botoes = viewChildren<ElementRef<HTMLElement>>('aba');
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  protected mover(d: number, e: Event): void {
    const n = this.abas().length;
    this.atual.update((a) => (a + d + n) % n);
    (e.target as HTMLElement).parentElement?.children[this.atual()]?.dispatchEvent(new Event('focus'));
    (this.botoes()[this.atual()]?.nativeElement as HTMLElement)?.focus();
  }

  constructor() {
    criarLoop((dt) => {
      const el = this.botoes()[this.atual()]?.nativeElement;
      if (!el) return;
      const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();
      const alvo = r.left - h.left + r.width / 2 - 27 - 10;
      const d = alvo - this.x();
      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(130, Math.abs(d) * 2.5 + 15);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
