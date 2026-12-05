import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { AcaoMini, MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🚪 Portão de login com cão de guarda: cada senha errada ele late; depois
 * de 3 erros o formulário trava por alguns segundos (com contagem
 * regressiva) e ele fica rosnando. Senha certa: ele rola de alegria.
 * (A senha da demonstração é `osso123`.)
 */
@Component({
  selector: 'app-guarda-login',
  imports: [MiniCao],
  template: `
    <form (submit)="entrar($event, s.value); s.value = ''">
      <input type="text" value="caramelo" aria-label="Usuário" [disabled]="travado() > 0" />
      <input #s type="password" placeholder="senha (osso123)" aria-label="Senha" [disabled]="travado() > 0" />
      <button type="submit" [disabled]="travado() > 0">{{ travado() > 0 ? '🔒 ' + travado() + ' s' : 'Entrar' }}</button>
    </form>
    <div class="cao">
      <span role="alert" class="msg">{{ mensagem() }}</span>
      <app-mini-cao [acao]="acao()" [pelagem]="pelagem()" [cor]="cor()" orelhas="em-pe" acessorio="coleira" corColeira="#111" [tamanho]="90" />
    </div>
  `,
  styles: `
    :host { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }
    form { display: flex; flex-direction: column; gap: 6px; }
    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }
    button { font: inherit; font-weight: 800; border: none; border-radius: 8px; background: #7c2d12; color: #fff; padding: 6px; cursor: pointer; }
    button:disabled { background: #999; }
    .cao { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .msg { font-weight: 800; min-height: 1.3em; text-align: center; max-width: 150px; }
  `,
})
export class GuardaLogin {
  /** Pelagem do cão de guarda. */
  readonly pelagem = input<NomePelagem>('capa-preta');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Senha correta da demonstração. */
  readonly senhaCerta = input('osso123');
  /** Tentativas antes de travar. */
  readonly tentativas = input(3);

  protected readonly erros = signal(0);
  protected readonly travado = signal(0);
  protected readonly ok = signal(false);
  protected readonly latindo = signal(false);
  protected readonly mensagem = signal('');
  protected readonly acao = computed<AcaoMini>(() => (this.ok() ? 'rolar' : this.travado() > 0 ? 'rosnar' : this.latindo() ? 'latir' : 'sentar'));
  private timers: number[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected entrar(e: Event, senha: string): void {
    e.preventDefault();
    if (senha === this.senhaCerta()) {
      this.erros.set(0);
      this.ok.set(true);
      this.mensagem.set('🦴 Bem-vindo!');
      this.timers.push(window.setTimeout(() => { this.ok.set(false); this.mensagem.set(''); }, 3500));
      return;
    }
    this.erros.update((n) => n + 1);
    this.latindo.set(true);
    this.timers.push(window.setTimeout(() => this.latindo.set(false), 1500));
    const resta = this.tentativas() - this.erros();
    this.mensagem.set(resta > 0 ? `Au! Senha errada (${resta} tentativa${resta > 1 ? 's' : ''})` : 'Grrr! Travado.');
    if (resta <= 0) {
      this.travado.set(10);
      const conta = () => {
        this.travado.update((t) => t - 1);
        if (this.travado() > 0) this.timers.push(window.setTimeout(conta, 1000));
        else { this.erros.set(0); this.mensagem.set(''); }
      };
      this.timers.push(window.setTimeout(conta, 1000));
    }
  }
}
