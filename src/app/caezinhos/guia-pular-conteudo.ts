import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * ⏭️ Link "Pular para o conteúdo" com cão-guia. O link fica escondido até
 * receber foco pelo teclado (aperte Tab dentro da caixa); aí ele aparece com
 * o cão-guia apontando o caminho. Ao ativar, o foco pula o menu e vai direto
 * para o conteúdo principal, como manda a WCAG (critério 2.4.1).
 */
@Component({
  selector: 'app-guia-pular-conteudo',
  imports: [MiniCao],
  template: `
    <a class="pular" href="#" (click)="pular($event, principal)" (focus)="visivel.set(true)" (blur)="visivel.set(false)">
      <app-mini-cao acao="trotar" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="56" />
      {{ texto() }}
    </a>
    <nav aria-label="Menu de exemplo"><a href="#" (click)="$event.preventDefault()">Início</a> <a href="#" (click)="$event.preventDefault()">Ração</a> <a href="#" (click)="$event.preventDefault()">Brinquedos</a> <a href="#" (click)="$event.preventDefault()">Contato</a></nav>
    <main #principal tabindex="-1" [class.chegou]="chegou()">
      <strong>Conteúdo principal</strong>
      <p>{{ chegou() ? '🦮 Chegamos! O foco pulou o menu.' : 'Clique na caixa e aperte Tab para ver o link escondido.' }}</p>
    </main>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    .pular { position: absolute; left: 10px; top: -80px; display: flex; align-items: center; gap: 8px; background: #1d4ed8; color: #fff; font-weight: 800; padding: 4px 12px 4px 4px; border-radius: 10px; text-decoration: none; transition: top .2s; z-index: 2; }
    .pular:focus { top: 8px; outline: 3px solid #fbbf24; }
    nav { display: flex; gap: 10px; padding: 8px; background: #0001; border-radius: 8px; margin-top: 64px; }
    nav a { color: inherit; }
    main { margin-top: 10px; padding: 8px; border-radius: 8px; border: 2px dashed #0003; }
    main.chegou { border: 3px solid #1d4ed8; }
    main:focus { outline: none; }
    p { margin: 4px 0 0; }
  `,
})
export class GuiaPularConteudo {
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Texto do link. */
  readonly texto = input('Pular para o conteúdo');

  protected readonly visivel = signal(false);
  protected readonly chegou = signal(false);

  protected pular(e: Event, alvo: HTMLElement): void {
    e.preventDefault();
    alvo.focus();
    this.chegou.set(true);
    setTimeout(() => this.chegou.set(false), 2500);
  }
}
