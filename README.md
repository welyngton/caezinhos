# 🐶 Cãezinhos Animados

Mais de 100 animações de cachorrinhos em **pixel art** feitas com **Angular** (componentes standalone, signals, sem zone.js).
O vira-lata **caramelo** é a estrela, mas todas as animações aceitam outras pelagens e cores personalizadas.

👉 **Veja ao vivo:** https://welyngton.github.io/caezinhos/
🐈 **Site irmão:** [Gatinhos Animados](https://welyngton.github.io/gatinhos/) ([código](https://github.com/welyngton/gatinhos))

## O que tem

- **Mini sprites** (36 × 26 pixels) com 26 ações: andar, trotar, galopar, pular, sentar, deitar, rolar, fingir de morto, dar a pata, pedir, latir, rosnar, uivar, farejar, cavar, coçar, brincar, dormir, sacudir, espreguiçar, trazer a bolinha…
- **Cão real**: galope com silhuetas das fotos de Eadweard Muybridge (*Animal Locomotion*, 1887, domínio público).
- **Comandos**: painel de comandos, comandos pelo teclado, comando escrito, adestramento com petisco.
- **Cão-guia (acessibilidade)**: guia do foco, "pular para o conteúdo", leitura em voz alta, alto contraste, tamanho do texto, pausar animações, avisos com `aria-live`, passo a passo.
- **Cão de guarda (segurança)**: força da senha, login com bloqueio, botão perigoso que precisa ser segurado, código de verificação, área restrita, sessão expirando, Caps Lock, mostrar senha.
- **Farejador (busca)**: filtro de lista, localizar no texto, carregando, autocompletar, "carregar mais" cavando, nada encontrado.
- **Bolinha**: busca com física, arremesso por clique ou arrastando, perseguir o cursor, pegar no ar, cabo de guerra para atualizar.
- **Interface, mouse/teclado e cenas**: barra de progresso, spinner, abas, notificação, avaliação com ossinhos, 404, passeio no parque, corrida, agility, uivo para a lua…

## Movimento realista

Os quadros dos sprites foram montados em cima das pranchas de Muybridge com cães:

| Marcha | Prancha | Como as patas se movem |
| --- | --- | --- |
| Passo | 704 (mastim Dread) | sequência lateral: traseira, dianteira do mesmo lado, traseira do outro, dianteira |
| Trote | 705 | pares diagonais juntos, com um instante no ar |
| Galope | 709 (galga Maggie) | galope rotatório com dois voos (esticado e encolhido) |
| Pulo | 712 | agacha, impulso nas traseiras, voo, pouso nas dianteiras |

O componente `app-cao-perfil` escolhe a marcha pela velocidade e acerta o ritmo das patas com o deslocamento, para o cão não "patinar".

## Rodando

```bash
npm install
npm start          # http://localhost:4200
npm run build      # gera dist/caezinhos
```

## Estrutura

```
src/app/
  compartilhado/   pixel-cao.ts (motor dos sprites), mini-cao.ts, cao-perfil.ts, cao-frente.ts, cores.ts, galope-real.ts...
  caezinhos/       um arquivo por animação
  catalogo.ts      a lista de caixinhas da página
  vitrine/         caixinha de exemplo, bloco de código
scripts/gerar-codigos.mjs   gera a tabela de parâmetros e o código exibido a partir dos comentários /** */ de cada input
```

Para criar uma animação nova: crie `src/app/caezinhos/meu-cao.ts` (com um comentário `/** ... */` em cada `input()`) e adicione um item em `catalogo.ts`.

O site é publicado no GitHub Pages a cada push na `main` (`.github/workflows/deploy.yml`).
