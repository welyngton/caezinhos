/**
 * 📚 CATÁLOGO DE EXEMPLOS
 *
 * Cada item aqui vira uma caixinha na página. Para criar um exemplo novo:
 *  1. crie o componente em `src/app/caezinhos/meu-cao.ts`
 *     (documente cada `input()` com um comentário `/** ... *\/`);
 *  2. adicione um item nesta lista apontando para ele.
 * A tabela de parâmetros, o seletor de pelagem e o código exibido são gerados sozinhos.
 */
import { Exemplo } from './vitrine/tipos';
import { MiniCao } from './compartilhado/mini-cao';
import { CaoFrente } from './compartilhado/cao-frente';
import { CaoPerfil } from './compartilhado/cao-perfil';
import { Bolinha } from './compartilhado/bolinha';
import { AcaoMini } from './compartilhado/pixel-cao';
import { CaoGalopeReal } from './caezinhos/cao-galope-real';
import { ComparacaoReal } from './caezinhos/comparacao-real';
import { MiniFolhaSprites } from './caezinhos/mini-folha-sprites';
import { MiniTamanhos } from './caezinhos/mini-tamanhos';
import { MiniPixelsGigantes } from './caezinhos/mini-pixels-gigantes';
import { DesfilePelagens } from './caezinhos/desfile-pelagens';
import { CaoPersonalizado } from './caezinhos/cao-personalizado';
import { CaoComandos } from './caezinhos/cao-comandos';
import { ComandosTeclado } from './caezinhos/comandos-teclado';
import { ComandoTexto } from './caezinhos/comando-texto';
import { AdestramentoPetisco } from './caezinhos/adestramento-petisco';
import { RotinaTruques } from './caezinhos/rotina-truques';
import { GuiaFoco } from './caezinhos/guia-foco';
import { GuiaPularConteudo } from './caezinhos/guia-pular-conteudo';
import { GuiaLeitor } from './caezinhos/guia-leitor';
import { GuiaContraste } from './caezinhos/guia-contraste';
import { GuiaTamanhoTexto } from './caezinhos/guia-tamanho-texto';
import { GuiaMovimento } from './caezinhos/guia-movimento';
import { GuiaAnuncio } from './caezinhos/guia-anuncio';
import { GuiaPassos } from './caezinhos/guia-passos';
import { GuardaSenha } from './caezinhos/guarda-senha';
import { GuardaBotaoPerigoso } from './caezinhos/guarda-botao-perigoso';
import { GuardaLogin } from './caezinhos/guarda-login';
import { GuardaCapsLock } from './caezinhos/guarda-caps-lock';
import { GuardaPatrulha } from './caezinhos/guarda-patrulha';
import { GuardaSessao } from './caezinhos/guarda-sessao';
import { GuardaPrivacidade } from './caezinhos/guarda-privacidade';
import { GuardaCodigo } from './caezinhos/guarda-codigo';
import { FarejadorBusca } from './caezinhos/farejador-busca';
import { FarejadorTexto } from './caezinhos/farejador-texto';
import { FarejadorCarregando } from './caezinhos/farejador-carregando';
import { FarejadorVazio } from './caezinhos/farejador-vazio';
import { FarejadorAutocompletar } from './caezinhos/farejador-autocompletar';
import { FarejadorCavar } from './caezinhos/farejador-cavar';
import { CaoBolinha } from './caezinhos/cao-bolinha';
import { BolinhaMouse } from './caezinhos/bolinha-mouse';
import { BolinhaPulo } from './caezinhos/bolinha-pulo';
import { CaboDeGuerra } from './caezinhos/cabo-de-guerra';
import { CaoSegueMouse } from './caezinhos/cao-segue-mouse';
import { CaoCursorPagina } from './caezinhos/cao-cursor-pagina';
import { OlhosSeguemMouse } from './caezinhos/olhos-seguem-mouse';
import { CarinhoHover } from './caezinhos/carinho-hover';
import { CaoSetas } from './caezinhos/cao-setas';
import { PegadasAndando } from './caezinhos/pegadas-andando';
import { PegadasDigitando } from './caezinhos/pegadas-digitando';
import { BotaoCaoEspiando } from './caezinhos/botao-cao-espiando';
import { BarraProgresso } from './caezinhos/barra-progresso';
import { SpinnerRabo } from './caezinhos/spinner-rabo';
import { ToggleCao } from './caezinhos/toggle-cao';
import { NotificacaoCao } from './caezinhos/notificacao-cao';
import { AvaliacaoOssos } from './caezinhos/avaliacao-ossos';
import { AbasCao } from './caezinhos/abas-cao';
import { RolagemProgresso } from './caezinhos/rolagem-progresso';
import { Pagina404 } from './caezinhos/pagina-404';
import { TooltipCao } from './caezinhos/tooltip-cao';
import { BotaoCurtir } from './caezinhos/botao-curtir';
import { PasseioParque } from './caezinhos/passeio-parque';
import { Matilha } from './caezinhos/matilha';
import { CorridaCaes } from './caezinhos/corrida-caes';
import { UivoLua } from './caezinhos/uivo-lua';
import { BanhoChuva } from './caezinhos/banho-chuva';
import { Casinha } from './caezinhos/casinha';
import { Agility } from './caezinhos/agility';
import { PilhaDormindo } from './caezinhos/pilha-dormindo';

/** Uma caixinha do mini cão fazendo uma ação, em 4 pelagens lado a lado. */
function mini(acao: AcaoMini, titulo: string, descricao: string, categoria: Exemplo['categoria'] = 'Mini sprites'): Exemplo {
  return {
    id: 'mini-' + acao,
    titulo,
    categoria,
    descricao,
    componente: MiniCao,
    arquivo: 'mini-cao.ts',
    uso: `<app-mini-cao acao="${acao}" pelagem="caramelo" />`,
    demos: [
      { acao, pelagem: 'caramelo', tamanho: 72 },
      { acao, pelagem: 'preto', tamanho: 72, orelhas: 'caidas' },
      { acao, pelagem: 'capa-preta', tamanho: 72, orelhas: 'em-pe' },
      { acao, pelagem: 'malhado', tamanho: 72, acessorio: 'coleira' },
    ],
    altura: 150,
  };
}

