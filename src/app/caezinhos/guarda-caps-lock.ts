import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * ⇪ Aviso de Caps Lock: ao digitar a senha com o Caps Lock ligado, o cão
 * late e mostra o aviso (usa `KeyboardEvent.getModifierState('CapsLock')`).
 */
@Component({
  selector: 'app-guarda-caps-lock',
  imports: [MiniCao],
  template: `
    <label>Senha
      <input type="password" (keydown)="ver($event)" (keyup)="ver($event)" (blur)="caps.set(false)" aria-describedby="aviso-caps" />
    </label>
    <div class="linha">
      <span id="aviso-caps" role="status">{{ caps() ? '⇪ Caps Lock está ligado!' : '' }}</span>
      <app-mini-cao [acao]="caps() ? 'latir' : 'deitar'" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" [tamanho]="80" />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; gap: 8px; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; font-size: 13px; }
    label { display: flex; flex-direction: column; gap: 3px; font-weight: 800; }
    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }
    .linha { display: flex; align-items: end; justify-content: space-between; }
    span { font-weight: 800; color: #b91c1c; }
  `,
})
export class GuardaCapsLock {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly caps = signal(false);

  protected ver(e: KeyboardEvent): void {
    this.caps.set(!!e.getModifierState?.('CapsLock'));
  }
}
