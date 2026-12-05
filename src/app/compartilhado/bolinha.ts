import { Component, input } from '@angular/core';

/**
 * 🎾 Bolinha de tênis em pixel art (10 × 10), com a costura branca.
 * `girando` faz a costura rodar enquanto ela rola.
 */
@Component({
  selector: 'app-bolinha',
  template: `
    <svg viewBox="0 0 10 10" [attr.width]="tamanho()" [attr.height]="tamanho()" shape-rendering="crispEdges" [class.gira]="girando()" aria-hidden="true">
      <path fill="#2d3a0c" d="M3 0h4v1h2v2h1v4h-1v2h-2v1h-4v-1h-2v-2h-1v-4h1v-2h2z" />
      <path [attr.fill]="cor()" d="M3 1h4v1h1v1h1v4h-1v1h-1v1h-4v-1h-1v-1h-1v-4h1v-1h1z" />
      <path fill="#fffbe6" d="M2 3h1v1h1v2h-1v1h-1v-1h1v-2h-1zM7 3h1v1h-1v2h1v1h-1v-1h-1v-2h1z" />
      <path fill="#ffffff" opacity=".6" d="M3 2h2v1h-2z" />
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { display: block; image-rendering: pixelated; }
    .gira { animation: gira 0.5s steps(4) infinite; }
    @keyframes gira { to { transform: rotate(360deg); } }
  `,
})
export class Bolinha {
  /** Tamanho da bolinha em pixels. */
  readonly tamanho = input(20);
  /** Cor da bolinha. */
  readonly cor = input('#c6e03a');
  /** Se `true`, a bolinha gira (rolando). */
  readonly girando = input(false);
}
