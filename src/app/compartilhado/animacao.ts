import { DestroyRef, inject } from '@angular/core';

/**
 * Cria um laço de animação com `requestAnimationFrame`.
 *
 * - `passo(dt)` é chamado a cada quadro; `dt` é o tempo (em segundos)
 *   desde o quadro anterior, limitado a 0,05s para evitar "saltos"
 *   quando a aba fica em segundo plano.
 * - O laço é cancelado automaticamente quando o componente é destruído.
 *
 * ⚠️ Precisa ser chamado num contexto de injeção (construtor ou
 * inicialização de campo de um componente), por causa do `inject()`.
 */
export function criarLoop(passo: (dt: number) => void): void {
  const destroyRef = inject(DestroyRef);
  let id = 0;
  let ultimo = performance.now();

  const quadro = (agora: number) => {
    const dt = Math.min((agora - ultimo) / 1000, 0.05);
    ultimo = agora;
    passo(dt);
    id = requestAnimationFrame(quadro);
  };

  id = requestAnimationFrame(quadro);
  destroyRef.onDestroy(() => cancelAnimationFrame(id));
}

/**
 * Interpolação linear: aproxima `de` em direção a `para`.
 * `fator` = 0 não se move, 1 chega instantaneamente.
 */
export function lerp(de: number, para: number, fator: number): number {
  return de + (para - de) * fator;
}

/** Limita `valor` ao intervalo [min, max]. */
export function limitar(valor: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, valor));
}

/** Número aleatório entre `min` e `max`. */
export function aleatorio(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
