import { AcaoMini } from './pixel-cao';

/**
 * 🗣️ Comandos de adestramento e a ação do sprite que cada um dispara.
 * `palavras` são os jeitos de falar/escrever o comando (sem acento).
 */
export interface Comando {
  nome: string;
  acao: AcaoMini;
  emoji: string;
  tecla: string;
  palavras: string[];
  /** Quanto tempo (s) o truque dura antes de voltar a sentar. */
  duracao: number;
}

export const COMANDOS: Comando[] = [
  { nome: 'Senta', acao: 'sentar', emoji: '🪑', tecla: 's', palavras: ['senta', 'sentar', 'sit'], duracao: 0 },
  { nome: 'Deita', acao: 'deitar', emoji: '🛏️', tecla: 'd', palavras: ['deita', 'deitar', 'down'], duracao: 0 },
  { nome: 'Rola', acao: 'rolar', emoji: '🔄', tecla: 'r', palavras: ['rola', 'rolar', 'roll'], duracao: 3.2 },
  { nome: 'Finge de morto', acao: 'fingir-de-morto', emoji: '💀', tecla: 'm', palavras: ['finge de morto', 'morto', 'bang', 'fingir'], duracao: 5 },
  { nome: 'Dá a pata', acao: 'dar-pata', emoji: '🐾', tecla: 'p', palavras: ['da a pata', 'pata', 'toca aqui', 'paw'], duracao: 3 },
  { nome: 'Pede', acao: 'pedir', emoji: '🙏', tecla: 'e', palavras: ['pede', 'pedir', 'implora', 'beg'], duracao: 3 },
  { nome: 'Fala', acao: 'latir', emoji: '🔊', tecla: 'f', palavras: ['fala', 'late', 'latir', 'speak'], duracao: 2 },
  { nome: 'Pula', acao: 'pular', emoji: '⤴️', tecla: 'j', palavras: ['pula', 'pular', 'hop', 'jump'], duracao: 0.8 },
  { nome: 'Brinca', acao: 'brincar', emoji: '🎉', tecla: 'b', palavras: ['brinca', 'brincar', 'play'], duracao: 3 },
  { nome: 'Uiva', acao: 'uivar', emoji: '🌕', tecla: 'u', palavras: ['uiva', 'uivar', 'canta', 'howl'], duracao: 3 },
  { nome: 'Fica', acao: 'parado', emoji: '✋', tecla: 'k', palavras: ['fica', 'ficar', 'stay', 'parado'], duracao: 0 },
];

/** Tira acentos e espaços extras para comparar o que a pessoa digitou. */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Procura o comando que combina com um texto (ou `undefined`). */
export function acharComando(texto: string): Comando | undefined {
  const t = normalizar(texto);
  if (!t) return undefined;
  return COMANDOS.find((c) => c.palavras.some((p) => t.includes(p)));
}
