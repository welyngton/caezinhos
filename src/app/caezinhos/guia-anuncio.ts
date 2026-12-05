import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 📣 Mensagem com `aria-live`: o cão-guia traz o aviso trotando até o meio
 * da caixa. O texto entra numa região `role="status"`, então leitores de
 * tela anunciam a mensagem sem roubar o foco de quem está usando a página.
 */
@Component({
  selector: 'app-guia-anuncio',
  imports: [CaoPerfil],
  template: `
    <div class="aviso" role="status" aria-live="polite">{{ chegou() ? mensagem() : '' }}</div>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()"
      acaoParado="abanar-rabo" acessorio="arreio-guia" orelhas="caidas" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="72" />
    <button type="button" (click)="avisar()">📨 Enviar aviso</button>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .aviso { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); background: #1d4ed8; color: #fff; font-weight: 800; padding: 4px 12px; border-radius: 8px; white-space: nowrap; }
    .aviso:empty { display: none; }
    .cao { position: absolute; left: 0; bottom: 44px; }
    button { position: absolute; left: 10px; bottom: 8px; font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 4px 12px; cursor: pointer; }
  `,
})
export class GuiaAnuncio {
  /** Texto do aviso. */
  readonly mensagem = input('✅ Seu cadastro foi salvo!');
  /** Pelagem do cão-guia. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly x = signal(-100);
  protected readonly v = signal(0);
  protected readonly chegou = signal(false);
  private alvo = -100;
  private timer = 0;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    this.timer = window.setTimeout(() => this.avisar(), 800);
    criarLoop((dt) => {
      const d = this.alvo - this.x();
      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * 90;
      this.v.set(v);
      this.x.update((x) => x + v * dt);
      if (!v && this.alvo > 0 && !this.chegou()) {
        this.chegou.set(true);
        this.timer = window.setTimeout(() => { this.chegou.set(false); this.alvo = (this.host.clientWidth || 400) + 20; }, 2500);
      }
      if (this.x() > (this.host.clientWidth || 400)) { this.x.set(-100); this.alvo = -100; }
    });
  }

  protected avisar(): void {
    this.x.set(-90);
    this.chegou.set(false);
    this.alvo = (this.host.clientWidth || 400) / 2 - 36;
  }
}
