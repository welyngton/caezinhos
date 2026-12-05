import { Component, computed, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔐 Medidor de força da senha com cão de guarda: senha fraca, ele ROSNA;
 * média, LATE avisando; forte, abana o rabo. A força conta tamanho,
 * maiúsculas, números e símbolos, e as dicas aparecem embaixo.
 */
@Component({
  selector: 'app-guarda-senha',
  imports: [MiniCao],
  template: `
    <div class="linha">
      <label>Senha <input type="password" autocomplete="new-password" (input)="senha.set($any($event.target).value)" aria-describedby="forca-senha" /></label>
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" acessorio="coleira" corColeira="#111" [tamanho]="84" />
    </div>
    <div class="barra"><span [style.width.%]="pontos() * 25" [style.background]="corBarra()"></span></div>
    <p id="forca-senha" aria-live="polite"><strong>{{ rotulo() }}</strong> {{ dica() }}</p>
  `,
  styles: `
    :host { display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; padding: 10px 14px; box-sizing: border-box; font-size: 13px; }
    .linha { display: flex; align-items: end; justify-content: space-between; gap: 10px; }
    label { display: flex; flex-direction: column; gap: 3px; font-weight: 800; flex: 1; }
    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }
    .barra { height: 8px; border-radius: 999px; background: #0001; margin-top: 8px; overflow: hidden; }
    .barra span { display: block; height: 100%; transition: width .2s, background .2s; }
    p { margin: 6px 0 0; min-height: 2.4em; }
  `,
})
export class GuardaSenha {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Tamanho mínimo da senha. */
  readonly minimo = input(10);

  protected readonly senha = signal('');
  protected readonly pontos = computed(() => {
    const s = this.senha();
    if (!s) return 0;
    let n = s.length >= this.minimo() ? 1 : 0;
    if (/[A-Z]/.test(s) && /[a-z]/.test(s)) n++;
    if (/\d/.test(s)) n++;
    if (/[^\w\s]/.test(s)) n++;
    return Math.max(n, 0.4);
  });
  protected readonly acao = computed<AcaoMini>(() => {
    const p = this.pontos();
    return !this.senha() ? 'sentar' : p < 2 ? 'rosnar' : p < 4 ? 'latir' : 'abanar-rabo';
  });
  protected readonly rotulo = computed(() => (!this.senha() ? 'Digite uma senha.' : this.pontos() < 2 ? '😠 Fraca!' : this.pontos() < 4 ? '🐕 Quase lá.' : '🦴 Forte! Pode passar.'));
  protected readonly corBarra = computed(() => (this.pontos() < 2 ? '#dc2626' : this.pontos() < 4 ? '#f59e0b' : '#16a34a'));
  protected readonly dica = computed(() => {
    const s = this.senha();
    if (!s) return '';
    const falta: string[] = [];
    if (s.length < this.minimo()) falta.push(`${this.minimo()}+ caracteres`);
    if (!(/[A-Z]/.test(s) && /[a-z]/.test(s))) falta.push('maiúsculas e minúsculas');
    if (!/\d/.test(s)) falta.push('um número');
    if (!/[^\w\s]/.test(s)) falta.push('um símbolo');
    return falta.length ? 'Falta: ' + falta.join(', ') + '.' : '';
  });
}
