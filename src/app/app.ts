import { Component, computed, signal } from '@angular/core';
import { EXEMPLOS } from './catalogo';
import { Categoria } from './vitrine/tipos';
import { CaixaExemplo } from './vitrine/caixa-exemplo';
import { OlhosSeguemMouse } from './caezinhos/olhos-seguem-mouse';
import { Matilha } from './caezinhos/matilha';

/**
 * Página principal: cabeçalho, filtro por categoria e a grade de caixinhas.
 */
@Component({
  selector: 'app-root',
  imports: [CaixaExemplo, OlhosSeguemMouse, Matilha],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly exemplos = EXEMPLOS;

  /** Categorias na ordem em que aparecem no catálogo. */
  protected readonly categorias = [...new Set(EXEMPLOS.map((e) => e.categoria))];

  /** Categoria escolhida no filtro (`null` = todas). */
  protected readonly filtro = signal<Categoria | null>(null);

  protected readonly visiveis = computed(() => {
    const f = this.filtro();
    return f ? this.exemplos.filter((e) => e.categoria === f) : this.exemplos;
  });

  protected contar(categoria: Categoria): number {
    return this.exemplos.filter((e) => e.categoria === categoria).length;
  }
}
