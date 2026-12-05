import { Type } from '@angular/core';

/** Um parâmetro (input) de componente, extraído automaticamente do código. */
export interface Parametro {
  nome: string;
  tipo: string;
  padrao: string;
  descricao: string;
}

/** Código-fonte de um arquivo + seus parâmetros (gerado por scripts/gerar-codigos.mjs). */
export interface CodigoFonte {
  pasta: string;
  fonte: string;
  parametros: Parametro[];
}

/** Categorias usadas no filtro do topo da página. */
export type Categoria = 'Mini sprites' | 'Cão real' | 'Comandos' | 'Cão-guia' | 'Cão de guarda' | 'Farejador' | 'Bolinha' | 'Interface' | 'Mouse e teclado' | 'Cenas' | 'Base';

/** Descrição de uma caixinha de exemplo. */
export interface Exemplo {
  /** Identificador único (vira âncora na URL: #id). */
  id: string;
  titulo: string;
  categoria: Categoria;
  /** Explicação curta do que a animação faz e como. */
  descricao: string;
  /** Componente Angular que será exibido na demonstração. */
  componente: Type<unknown>;
  /** Nome do arquivo em src/app/caezinhos ou src/app/compartilhado (para mostrar o código). */
  arquivo: string;
  /** Trecho de HTML mostrando como usar o componente. */
  uso: string;
  /** Valores dos inputs de cada instância da demo. Padrão: uma instância sem inputs. */
  demos?: Record<string, unknown>[];
  /** Se `true`, a demo começa desligada e há um botão para ligar (para efeitos na página inteira). */
  alternavel?: boolean;
  /** Se `true`, as instâncias da demo ficam uma embaixo da outra (bom para cães que atravessam a caixa). */
  empilhar?: boolean;
  /** Altura da área de demonstração em px (padrão 230). */
  altura?: number;
}
