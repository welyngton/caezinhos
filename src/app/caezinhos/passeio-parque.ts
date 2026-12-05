import { Component, input, signal } from '@angular/core';
import { MiniCao } from '../compartilhado/mini-cao';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';
import { ritmoDasPatas } from '../compartilhado/cao-perfil';

/**
 * 🌳 Passeio no parque: o cão fica no meio e o cenário passa por trás em
 * camadas (paralaxe: nuvens devagar, árvores mais rápido, chão no ritmo das
 * patas). A guia sai da coleira para fora da tela, como se o dono estivesse ali.
 */
@Component({
  selector: 'app-passeio-parque',
  imports: [MiniCao],
  template: `
    <div class="ceu" [style.background-position-x.px]="-x() * 0.1"></div>
    <div class="arvores" [style.background-position-x.px]="-x() * 0.5"></div>
    <div class="chao" [style.background-position-x.px]="-x()"></div>
    <svg class="guia" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M100 40 Q 60 10 0 0" fill="none" stroke="#e63946" stroke-width="2" /></svg>
    <app-mini-cao class="cao" [acao]="marcha()" [velocidade]="ritmo" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" acessorio="coleira" />
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#bae6fd, #e0f2fe); }
    .ceu, .arvores, .chao { position: absolute; left: 0; right: 0; }
    .ceu { top: 10px; height: 40px; background: radial-gradient(ellipse 30px 12px at 40px 20px, #fff 98%, transparent) 0 0 / 180px 40px repeat-x; }
    .arvores { bottom: 26px; height: 90px; background:
      radial-gradient(circle 26px at 40px 34px, #4d7c0f 98%, transparent) 0 0 / 140px 90px repeat-x,
      linear-gradient(90deg, transparent 36px, #78350f 36px 44px, transparent 44px) 0 0 / 140px 90px repeat-x; }
    .chao { bottom: 0; height: 30px; background: repeating-linear-gradient(90deg, #65a30d 0 18px, #4d7c0f 18px 22px); border-top: 4px solid #3f6212; }
    .guia { position: absolute; left: calc(50% + 20px); bottom: 58px; width: 50%; height: 50px; }
    .cao { position: absolute; left: calc(50% - 50px); bottom: 26px; }
  `,
})
export class PasseioParque {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo. */
  readonly cor = input('');
  /** Largura do cão em pixels. */
  readonly tamanho = input(100);
  /** `andar` (passeio calmo) ou `trotar` (passeio animado). */
  readonly marcha = input<'andar' | 'trotar'>('andar');

  protected readonly x = signal(0);
  protected ritmo = 1;

  constructor() {
    criarLoop((dt) => {
      // velocidade do chão = velocidade natural da marcha escolhida
      const v = (this.marcha() === 'andar' ? 7 / 36 : 16.5 / 36) * this.tamanho();
      this.ritmo = ritmoDasPatas(v, this.tamanho(), this.marcha() === 'andar' ? 'andar' : 'trote');
      this.x.update((x) => x + v * dt);
    });
  }
}
