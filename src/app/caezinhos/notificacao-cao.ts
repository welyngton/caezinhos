import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 📰 Notificação entregue pelo cão: ele chega trotando com a mensagem
 * (como o cão que busca o jornal), larga o cartãozinho no canto, senta e,
 * quando você fecha, sai correndo.
 */
@Component({
  selector: 'app-notificacao-cao',
  imports: [CaoPerfil],
  template: `
    @if (cartao()) {
      <div class="toast" role="status">📰 {{ mensagem() }} <button type="button" (click)="fechar()" aria-label="Fechar">✕</button></div>
    }
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0"
      [acaoMovendo]="cartao() || v() < 0 ? '' : 'carregar-bola'" acaoParado="sentar" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="70" acessorio="coleira" />
    <button type="button" class="nova" (click)="chamar()">Nova notificação</button>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .toast { position: absolute; right: 10px; top: 10px; background: #fff; border-radius: 10px; padding: 8px 10px; font-weight: 700; font-size: 13px; box-shadow: 0 4px 12px #0002; animation: cai .3s; }
    .toast button { border: none; background: none; cursor: pointer; font-weight: 900; }
    @keyframes cai { from { transform: translateY(30px) scale(.4); opacity: 0; } }
    .cao { position: absolute; left: 0; bottom: 12px; }
    .nova { position: absolute; left: 10px; top: 10px; font: inherit; font-size: 12px; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 4px 10px; cursor: pointer; }
  `,
})
export class NotificacaoCao {
  /** Texto da notificação. */
  readonly mensagem = input('Você tem 3 novos amigos!');
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly x = signal(-90);
  protected readonly v = signal(0);
  protected readonly cartao = signal(false);
  private alvo = -90;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    this.timer = window.setTimeout(() => this.chamar(), 600);
    criarLoop((dt) => {
      const d = this.alvo - this.x();
      const v = Math.abs(d) < 3 ? 0 : Math.sign(d) * (d < 0 ? 200 : 70);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
      if (!v && this.alvo > 0 && !this.cartao()) this.cartao.set(true);
    });
  }

  protected chamar(): void {
    this.cartao.set(false);
    this.x.set(-90);
    this.alvo = (this.host.clientWidth || 400) - 120;
  }

  protected fechar(): void {
    this.cartao.set(false);
    this.alvo = -120;
  }
}
