/**
 * Gera `src/app/codigos.gerados.ts` com:
 *  - o código-fonte de cada componente de `src/app/caezinhos` e `src/app/compartilhado`
 *    (exibido nas caixinhas do site);
 *  - a lista de parâmetros (inputs) de cada componente, extraída dos
 *    comentários `/** ... *\/` que ficam logo acima de cada `input(...)`.
 *
 * Assim a documentação dos parâmetros nunca fica desatualizada em relação ao código.
 * Roda automaticamente antes de `npm start` e `npm run build`.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pastas = ['src/app/caezinhos', 'src/app/compartilhado'];

/** Descobre o tipo de um input a partir do genérico ou do valor padrão. */
function deduzirTipo(generico, padrao, fonte) {
  if (generico) {
    // Se for um alias definido no mesmo arquivo (ex.: `type LadoEspiao = 'cima' | ...`), mostra os valores
    const nome = generico.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const alias = fonte.match(new RegExp(`type ${nome}\\s*=\\s*([^;]+);`));
    return alias ? alias[1].trim() : generico;
  }
  if (/^['"`]/.test(padrao)) return 'string';
  if (/^(true|false)$/.test(padrao)) return 'boolean';
  if (/^-?[\d.]+$/.test(padrao)) return 'number';
  if (padrao.startsWith('[')) return 'string[]';
  return 'unknown';
}

/** Extrai `{ nome, tipo, padrao, descricao }` de cada input documentado. */
function extrairParametros(fonte) {
  // Comentário /** ... */ (sem atravessar outro "*/") seguido de `readonly nome = input<T>(padrão);`
  const regex = /\/\*\*((?:[^*]|\*(?!\/))*)\*\/\s*readonly (\w+) = input(?:<(.+?)>)?\(([\s\S]*?)\);/g;
  return [...fonte.matchAll(regex)].map(([, doc, nome, generico, padrao]) => ({
    nome,
    tipo: deduzirTipo(generico, padrao.trim(), fonte),
    padrao: padrao.replace(/\s+/g, ' ').trim(),
    descricao: doc.replace(/^\s*\*\s?/gm, '').replace(/\s+/g, ' ').trim(),
  }));
}

const codigos = {};
for (const pasta of pastas) {
  for (const arquivo of readdirSync(join(raiz, pasta)).filter((a) => a.endsWith('.ts')).sort()) {
    const fonte = readFileSync(join(raiz, pasta, arquivo), 'utf8');
    codigos[arquivo] = { pasta, fonte, parametros: extrairParametros(fonte) };
  }
}

const saida = `// ⚠️ ARQUIVO GERADO AUTOMATICAMENTE por scripts/gerar-codigos.mjs — não edite à mão.
import { CodigoFonte } from './vitrine/tipos';

export const CODIGOS: Record<string, CodigoFonte> = ${JSON.stringify(codigos, null, 2)};
`;
writeFileSync(join(raiz, 'src/app/codigos.gerados.ts'), saida);
console.log(`🐶 ${Object.keys(codigos).length} arquivos de código gerados em src/app/codigos.gerados.ts`);
