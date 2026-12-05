import { Component, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';
import { CaoPerfil } from '../compartilhado/cao-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { normalizar } from '../compartilhado/comandos';

/**
 * 👃 Busca com cão farejador: digite no campo e a lista é filtrada (sem
 * ligar para acentos). O farejador anda de nariz no chão ao longo dos
 * resultados e para, latindo, no primeiro que encontrar.
 */
@Component({
  selector: 'app-farejador-busca',
  imports: [CaoPerfil],
  template: `
    <input type="search" placeholder="Fareje: osso, bola, chinelo…" aria-label="Buscar" (input)="termo.set($any($event.target).value)" />
    <ul aria-live="polite">
      @for (item of itens(); track item) {
        <li #it [class.achou]="achados().includes(item)" [class.some]="termo() && !achados().includes(item)">{{ item }}</li>
      }
    </ul>
    <app-cao-perfil class="cao" [style.transform]="'translateX(' + x() + 'px)'" [pxPorSegundo]="v()" [espelhar]="v() < 0" acaoMovendo="farejar"
      [acaoParado]="termo() ? (achados().length ? 'latir' : 'inclinar-cabeca') : 'sentar'" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="64" orelhas="caidas" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }
    input { width: 100%; box-sizing: border-box; font: inherit; font-size: 13px; padding: 6px 10px; border-radius: 999px; border: 2px solid #0e7490; }
    ul { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 8px 0; }
    li { padding: 2px 8px; border-radius: 999px; background: #fff; border: 1px solid #0002; transition: opacity .2s; }
    li.some { opacity: .25; }
    li.achou { background: #fde68a; border-color: #b45309; font-weight: 800; }
    .cao { position: absolute; left: 0; bottom: 8px; }
  `,
})
export class FarejadorBusca {
  /** Itens pesquisáveis. */
  readonly itens = input(['Osso', 'Bolinha', 'Chinelo', 'Petisco', 'Frisbee', 'Pelúcia', 'Coleira', 'Ração', 'Graveto', 'Meia', 'Tênis', 'Corda']);
  /** Pelagem do farejador. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');

  protected readonly termo = signal('');
  protected readonly achados = computed(() => {
    const t = normalizar(this.termo());
    return t ? this.itens().filter((i) => normalizar(i).includes(t)) : [];
  });
  protected readonly x = signal(0);
  protected readonly v = signal(0);
  private readonly els = viewChildren<ElementRef<HTMLElement>>('it');
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    criarLoop((dt) => {
      const primeiro = this.achados()[0];
      const el = primeiro ? this.els()[this.itens().indexOf(primeiro)]?.nativeElement : null;
      const h = this.host.getBoundingClientRect();
      const alvo = el ? el.getBoundingClientRect().left - h.left + el.offsetWidth / 2 - 50 : 10;
      const d = alvo - this.x();
      const v = Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(60, Math.abs(d) * 2 + 12);
      this.v.set(v);
      this.x.update((x) => x + v * dt);
    });
  }
}
