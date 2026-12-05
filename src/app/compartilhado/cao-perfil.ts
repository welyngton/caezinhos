import { Component, computed, input } from '@angular/core';
import { NomePelagem } from './cores';
import { MiniCao } from './mini-cao';
import { AcaoMini, Acessorio, LARGURA, Orelhas } from './pixel-cao';

/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida). */
export type Marcha = 'andar' | 'trote' | 'galope';

/**
 * Quantos "corpos" (larguras do sprite) o cão anda por segundo em cada
 * marcha, com `velocidade = 1`. Vem do tamanho da passada no sprite:
 * andar = 7 px por ciclo (1 ciclo/s), trote = 9 px × 1,83 ciclo/s,
 * galope ≈ 6 px por quadro de apoio × 14 quadros/s (≈ 82 px/s, como a galga Maggie).
 */
const CORPOS_POR_SEGUNDO: Record<Marcha, number> = { andar: 7 / LARGURA, trote: 16.5 / LARGURA, galope: 82 / LARGURA };

/**
 * Converte uma velocidade em pixels/segundo no multiplicador de passadas
 * (input `velocidade`), para as patas acompanharem o chão sem "patinar".
 */
export function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {
  return Math.max(pxPorSegundo / (CORPOS_POR_SEGUNDO[marcha] * tamanho), 0.2);
}

/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de cão. */
export function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {
  const corposPorSegundo = pxPorSegundo / tamanho;
  return corposPorSegundo < 0.35 ? 'andar' : corposPorSegundo < 1 ? 'trote' : 'galope';
}

/** Ação do sprite para cada marcha. */
export const ACAO_DA_MARCHA: Record<Marcha, AcaoMini> = { andar: 'andar', trote: 'trotar', galope: 'galopar' };

/**
 * 🐕 Cãozinho de PERFIL que se desloca: escolhe sozinho a marcha certa
 * (passo, trote ou galope) para a velocidade em px/s e acerta o ritmo das
 * patas com o chão. Quando `pxPorSegundo` é 0, fica na `acaoParado`.
 */
@Component({
  selector: 'app-cao-perfil',
  imports: [MiniCao],
  template: `
    <app-mini-cao
      [acao]="acao()" [velocidade]="ritmo()" [tamanho]="tamanho()" [espelhar]="espelhar()"
      [pelagem]="pelagem()" [cor]="cor()" [orelhas]="orelhas()" [acessorio]="acessorio()" [corColeira]="corColeira()"
    />
  `,
  styles: `:host { display: inline-block; line-height: 0; }`,
})
export class CaoPerfil {
  /** Pelagem do cão. */
  readonly pelagem = input<NomePelagem>('caramelo');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Formato das orelhas. */
  readonly orelhas = input<Orelhas>('dobradas');
  /** Acessório desenhado no cão. */
  readonly acessorio = input<Acessorio>('nenhum');
  /** Cor da coleira / lenço. */
  readonly corColeira = input('#e63946');
  /** Largura do cão em pixels. */
  readonly tamanho = input(90);
  /** Velocidade de deslocamento em px/s (0 = parado). */
  readonly pxPorSegundo = input(0);
  /** Ação quando está parado. */
  readonly acaoParado = input<AcaoMini>('parado');
  /** Ação ao se mover no lugar da marcha automática (ex.: `farejar`). Vazio = automática. */
  readonly acaoMovendo = input<AcaoMini | ''>('');
  /** Se `true`, olha para a esquerda. */
  readonly espelhar = input(false);

  protected readonly marcha = computed(() => marchaPara(Math.abs(this.pxPorSegundo()), this.tamanho()));
  protected readonly acao = computed(() => (Math.abs(this.pxPorSegundo()) < 1 ? this.acaoParado() : this.acaoMovendo() || ACAO_DA_MARCHA[this.marcha()]));
  protected readonly ritmo = computed(() =>
    Math.abs(this.pxPorSegundo()) < 1 ? 1 : ritmoDasPatas(Math.abs(this.pxPorSegundo()), this.tamanho(), this.acaoMovendo() ? 'andar' : this.marcha()),
  );
}