export const EXEMPLOS: Exemplo[] = [
  // ───────────── Cão real (Muybridge) ─────────────
  {
    id: 'galope-real',
    titulo: 'Galope de um cão de verdade',
    categoria: 'Cão real',
    descricao: 'Silhuetas recortadas das fotos de Muybridge (prancha 709, a galga Maggie, 1887), quadro a quadro. Repare nos dois voos do galope rotatório: esticado e encolhido.',
    componente: CaoGalopeReal,
    arquivo: 'cao-galope-real.ts',
    uso: `<app-cao-galope-real pelagem="caramelo" />`,
    demos: [{ pelagem: 'caramelo' }, { pelagem: 'preto', direcao: 'esquerda', tamanho: 120 }],
    empilhar: true,
    altura: 260,
  },
  {
    id: 'galope-real-no-lugar',
    titulo: 'Galope real, no lugar',
    categoria: 'Cão real',
    descricao: 'O mesmo galope real, parado no lugar e mais devagar, para estudar as patas: traseiras pousam, empurram, voo esticado, dianteiras pousam, voo encolhido.',
    componente: CaoGalopeReal,
    arquivo: 'cao-galope-real.ts',
    uso: `<app-cao-galope-real [noLugar]="true" [fps]="6" />`,
    demos: [{ pelagem: 'caramelo', noLugar: true, fps: 6, tamanho: 200 }],
    altura: 200,
  },
  {
    id: 'comparacao-real',
    titulo: 'Sprite × foto de Muybridge',
    categoria: 'Cão real',
    descricao: 'O galope do mini cão em pixel art ao lado da silhueta real, no mesmo ritmo. Os 6 quadros do sprite foram desenhados em cima destas fotos.',
    componente: ComparacaoReal,
    arquivo: 'comparacao-real.ts',
    uso: `<app-comparacao-real acao="galopar" />`,
    altura: 200,
  },
  {
    id: 'folha-marchas',
    titulo: 'Folha de sprites: as marchas',
    categoria: 'Cão real',
    descricao: 'Todos os quadros do passo (sequência lateral, Muybridge 704), do trote (pares diagonais, 705), do galope (709) e do pulo (712).',
    componente: MiniFolhaSprites,
    arquivo: 'mini-folha-sprites.ts',
    uso: `<app-mini-folha-sprites [acoes]="['andar', 'trotar', 'galopar', 'pular']" />`,
    demos: [{ acoes: ['andar', 'trotar', 'galopar', 'pular'], tamanho: 40 }],
    altura: 160,
  },

  // ───────────── Mini sprites: cada ação ─────────────
  mini('andar', 'Andando (passo)', 'Passo em sequência lateral, igual ao mastim de Muybridge: traseira, dianteira do mesmo lado, traseira do outro lado, dianteira. A cabeça balança a cada passada.'),
  mini('trotar', 'Trotando', 'Trote: pares diagonais juntos (traseira esquerda com dianteira direita), com um instante no ar entre um par e outro.'),
  mini('galopar', 'Galopando', 'Galope rotatório em 6 quadros tirados da galga Maggie: encolhe, empurra, voo esticado, pousa com a dianteira, voo encolhido.'),
  mini('pular', 'Pulando', 'Pulo em 8 quadros: agacha, impulso nas traseiras, voo esticado, encolhe, pousa com as dianteiras e amortece.'),
  mini('parado', 'Parado', 'Em pé, olhando para a frente, rabo de foice balançando de leve e uma piscadinha de vez em quando.'),
  mini('ofegar', 'Ofegando', 'Língua para fora e peito subindo e descendo: o cão feliz depois da corrida.'),
  mini('abanar-rabo', 'Abanando o rabo', 'Rabo abanando rápido de um lado para o outro, com a garupa rebolando junto.'),
  mini('sentar', 'Senta!', 'O comando mais clássico: sentado, peito estufado e patas da frente retinhas.', 'Comandos'),
  mini('deitar', 'Deita!', 'Deitado em posição de esfinge, patas da frente esticadas e cabeça erguida.', 'Comandos'),
  mini('rolar', 'Rola!', 'Deita, vira de lado, fica de barriga para cima com as patas mexendo e volta do outro lado.', 'Comandos'),
  mini('fingir-de-morto', 'Finge de morto!', '"Bang!": o cão tomba, fica de patas para o ar com olhinhos em X e língua para fora… e espia com um olho no final.', 'Comandos'),
  mini('dar-pata', 'Dá a pata!', 'Sentado, levanta a pata da frente para cumprimentar.', 'Comandos'),
  mini('pedir', 'Pede!', 'Sentado nas patas de trás, com as dianteiras dobradas na frente do peito, balançando.', 'Comandos'),
  mini('latir', 'Latindo', 'Patas da frente firmes, cabeça para cima e boca abrindo a cada latido.'),
  mini('rosnar', 'Rosnando', 'Cão bravo: cabeça baixa, dentes à mostra, focinho franzido, pelos do lombo arrepiados e rabo duro para cima.'),
  mini('uivar', 'Uivando', 'Sentado, focinho apontado para o céu, olhos fechados e boca em "O".'),
  mini('farejar', 'Farejando', 'Andando devagar com o nariz grudado no chão, seguindo um cheiro.'),
  mini('cavar', 'Cavando', 'Patas da frente cavando rápido, garupa para cima e terra voando para trás.'),
  mini('cocar', 'Coçando a orelha', 'Sentado, coçando atrás da orelha com a pata de trás bem depressa.'),
  mini('brincar', 'Convite para brincar', 'A "reverência" de brincadeira: peito no chão, bumbum para cima, rabo abanando e pulinhos.'),
  mini('dormir', 'Dormindo', 'Deitado com a cabeça apoiada nas patas, olhos fechados e a barriga subindo e descendo.'),
  mini('sacudir', 'Sacudindo', 'Depois do banho: chacoalha o corpo de um lado para o outro espirrando gotas.'),
  mini('espreguicar', 'Espreguiçando', 'Estica as patas da frente (bumbum para cima) e depois as de trás, com um bocejo.'),
  mini('carregar-bola', 'Trazendo a bolinha', 'Trotando de volta com a bolinha de tênis na boca.', 'Bolinha'),
  mini('inclinar-cabeca', 'Cabeça inclinada', 'Aquela inclinada de cabeça de "hã?" quando ouve um som curioso.'),
  mini('lamber', 'Lambendo o focinho', 'Sentado, passando a língua no focinho depois do petisco.'),
  {
    id: 'mini-orelhas',
    titulo: 'Orelhas: dobradas, em pé ou caídas',
    categoria: 'Mini sprites',
    descricao: 'O mesmo cão com os três formatos de orelha. As dobradas (com a pontinha caindo para a frente) são as do vira-lata caramelo típico.',
    componente: MiniCao,
    arquivo: 'mini-cao.ts',
    uso: `<app-mini-cao acao="sentar" orelhas="em-pe" />`,
    demos: [
      { acao: 'inclinar-cabeca', orelhas: 'dobradas', tamanho: 90 },
      { acao: 'inclinar-cabeca', orelhas: 'em-pe', tamanho: 90 },
      { acao: 'inclinar-cabeca', orelhas: 'caidas', tamanho: 90 },
    ],
    altura: 160,
  },
  {
    id: 'mini-acessorios',
    titulo: 'Coleira, lenço e arreio de guia',
    categoria: 'Mini sprites',
    descricao: 'Acessórios desenhados no próprio sprite. A cor da coleira e do lenço vem de `corColeira`; o arreio azul é o do cão-guia.',
    componente: MiniCao,
    arquivo: 'mini-cao.ts',
    uso: `<app-mini-cao acao="trotar" acessorio="lenco" corColeira="#2a9d8f" />`,
    demos: [
      { acao: 'trotar', acessorio: 'coleira', tamanho: 80 },
      { acao: 'trotar', acessorio: 'lenco', corColeira: '#2a9d8f', tamanho: 80 },
      { acao: 'trotar', acessorio: 'arreio-guia', orelhas: 'caidas', tamanho: 80 },
    ],
    altura: 150,
  },
  {
    id: 'mini-pelagens',
    titulo: 'Todas as pelagens',
    categoria: 'Mini sprites',
    descricao: 'Caramelo (com peito branco), caramelo de máscara, pretinho, branquinho, malhado, preto e caramelo, chocolate e cinza. Todas aceitam cores personalizadas.',
    componente: DesfilePelagens,
    arquivo: 'desfile-pelagens.ts',
    uso: `<app-desfile-pelagens />`,
    altura: 130,
  },
  {
    id: 'personalizar',
    titulo: 'Monte seu cãozinho',
    categoria: 'Mini sprites',
    descricao: 'Escolha pelagem, cor do pelo e do detalhe, orelhas, acessório e ação. Embaixo sai o código pronto para usar esse cão no seu app.',
    componente: CaoPersonalizado,
    arquivo: 'cao-personalizado.ts',
    uso: `<app-cao-personalizado pelagem="caramelo" />`,
    altura: 250,
  },
  {
    id: 'tamanhos',
    titulo: 'Do filhote ao grandão',
    categoria: 'Mini sprites',
    descricao: 'O mesmo sprite em 5 tamanhos. Como é pixel art com `shape-rendering: crispEdges`, fica nítido em qualquer escala.',
    componente: MiniTamanhos,
    arquivo: 'mini-tamanhos.ts',
    uso: `<app-mini-tamanhos acao="abanar-rabo" />`,
    altura: 160,
  },
  {
    id: 'pixels-gigantes',
    titulo: 'Pixels gigantes',
    categoria: 'Mini sprites',
    descricao: 'O sprite de 36 × 26 ampliado com uma grade por cima, em câmera lenta, para ver cada pixel mudando.',
    componente: MiniPixelsGigantes,
    arquivo: 'mini-pixels-gigantes.ts',
    uso: `<app-mini-pixels-gigantes acao="trotar" [escala]="8" />`,
    altura: 230,
  },

  // ───────────── Comandos ─────────────
  {
    id: 'painel-comandos',
    titulo: 'Painel de comandos',
    categoria: 'Comandos',
    descricao: 'Um botão para cada comando: senta, deita, rola, finge de morto, dá a pata, pede, fala, pula, brinca, uiva e fica. Depois do truque ele volta a sentar.',
    componente: CaoComandos,
    arquivo: 'cao-comandos.ts',
    uso: `<app-cao-comandos pelagem="caramelo" />`,
    altura: 260,
  },
  {
    id: 'comando-texto',
    titulo: 'Fale com o cão',
    categoria: 'Comandos',
    descricao: 'Escreva o comando ("finge de morto", "dá a pata"...) e aperte Enter. Acentos não importam. Se ele não entender, inclina a cabeça.',
    componente: ComandoTexto,
    arquivo: 'comando-texto.ts',
    uso: `<app-comando-texto />`,
    altura: 230,
  },
  {
    id: 'comandos-teclado',
    titulo: 'Comandos pelo teclado',
    categoria: 'Comandos',
    descricao: 'Clique na caixa e aperte uma letra: S senta, D deita, R rola, M finge de morto, P dá a pata, J pula...',
    componente: ComandosTeclado,
    arquivo: 'comandos-teclado.ts',
    uso: `<app-comandos-teclado />`,
    altura: 230,
  },
  {
    id: 'petisco',
    titulo: 'Adestramento com petisco',
    categoria: 'Comandos',
    descricao: 'Cada petisco jogado vira um truque novo. O placar conta quantos ele já ganhou.',
    componente: AdestramentoPetisco,
    arquivo: 'adestramento-petisco.ts',
    uso: `<app-adestramento-petisco />`,
    altura: 230,
  },
  {
    id: 'rotina-truques',
    titulo: 'Apresentação de truques',
    categoria: 'Comandos',
    descricao: 'O cão faz todos os comandos em sequência, sozinho, com uma plaquinha dizendo o truque da vez. Bom para telas de espera.',
    componente: RotinaTruques,
    arquivo: 'rotina-truques.ts',
    uso: `<app-rotina-truques [segundos]="3" />`,
    demos: [{ pelagem: 'caramelo' }, { pelagem: 'chocolate' }],
    altura: 200,
  },
  {
    id: 'folha-comandos',
    titulo: 'Folha de sprites: comandos',
    categoria: 'Comandos',
    descricao: 'Os quadros de rola, finge de morto, dá a pata e pede, lado a lado.',
    componente: MiniFolhaSprites,
    arquivo: 'mini-folha-sprites.ts',
    uso: `<app-mini-folha-sprites [acoes]="['rolar', 'fingir-de-morto', 'dar-pata', 'pedir']" />`,
    demos: [{ acoes: ['rolar', 'fingir-de-morto', 'dar-pata', 'pedir'], tamanho: 38 }],
    altura: 160,
  },

  // ───────────── Cão-guia: acessibilidade ─────────────
  {
    id: 'guia-foco',
    titulo: 'Cão-guia do foco',
    categoria: 'Cão-guia',
    descricao: 'Navegue com Tab: o cão-guia de arreio caminha até o campo em foco e senta embaixo dele. Funciona com qualquer elemento focável (usa `focusin`).',
    componente: GuiaFoco,
    arquivo: 'guia-foco.ts',
    uso: `<app-guia-foco>…seus campos…</app-guia-foco>`,
    altura: 170,
  },
  {
    id: 'guia-pular',
    titulo: 'Pular para o conteúdo',
    categoria: 'Cão-guia',
    descricao: 'O link escondido de "pular para o conteúdo" (WCAG 2.4.1) aparece com o cão-guia quando recebe foco pelo teclado e leva o foco direto ao conteúdo principal.',
    componente: GuiaPularConteudo,
    arquivo: 'guia-pular-conteudo.ts',
    uso: `<app-guia-pular-conteudo texto="Pular para o conteúdo" />`,
    altura: 200,
  },
  {
    id: 'guia-leitor',
    titulo: 'Leitura em voz alta',
    categoria: 'Cão-guia',
    descricao: 'O navegador lê o texto em pt-BR (`speechSynthesis`) e o cão-guia caminha pelas palavras, destacando a que está sendo falada.',
    componente: GuiaLeitor,
    arquivo: 'guia-leitor.ts',
    uso: `<app-guia-leitor [texto]="meuTexto" />`,
    altura: 200,
  },
  {
    id: 'guia-contraste',
    titulo: 'Alto contraste',
    categoria: 'Cão-guia',
    descricao: 'Um interruptor acessível (`role="switch"`) liga o alto contraste: fundo preto, texto amarelo e links sublinhados. O cão-guia comemora a mudança.',
    componente: GuiaContraste,
    arquivo: 'guia-contraste.ts',
    uso: `<app-guia-contraste />`,
    altura: 200,
  },
  {
    id: 'guia-texto',
    titulo: 'Aumentar o texto',
    categoria: 'Cão-guia',
    descricao: 'Botões A− e A+ mudam o tamanho do texto em `rem` (respeitando o zoom do navegador). O cão cresce junto e o nível é anunciado.',
    componente: GuiaTamanhoTexto,
    arquivo: 'guia-tamanho-texto.ts',
    uso: `<app-guia-tamanho-texto />`,
    altura: 200,
  },
  {
    id: 'guia-movimento',
    titulo: 'Pausar animações',
    categoria: 'Cão-guia',
    descricao: 'Respeita `prefers-reduced-motion` e oferece um botão para pausar tudo. Pausados, os cães deitam quietinhos.',
    componente: GuiaMovimento,
    arquivo: 'guia-movimento.ts',
    uso: `<app-guia-movimento />`,
    altura: 190,
  },
  {
    id: 'guia-anuncio',
    titulo: 'Aviso para leitor de tela',
    categoria: 'Cão-guia',
    descricao: 'O cão-guia traz a mensagem e ela entra numa região `role="status"`: o leitor de tela anuncia sem tirar o foco de onde a pessoa está.',
    componente: GuiaAnuncio,
    arquivo: 'guia-anuncio.ts',
    uso: `<app-guia-anuncio mensagem="Cadastro salvo!" />`,
    altura: 180,
  },
  {
    id: 'guia-passos',
    titulo: 'Passo a passo guiado',
    categoria: 'Cão-guia',
    descricao: 'Um "stepper" com `aria-current="step"`: o cão-guia caminha até a etapa atual a cada avançar ou voltar.',
    componente: GuiaPassos,
    arquivo: 'guia-passos.ts',
    uso: `<app-guia-passos [passos]="['Dados', 'Endereço', 'Pagamento', 'Pronto']" />`,
    altura: 190,
  },

  // ───────────── Cão de guarda: segurança ─────────────
  {
    id: 'guarda-senha',
    titulo: 'Força da senha',
    categoria: 'Cão de guarda',
    descricao: 'Senha fraca: o cão de guarda rosna. Média: late avisando. Forte: abana o rabo. A barra e as dicas mostram o que falta.',
    componente: GuardaSenha,
    arquivo: 'guarda-senha.ts',
    uso: `<app-guarda-senha [minimo]="10" />`,
    altura: 200,
  },
  {
    id: 'guarda-login',
    titulo: 'Portão de login',
    categoria: 'Cão de guarda',
    descricao: 'Cada senha errada é um latido; depois de 3 erros o formulário trava com contagem regressiva e ele fica rosnando. A senha da demo é osso123.',
    componente: GuardaLogin,
    arquivo: 'guarda-login.ts',
    uso: `<app-guarda-login [tentativas]="3" />`,
    altura: 200,
  },
  {
    id: 'guarda-perigoso',
    titulo: 'Botão perigoso vigiado',
    categoria: 'Cão de guarda',
    descricao: 'O cão rosna quando o mouse ou o foco chegam no "Excluir conta". Para confirmar é preciso segurar o botão até a barra encher.',
    componente: GuardaBotaoPerigoso,
    arquivo: 'guarda-botao-perigoso.ts',
    uso: `<app-guarda-botao-perigoso [segundos]="1.5" />`,
    altura: 200,
  },
  {
    id: 'guarda-codigo',
    titulo: 'Código de verificação',
    categoria: 'Cão de guarda',
    descricao: 'Quatro caixinhas que pulam sozinhas. Código errado: rosnado e tremidinha. Certo (2468): ele dá a pata.',
    componente: GuardaCodigo,
    arquivo: 'guarda-codigo.ts',
    uso: `<app-guarda-codigo codigo="2468" />`,
    altura: 200,
  },
  {
    id: 'guarda-patrulha',
    titulo: 'Área restrita',
    categoria: 'Cão de guarda',
    descricao: 'O cão patrulha no passo na frente da cerca. Se o mouse entra na área restrita, ele galopa até lá e late.',
    componente: GuardaPatrulha,
    arquivo: 'guarda-patrulha.ts',
    uso: `<app-guarda-patrulha />`,
    altura: 200,
  },
  {
    id: 'guarda-sessao',
    titulo: 'Sessão expirando',
    categoria: 'Cão de guarda',
    descricao: 'Sem mexer na página, o cão deita, depois late avisando que a sessão vai expirar e oferece "continuar conectado" (WCAG 2.2.1).',
    componente: GuardaSessao,
    arquivo: 'guarda-sessao.ts',
    uso: `<app-guarda-sessao [duracao]="20" [aviso]="6" />`,
    altura: 200,
  },
  {
    id: 'guarda-caps',
    titulo: 'Caps Lock ligado',
    categoria: 'Cão de guarda',
    descricao: 'Ao digitar a senha com Caps Lock ligado, o cão acorda latindo e o aviso aparece.',
    componente: GuardaCapsLock,
    arquivo: 'guarda-caps-lock.ts',
    uso: `<app-guarda-caps-lock />`,
    altura: 180,
  },
  {
    id: 'guarda-privacidade',
    titulo: 'Mostrar senha sem espiar',
    categoria: 'Cão de guarda',
    descricao: 'Quando a senha fica visível, o cão vira de costas e deita para "não olhar". O botão usa `aria-pressed`.',
    componente: GuardaPrivacidade,
    arquivo: 'guarda-privacidade.ts',
    uso: `<app-guarda-privacidade />`,
    altura: 190,
  },

  // ───────────── Farejador: busca ─────────────
  {
    id: 'farejador-busca',
    titulo: 'Busca com farejador',
    categoria: 'Farejador',
    descricao: 'Digite e a lista é filtrada (sem ligar para acentos). O farejador anda de nariz no chão até o primeiro resultado e late. Sem resultado, inclina a cabeça.',
    componente: FarejadorBusca,
    arquivo: 'farejador-busca.ts',
    uso: `<app-farejador-busca [itens]="lista" />`,
    altura: 200,
  },
  {
    id: 'farejador-texto',
    titulo: 'Localizar no texto',
    categoria: 'Farejador',
    descricao: 'As ocorrências ficam marcadas e o cão pula de uma para outra com ↑ e ↓, como o Ctrl+F do navegador.',
    componente: FarejadorTexto,
    arquivo: 'farejador-texto.ts',
    uso: `<app-farejador-texto palavra="osso" [texto]="artigo" />`,
    altura: 210,
  },
  {
    id: 'farejador-carregando',
    titulo: 'Carregando resultados',
    categoria: 'Farejador',
    descricao: 'Enquanto a busca carrega, o farejador vai e volta de nariz no chão. Quando os resultados chegam, ele abana o rabo.',
    componente: FarejadorCarregando,
    arquivo: 'farejador-carregando.ts',
    uso: `<app-farejador-carregando [demora]="4" />`,
    altura: 190,
  },
  {
    id: 'farejador-autocompletar',
    titulo: 'Autocompletar "busca!"',
    categoria: 'Farejador',
    descricao: 'O cão traz na boca a melhor sugestão para o que você digita. Tab ou → aceita (padrão ARIA de combobox).',
    componente: FarejadorAutocompletar,
    arquivo: 'farejador-autocompletar.ts',
    uso: `<app-farejador-autocompletar [opcoes]="racas" />`,
    altura: 180,
  },
  {
    id: 'farejador-cavar',
    titulo: 'Carregar mais cavando',
    categoria: 'Farejador',
    descricao: 'O botão "carregar mais" faz o cão cavar e os novos itens brotam da terra, um por um.',
    componente: FarejadorCavar,
    arquivo: 'farejador-cavar.ts',
    uso: `<app-farejador-cavar [porVez]="4" />`,
    altura: 190,
  },
  {
    id: 'farejador-vazio',
    titulo: 'Nada encontrado',
    categoria: 'Farejador',
    descricao: 'Estado vazio de busca: o cão inclina a cabeça, confuso, com uma sugestão do que tentar.',
    componente: FarejadorVazio,
    arquivo: 'farejador-vazio.ts',
    uso: `<app-farejador-vazio termo="gato" />`,
    altura: 200,
  },

  // ───────────── Bolinha ─────────────
  {
    id: 'bolinha-automatica',
    titulo: 'Busca a bolinha!',
    categoria: 'Bolinha',
    descricao: 'A bolinha tem física (gravidade, quique e atrito). O cão galopa atrás, pega com a boca, volta trotando e entrega. E de novo, e de novo…',
    componente: CaoBolinha,
    arquivo: 'cao-bolinha.ts',
    uso: `<app-cao-bolinha modo="automatico" />`,
    altura: 200,
  },
  {
    id: 'bolinha-clique',
    titulo: 'Jogue clicando',
    categoria: 'Bolinha',
    descricao: 'Clique em qualquer lugar da caixa: a bolinha é arremessada até lá e o cão vai buscar.',
    componente: CaoBolinha,
    arquivo: 'cao-bolinha.ts',
    uso: `<app-cao-bolinha modo="clique" />`,
    demos: [{ modo: 'clique' }],
    altura: 200,
  },
  {
    id: 'bolinha-arrastar',
    titulo: 'Arraste e solte a bolinha',
    categoria: 'Bolinha',
    descricao: 'Pegue a bolinha, arraste e solte: a força e a direção do arremesso vêm da velocidade do seu gesto.',
    componente: CaoBolinha,
    arquivo: 'cao-bolinha.ts',
    uso: `<app-cao-bolinha modo="arrastar" />`,
    demos: [{ modo: 'arrastar', pelagem: 'malhado' }],
    altura: 200,
  },
  {
    id: 'bolinha-mouse',
    titulo: 'Bolinha no cursor',
    categoria: 'Bolinha',
    descricao: 'A bolinha segue o mouse pelo chão e o cão persegue, trocando sozinho entre passo, trote e galope conforme a distância.',
    componente: BolinhaMouse,
    arquivo: 'bolinha-mouse.ts',
    uso: `<app-bolinha-mouse />`,
    altura: 180,
  },
  {
    id: 'bolinha-pulo',
    titulo: 'Pega no ar!',
    categoria: 'Bolinha',
    descricao: 'A bolinha sobe em parábola e o cão pula no tempo certo para abocanhar no ponto mais alto do salto.',
    componente: BolinhaPulo,
    arquivo: 'bolinha-pulo.ts',
    uso: `<app-bolinha-pulo [alturaPulo]="70" />`,
    altura: 230,
  },
  {
    id: 'cabo-de-guerra',
    titulo: 'Cabo de guerra para atualizar',
    categoria: 'Bolinha',
    descricao: 'Um "puxe para atualizar" divertido: arraste a corda para a esquerda contra a força do cão (inspirado em Muybridge 715, cães puxando uma toalha).',
    componente: CaboDeGuerra,
    arquivo: 'cabo-de-guerra.ts',
    uso: `<app-cabo-de-guerra [distancia]="150" />`,
    altura: 180,
  },
  {
    id: 'bolinha-base',
    titulo: 'Bolinha de tênis',
    categoria: 'Base',
    descricao: 'A bolinha em pixel art usada nas brincadeiras, parada ou girando.',
    componente: Bolinha,
    arquivo: 'bolinha.ts',
    uso: `<app-bolinha [tamanho]="40" [girando]="true" />`,
    demos: [{ tamanho: 40 }, { tamanho: 60, girando: true }, { tamanho: 40, cor: '#f97316' }],
    altura: 120,
  },

  // ───────────── Interface ─────────────
  {
    id: 'barra-progresso',
    titulo: 'Barra de progresso',
    categoria: 'Interface',
    descricao: 'O cão trota em cima da barra acompanhando o progresso, com as patas no ritmo certo. Em 100%, senta e abana o rabo.',
    componente: BarraProgresso,
    arquivo: 'barra-progresso.ts',
    uso: `<app-barra-progresso [duracao]="8" />`,
    altura: 150,
  },
  {
    id: 'spinner-rabo',
    titulo: 'Carregando: atrás do rabo',
    categoria: 'Interface',
    descricao: 'Spinner de carregamento com o cão galopando em círculo, correndo atrás do próprio rabo.',
    componente: SpinnerRabo,
    arquivo: 'spinner-rabo.ts',
    uso: `<app-spinner-rabo texto="Carregando…" />`,
    altura: 200,
  },
  {
    id: 'toggle-cao',
    titulo: 'Interruptor soneca',
    categoria: 'Interface',
    descricao: 'Desligado, o cão dorme no trilho; ligado, ele vai para o outro lado e acorda abanando o rabo (`role="switch"`).',
    componente: ToggleCao,
    arquivo: 'toggle-cao.ts',
    uso: `<app-toggle-cao rotuloLigado="Notificações ligadas" />`,
    altura: 140,
  },
  {
    id: 'abas-cao',
    titulo: 'Abas com cão indicador',
    categoria: 'Interface',
    descricao: 'No lugar do sublinhado, o cão trota até a aba escolhida. Padrão ARIA de abas, com setas do teclado.',
    componente: AbasCao,
    arquivo: 'abas-cao.ts',
    uso: `<app-abas-cao [abas]="['Passeios', 'Vacinas', 'Petiscos']" />`,
    altura: 170,
  },
  {
    id: 'notificacao',
    titulo: 'Notificação entregue',
    categoria: 'Interface',
    descricao: 'O cão chega trotando com a mensagem (como quem busca o jornal), entrega o cartão e sai correndo quando você fecha.',
    componente: NotificacaoCao,
    arquivo: 'notificacao-cao.ts',
    uso: `<app-notificacao-cao mensagem="Você tem 3 novos amigos!" />`,
    altura: 180,
  },
  {
    id: 'avaliacao-ossos',
    titulo: 'Avaliação com ossinhos',
    categoria: 'Interface',
    descricao: 'Notas de 1 a 5 ossinhos; o cão reage: deita triste, inclina a cabeça, senta, abana o rabo ou pula de alegria.',
    componente: AvaliacaoOssos,
    arquivo: 'avaliacao-ossos.ts',
    uso: `<app-avaliacao-ossos />`,
    altura: 200,
  },
  {
    id: 'botao-espiando',
    titulo: 'Botão com cão espiando',
    categoria: 'Interface',
    descricao: 'Passe o mouse: a carinha do cão sobe por trás do botão e fica olhando por cima.',
    componente: BotaoCaoEspiando,
    arquivo: 'botao-cao-espiando.ts',
    uso: `<app-botao-cao-espiando texto="Adote um amigo" />`,
    altura: 170,
  },
  {
    id: 'botao-curtir',
    titulo: 'Curtir com pulo',
    categoria: 'Interface',
    descricao: 'Cada curtida faz o cão pular de alegria e soltar um ossinho.',
    componente: BotaoCurtir,
    arquivo: 'botao-curtir.ts',
    uso: `<app-botao-curtir />`,
    altura: 190,
  },
  {
    id: 'tooltip-cao',
    titulo: 'Dicas do cão',
    categoria: 'Interface',
    descricao: 'Tooltips falados pela carinha do cão, ao passar o mouse ou focar cada item (`role="tooltip"` + `aria-describedby`).',
    componente: TooltipCao,
    arquivo: 'tooltip-cao.ts',
    uso: `<app-tooltip-cao [dicas]="dicas" />`,
    altura: 170,
  },
  {
    id: 'rolagem-progresso',
    titulo: 'Progresso de leitura',
    categoria: 'Interface',
    descricao: 'Role o texto e o cão caminha na barrinha do topo, do começo ao fim. Para quando você para de rolar.',
    componente: RolagemProgresso,
    arquivo: 'rolagem-progresso.ts',
    uso: `<app-rolagem-progresso />`,
    altura: 200,
  },
  {
    id: 'pagina-404',
    titulo: 'Página 404 enterrada',
    categoria: 'Interface',
    descricao: 'O cão cava sem parar e o "404" aparece meio enterrado no monte de terra.',
    componente: Pagina404,
    arquivo: 'pagina-404.ts',
    uso: `<app-pagina-404 texto="O cachorro enterrou esta página." />`,
    altura: 220,
  },

  // ───────────── Mouse e teclado ─────────────
  {
    id: 'segue-mouse',
    titulo: 'Segue o mouse',
    categoria: 'Mouse e teclado',
    descricao: 'O cão segue o mouse pelo chão. A velocidade cresce com a distância e a marcha muda sozinha (passo → trote → galope); chegando, senta.',
    componente: CaoSegueMouse,
    arquivo: 'cao-segue-mouse.ts',
    uso: `<app-cao-segue-mouse />`,
    altura: 170,
  },
  {
    id: 'cursor-pagina',
    titulo: 'Cão de estimação da página',
    categoria: 'Mouse e teclado',
    descricao: 'Ligue e ele passa a seguir o cursor pela página INTEIRA, fora da caixa.',
    componente: CaoCursorPagina,
    arquivo: 'cao-cursor-pagina.ts',
    uso: `<app-cao-cursor-pagina />`,
    alternavel: true,
    altura: 150,
  },
  {
    id: 'olhos-mouse',
    titulo: 'Olhos que seguem o mouse',
    categoria: 'Mouse e teclado',
    descricao: 'Carinha de frente em pixel art olhando para onde o cursor está, com piscadas de vez em quando.',
    componente: OlhosSeguemMouse,
    arquivo: 'olhos-seguem-mouse.ts',
    uso: `<app-olhos-seguem-mouse pelagem="caramelo" />`,
    demos: [{ pelagem: 'caramelo' }, { pelagem: 'capa-preta', orelhas: 'em-pe' }, { pelagem: 'malhado', orelhas: 'caidas' }],
    altura: 170,
  },
  {
    id: 'carinho',
    titulo: 'Faça carinho',
    categoria: 'Mouse e teclado',
    descricao: 'Passe o mouse por cima: ele abana o rabo e solta corações. Carinho demais e ele rola de barriga para cima.',
    componente: CarinhoHover,
    arquivo: 'carinho-hover.ts',
    uso: `<app-carinho-hover />`,
    altura: 190,
  },
  {
    id: 'setas',
    titulo: 'Controle com as setas',
    categoria: 'Mouse e teclado',
    descricao: 'Como num joguinho: ← → andam, Shift corre, ↑ pula e ↓ deita. Clique na caixa para dar foco.',
    componente: CaoSetas,
    arquivo: 'cao-setas.ts',
    uso: `<app-cao-setas />`,
    altura: 180,
  },
  {
    id: 'pegadas-andando',
    titulo: 'Trilha de pegadas',
    categoria: 'Mouse e teclado',
    descricao: 'Patinhas aparecem em zigue-zague atravessando a caixa e vão sumindo, como um cão invisível passeando.',
    componente: PegadasAndando,
    arquivo: 'pegadas-andando.ts',
    uso: `<app-pegadas-andando cor="#7c4a1e" />`,
    altura: 170,
  },
  {
    id: 'pegadas-digitando',
    titulo: 'Pegadas digitando',
    categoria: 'Mouse e teclado',
    descricao: 'Cada tecla apertada carimba uma patinha embaixo do texto, alternando esquerda e direita.',
    componente: PegadasDigitando,
    arquivo: 'pegadas-digitando.ts',
    uso: `<app-pegadas-digitando />`,
    altura: 170,
  },

  // ───────────── Cenas ─────────────
  {
    id: 'passeio',
    titulo: 'Passeio no parque',
    categoria: 'Cenas',
    descricao: 'Cenário em paralaxe (nuvens, árvores, grama) passando atrás do cão, com o chão na mesma velocidade das patas. A guia sai da coleira para a mão do dono.',
    componente: PasseioParque,
    arquivo: 'passeio-parque.ts',
    uso: `<app-passeio-parque marcha="andar" />`,
    altura: 200,
  },
  {
    id: 'passeio-trote',
    titulo: 'Passeio animado (trote)',
    categoria: 'Cenas',
    descricao: 'O mesmo parque, agora no trote: o cenário acelera para casar com a passada mais longa.',
    componente: PasseioParque,
    arquivo: 'passeio-parque.ts',
    uso: `<app-passeio-parque marcha="trotar" />`,
    demos: [{ marcha: 'trotar', pelagem: 'mascarado' }],
    altura: 200,
  },
  {
    id: 'matilha',
    titulo: 'Mãe e filhotes',
    categoria: 'Cenas',
    descricao: 'A mãe trota na frente e os filhotes vão atrás. Pernas mais curtas dão passos mais rápidos para acompanhar.',
    componente: Matilha,
    arquivo: 'matilha.ts',
    uso: `<app-matilha pelagemMae="caramelo" [filhotes]="4" />`,
    altura: 140,
  },
  {
    id: 'corrida',
    titulo: 'Corrida de cães',
    categoria: 'Cenas',
    descricao: 'Quatro raias, quatro galopes com velocidade variando. Quem cruzar primeiro leva a medalha.',
    componente: CorridaCaes,
    arquivo: 'corrida-caes.ts',
    uso: `<app-corrida-caes />`,
    altura: 220,
  },
  {
    id: 'agility',
    titulo: 'Agility: saltando barreiras',
    categoria: 'Cenas',
    descricao: 'O cão galopa e salta as barreiras, começando o pulo a um corpo de distância (como Dread na prancha 712 de Muybridge).',
    componente: Agility,
    arquivo: 'agility.ts',
    uso: `<app-agility [pxPorSegundo]="150" />`,
    altura: 180,
  },
  {
    id: 'uivo-lua',
    titulo: 'Uivando para a lua',
    categoria: 'Cenas',
    descricao: 'Noite estrelada, lua cheia e o cão sentado no morro uivando.',
    componente: UivoLua,
    arquivo: 'uivo-lua.ts',
    uso: `<app-uivo-lua />`,
    altura: 220,
  },
  {
    id: 'chuva',
    titulo: 'Chuva e chacoalhada',
    categoria: 'Cenas',
    descricao: 'Chove, ele se molha parado; a chuva para e ele sacode o corpo espirrando gotas.',
    componente: BanhoChuva,
    arquivo: 'banho-chuva.ts',
    uso: `<app-banho-chuva />`,
    altura: 200,
  },
  {
    id: 'casinha',
    titulo: 'Casinha',
    categoria: 'Cenas',
    descricao: 'O cão dorme na casinha. Clique nela para chamar: ele sai trotando, abana o rabo e depois volta a dormir.',
    componente: Casinha,
    arquivo: 'casinha.ts',
    uso: `<app-casinha nome="CARAMELO" />`,
    altura: 170,
  },
  {
    id: 'pilha-dormindo',
    titulo: 'Filhotes dormindo',
    categoria: 'Cenas',
    descricao: 'Cinco filhotes amontoados na caminha, cada um respirando no seu ritmo.',
    componente: PilhaDormindo,
    arquivo: 'pilha-dormindo.ts',
    uso: `<app-pilha-dormindo />`,
    altura: 170,
  },

  // ───────────── Base ─────────────
  {
    id: 'base-mini-cao',
    titulo: 'Componente base: mini cão',
    categoria: 'Base',
    descricao: 'O sprite de 36 × 26 pixels usado em tudo. Escolha a ação, a pelagem, as orelhas, o acessório, o tamanho e a velocidade.',
    componente: MiniCao,
    arquivo: 'mini-cao.ts',
    uso: `<app-mini-cao acao="trotar" pelagem="caramelo" orelhas="dobradas" acessorio="coleira" [tamanho]="100" />`,
    demos: [{ acao: 'trotar', acessorio: 'coleira', tamanho: 120 }],
    altura: 140,
  },
  {
    id: 'base-cao-perfil',
    titulo: 'Componente base: cão que se desloca',
    categoria: 'Base',
    descricao: 'Recebe a velocidade em px/s e escolhe sozinho a marcha (passo, trote ou galope) e o ritmo das patas para não "patinar" no chão.',
    componente: CaoPerfil,
    arquivo: 'cao-perfil.ts',
    uso: `<app-cao-perfil [pxPorSegundo]="velocidade" />`,
    demos: [{ pxPorSegundo: 20 }, { pxPorSegundo: 60 }, { pxPorSegundo: 160 }],
    altura: 120,
  },
  {
    id: 'base-cao-frente',
    titulo: 'Componente base: carinha de frente',
    categoria: 'Base',
    descricao: 'A carinha de frente em pixel art, com olhar controlável, língua e os três tipos de orelha.',
    componente: CaoFrente,
    arquivo: 'cao-frente.ts',
    uso: `<app-cao-frente pelagem="caramelo" [olharX]="0.5" />`,
    demos: [{ pelagem: 'caramelo' }, { pelagem: 'preto', orelhas: 'caidas', fechado: true }, { pelagem: 'cinza', orelhas: 'em-pe', lingua: false }],
    altura: 150,
  },
];
