import { Component, computed, input, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { Exemplo } from './tipos';
import { BlocoCodigo } from './bloco-codigo';
import { CODIGOS } from '../codigos.gerados';
import { NOMES_PELAGENS, NomePelagem, PELAGENS, ROTULOS_PELAGENS } from '../compartilhado/cores';

/**
 * Uma "caixinha" do catálogo: título, explicação, demonstração ao vivo,
 * tabela de parâmetros e o código do componente.
 *
 * A demo é renderizada com `NgComponentOutlet`, que recebe o componente
 * e os valores dos inputs definidos no catálogo.
 *
 * Se o componente tiver o input `pelagem`, a caixinha mostra botões para
 * trocar a pelagem e um seletor de cor personalizada, aplicados ao vivo.
 */
@Component({
  selector: 'app-caixa-exemplo',
  imports: [NgComponentOutlet, BlocoCodigo],
  templateUrl: './caixa-exemplo.html',
  styleUrl: './caixa-exemplo.css',
})
export class CaixaExemplo {
  readonly exemplo = input.required<Exemplo>();
  readonly numero = input(1);

  /** Para exemplos "alternáveis" (que agem na página inteira). */
  protected readonly ligado = signal(false);
  /** Incrementar este número recria a demo do zero (botão "Reiniciar"). */
  protected readonly versao = signal(0);

  protected readonly codigo = computed(() => CODIGOS[this.exemplo().arquivo]);
  /** Pelagem escolhida nos botões da caixinha (null = a do catálogo). */
  protected readonly pelagemEscolhida = signal<NomePelagem | null>(null);
  /** Cor personalizada escolhida no seletor ('' = nenhuma). */
  protected readonly corEscolhida = signal('');

  protected readonly opcoesPelagem = NOMES_PELAGENS.map((nome) => ({ nome, rotulo: ROTULOS_PELAGENS[nome], ...PELAGENS[nome] }));

  /** O componente aceita troca de pelagem? */
  protected readonly temPelagem = computed(() => !!this.codigo()?.parametros.some((p) => p.nome === 'pelagem'));

  /** Inputs de cada demo, já com a pelagem/cor escolhidas por cima. */
  protected readonly demos = computed(() => {
    const pelagem = this.pelagemEscolhida();
    const cor = this.corEscolhida();
    return (this.exemplo().demos ?? [{}]).map((entradas) => ({
      ...entradas,
      ...(pelagem ? { pelagem } : {}),
      ...(cor ? { cor } : {}),
    }));
  });

  protected escolherPelagem(nome: NomePelagem): void {
    this.pelagemEscolhida.set(nome);
    this.corEscolhida.set('');
  }

  protected escolherCor(evento: Event): void {
    this.corEscolhida.set((evento.target as HTMLInputElement).value);
  }

  protected limparCores(): void {
    this.pelagemEscolhida.set(null);
    this.corEscolhida.set('');
  }
  protected readonly mostrarDemo = computed(() => !this.exemplo().alternavel || this.ligado());
}
