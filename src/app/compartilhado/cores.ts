/**
 * 🎨 PELAGENS
 *
 * Cada pelagem define as cores de um cão de verdade:
 * - `cor`      → cor principal do pelo
 * - `detalhe`  → cor do peito/patinhas claras, das manchas ou da "capa" preta
 * - `padrao`   → desenho do pelo (veja `Padrao` em pixel-cao.ts)
 * - `olhos`    → cor dos olhos
 * - `contorno` → cor do traço em volta do desenho
 * - `nariz`    → cor da trufa (narizinho)
 *
 * A base é o CARAMELO, o vira-lata mais famoso do Brasil.
 * Todos os cães aceitam `pelagem="preto"` (ou outra) e, se quiser,
 * `cor`, `corDetalhe` e `corOlhos` para personalizar.
 */
import { Padrao } from './pixel-cao';

export type NomePelagem = 'caramelo' | 'mascarado' | 'preto' | 'branco' | 'malhado' | 'capa-preta' | 'chocolate' | 'cinza';

export interface Pelagem {
  cor: string;
  detalhe: string;
  padrao: Padrao;
  olhos: string;
  contorno: string;
  nariz: string;
}

export const PELAGENS: Record<NomePelagem, Pelagem> = {
  caramelo: { cor: '#d98c3a', detalhe: '#fbeedd', padrao: 'peito-branco', olhos: '#2a160c', contorno: '#3b1f0c', nariz: '#22140e' },
  mascarado: { cor: '#c98b45', detalhe: '#2b1d16', padrao: 'mascara', olhos: '#2a160c', contorno: '#2b1a10', nariz: '#120c0a' },
  preto: { cor: '#2a2523', detalhe: '#f2ede6', padrao: 'peito-branco', olhos: '#7a4a1e', contorno: '#0c0a0a', nariz: '#0c0a0a' },
  branco: { cor: '#f6f1ea', detalhe: '#e9dccb', padrao: 'liso', olhos: '#2a160c', contorno: '#5a4636', nariz: '#2a1d18' },
  malhado: { cor: '#f6f1ea', detalhe: '#3a2c26', padrao: 'malhado', olhos: '#2a160c', contorno: '#2e221c', nariz: '#2a1d18' },
  'capa-preta': { cor: '#c97b34', detalhe: '#2b2321', padrao: 'capa-preta', olhos: '#2a160c', contorno: '#160f0c', nariz: '#120c0a' },
  chocolate: { cor: '#6e4127', detalhe: '#f0e0cc', padrao: 'peito-branco', olhos: '#c98a2e', contorno: '#2a160c', nariz: '#3a2216' },
  cinza: { cor: '#8f9098', detalhe: '#ecebef', padrao: 'peito-branco', olhos: '#4b3a22', contorno: '#2b2c33', nariz: '#2b2c33' },
};

/** Lista com o nome de todas as pelagens, na ordem de exibição. */
export const NOMES_PELAGENS = Object.keys(PELAGENS) as NomePelagem[];

/** Nomes "bonitos" para mostrar na tela. */
export const ROTULOS_PELAGENS: Record<NomePelagem, string> = {
  caramelo: 'Caramelo',
  mascarado: 'Caramelo de máscara',
  preto: 'Pretinho',
  branco: 'Branquinho',
  malhado: 'Malhado',
  'capa-preta': 'Preto e caramelo',
  chocolate: 'Chocolate',
  cinza: 'Cinza',
};

/**
 * Junta uma pelagem pronta com cores personalizadas.
 * Valores vazios ('') mantêm a cor original da pelagem.
 */
export function montarPelagem(nome: NomePelagem, cor = '', detalhe = '', olhos = ''): Pelagem {
  const base = PELAGENS[nome] ?? PELAGENS.caramelo;
  return { ...base, cor: cor || base.cor, detalhe: detalhe || base.detalhe, olhos: olhos || base.olhos };
}

/** Sorteia o nome de uma pelagem. */
export function pelagemAleatoria(): NomePelagem {
  return NOMES_PELAGENS[Math.floor(Math.random() * NOMES_PELAGENS.length)];
}

/** Escurece (fator < 1) ou clareia (fator > 1) uma cor hexadecimal. */
export function ajustarCor(hex: string, fator: number): string {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!m) return hex; // cores CSS por nome ficam como estão
  const canal = (v: string) => Math.max(0, Math.min(255, Math.round(parseInt(v, 16) * fator)));
  return '#' + [m[1], m[2], m[3]].map((v) => canal(v).toString(16).padStart(2, '0')).join('');
}

/** `true` se a cor (hex) for escura. */
export function ehCorEscura(hex: string): boolean {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!m) return false;
  const [r, g, b] = [m[1], m[2], m[3]].map((v) => parseInt(v, 16));
  return r * 0.3 + g * 0.59 + b * 0.11 < 70;
}
