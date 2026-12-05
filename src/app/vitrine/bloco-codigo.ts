import { Component, computed, input, signal } from '@angular/core';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('html', xml);

/**
 * Bloco de código com realce de sintaxe (highlight.js) e botão "Copiar".
 */
@Component({
  selector: 'app-bloco-codigo',
  template: `
    <div class="cabecalho">
      <span class="titulo">{{ titulo() }}</span>
      <button type="button" (click)="copiar()">{{ copiado() ? '✔ Copiado!' : '📋 Copiar' }}</button>
    </div>
    <pre [style.max-height.px]="alturaMax()"><code class="hljs" [innerHTML]="htmlRealcado()"></code></pre>
  `,
  styles: `
    :host { display: block; border-radius: 12px; overflow: hidden; background: #150f0a; }
    .cabecalho { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: #33241a; color: #fde7c7; font-size: 12px; }
    .titulo { font-family: ui-monospace, monospace; }
    button { border: none; border-radius: 6px; padding: 3px 8px; background: #b45309; color: #fff; cursor: pointer; font-size: 12px; }
    button:hover { background: #d97706; }
    pre { margin: 0; padding: 12px; overflow: auto; font-size: 12.5px; line-height: 1.5; }
    code { font-family: ui-monospace, 'Cascadia Code', Menlo, monospace; background: none; padding: 0; }
  `,
})
export class BlocoCodigo {
  /** Código a exibir. */
  readonly codigo = input.required<string>();
  /** Linguagem para o realce: `typescript` ou `html`. */
  readonly linguagem = input<'typescript' | 'html'>('typescript');
  /** Texto do cabeçalho (ex.: nome do arquivo). */
  readonly titulo = input('');
  /** Altura máxima antes de aparecer a barra de rolagem. */
  readonly alturaMax = input(420);

  protected readonly copiado = signal(false);
  protected readonly htmlRealcado = computed(
    () => hljs.highlight(this.codigo(), { language: this.linguagem() }).value,
  );

  protected async copiar(): Promise<void> {
    await navigator.clipboard.writeText(this.codigo());
    this.copiado.set(true);
    setTimeout(() => this.copiado.set(false), 1500);
  }
}
