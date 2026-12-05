import { Component, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { normalizar } from '../compartilhado/comandos';

/**
 * 🔎 Localizar no texto com farejador: as ocorrências da palavra ficam
 * marcadas e o cão pula de uma para outra com "anterior / próxima",
 * sentando em cima da marca atual (como o Ctrl+F do navegador).
 */
@Component({
  selector: 'app-farejador-texto',
  imports: [MiniCao],
  template: `
    <div class="barra">
      <input type="search" [value]="termo()" (input)="termo.set($any($event.target).value); atual.set(0)" aria-label="Localizar" />
      <span aria-live="polite">{{ total() ? atual() + 1 + ' de ' + total() : '0 de 0' }}</span>
      <button type="button" (click)="ir(-1)" aria-label="Anterior">↑</button>
      <button type="button" (click)="ir(1)" aria-label="Próxima">↓</button>
    </div>
    <p>
      @for (p of pedacos(); track $index) {
        @if (p.marca >= 0) {
          <mark #m [class.atual]="p.marca === atual()">{{ p.texto }}
            @if (p.marca === atual()) { <app-mini-cao class="cao" acao="farejar" [pelagem]="pelagem()" [cor]="cor()" orelhas="caidas" [tamanho]="44" /> }
          </mark>
        } @else { {{ p.texto }} }
      }
    </p>
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    .barra { display: flex; gap: 4px; align-items: center; }
    input { flex: 1; font: inherit; padding: 4px 8px; border-radius: 8px; border: 2px solid #0e7490; min-width: 0; }
    button { font: inherit; font-weight: 800; width: 28px; border-radius: 6px; border: 2px solid #0e7490; background: #fff; cursor: pointer; }
    p { line-height: 2.4; margin: 6px 0 0; }
    mark { position: relative; background: #fde68a; border-radius: 3px; }
    mark.atual { background: #f59e0b; color: #fff; }
    .cao { position: absolute; left: 50%; bottom: 70%; transform: translateX(-50%); pointer-events: none; }
  `,
})
export class FarejadorTexto {
  /** Texto onde a busca acontece. */
  readonly texto = input('O cão farejador sente o cheiro de longe. Um bom cão de faro encontra o osso escondido, depois outro osso, e ainda acha o osso que você nem sabia que existia.');
  /** Palavra inicial. */
  readonly palavra = input('osso');
  /** Pelagem do farejador. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly termo = signal('');
  protected readonly atual = signal(0);
  private readonly marcas = viewChildren<ElementRef>('m');
  private readonly host = inject(ElementRef);

  protected readonly pedacos = computed(() => {
    const txt = this.texto(), t = normalizar(this.termo());
    if (!t) return [{ texto: txt, marca: -1 }];
    const base = normalizar(txt);
    const out: { texto: string; marca: number }[] = [];
    let i = 0, n = 0;
    for (let j = base.indexOf(t); j >= 0; j = base.indexOf(t, j + t.length)) {
      out.push({ texto: txt.slice(i, j), marca: -1 }, { texto: txt.slice(j, j + t.length), marca: n++ });
      i = j + t.length;
    }
    out.push({ texto: txt.slice(i), marca: -1 });
    return out;
  });
  protected readonly total = computed(() => this.pedacos().filter((p) => p.marca >= 0).length);

  constructor() {
    queueMicrotask(() => this.termo.set(this.palavra()));
  }

  protected ir(d: number): void {
    const n = this.total();
    if (n) this.atual.update((a) => (a + d + n) % n);
  }
}
