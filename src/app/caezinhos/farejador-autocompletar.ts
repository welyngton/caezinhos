import { Component, computed, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { normalizar } from '../compartilhado/comandos';

/**
 * 🎯 Autocompletar com "busca!": o cão traz na boca a melhor sugestão
 * para o que você está digitando. Tab ou → aceita a sugestão. Segue o
 * padrão ARIA de combobox (`role="combobox"` + `aria-autocomplete="inline"`).
 */
@Component({
  selector: 'app-farejador-autocompletar',
  imports: [MiniCao],
  template: `
    <div class="campo">
      <span class="fantasma" aria-hidden="true"><span class="digitado">{{ texto() }}</span>{{ resto() }}</span>
      <input role="combobox" aria-autocomplete="inline" aria-expanded="false" aria-label="Raça" [value]="texto()"
        (input)="texto.set($any($event.target).value)" (keydown)="tecla($event)" placeholder="Digite uma raça…" />
    </div>
    <div class="cao">
      <app-mini-cao [acao]="sugestao() ? 'carregar-bola' : 'sentar'" [velocidade]="sugestao() ? 0.6 : 1" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="72" />
      @if (sugestao()) { <span class="placa">{{ sugestao() }} <kbd>Tab</kbd></span> }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; gap: 10px; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; font-size: 14px; }
    .campo { position: relative; }
    input, .fantasma { font: inherit; padding: 6px 10px; border-radius: 8px; width: 100%; box-sizing: border-box; border: 2px solid #0e7490; }
    input { position: relative; background: transparent; }
    .fantasma { position: absolute; inset: 0; color: #0005; background: #fff; white-space: pre; overflow: hidden; }
    .digitado { color: transparent; }
    .cao { display: flex; align-items: end; gap: 8px; }
    .placa { background: #fff; border-radius: 8px; padding: 2px 8px; font-weight: 800; }
    kbd { font-size: 10px; border: 1px solid #0004; border-radius: 3px; padding: 0 3px; }
  `,
})
export class FarejadorAutocompletar {
  /** Palavras que podem ser sugeridas. */
  readonly opcoes = input(['Vira-lata caramelo', 'Labrador', 'Pastor-alemão', 'Golden retriever', 'Beagle', 'Dachshund', 'Border collie', 'Poodle', 'Pinscher', 'Shih-tzu']);
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly texto = signal('');
  protected readonly sugestao = computed(() => {
    const t = normalizar(this.texto());
    return t ? this.opcoes().find((o) => normalizar(o).startsWith(t)) ?? '' : '';
  });
  protected readonly resto = computed(() => this.sugestao().slice(this.texto().length));

  protected tecla(e: KeyboardEvent): void {
    if ((e.key === 'Tab' || e.key === 'ArrowRight') && this.resto()) {
      e.preventDefault();
      this.texto.set(this.sugestao());
    }
  }
}
