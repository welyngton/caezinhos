import { Component, input } from '@angular/core';

/** 🐾 Uma pegada de cachorro em pixel art (almofada + 4 dedos, com marquinha de unha). */
@Component({
  selector: 'app-pegada',
  template: `
    <svg viewBox="0 0 9 10" [attr.width]="tamanho()" [attr.height]="tamanho() * 10 / 9" shape-rendering="crispEdges" aria-hidden="true">
      <path [attr.fill]="cor()" d="M1 3h2v2h-2zM6 3h2v2h-2zM2 0h2v2h-2zM5 0h2v2h-2zM3 5h3v1h1v3h-1v1h-3v-1h-1v-3h1z" />
    </svg>
  `,
  styles: `:host { display: inline-block; line-height: 0; } svg { display: block; }`,
})
export class Pegada {
  /** Largura em pixels. */
  readonly tamanho = input(18);
  /** Cor da pegada. */
  readonly cor = input('#7c4a1e');
}
