import { Component, effect, input, signal } from '@angular/core';
import { ACOES, AcaoMini, Acessorio, MiniCao, Orelhas } from '../compartilhado/mini-cao';
import { NOMES_PELAGENS, NomePelagem, PELAGENS, ROTULOS_PELAGENS } from '../compartilhado/cores';

/**
 * 🎨 Monte seu cãozinho: escolha pelagem, cores, orelhas, acessório e o que
 * ele está fazendo. O código para usar exatamente esse cão aparece embaixo.
 */
@Component({
  selector: 'app-cao-personalizado',
  imports: [MiniCao],
  template: `
    <div class="cao">
      <app-mini-cao [acao]="acao()" [pelagem]="pel()" [cor]="corPelo() || cor()" [corDetalhe]="detalhe()"
        [orelhas]="orelhas()" [acessorio]="acessorio()" [corColeira]="coleira()" [tamanho]="tamanho()" />
    </div>
    <div class="painel">
      <label>Pelagem
        <select [value]="pel()" (change)="pel.set($any($event.target).value); corPelo.set(''); detalhe.set('')">
          @for (p of pelagens; track p) { <option [value]="p">{{ rotulos[p] }}</option> }
        </select>
      </label>
      <label>Ação
        <select [value]="acao()" (change)="acao.set($any($event.target).value)">
          @for (a of acoes; track a) { <option [value]="a">{{ a }}</option> }
        </select>
      </label>
      <label>Orelhas
        <select [value]="orelhas()" (change)="orelhas.set($any($event.target).value)">
          <option value="dobradas">dobradas</option><option value="em-pe">em pé</option><option value="caidas">caídas</option>
        </select>
      </label>
      <label>Acessório
        <select [value]="acessorio()" (change)="acessorio.set($any($event.target).value)">
          <option value="nenhum">nenhum</option><option value="coleira">coleira</option><option value="lenco">lenço</option><option value="arreio-guia">arreio de guia</option>
        </select>
      </label>
      <label>Pelo <input type="color" [value]="corPelo() || cor() || base(pel()).cor" (input)="corPelo.set($any($event.target).value)" /></label>
      <label>Detalhe <input type="color" [value]="detalhe() || base(pel()).detalhe" (input)="detalhe.set($any($event.target).value)" /></label>
      <label>Coleira <input type="color" [value]="coleira()" (input)="coleira.set($any($event.target).value)" /></label>
    </div>
    <code>{{ codigo() }}</code>
  `,
  styles: `
    :host { display: grid; grid-template-columns: auto 1fr; grid-template-rows: 1fr auto; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }
    .cao { display: flex; align-items: center; justify-content: center; min-width: 120px; }
    .painel { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 8px; align-content: center; }
    label { display: flex; flex-direction: column; gap: 2px; font-weight: 700; }
    select { font: inherit; padding: 2px; border-radius: 6px; border: 1px solid #0003; }
    input[type=color] { width: 100%; height: 22px; border: none; padding: 0; background: none; }
    code { grid-column: 1 / -1; background: #0001; padding: 4px 6px; border-radius: 6px; font-size: 11px; overflow-wrap: anywhere; }
  `,
})
export class CaoPersonalizado {
  /** Pelagem inicial. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor do pelo inicial (vazio = a da pelagem). */
  readonly cor = input('');
  /** Largura do cão na prévia. */
  readonly tamanho = input(120);

  protected readonly pelagens = NOMES_PELAGENS;
  protected readonly rotulos = ROTULOS_PELAGENS;
  protected readonly acoes = ACOES;
  protected readonly base = (p: NomePelagem) => PELAGENS[p];
  protected readonly pel = signal<NomePelagem>('caramelo');
  protected readonly acao = signal<AcaoMini>('abanar-rabo');
  protected readonly orelhas = signal<Orelhas>('dobradas');
  protected readonly acessorio = signal<Acessorio>('coleira');
  protected readonly corPelo = signal('');
  protected readonly detalhe = signal('');
  protected readonly coleira = signal('#e63946');

  protected codigo(): string {
    const at = [`acao="${this.acao()}"`, `pelagem="${this.pel()}"`];
    const c = this.corPelo() || this.cor();
    if (c) at.push(`cor="${c}"`);
    if (this.detalhe()) at.push(`corDetalhe="${this.detalhe()}"`);
    if (this.orelhas() !== 'dobradas') at.push(`orelhas="${this.orelhas()}"`);
    if (this.acessorio() !== 'nenhum') at.push(`acessorio="${this.acessorio()}"`, `corColeira="${this.coleira()}"`);
    return `<app-mini-cao ${at.join(' ')} />`;
  }

  constructor() {
    effect(() => this.pel.set(this.pelagem()));
  }
}
