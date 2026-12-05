// ⚠️ ARQUIVO GERADO AUTOMATICAMENTE por scripts/gerar-codigos.mjs — não edite à mão.
import { CodigoFonte } from './vitrine/tipos';

export const CODIGOS: Record<string, CodigoFonte> = {
  "abas-cao.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal, viewChildren } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🗂️ Abas com cão indicador: no lugar do sublinhado, o cão trota até a aba\n * escolhida e senta embaixo dela. Segue o padrão ARIA de abas (`tablist`,\n * `tab`, `tabpanel`) com setas do teclado.\n */\n@Component({\n  selector: 'app-abas-cao',\n  imports: [CaoPerfil],\n  template: `\n    <div role=\"tablist\" aria-label=\"Seções\">\n      @for (a of abas(); track a; let i = $index) {\n        <button #aba role=\"tab\" type=\"button\" [attr.aria-selected]=\"i === atual()\" [tabindex]=\"i === atual() ? 0 : -1\" (click)=\"atual.set(i)\"\n          (keydown.arrowright)=\"mover(1, $event)\" (keydown.arrowleft)=\"mover(-1, $event)\">{{ a }}</button>\n      }\n    </div>\n    <div class=\"pista\">\n      <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\"\n        acaoParado=\"sentar\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"54\" />\n    </div>\n    <div role=\"tabpanel\" class=\"painel\">{{ conteudos()[atual()] }}</div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    [role=tablist] { display: flex; justify-content: space-around; }\n    [role=tab] { font: inherit; font-weight: 800; border: none; background: none; padding: 4px 8px; cursor: pointer; opacity: .6; }\n    [aria-selected=true] { opacity: 1; color: #b45309; }\n    .pista { position: relative; height: 42px; border-bottom: 2px solid #0002; }\n    .cao { position: absolute; left: 0; bottom: 0; }\n    .painel { padding-top: 8px; }\n  `,\n})\nexport class AbasCao {\n  /** Títulos das abas. */\n  readonly abas = input(['Passeios', 'Vacinas', 'Petiscos']);\n  /** Conteúdo de cada aba. */\n  readonly conteudos = input(['Hoje: parque às 17h.', 'Antirrábica em dia ✔', 'Restam 12 biscoitos.']);\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly atual = signal(0);\n  protected readonly x = signal(0);\n  protected readonly v = signal(0);\n  private readonly botoes = viewChildren<ElementRef<HTMLElement>>('aba');\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected mover(d: number, e: Event): void {\n    const n = this.abas().length;\n    this.atual.update((a) => (a + d + n) % n);\n    (e.target as HTMLElement).parentElement?.children[this.atual()]?.dispatchEvent(new Event('focus'));\n    (this.botoes()[this.atual()]?.nativeElement as HTMLElement)?.focus();\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const el = this.botoes()[this.atual()]?.nativeElement;\n      if (!el) return;\n      const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();\n      const alvo = r.left - h.left + r.width / 2 - 27 - 10;\n      const d = alvo - this.x();\n      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(130, Math.abs(d) * 2.5 + 15);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "abas",
        "tipo": "string[]",
        "padrao": "['Passeios', 'Vacinas', 'Petiscos']",
        "descricao": "Títulos das abas."
      },
      {
        "nome": "conteudos",
        "tipo": "string[]",
        "padrao": "['Hoje: parque às 17h.', 'Antirrábica em dia ✔', 'Restam 12 biscoitos.']",
        "descricao": "Conteúdo de cada aba."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "adestramento-petisco.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { COMANDOS } from '../compartilhado/comandos';\n\n/**\n * 🍖 Adestramento com petisco: cada clique no petisco faz o cão mostrar um\n * truque diferente. O petisco voa até ele e o placar conta quantos ganhou.\n */\n@Component({\n  selector: 'app-adestramento-petisco',\n  imports: [MiniCao],\n  template: `\n    <span class=\"placar\">🍖 × {{ ganhos() }}</span>\n    @if (voando()) { <span class=\"petisco voa\">🍖</span> }\n    <app-mini-cao class=\"cao\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    <button type=\"button\" (click)=\"dar()\" [disabled]=\"ocupado()\">Dar petisco 🍖</button>\n    <small>{{ truque() }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 6px; width: 100%; height: 100%; position: relative; padding: 8px; box-sizing: border-box; }\n    .placar { position: absolute; top: 8px; left: 10px; font-weight: 800; }\n    .petisco { position: absolute; font-size: 22px; }\n    .voa { animation: voa .6s ease-in forwards; bottom: 40px; }\n    @keyframes voa { from { transform: translate(0, 0) rotate(0); } 50% { transform: translate(10px, -60px) rotate(180deg); } to { transform: translate(30px, -10px) rotate(360deg); opacity: 0; } }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 5px 14px; cursor: pointer; }\n    button:disabled { opacity: .5; }\n    small { min-height: 1.2em; font-weight: 700; }\n  `,\n})\nexport class AdestramentoPetisco {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(100);\n\n  protected readonly acao = signal<AcaoMini>('sentar');\n  protected readonly ganhos = signal(0);\n  protected readonly voando = signal(false);\n  protected readonly ocupado = signal(false);\n  protected readonly truque = signal('');\n  private timers: number[] = [];\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));\n  }\n\n  protected dar(): void {\n    const c = COMANDOS.filter((x) => x.duracao)[this.ganhos() % COMANDOS.filter((x) => x.duracao).length];\n    this.ocupado.set(true);\n    this.voando.set(true);\n    this.acao.set('abanar-rabo');\n    this.timers.push(\n      window.setTimeout(() => {\n        this.voando.set(false);\n        this.ganhos.update((g) => g + 1);\n        this.acao.set(c.acao);\n        this.truque.set(`${c.emoji} ${c.nome}!`);\n      }, 600),\n      window.setTimeout(() => {\n        this.acao.set('sentar');\n        this.ocupado.set(false);\n      }, 600 + c.duracao * 1000),\n    );\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "agility.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ALTURA_PULO } from '../compartilhado/pixel-cao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🏃 Agility: o cão galopa e salta os obstáculos (como o mastim Dread na\n * prancha 712 de Muybridge, \"saltando a barreira\"). O pulo começa a um\n * corpo de distância e o sprite troca de quadro conforme sobe e desce.\n */\n@Component({\n  selector: 'app-agility',\n  imports: [MiniCao],\n  template: `\n    @for (o of obstaculos(); track $index) { <span class=\"barreira\" [style.left.px]=\"o\"></span> }\n    <div class=\"cao\" [style.transform]=\"'translate(' + x() + 'px,' + -subida() + 'px)'\">\n      <app-mini-cao [acao]=\"pulo() >= 0 ? 'pular' : 'galopar'\" [quadro]=\"pulo() >= 0 ? Math.min(7, Math.floor(pulo() * 8)) : -1\"\n        [velocidade]=\"ritmo()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"lenco\" corColeira=\"#2563eb\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(transparent calc(100% - 12px), #65a30d 0); }\n    .barreira { position: absolute; bottom: 12px; width: 6px; height: 34px; background: repeating-linear-gradient(#dc2626 0 8px, #fff 8px 16px); }\n    .barreira::before { content: ''; position: absolute; top: 0; left: -14px; width: 34px; height: 5px; background: #2563eb; }\n    .cao { position: absolute; left: 0; bottom: 12px; }\n  `,\n})\nexport class Agility {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(70);\n  /** Velocidade em px/s. */\n  readonly pxPorSegundo = input(150);\n\n  protected readonly Math = Math;\n  protected readonly x = signal(-80);\n  protected readonly pulo = signal(-1);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected readonly obstaculos = computed(() => {\n    const W = this.host.clientWidth || 400;\n    return [W * 0.38, W * 0.78];\n  });\n  protected readonly subida = computed(() => (this.pulo() >= 0 ? 52 * ALTURA_PULO[Math.min(7, Math.floor(this.pulo() * 8))] : 0));\n  protected readonly ritmo = computed(() => ritmoDasPatas(this.pxPorSegundo(), this.tamanho(), 'galope'));\n\n  constructor() {\n    criarLoop((dt) => {\n      const W = this.host.clientWidth || 400;\n      const T = this.tamanho();\n      this.x.update((x) => (x > W + 10 ? -T - 10 : x + this.pxPorSegundo() * dt));\n      if (this.pulo() >= 0) {\n        this.pulo.update((p) => (p + dt / 0.7 >= 1 ? -1 : p + dt / 0.7));\n      } else {\n        // começa o pulo quando o focinho está a ~1 corpo da barreira\n        const focinho = this.x() + T * 0.9;\n        if (this.obstaculos().some((o) => o - focinho > T * 0.35 && o - focinho < T * 0.35 + this.pxPorSegundo() * dt * 1.5)) this.pulo.set(0);\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "pxPorSegundo",
        "tipo": "number",
        "padrao": "150",
        "descricao": "Velocidade em px/s."
      }
    ]
  },
  "avaliacao-ossos.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🦴 Avaliação com ossinhos (em vez de estrelas): o cão reage à nota.\n * 1 = deita triste, 3 = senta, 5 = pula de alegria. Os ossinhos são um\n * grupo de rádios (`role=\"radiogroup\"`), navegável pelas setas.\n */\n@Component({\n  selector: 'app-avaliacao-ossos',\n  imports: [MiniCao],\n  template: `\n    <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"90\" />\n    <div class=\"ossos\" role=\"radiogroup\" aria-label=\"Nota\">\n      @for (n of [1, 2, 3, 4, 5]; track n) {\n        <button type=\"button\" role=\"radio\" [attr.aria-checked]=\"nota() === n\" [attr.aria-label]=\"n + (n > 1 ? ' ossos' : ' osso')\"\n          [class.cheio]=\"n <= (passando() || nota())\" (click)=\"nota.set(n)\" (mouseenter)=\"passando.set(n)\" (mouseleave)=\"passando.set(0)\"\n          (keydown.arrowright)=\"nota.set(Math.min(5, nota() + 1))\" (keydown.arrowleft)=\"nota.set(Math.max(1, nota() - 1))\">🦴</button>\n      }\n    </div>\n    <small>{{ textos[(passando() || nota())] }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; }\n    .ossos { display: flex; gap: 2px; }\n    button { font-size: 24px; background: none; border: none; cursor: pointer; filter: grayscale(1) opacity(.35); transition: transform .15s, filter .15s; }\n    button.cheio { filter: none; }\n    button:hover { transform: scale(1.2) rotate(-10deg); }\n    small { font-weight: 800; min-height: 1.2em; }\n  `,\n})\nexport class AvaliacaoOssos {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly Math = Math;\n  protected readonly textos = ['Dê sua nota', 'Que pena…', 'Hmm.', 'Legal!', 'Muito bom!', 'Melhor dia da vida!'];\n  protected readonly nota = signal(0);\n  protected readonly passando = signal(0);\n  protected readonly acao = computed<AcaoMini>(() => {\n    const n = this.passando() || this.nota();\n    return (['sentar', 'deitar', 'inclinar-cabeca', 'sentar', 'abanar-rabo', 'pular'] as AcaoMini[])[n];\n  });\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "banho-chuva.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🌧️ Chuva e chacoalhada: começa a chover, o cão fica parado se molhando;\n * a chuva para e ele SACODE o corpo espirrando gotas para todo lado.\n */\n@Component({\n  selector: 'app-banho-chuva',\n  imports: [MiniCao],\n  template: `\n    @if (chovendo()) {\n      @for (g of gotas; track $index) { <span class=\"gota\" [style.left.%]=\"g[0]\" [style.animation-delay.s]=\"g[1]\"></span> }\n    }\n    <app-mini-cao class=\"cao\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n  `,\n  styles: `\n    :host { display: flex; justify-content: center; align-items: end; width: 100%; height: 100%; overflow: hidden; position: relative; padding-bottom: 12px; box-sizing: border-box; }\n    .gota { position: absolute; top: -10px; width: 2px; height: 10px; background: #3b82f6aa; animation: cai .6s linear infinite; }\n    @keyframes cai { to { transform: translateY(260px); } }\n  `,\n})\nexport class BanhoChuva {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(100);\n\n  protected readonly gotas = Array.from({ length: 30 }, () => [Math.random() * 100, Math.random() * 0.6]);\n  private readonly t = signal(0);\n  // ciclo: 4 s de chuva, 2 s sacudindo, 2 s abanando o rabo seco\n  protected readonly chovendo = computed(() => this.t() % 8 < 4);\n  protected readonly acao = computed<AcaoMini>(() => {\n    const f = this.t() % 8;\n    return f < 4 ? 'parado' : f < 6 ? 'sacudir' : 'abanar-rabo';\n  });\n\n  constructor() {\n    criarLoop((dt) => this.t.update((t) => t + dt));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "barra-progresso.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 📶 Barra de progresso com cão: ele trota em cima da barra acompanhando o\n * progresso (o ritmo das patas casa com a velocidade). Em 100% senta e\n * abana o rabo. Usa `role=\"progressbar\"` com `aria-valuenow`.\n */\n@Component({\n  selector: 'app-barra-progresso',\n  imports: [MiniCao],\n  template: `\n    <div class=\"trilho\" role=\"progressbar\" aria-label=\"Progresso\" [attr.aria-valuenow]=\"Math.round(valor())\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n      <div class=\"cheio\" [style.width.%]=\"valor()\"></div>\n      <app-mini-cao class=\"cao\" [style.left]=\"'calc(' + valor() + '% - ' + tamanho() * 0.9 + 'px)'\" [acao]=\"acao()\" [velocidade]=\"ritmo()\"\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <span>{{ valor() >= 100 ? 'Pronto! 🦴' : Math.round(valor()) + '%' }}</span>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 6px; width: 100%; height: 100%; padding: 0 24px 0 60px; box-sizing: border-box; font-weight: 800; }\n    .trilho { position: relative; height: 14px; border-radius: 999px; background: #0001; }\n    .cheio { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #f59e0b, #d97706); }\n    .cao { position: absolute; bottom: 12px; }\n    span { text-align: right; }\n  `,\n})\nexport class BarraProgresso {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(56);\n  /** Segundos para ir de 0 a 100% (depois recomeça). */\n  readonly duracao = input(8);\n\n  protected readonly Math = Math;\n  private readonly t = signal(0);\n  protected readonly valor = computed(() => Math.min(100, (this.t() / this.duracao()) * 100));\n  protected readonly acao = computed<AcaoMini>(() => (this.valor() >= 100 ? 'abanar-rabo' : 'trotar'));\n  protected readonly ritmo = computed(() => ritmoDasPatas(260 / this.duracao(), this.tamanho(), 'trote'));\n\n  constructor() {\n    criarLoop((dt) => this.t.update((t) => (t > this.duracao() + 2 ? 0 : t + dt)));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "8",
        "descricao": "Segundos para ir de 0 a 100% (depois recomeça)."
      }
    ]
  },
  "bolinha-mouse.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { Bolinha } from '../compartilhado/bolinha';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🖱️ Bolinha no cursor: a bolinha segue o mouse pelo chão e o cão vai\n * atrás. Perto, ele anda; longe, trota; muito longe, galopa. Quando alcança,\n * fica parado abanando o rabo, pedindo para você jogar.\n */\n@Component({\n  selector: 'app-bolinha-mouse',\n  imports: [CaoPerfil, Bolinha],\n  host: { '(pointermove)': 'mover($event)' },\n  template: `\n    <app-bolinha class=\"bola\" [style.transform]=\"'translateX(' + (alvo() - 8) + 'px)'\" [tamanho]=\"16\" />\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"esquerda()\"\n      acaoParado=\"abanar-rabo\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: none; }\n    .bola, .cao { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class BolinhaMouse {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(80);\n\n  protected readonly alvo = signal(300);\n  protected readonly x = signal(10);\n  protected readonly v = signal(0);\n  protected readonly esquerda = signal(false);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected mover(e: PointerEvent): void {\n    this.alvo.set(e.clientX - this.host.getBoundingClientRect().left);\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const T = this.tamanho();\n      const esq = this.alvo() < this.x() + T / 2;\n      const destino = this.alvo() - T * (esq ? 0.02 : 0.98);\n      const d = destino - this.x();\n      const v = Math.abs(d) < 4 ? 0 : Math.sign(d) * Math.min(2.4 * T, Math.abs(d) * 1.6 + 10);\n      if (v) this.esquerda.set(v < 0);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "bolinha-pulo.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { Bolinha } from '../compartilhado/bolinha';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ALTURA_PULO } from '../compartilhado/pixel-cao';\n\n/**\n * 🦘 Pega no ar! A bolinha é jogada para cima, o cão espera, agacha no\n * tempo certo e pula para abocanhar. O pulo usa os 8 quadros do sprite e a\n * altura de cada quadro (`ALTURA_PULO`) para casar o corpo com a bolinha.\n */\n@Component({\n  selector: 'app-bolinha-pulo',\n  imports: [MiniCao, Bolinha],\n  template: `\n    <div class=\"cena\" [style.width.px]=\"tamanho()\">\n      @if (!pegou()) {\n        <app-bolinha class=\"bola\" [style.transform]=\"'translate(' + (bolaX() - 8) + 'px,' + -bolaY() + 'px)'\" [tamanho]=\"16\" [girando]=\"true\" />\n      }\n      <div class=\"cao\" [style.transform]=\"'translateY(' + -subida() + 'px)'\">\n        <app-mini-cao [acao]=\"pulando() ? 'pular' : pegou() ? 'carregar-bola' : 'sentar'\" [quadro]=\"quadro()\"\n          [velocidade]=\"pegou() ? 0 : 1\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n      </div>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; justify-content: center; align-items: end; width: 100%; height: 100%; overflow: hidden; padding-bottom: 12px; box-sizing: border-box; }\n    .cena { position: relative; }\n    .cao { line-height: 0; }\n    .bola { position: absolute; left: 0; bottom: 0; }\n  `,\n})\nexport class BolinhaPulo {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(80);\n  /** Altura máxima do pulo em pixels. */\n  readonly alturaPulo = input(70);\n\n  private readonly t = signal(0);\n  // ciclo de 4 s: bolinha sobe e desce (0–1,6 s), pulo (1,1–1,9 s), comemora\n  private readonly fase = computed(() => this.t() % 4);\n  protected readonly pulando = computed(() => this.fase() > 1.1 && this.fase() < 1.9);\n  protected readonly pegou = computed(() => this.fase() >= 1.5);\n  protected readonly quadro = computed(() => (this.pulando() ? Math.min(7, Math.floor(((this.fase() - 1.1) / 0.8) * 8)) : -1));\n  protected readonly subida = computed(() => (this.pulando() ? this.alturaPulo() * ALTURA_PULO[this.quadro()] : 0));\n  /** Onde a boca do cão estará no topo do pulo (x, y a partir do chão). */\n  private readonly boca = computed(() => ({ x: this.tamanho() * 0.9, y: this.tamanho() * 0.55 + this.alturaPulo() }));\n  protected readonly bolaX = computed(() => {\n    const f = Math.min(this.fase(), 1.5) / 1.5;\n    return -150 + f * (this.boca().x + 150);\n  });\n  protected readonly bolaY = computed(() => {\n    // parábola (gravidade 600 px/s²) que chega na boca do cão aos 1,5 s\n    const s = Math.min(this.fase(), 1.5), y0 = 20, g = 600;\n    const vy = (this.boca().y - y0 + 0.5 * g * 1.5 * 1.5) / 1.5;\n    return y0 + vy * s - 0.5 * g * s * s;\n  });\n\n  constructor() {\n    criarLoop((dt) => this.t.update((x) => x + dt));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "alturaPulo",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Altura máxima do pulo em pixels."
      }
    ]
  },
  "botao-cao-espiando.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { CaoFrente } from '../compartilhado/cao-frente';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { Orelhas } from '../compartilhado/pixel-cao';\n\n/**\n * 🫣 Botão com cão espiando: ao passar o mouse (ou focar), a carinha do cão\n * sobe por trás do botão e fica olhando por cima dele.\n */\n@Component({\n  selector: 'app-botao-cao-espiando',\n  imports: [CaoFrente],\n  template: `\n    <div class=\"pilha\">\n      <app-cao-frente class=\"cara\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [orelhas]=\"orelhas()\" [tamanho]=\"70\" [olharY]=\"1\" />\n      <button type=\"button\">{{ texto() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .pilha { position: relative; display: flex; flex-direction: column; align-items: center; }\n    .cara { position: absolute; bottom: 10px; transform: translateY(40px); transition: transform .35s cubic-bezier(.3,1.6,.6,1); z-index: 0; }\n    button { position: relative; z-index: 1; font: inherit; font-weight: 800; font-size: 15px; border: none; border-radius: 12px; background: #b45309; color: #fff; padding: 12px 22px; cursor: pointer; }\n    .pilha:hover .cara, .pilha:focus-within .cara { transform: translateY(-6px); }\n  `,\n})\nexport class BotaoCaoEspiando {\n  /** Texto do botão. */\n  readonly texto = input('Adote um amigo');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Formato das orelhas. */\n  readonly orelhas = input<Orelhas>('dobradas');\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Adote um amigo'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "orelhas",
        "tipo": "Orelhas",
        "padrao": "'dobradas'",
        "descricao": "Formato das orelhas."
      }
    ]
  },
  "botao-curtir.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 👍 Botão \"curtir\" com pulo: cada clique faz o cão dar um pulo de alegria\n * e soltar um ossinho. O contador usa `aria-pressed` e `aria-live`.\n */\n@Component({\n  selector: 'app-botao-curtir',\n  imports: [MiniCao],\n  template: `\n    <div class=\"cao\">\n      <app-mini-cao [acao]=\"pulando() ? 'pular' : 'abanar-rabo'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"80\" />\n      @for (o of ossos(); track o) { <span class=\"osso\">🦴</span> }\n    </div>\n    <button type=\"button\" [attr.aria-pressed]=\"curtidas() > 0\" (click)=\"curtir()\">❤️ Curtir <span aria-live=\"polite\">{{ curtidas() }}</span></button>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 6px; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }\n    .cao { position: relative; }\n    .osso { position: absolute; left: 50%; top: 0; animation: voa 1s forwards; pointer-events: none; }\n    @keyframes voa { to { transform: translate(30px, -60px) rotate(360deg); opacity: 0; } }\n    button { font: inherit; font-weight: 800; border: 2px solid #be123c; border-radius: 999px; background: #fff; color: #be123c; padding: 5px 16px; cursor: pointer; }\n    button[aria-pressed=true] { background: #be123c; color: #fff; }\n  `,\n})\nexport class BotaoCurtir {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly curtidas = signal(0);\n  protected readonly pulando = signal(false);\n  protected readonly ossos = signal<number[]>([]);\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  protected curtir(): void {\n    this.curtidas.update((c) => c + 1);\n    this.ossos.update((l) => [...l.slice(-5), this.curtidas()]);\n    this.pulando.set(true);\n    clearTimeout(this.timer);\n    this.timer = window.setTimeout(() => this.pulando.set(false), 800);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "cabo-de-guerra.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🪢 Cabo de guerra para atualizar (\"puxe para atualizar\"): arraste a corda\n * para a esquerda. O cão puxa de volta (inspirado na prancha 715 de\n * Muybridge, cães puxando uma toalha). Se você vencer a força dele, a lista\n * atualiza; se soltar antes, ele leva a corda de volta.\n */\n@Component({\n  selector: 'app-cabo-de-guerra',\n  imports: [MiniCao],\n  template: `\n    <div class=\"topo\"><span role=\"status\">{{ status() }}</span></div>\n    <div class=\"arena\" (pointermove)=\"mover($event)\" (pointerup)=\"soltar()\" (pointerleave)=\"soltar()\">\n      <div class=\"corda\" [style.left.px]=\"pegaX()\" [style.right.px]=\"caoDireita + recuo()\"></div>\n      <span class=\"pegador\" [style.left.px]=\"pegaX() - 14\" (pointerdown)=\"pegar($event)\" role=\"slider\" tabindex=\"0\"\n        aria-label=\"Puxe a corda\" [attr.aria-valuenow]=\"Math.round(forca() * 100)\" aria-valuemin=\"0\" aria-valuemax=\"100\"\n        (keydown.arrowleft)=\"puxarTeclado()\">✊</span>\n      <app-mini-cao class=\"cao\" [style.right.px]=\"caoDireita - 74 + recuo()\" acao=\"rosnar\" [espelhar]=\"true\" [velocidade]=\"puxando() ? 2 : 1\"\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"80\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; user-select: none; }\n    .topo { padding: 8px; font-weight: 800; text-align: center; font-size: 13px; }\n    .arena { position: relative; flex: 1; touch-action: none; }\n    .corda { position: absolute; bottom: 38px; height: 4px; background: repeating-linear-gradient(90deg, #a16207 0 6px, #ca8a04 6px 12px); border-radius: 2px; }\n    .pegador { position: absolute; bottom: 24px; font-size: 24px; cursor: grab; }\n    .cao { position: absolute; bottom: 12px; }\n  `,\n})\nexport class CaboDeGuerra {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Quanto é preciso puxar (px) para atualizar. */\n  readonly distancia = input(150);\n\n  protected readonly Math = Math;\n  protected readonly caoDireita = 80;\n  private readonly inicio = 170;\n  protected readonly pegaX = signal(this.inicio);\n  protected readonly puxando = signal(false);\n  protected readonly atualizado = signal(0);\n  protected readonly forca = computed(() => Math.max(0, Math.min(1, (this.inicio - this.pegaX()) / this.distancia())));\n  protected readonly recuo = computed(() => this.forca() * 30);\n  protected readonly status = computed(() =>\n    this.forca() >= 1 ? '🔄 Atualizando…' : this.puxando() ? `Puxa! ${Math.round(this.forca() * 100)}%` : `← Puxe a corda para atualizar (${this.atualizado()}×)`,\n  );\n  private dx = 0;\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n    // o cão puxa de volta quando você solta\n    criarLoop((dt) => {\n      if (this.puxando() || this.forca() >= 1) return;\n      this.pegaX.update((x) => Math.min(this.inicio, x + 220 * dt));\n    });\n  }\n\n  protected pegar(e: PointerEvent): void {\n    this.puxando.set(true);\n    this.dx = e.clientX - this.pegaX();\n    (e.target as Element).setPointerCapture?.(e.pointerId);\n  }\n\n  protected mover(e: PointerEvent): void {\n    if (!this.puxando() || this.forca() >= 1) return;\n    // o cão resiste: quanto mais longe, mais difícil puxar\n    const desejado = e.clientX - this.dx;\n    this.pegaX.set(Math.min(this.inicio, this.pegaX() + (desejado - this.pegaX()) * (1 - this.forca() * 0.6)));\n    if (this.forca() >= 1) this.venceu();\n  }\n\n  protected puxarTeclado(): void {\n    this.pegaX.update((x) => x - 25);\n    if (this.forca() >= 1) this.venceu();\n  }\n\n  protected soltar(): void {\n    this.puxando.set(false);\n  }\n\n  private venceu(): void {\n    this.puxando.set(false);\n    this.timer = window.setTimeout(() => {\n      this.atualizado.update((n) => n + 1);\n      this.pegaX.set(this.inicio - this.distancia() + 1);\n    }, 1200);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "distancia",
        "tipo": "number",
        "padrao": "150",
        "descricao": "Quanto é preciso puxar (px) para atualizar."
      }
    ]
  },
  "cao-bolinha.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { Bolinha } from '../compartilhado/bolinha';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ACAO_DA_MARCHA, marchaPara, ritmoDasPatas } from '../compartilhado/cao-perfil';\nimport { AcaoMini } from '../compartilhado/pixel-cao';\n\ntype Estado = 'esperando' | 'correndo' | 'voltando' | 'entregando';\n\n/**\n * 🎾 Cão buscando a bolinha. A bolinha tem física de verdade (gravidade,\n * quique e atrito) e o cão escolhe a marcha pela velocidade: galopa atrás\n * dela, pega com a boca, volta trotando com a bolinha e entrega.\n *\n * `modo`:\n * - `automatico`: ele mesmo \"joga\" a bolinha de novo, para sempre;\n * - `clique`: clique em qualquer lugar da caixa para arremessar até lá;\n * - `arrastar`: arraste a bolinha e solte (a força do arremesso vem do gesto).\n */\n@Component({\n  selector: 'app-cao-bolinha',\n  imports: [MiniCao, Bolinha],\n  host: { '(pointerdown)': 'apertou($event)', '(pointermove)': 'arrastou($event)', '(pointerup)': 'soltou()', '(pointerleave)': 'soltou()' },\n  template: `\n    <app-mini-cao class=\"cao\" [style.transform]=\"'translateX(' + caoX() + 'px)'\" [acao]=\"acao()\" [velocidade]=\"ritmo()\"\n      [espelhar]=\"olhaEsquerda()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n    @if (!naBoca()) {\n      <app-bolinha class=\"bola\" [class.pega]=\"modo() === 'arrastar'\" [style.transform]=\"'translate(' + (bola().x - 8) + 'px,' + -bola().y + 'px)'\" [tamanho]=\"16\" [girando]=\"Math.abs(bola().vx) > 20\" />\n    }\n    @if (dica()) { <span class=\"dica\">{{ dica() }}</span> }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: none; user-select: none; }\n    .cao { position: absolute; left: 0; bottom: 12px; }\n    .bola { position: absolute; left: 0; bottom: 12px; }\n    .bola.pega { cursor: grab; }\n    .dica { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); font-size: 12px; font-weight: 800; opacity: .7; white-space: nowrap; }\n  `,\n})\nexport class CaoBolinha {\n  /** Como a bolinha é jogada: `automatico`, `clique` ou `arrastar`. */\n  readonly modo = input<'automatico' | 'clique' | 'arrastar'>('automatico');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(80);\n  /** Velocidade máxima da corrida, em corpos por segundo. */\n  readonly corrida = input(2.4);\n\n  protected readonly Math = Math;\n  protected readonly bola = signal({ x: 200, y: 0, vx: 0, vy: 0 });\n  protected readonly caoX = signal(10);\n  protected readonly estado = signal<Estado>('entregando');\n  protected readonly naBoca = computed(() => this.estado() === 'voltando');\n  protected readonly olhaEsquerda = signal(false);\n  private readonly vCao = signal(0);\n  private espera = 0.6;\n  private arrastando = false;\n  private ultimo = { x: 0, y: 0, t: 0, vx: 0, vy: 0 };\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected readonly acao = computed<AcaoMini>(() => {\n    const e = this.estado(), v = Math.abs(this.vCao());\n    if (e === 'voltando') return v < 1 ? 'parado' : 'carregar-bola';\n    if (e === 'correndo') return v < 1 ? 'farejar' : ACAO_DA_MARCHA[marchaPara(v, this.tamanho())];\n    return this.modo() === 'automatico' ? 'abanar-rabo' : 'sentar';\n  });\n  protected readonly ritmo = computed(() => {\n    const v = Math.abs(this.vCao());\n    if (v < 1) return 1;\n    return this.estado() === 'voltando' ? ritmoDasPatas(v, this.tamanho(), 'trote') : ritmoDasPatas(v, this.tamanho(), marchaPara(v, this.tamanho()));\n  });\n  protected readonly dica = computed(() =>\n    this.estado() !== 'entregando' || this.modo() === 'automatico' ? '' : this.modo() === 'clique' ? 'Clique para jogar a bolinha' : 'Arraste e solte a bolinha',\n  );\n\n  /** Ponto da boca do cão (a boca fica a 92% do sprite, do lado para onde ele olha). */\n  private boca(): number {\n    return this.caoX() + this.tamanho() * (this.olhaEsquerda() ? 0.08 : 0.92);\n  }\n\n  private jogar(vx: number, vy: number, x = this.boca(), y = this.tamanho() * 0.5): void {\n    this.bola.set({ x, y, vx, vy });\n    this.estado.set('correndo');\n  }\n\n  protected apertou(e: PointerEvent): void {\n    if (this.estado() !== 'entregando') return;\n    const r = this.host.getBoundingClientRect();\n    const px = e.clientX - r.left, py = r.bottom - 12 - e.clientY;\n    if (this.modo() === 'clique') {\n      // arremesso balístico até o ponto clicado\n      const dx = px - this.boca();\n      this.jogar(Math.sign(dx) * Math.min(Math.abs(dx) * 1.1, 520), 380);\n    } else if (this.modo() === 'arrastar' && Math.hypot(px - this.bola().x, py - this.bola().y) < 30) {\n      this.arrastando = true;\n      this.ultimo = { x: px, y: py, t: performance.now(), vx: 0, vy: 0 };\n      (e.target as Element).setPointerCapture?.(e.pointerId);\n    }\n  }\n\n  protected arrastou(e: PointerEvent): void {\n    if (!this.arrastando) return;\n    const r = this.host.getBoundingClientRect();\n    const px = e.clientX - r.left, py = Math.max(0, r.bottom - 12 - e.clientY);\n    const t = performance.now(), dt = Math.max((t - this.ultimo.t) / 1000, 0.001);\n    this.ultimo = { x: px, y: py, t, vx: (px - this.ultimo.x) / dt, vy: (py - this.ultimo.y) / dt };\n    this.bola.set({ x: px, y: py, vx: 0, vy: 0 });\n  }\n\n  protected soltou(): void {\n    if (!this.arrastando) return;\n    this.arrastando = false;\n    const lim = (v: number) => Math.max(-700, Math.min(700, v));\n    this.jogar(lim(this.ultimo.vx), lim(this.ultimo.vy), this.bola().x, this.bola().y);\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const W = this.host.clientWidth || 400;\n      const T = this.tamanho();\n      // ── física da bolinha ──\n      if (this.estado() !== 'voltando' && !this.arrastando) {\n        let { x, y, vx, vy } = this.bola();\n        vy -= 900 * dt;\n        x += vx * dt;\n        y += vy * dt;\n        if (y <= 0) { y = 0; vy = Math.abs(vy) > 60 ? -vy * 0.55 : 0; vx *= 0.8; }\n        if (y === 0 && !vy) vx *= Math.pow(0.15, dt); // rola e para\n        if (x < 8) { x = 8; vx = Math.abs(vx) * 0.6; }\n        if (x > W - 8) { x = W - 8; vx = -Math.abs(vx) * 0.6; }\n        this.bola.set({ x, y, vx, vy });\n      }\n      // ── o cão ──\n      const e = this.estado();\n      let v = 0;\n      if (e === 'correndo') {\n        const b = this.bola();\n        const esquerda = b.x < this.caoX() + T / 2;\n        this.olhaEsquerda.set(esquerda);\n        const alvo = b.x - T * (esquerda ? 0.08 : 0.92);\n        const d = alvo - this.caoX();\n        v = Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(this.corrida() * T, Math.abs(d) * 4 + 20);\n        if (Math.abs(d) < 6 && b.y < T * 0.3) this.estado.set('voltando');\n      } else if (e === 'voltando') {\n        const casa = W * 0.12;\n        const d = casa - this.caoX();\n        this.olhaEsquerda.set(d < 0);\n        v = Math.abs(d) < 3 ? 0 : Math.sign(d) * 0.75 * T;\n        if (!v) {\n          this.olhaEsquerda.set(false);\n          this.estado.set('entregando');\n          this.bola.set({ x: this.boca() + 6, y: 0, vx: 30, vy: 0 });\n          this.espera = 1.2;\n        }\n      } else if (this.modo() === 'automatico') {\n        this.espera -= dt;\n        if (this.espera <= 0) this.jogar(220 + Math.random() * 260, 260 + Math.random() * 200);\n      }\n      this.vCao.set(v);\n      this.caoX.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "modo",
        "tipo": "'automatico' | 'clique' | 'arrastar'",
        "padrao": "'automatico'",
        "descricao": "Como a bolinha é jogada: `automatico`, `clique` ou `arrastar`."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "corrida",
        "tipo": "number",
        "padrao": "2.4",
        "descricao": "Velocidade máxima da corrida, em corpos por segundo."
      }
    ]
  },
  "cao-comandos.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { COMANDOS, Comando } from '../compartilhado/comandos';\n\n/**\n * 🦴 Painel de comandos: cada botão é um comando de adestramento (senta,\n * deita, rola, finge de morto, dá a pata...). O cão faz o truque e, quando\n * o truque acaba, volta a sentar esperando o próximo.\n */\n@Component({\n  selector: 'app-cao-comandos',\n  imports: [MiniCao],\n  template: `\n    <div class=\"palco\">\n      @if (fala()) { <span class=\"balao\">{{ fala() }}</span> }\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n    </div>\n    <div class=\"botoes\" role=\"group\" aria-label=\"Comandos\">\n      @for (c of comandos(); track c.nome) {\n        <button type=\"button\" (click)=\"mandar(c)\" [class.ativo]=\"atual() === c\">{{ c.emoji }} {{ c.nome }}</button>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }\n    .palco { flex: 1; display: flex; align-items: end; justify-content: center; position: relative; }\n    .balao { position: absolute; top: 4px; background: #fff; border-radius: 10px; padding: 2px 10px; font-weight: 800; box-shadow: 0 2px 0 #0002; }\n    .botoes { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }\n    button { border: 2px solid #b45309; background: #fff7ed; color: #7c2d12; border-radius: 999px; padding: 3px 9px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }\n    button.ativo { background: #f59e0b; color: #fff; }\n  `,\n})\nexport class CaoComandos {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(110);\n  /** Comandos que aparecem como botões. */\n  readonly comandos = input<Comando[]>(COMANDOS);\n\n  protected readonly acao = signal<AcaoMini>('sentar');\n  protected readonly atual = signal<Comando | null>(null);\n  protected readonly fala = signal('');\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  protected mandar(c: Comando): void {\n    clearTimeout(this.timer);\n    this.atual.set(c);\n    this.fala.set(c.nome + '!');\n    this.acao.set(c.acao);\n    if (c.duracao) {\n      this.timer = window.setTimeout(() => {\n        this.acao.set('sentar');\n        this.atual.set(null);\n        this.fala.set('');\n      }, c.duracao * 1000);\n    }\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "comandos",
        "tipo": "Comando[]",
        "padrao": "COMANDOS",
        "descricao": "Comandos que aparecem como botões."
      }
    ]
  },
  "cao-cursor-pagina.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐕 Cãozinho de estimação da página: ao ligar, ele passa a seguir o seu\n * cursor pela página INTEIRA (fica num `position: fixed`). Anda pelo \"chão\"\n * da janela e sobe junto quando o mouse sobe. Desligue no botão ⏹.\n */\n@Component({\n  selector: 'app-cao-cursor-pagina',\n  imports: [CaoPerfil],\n  host: { '(document:pointermove)': 'mover($event)' },\n  template: `\n    <div class=\"fixo\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px)'\">\n      <app-cao-perfil [pxPorSegundo]=\"v()\" [espelhar]=\"esquerda()\" acaoParado=\"abanar-rabo\" acessorio=\"lenco\"\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <p>Mexa o mouse pela página 🐾</p>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .fixo { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; }\n  `,\n})\nexport class CaoCursorPagina {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(70);\n\n  protected readonly x = signal(innerWidth / 2);\n  protected readonly y = signal(innerHeight - 80);\n  protected readonly v = signal(0);\n  protected readonly esquerda = signal(false);\n  private alvo = { x: innerWidth / 2, y: innerHeight - 80 };\n\n  protected mover(e: PointerEvent): void {\n    this.alvo = { x: e.clientX, y: e.clientY };\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const T = this.tamanho();\n      // fica um pouco atrás do cursor, com os pés logo abaixo dele\n      const destinoX = this.alvo.x - (this.esquerda() ? -20 : T + 20);\n      const d = destinoX - this.x();\n      const v = Math.abs(d) < 4 ? 0 : Math.sign(d) * Math.min(2.4 * T, Math.abs(d) * 1.8 + 10);\n      if (Math.abs(this.alvo.x - (this.x() + T / 2)) > T * 0.8) this.esquerda.set(this.alvo.x < this.x() + T / 2);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n      this.y.update((y) => y + (this.alvo.y - (T * 26) / 36 + 6 - y) * Math.min(1, dt * 4));\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "cao-galope-real.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ALTURA_GALOPE_REAL, GALOPE_REAL, LARGURA_GALOPE_REAL } from '../compartilhado/galope-real';\n\n/**\n * 📷 Galope de um cão DE VERDADE: as silhuetas vêm das fotos de Muybridge\n * (prancha 709, a galga Maggie, 1887), quadro a quadro. Nada aqui é\n * inventado: é o movimento real, só pintado com a cor da pelagem.\n *\n * Repare nos DOIS voos do galope rotatório: um com o corpo esticado e\n * outro com as patas todas encolhidas embaixo da barriga.\n */\n@Component({\n  selector: 'app-cao-galope-real',\n  template: `\n    <div class=\"pista\" [style.transform]=\"'translateX(' + x() + 'px)' + (esquerda() ? ' scaleX(-1)' : '')\">\n      <svg [attr.viewBox]=\"'-4 -4 ' + (LG + 8) + ' ' + (AG + 8)\" [attr.width]=\"tamanho()\" [attr.height]=\"(tamanho() * (AG + 8)) / (LG + 8)\">\n        <path [attr.d]=\"quadroAtual()\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2.5\" stroke-linejoin=\"round\" />\n      </svg>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .pista { position: absolute; left: 0; bottom: 6px; line-height: 0; }\n    svg { display: block; }\n  `,\n})\nexport class CaoGalopeReal {\n  /** Pelagem (só a cor do pelo é usada: é uma silhueta). */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(170);\n  /** Quadros por segundo (um ciclo de galope tem uns 6 quadros). */\n  readonly fps = input(14);\n  /** Se `true`, o cão fica no lugar (só as patas se movem). */\n  readonly noLugar = input(false);\n  /** Sentido da corrida. */\n  readonly direcao = input<'direita' | 'esquerda'>('direita');\n\n  protected readonly LG = LARGURA_GALOPE_REAL;\n  protected readonly AG = ALTURA_GALOPE_REAL;\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n  protected readonly esquerda = computed(() => this.direcao() === 'esquerda');\n  private readonly tempo = signal(0);\n  protected readonly quadroAtual = computed(() => GALOPE_REAL[Math.floor(this.tempo() * this.fps()) % GALOPE_REAL.length]);\n  protected readonly x = signal(0);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private largura = 400;\n\n  constructor() {\n    afterNextRender(() => (this.largura = this.host.clientWidth || 400));\n    criarLoop((dt) => {\n      this.tempo.update((t) => t + dt);\n      if (this.noLugar()) return this.x.set((this.largura - this.tamanho()) / 2);\n      // 12 fotos ≈ 2 ciclos; cada ciclo avança ~1,5 comprimento do cão\n      const v = (1.5 * this.tamanho() * this.fps()) / 6;\n      let x = this.x() + v * dt * (this.esquerda() ? -1 : 1);\n      if (x > this.largura) x = -this.tamanho();\n      if (x < -this.tamanho()) x = this.largura;\n      this.x.set(x);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem (só a cor do pelo é usada: é uma silhueta)."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "170",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "fps",
        "tipo": "number",
        "padrao": "14",
        "descricao": "Quadros por segundo (um ciclo de galope tem uns 6 quadros)."
      },
      {
        "nome": "noLugar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, o cão fica no lugar (só as patas se movem)."
      },
      {
        "nome": "direcao",
        "tipo": "'direita' | 'esquerda'",
        "padrao": "'direita'",
        "descricao": "Sentido da corrida."
      }
    ]
  },
  "cao-personalizado.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, effect, input, signal } from '@angular/core';\nimport { ACOES, AcaoMini, Acessorio, MiniCao, Orelhas } from '../compartilhado/mini-cao';\nimport { NOMES_PELAGENS, NomePelagem, PELAGENS, ROTULOS_PELAGENS } from '../compartilhado/cores';\n\n/**\n * 🎨 Monte seu cãozinho: escolha pelagem, cores, orelhas, acessório e o que\n * ele está fazendo. O código para usar exatamente esse cão aparece embaixo.\n */\n@Component({\n  selector: 'app-cao-personalizado',\n  imports: [MiniCao],\n  template: `\n    <div class=\"cao\">\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pel()\" [cor]=\"corPelo() || cor()\" [corDetalhe]=\"detalhe()\"\n        [orelhas]=\"orelhas()\" [acessorio]=\"acessorio()\" [corColeira]=\"coleira()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <div class=\"painel\">\n      <label>Pelagem\n        <select [value]=\"pel()\" (change)=\"pel.set($any($event.target).value); corPelo.set(''); detalhe.set('')\">\n          @for (p of pelagens; track p) { <option [value]=\"p\">{{ rotulos[p] }}</option> }\n        </select>\n      </label>\n      <label>Ação\n        <select [value]=\"acao()\" (change)=\"acao.set($any($event.target).value)\">\n          @for (a of acoes; track a) { <option [value]=\"a\">{{ a }}</option> }\n        </select>\n      </label>\n      <label>Orelhas\n        <select [value]=\"orelhas()\" (change)=\"orelhas.set($any($event.target).value)\">\n          <option value=\"dobradas\">dobradas</option><option value=\"em-pe\">em pé</option><option value=\"caidas\">caídas</option>\n        </select>\n      </label>\n      <label>Acessório\n        <select [value]=\"acessorio()\" (change)=\"acessorio.set($any($event.target).value)\">\n          <option value=\"nenhum\">nenhum</option><option value=\"coleira\">coleira</option><option value=\"lenco\">lenço</option><option value=\"arreio-guia\">arreio de guia</option>\n        </select>\n      </label>\n      <label>Pelo <input type=\"color\" [value]=\"corPelo() || cor() || base(pel()).cor\" (input)=\"corPelo.set($any($event.target).value)\" /></label>\n      <label>Detalhe <input type=\"color\" [value]=\"detalhe() || base(pel()).detalhe\" (input)=\"detalhe.set($any($event.target).value)\" /></label>\n      <label>Coleira <input type=\"color\" [value]=\"coleira()\" (input)=\"coleira.set($any($event.target).value)\" /></label>\n    </div>\n    <code>{{ codigo() }}</code>\n  `,\n  styles: `\n    :host { display: grid; grid-template-columns: auto 1fr; grid-template-rows: 1fr auto; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }\n    .cao { display: flex; align-items: center; justify-content: center; min-width: 120px; }\n    .painel { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 8px; align-content: center; }\n    label { display: flex; flex-direction: column; gap: 2px; font-weight: 700; }\n    select { font: inherit; padding: 2px; border-radius: 6px; border: 1px solid #0003; }\n    input[type=color] { width: 100%; height: 22px; border: none; padding: 0; background: none; }\n    code { grid-column: 1 / -1; background: #0001; padding: 4px 6px; border-radius: 6px; font-size: 11px; overflow-wrap: anywhere; }\n  `,\n})\nexport class CaoPersonalizado {\n  /** Pelagem inicial. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor do pelo inicial (vazio = a da pelagem). */\n  readonly cor = input('');\n  /** Largura do cão na prévia. */\n  readonly tamanho = input(120);\n\n  protected readonly pelagens = NOMES_PELAGENS;\n  protected readonly rotulos = ROTULOS_PELAGENS;\n  protected readonly acoes = ACOES;\n  protected readonly base = (p: NomePelagem) => PELAGENS[p];\n  protected readonly pel = signal<NomePelagem>('caramelo');\n  protected readonly acao = signal<AcaoMini>('abanar-rabo');\n  protected readonly orelhas = signal<Orelhas>('dobradas');\n  protected readonly acessorio = signal<Acessorio>('coleira');\n  protected readonly corPelo = signal('');\n  protected readonly detalhe = signal('');\n  protected readonly coleira = signal('#e63946');\n\n  protected codigo(): string {\n    const at = [`acao=\"${this.acao()}\"`, `pelagem=\"${this.pel()}\"`];\n    const c = this.corPelo() || this.cor();\n    if (c) at.push(`cor=\"${c}\"`);\n    if (this.detalhe()) at.push(`corDetalhe=\"${this.detalhe()}\"`);\n    if (this.orelhas() !== 'dobradas') at.push(`orelhas=\"${this.orelhas()}\"`);\n    if (this.acessorio() !== 'nenhum') at.push(`acessorio=\"${this.acessorio()}\"`, `corColeira=\"${this.coleira()}\"`);\n    return `<app-mini-cao ${at.join(' ')} />`;\n  }\n\n  constructor() {\n    effect(() => this.pel.set(this.pelagem()));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem inicial."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor do pelo inicial (vazio = a da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "120",
        "descricao": "Largura do cão na prévia."
      }
    ]
  },
  "cao-segue-mouse.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐾 Cão que segue o mouse dentro da caixa, sempre no chão. A velocidade\n * cresce com a distância e a marcha muda sozinha (passo → trote → galope).\n * Quando chega, senta e espera.\n */\n@Component({\n  selector: 'app-cao-segue-mouse',\n  imports: [CaoPerfil],\n  host: { '(pointermove)': 'mover($event)' },\n  template: `\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"esquerda()\"\n      acaoParado=\"sentar\" acessorio=\"coleira\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .cao { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class CaoSegueMouse {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(84);\n  /** Distância (px) em que ele para do mouse. */\n  readonly folga = input(20);\n\n  protected readonly x = signal(10);\n  protected readonly v = signal(0);\n  protected readonly esquerda = signal(false);\n  private alvo = 10;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected mover(e: PointerEvent): void {\n    this.alvo = e.clientX - this.host.getBoundingClientRect().left;\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const T = this.tamanho();\n      const centro = this.x() + T / 2;\n      const d = this.alvo - centro;\n      const dist = Math.abs(d) - T / 2 - this.folga();\n      const v = dist <= 0 ? 0 : Math.sign(d) * Math.min(2.4 * T, dist * 1.5 + 12);\n      if (v) this.esquerda.set(v < 0);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "folga",
        "tipo": "number",
        "padrao": "20",
        "descricao": "Distância (px) em que ele para do mouse."
      }
    ]
  },
  "cao-setas.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ALTURA_PULO } from '../compartilhado/pixel-cao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🎮 Controle pelo teclado, como num joguinho: ← → andam, segurar Shift\n * corre (galope), ↑ ou Espaço pula e ↓ deita. Clique na caixa para dar foco.\n */\n@Component({\n  selector: 'app-cao-setas',\n  imports: [MiniCao],\n  host: { tabindex: '0', '(keydown)': 'tecla($event, true)', '(keyup)': 'tecla($event, false)', '(blur)': 'teclas.set({})', 'aria-label': 'Controle o cão com as setas' },\n  template: `\n    <div class=\"cao\" [style.transform]=\"'translate(' + x() + 'px,' + -subida() + 'px)'\">\n      <app-mini-cao [acao]=\"acao()\" [quadro]=\"pulo() >= 0 ? Math.min(7, Math.floor(pulo() * 8)) : -1\" [velocidade]=\"ritmo()\" [espelhar]=\"esquerda()\"\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n    </div>\n    <small>← → andar · Shift correr · ↑ pular · ↓ deitar</small>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; outline: none; }\n    :host(:focus-visible) { box-shadow: inset 0 0 0 3px #f59e0b; }\n    .cao { position: absolute; left: 0; bottom: 14px; }\n    small { position: absolute; top: 6px; left: 0; right: 0; text-align: center; font-size: 11px; font-weight: 700; opacity: .7; }\n  `,\n})\nexport class CaoSetas {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(72);\n\n  protected readonly Math = Math;\n  protected readonly teclas = signal<Record<string, boolean>>({});\n  protected readonly x = signal(40);\n  protected readonly esquerda = signal(false);\n  protected readonly pulo = signal(-1);\n  private readonly v = signal(0);\n  protected readonly subida = computed(() => (this.pulo() >= 0 ? 60 * ALTURA_PULO[Math.min(7, Math.floor(this.pulo() * 8))] : 0));\n  protected readonly acao = computed<AcaoMini>(() => {\n    if (this.pulo() >= 0) return 'pular';\n    if (this.teclas()['ArrowDown']) return 'deitar';\n    const v = Math.abs(this.v());\n    return v === 0 ? 'parado' : v > this.tamanho() ? 'galopar' : 'andar';\n  });\n  protected readonly ritmo = computed(() => (this.v() === 0 ? 1 : ritmoDasPatas(Math.abs(this.v()), this.tamanho(), this.acao() === 'galopar' ? 'galope' : 'andar')));\n\n  protected tecla(e: KeyboardEvent, apertada: boolean): void {\n    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Shift'].includes(e.key)) return;\n    e.preventDefault();\n    this.teclas.update((t) => ({ ...t, [e.key]: apertada }));\n    if (apertada && (e.key === 'ArrowUp' || e.key === ' ') && this.pulo() < 0) this.pulo.set(0);\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const t = this.teclas();\n      const dir = (t['ArrowRight'] ? 1 : 0) - (t['ArrowLeft'] ? 1 : 0);\n      const v = t['ArrowDown'] ? 0 : dir * (t['Shift'] ? 2.2 : 0.4) * this.tamanho();\n      if (dir) this.esquerda.set(dir < 0);\n      this.v.set(v);\n      this.x.update((x) => Math.max(-10, Math.min(x + v * dt, 2000)));\n      if (this.pulo() >= 0) this.pulo.update((p) => (p + dt / 0.8 >= 1 ? -1 : p + dt / 0.8));\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "72",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "carinho-hover.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🤚 Faça carinho: passe o mouse (ou o dedo) por cima do cão. Ele abana o\n * rabo, solta corações e, se o carinho continuar, deita de barriga para cima\n * pedindo mais. Também funciona pelo teclado (foco + Enter).\n */\n@Component({\n  selector: 'app-carinho-hover',\n  imports: [MiniCao],\n  template: `\n    <button type=\"button\" class=\"cao\" (pointermove)=\"carinho()\" (keydown.enter)=\"carinho(); carinho(); carinho()\" aria-label=\"Fazer carinho no cão\">\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n      @for (c of coracoes(); track c.id) { <span class=\"coracao\" [style.left.%]=\"c.x\">❤️</span> }\n    </button>\n    <small>{{ carinhos() > 40 ? 'Barriguinha! 🥰' : carinhos() ? 'Mais, mais!' : 'Passe o mouse para fazer carinho' }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; }\n    .cao { position: relative; border: none; background: none; padding: 0; cursor: grab; }\n    .coracao { position: absolute; bottom: 60%; font-size: 14px; animation: sobe 1s forwards; pointer-events: none; }\n    @keyframes sobe { to { transform: translateY(-50px); opacity: 0; } }\n    small { font-weight: 700; margin-top: 6px; }\n  `,\n})\nexport class CarinhoHover {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(110);\n\n  protected readonly carinhos = signal(0);\n  protected readonly coracoes = signal<{ id: number; x: number }[]>([]);\n  protected readonly acao = computed<AcaoMini>(() => (this.carinhos() > 40 ? 'rolar' : this.carinhos() > 0 ? 'abanar-rabo' : 'sentar'));\n  private id = 0;\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));\n    // o carinho \"esfria\" aos poucos\n    this.timer = window.setInterval(() => this.carinhos.update((c) => Math.max(0, c - 4)), 300);\n  }\n\n  protected carinho(): void {\n    this.carinhos.update((c) => Math.min(80, c + 2));\n    if (Math.random() < 0.15) {\n      const c = { id: this.id++, x: 20 + Math.random() * 60 };\n      this.coracoes.update((l) => [...l.slice(-8), c]);\n    }\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "casinha.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🏠 Casinha: o cão dorme lá dentro. Clique na casinha (ou aperte Enter)\n * para chamar: ele sai trotando, dá uma voltinha, e depois volta a dormir.\n */\n@Component({\n  selector: 'app-casinha',\n  imports: [CaoPerfil],\n  template: `\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\"\n      [acaoParado]=\"dentro() ? 'dormir' : 'abanar-rabo'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"72\" />\n    <button type=\"button\" class=\"casa\" (click)=\"chamar()\" aria-label=\"Chamar o cão\"><span class=\"nome\">{{ nome() }}</span></button>\n    @if (dentro()) { <span class=\"zzz\">z z z</span> }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .casa { position: absolute; left: 20px; bottom: 10px; width: 110px; height: 90px; border: none; cursor: pointer; padding: 0;\n      background: radial-gradient(ellipse 24px 30px at 50% 100%, #1c1917 98%, transparent) bottom / 100% 60% no-repeat, linear-gradient(#7f1d1d 0 36%, #b91c1c 36%);\n      clip-path: polygon(50% 0, 100% 36%, 100% 100%, 0 100%, 0 36%); }\n    .nome { position: absolute; top: 38%; left: 0; right: 0; color: #fff; font-weight: 900; font-size: 12px; }\n    .cao { position: absolute; left: 0; bottom: 10px; }\n    .zzz { position: absolute; left: 110px; bottom: 90px; font-weight: 900; color: #64748b; animation: zzz 2s infinite; }\n    @keyframes zzz { 50% { transform: translate(6px, -8px); opacity: .5; } }\n  `,\n})\nexport class Casinha {\n  /** Nome escrito na casinha. */\n  readonly nome = input('CARAMELO');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly x = signal(38);\n  protected readonly v = signal(0);\n  private alvo = 38;\n  private passeio = 0;\n  protected readonly dentro = computed(() => this.x() < 45 && this.v() === 0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected chamar(): void {\n    this.alvo = (this.host.clientWidth || 400) - 100;\n    this.passeio = 4;\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const d = this.alvo - this.x();\n      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * 70;\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n      if (!v && this.alvo > 38) {\n        this.passeio -= dt;\n        if (this.passeio <= 0) this.alvo = 38;\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "nome",
        "tipo": "string",
        "padrao": "'CARAMELO'",
        "descricao": "Nome escrito na casinha."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "comando-texto.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { acharComando } from '../compartilhado/comandos';\n\n/**\n * 💬 Fale com o cão: escreva o comando (\"senta\", \"finge de morto\",\n * \"dá a pata\"...) e aperte Enter. Se ele não entender, inclina a cabeça.\n */\n@Component({\n  selector: 'app-comando-texto',\n  imports: [MiniCao],\n  template: `\n    <div class=\"palco\">\n      <span class=\"balao\">{{ resposta() }}</span>\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"lenco\" corColeira=\"#2a9d8f\" />\n    </div>\n    <form (submit)=\"enviar($event, campo.value); campo.value = ''\">\n      <input #campo [placeholder]=\"'Ex.: ' + exemplo()\" aria-label=\"Comando para o cão\" />\n      <button type=\"submit\">Mandar</button>\n    </form>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }\n    .palco { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: end; }\n    .balao { font-weight: 800; min-height: 1.4em; }\n    form { display: flex; gap: 6px; }\n    input { flex: 1; font: inherit; padding: 5px 8px; border-radius: 8px; border: 2px solid #b45309; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 8px; background: #b45309; color: #fff; padding: 0 12px; cursor: pointer; }\n  `,\n})\nexport class ComandoTexto {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(100);\n  /** Exemplo mostrado no campo vazio. */\n  readonly exemplo = input('finge de morto');\n\n  protected readonly acao = signal<AcaoMini>('sentar');\n  protected readonly resposta = signal('Au? Manda um comando!');\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  protected enviar(e: Event, texto: string): void {\n    e.preventDefault();\n    clearTimeout(this.timer);\n    const c = acharComando(texto);\n    if (!c) {\n      this.acao.set('inclinar-cabeca');\n      this.resposta.set('🤔 Hã?');\n      this.timer = window.setTimeout(() => this.acao.set('sentar'), 3000);\n      return;\n    }\n    this.acao.set(c.acao);\n    this.resposta.set(`${c.emoji} ${c.nome}!`);\n    if (c.duracao) this.timer = window.setTimeout(() => this.acao.set('sentar'), c.duracao * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "exemplo",
        "tipo": "string",
        "padrao": "'finge de morto'",
        "descricao": "Exemplo mostrado no campo vazio."
      }
    ]
  },
  "comandos-teclado.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { COMANDOS } from '../compartilhado/comandos';\n\n/**\n * ⌨️ Comandos pelo teclado: clique na caixa e aperte uma letra\n * (S senta, D deita, R rola, M finge de morto, P dá a pata...).\n */\n@Component({\n  selector: 'app-comandos-teclado',\n  imports: [MiniCao],\n  host: { tabindex: '0', '(keydown)': 'tecla($event)', 'aria-label': 'Aperte uma letra para dar um comando' },\n  template: `\n    <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    <p class=\"teclas\">\n      @for (c of comandos; track c.tecla) { <kbd [class.ativa]=\"ultima() === c.tecla\">{{ c.tecla.toUpperCase() }}</kbd> {{ c.nome }} &nbsp; }\n    </p>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; width: 100%; height: 100%; outline: none; padding: 6px; box-sizing: border-box; }\n    :host(:focus-visible) { box-shadow: inset 0 0 0 3px #f59e0b; }\n    .teclas { font-size: 11px; text-align: center; margin: 6px 0 0; line-height: 1.8; }\n    kbd { border: 1px solid #0004; border-bottom-width: 2px; border-radius: 4px; padding: 0 4px; background: #fff; font-weight: 800; }\n    kbd.ativa { background: #f59e0b; color: #fff; }\n  `,\n})\nexport class ComandosTeclado {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(100);\n\n  protected readonly comandos = COMANDOS;\n  protected readonly acao = signal<AcaoMini>('sentar');\n  protected readonly ultima = signal('');\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  protected tecla(e: KeyboardEvent): void {\n    const c = COMANDOS.find((x) => x.tecla === e.key.toLowerCase());\n    if (!c) return;\n    e.preventDefault();\n    clearTimeout(this.timer);\n    this.ultima.set(c.tecla);\n    this.acao.set(c.acao);\n    if (c.duracao) this.timer = window.setTimeout(() => this.acao.set('sentar'), c.duracao * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "comparacao-real.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ALTURA_GALOPE_REAL, GALOPE_REAL, LARGURA_GALOPE_REAL } from '../compartilhado/galope-real';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\n\n/**\n * 🔍 Sprite × foto: o mini cão em pixel art ao lado da silhueta real de\n * Muybridge, no mesmo ritmo, para comparar o movimento das patas.\n */\n@Component({\n  selector: 'app-comparacao-real',\n  imports: [MiniCao],\n  template: `\n    <figure>\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" [velocidade]=\"velocidade()\" />\n      <figcaption>Sprite 36 × 26</figcaption>\n    </figure>\n    <figure>\n      <svg [attr.viewBox]=\"'-4 -4 ' + (LG + 8) + ' ' + (AG + 8)\" [attr.width]=\"tamanho() * 1.3\">\n        <path [attr.d]=\"real()\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2.5\" />\n      </svg>\n      <figcaption>Foto de Muybridge (1887)</figcaption>\n    </figure>\n  `,\n  styles: `\n    :host { display: flex; align-items: end; justify-content: center; gap: 24px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; }\n    figcaption { font-size: 12px; opacity: .75; }\n    svg { display: block; }\n  `,\n})\nexport class ComparacaoReal {\n  /** Ação do sprite comparada com a foto (o galope é a que bate com a prancha 709). */\n  readonly acao = input<AcaoMini>('galopar');\n  /** Pelagem dos dois. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Largura do sprite em pixels. */\n  readonly tamanho = input(130);\n  /** Velocidade das duas animações (1 = normal). */\n  readonly velocidade = input(0.6);\n\n  protected readonly LG = LARGURA_GALOPE_REAL;\n  protected readonly AG = ALTURA_GALOPE_REAL;\n  protected readonly p = computed(() => montarPelagem(this.pelagem()));\n  private readonly t = signal(0);\n  protected readonly real = computed(() => GALOPE_REAL[Math.floor(this.t() * 14) % GALOPE_REAL.length]);\n\n  constructor() {\n    criarLoop((dt) => this.t.update((x) => x + dt * this.velocidade()));\n  }\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'galopar'",
        "descricao": "Ação do sprite comparada com a foto (o galope é a que bate com a prancha 709)."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem dos dois."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "130",
        "descricao": "Largura do sprite em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "0.6",
        "descricao": "Velocidade das duas animações (1 = normal)."
      }
    ]
  },
  "corrida-caes.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🏁 Corrida de cães: cada raia tem um cão galopando com velocidade que\n * varia um pouco o tempo todo. Quem cruzar a linha primeiro ganha a medalha.\n */\n@Component({\n  selector: 'app-corrida-caes',\n  imports: [MiniCao],\n  template: `\n    @for (c of corredores(); track c.p; let i = $index) {\n      <div class=\"raia\">\n        <app-mini-cao class=\"cao\" [style.transform]=\"'translateX(' + c.x + 'px)'\" acao=\"galopar\" [velocidade]=\"c.ritmo\" [pelagem]=\"c.p\" [tamanho]=\"tamanho()\" />\n        @if (vencedor() === i) { <span class=\"medalha\">🥇</span> }\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; position: relative; overflow: hidden;\n      background: linear-gradient(90deg, transparent calc(100% - 24px), #0002 calc(100% - 24px), #0002 calc(100% - 18px), transparent 0); }\n    .raia { flex: 1; position: relative; border-bottom: 2px dashed #0002; }\n    .cao { position: absolute; left: 0; bottom: 2px; }\n    .medalha { position: absolute; right: 30px; top: 4px; font-size: 20px; }\n  `,\n})\nexport class CorridaCaes {\n  /** Pelagens dos corredores (uma raia para cada). */\n  readonly pelagens = input<NomePelagem[]>(NOMES_PELAGENS.slice(0, 4));\n  /** Largura de cada cão. */\n  readonly tamanho = input(50);\n\n  protected readonly corredores = signal<{ p: NomePelagem; x: number; v: number; ritmo: number }[]>([]);\n  protected readonly vencedor = signal(-1);\n  private pausa = 0;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  private largar(): void {\n    this.vencedor.set(-1);\n    this.corredores.set(this.pelagens().map((p) => ({ p, x: -this.tamanho(), v: 100, ritmo: 1 })));\n  }\n\n  constructor() {\n    queueMicrotask(() => this.largar());\n    criarLoop((dt) => {\n      const W = (this.host.clientWidth || 400) - 24;\n      if (this.vencedor() >= 0) {\n        this.pausa -= dt;\n        if (this.pausa <= 0) this.largar();\n        return;\n      }\n      this.corredores.update((l) =>\n        l.map((c, i) => {\n          const v = Math.max(70, Math.min(150, c.v + (Math.random() - 0.5) * 120 * dt * 10));\n          const x = c.x + v * dt;\n          if (x + this.tamanho() > W && this.vencedor() < 0) { this.vencedor.set(i); this.pausa = 2; }\n          return { ...c, v, x, ritmo: ritmoDasPatas(v, this.tamanho(), 'galope') };\n        }),\n      );\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagens",
        "tipo": "NomePelagem[]",
        "padrao": "NOMES_PELAGENS.slice(0, 4)",
        "descricao": "Pelagens dos corredores (uma raia para cada)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Largura de cada cão."
      }
    ]
  },
  "desfile-pelagens.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🐕‍🦺 Desfile de pelagens: todas as cores de vira-lata passando em fila,\n * no passo, com o ritmo das patas casado com o chão.\n */\n@Component({\n  selector: 'app-desfile-pelagens',\n  imports: [MiniCao],\n  template: `\n    @for (p of pelagens(); track p; let i = $index) {\n      <app-mini-cao class=\"cao\" [style.transform]=\"'translateX(' + pos(i) + 'px)'\" acao=\"andar\"\n        [pelagem]=\"p\" [tamanho]=\"tamanho()\" [velocidade]=\"ritmo\" [orelhas]=\"i % 3 === 1 ? 'em-pe' : i % 3 === 2 ? 'caidas' : 'dobradas'\" />\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .cao { position: absolute; left: 0; bottom: 16px; }\n  `,\n})\nexport class DesfilePelagens {\n  /** Pelagens que desfilam, na ordem. */\n  readonly pelagens = input<NomePelagem[]>(NOMES_PELAGENS);\n  /** Largura de cada cão. */\n  readonly tamanho = input(64);\n  /** Velocidade em px/s. */\n  readonly pxPorSegundo = input(26);\n\n  protected ritmo = 1;\n  private readonly x = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected pos(i: number): number {\n    const passo = this.tamanho() * 1.1;\n    const total = this.pelagens().length * passo + (this.host.clientWidth || 400);\n    return ((this.x() - i * passo) % total + total) % total - passo;\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      this.ritmo = ritmoDasPatas(this.pxPorSegundo(), this.tamanho(), 'andar');\n      this.x.update((x) => x + this.pxPorSegundo() * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagens",
        "tipo": "NomePelagem[]",
        "padrao": "NOMES_PELAGENS",
        "descricao": "Pelagens que desfilam, na ordem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura de cada cão."
      },
      {
        "nome": "pxPorSegundo",
        "tipo": "number",
        "padrao": "26",
        "descricao": "Velocidade em px/s."
      }
    ]
  },
  "farejador-autocompletar.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { normalizar } from '../compartilhado/comandos';\n\n/**\n * 🎯 Autocompletar com \"busca!\": o cão traz na boca a melhor sugestão\n * para o que você está digitando. Tab ou → aceita a sugestão. Segue o\n * padrão ARIA de combobox (`role=\"combobox\"` + `aria-autocomplete=\"inline\"`).\n */\n@Component({\n  selector: 'app-farejador-autocompletar',\n  imports: [MiniCao],\n  template: `\n    <div class=\"campo\">\n      <span class=\"fantasma\" aria-hidden=\"true\"><span class=\"digitado\">{{ texto() }}</span>{{ resto() }}</span>\n      <input role=\"combobox\" aria-autocomplete=\"inline\" aria-expanded=\"false\" aria-label=\"Raça\" [value]=\"texto()\"\n        (input)=\"texto.set($any($event.target).value)\" (keydown)=\"tecla($event)\" placeholder=\"Digite uma raça…\" />\n    </div>\n    <div class=\"cao\">\n      <app-mini-cao [acao]=\"sugestao() ? 'carregar-bola' : 'sentar'\" [velocidade]=\"sugestao() ? 0.6 : 1\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"72\" />\n      @if (sugestao()) { <span class=\"placa\">{{ sugestao() }} <kbd>Tab</kbd></span> }\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 10px; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; font-size: 14px; }\n    .campo { position: relative; }\n    input, .fantasma { font: inherit; padding: 6px 10px; border-radius: 8px; width: 100%; box-sizing: border-box; border: 2px solid #0e7490; }\n    input { position: relative; background: transparent; }\n    .fantasma { position: absolute; inset: 0; color: #0005; background: #fff; white-space: pre; overflow: hidden; }\n    .digitado { color: transparent; }\n    .cao { display: flex; align-items: end; gap: 8px; }\n    .placa { background: #fff; border-radius: 8px; padding: 2px 8px; font-weight: 800; }\n    kbd { font-size: 10px; border: 1px solid #0004; border-radius: 3px; padding: 0 3px; }\n  `,\n})\nexport class FarejadorAutocompletar {\n  /** Palavras que podem ser sugeridas. */\n  readonly opcoes = input(['Vira-lata caramelo', 'Labrador', 'Pastor-alemão', 'Golden retriever', 'Beagle', 'Dachshund', 'Border collie', 'Poodle', 'Pinscher', 'Shih-tzu']);\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly texto = signal('');\n  protected readonly sugestao = computed(() => {\n    const t = normalizar(this.texto());\n    return t ? this.opcoes().find((o) => normalizar(o).startsWith(t)) ?? '' : '';\n  });\n  protected readonly resto = computed(() => this.sugestao().slice(this.texto().length));\n\n  protected tecla(e: KeyboardEvent): void {\n    if ((e.key === 'Tab' || e.key === 'ArrowRight') && this.resto()) {\n      e.preventDefault();\n      this.texto.set(this.sugestao());\n    }\n  }\n}\n",
    "parametros": [
      {
        "nome": "opcoes",
        "tipo": "string[]",
        "padrao": "['Vira-lata caramelo', 'Labrador', 'Pastor-alemão', 'Golden retriever', 'Beagle', 'Dachshund', 'Border collie', 'Poodle', 'Pinscher', 'Shih-tzu']",
        "descricao": "Palavras que podem ser sugeridas."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "farejador-busca.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { normalizar } from '../compartilhado/comandos';\n\n/**\n * 👃 Busca com cão farejador: digite no campo e a lista é filtrada (sem\n * ligar para acentos). O farejador anda de nariz no chão ao longo dos\n * resultados e para, latindo, no primeiro que encontrar.\n */\n@Component({\n  selector: 'app-farejador-busca',\n  imports: [CaoPerfil],\n  template: `\n    <input type=\"search\" placeholder=\"Fareje: osso, bola, chinelo…\" aria-label=\"Buscar\" (input)=\"termo.set($any($event.target).value)\" />\n    <ul aria-live=\"polite\">\n      @for (item of itens(); track item) {\n        <li #it [class.achou]=\"achados().includes(item)\" [class.some]=\"termo() && !achados().includes(item)\">{{ item }}</li>\n      }\n    </ul>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\" acaoMovendo=\"farejar\"\n      [acaoParado]=\"termo() ? (achados().length ? 'latir' : 'inclinar-cabeca') : 'sentar'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"64\" orelhas=\"caidas\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }\n    input { width: 100%; box-sizing: border-box; font: inherit; font-size: 13px; padding: 6px 10px; border-radius: 999px; border: 2px solid #0e7490; }\n    ul { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 8px 0; }\n    li { padding: 2px 8px; border-radius: 999px; background: #fff; border: 1px solid #0002; transition: opacity .2s; }\n    li.some { opacity: .25; }\n    li.achou { background: #fde68a; border-color: #b45309; font-weight: 800; }\n    .cao { position: absolute; left: 0; bottom: 8px; }\n  `,\n})\nexport class FarejadorBusca {\n  /** Itens pesquisáveis. */\n  readonly itens = input(['Osso', 'Bolinha', 'Chinelo', 'Petisco', 'Frisbee', 'Pelúcia', 'Coleira', 'Ração', 'Graveto', 'Meia', 'Tênis', 'Corda']);\n  /** Pelagem do farejador. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly termo = signal('');\n  protected readonly achados = computed(() => {\n    const t = normalizar(this.termo());\n    return t ? this.itens().filter((i) => normalizar(i).includes(t)) : [];\n  });\n  protected readonly x = signal(0);\n  protected readonly v = signal(0);\n  private readonly els = viewChildren<ElementRef<HTMLElement>>('it');\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => {\n      const primeiro = this.achados()[0];\n      const el = primeiro ? this.els()[this.itens().indexOf(primeiro)]?.nativeElement : null;\n      const h = this.host.getBoundingClientRect();\n      const alvo = el ? el.getBoundingClientRect().left - h.left + el.offsetWidth / 2 - 50 : 10;\n      const d = alvo - this.x();\n      const v = Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(60, Math.abs(d) * 2 + 12);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "itens",
        "tipo": "string[]",
        "padrao": "['Osso', 'Bolinha', 'Chinelo', 'Petisco', 'Frisbee', 'Pelúcia', 'Coleira', 'Ração', 'Graveto', 'Meia', 'Tênis', 'Corda']",
        "descricao": "Itens pesquisáveis."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do farejador."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "farejador-carregando.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ⏳ Carregando resultados: enquanto a busca \"demora\", o farejador vai e\n * volta de nariz no chão (no passo). Quando os resultados chegam, ele senta\n * orgulhoso. Use no lugar de um spinner comum.\n */\n@Component({\n  selector: 'app-farejador-carregando',\n  imports: [CaoPerfil],\n  template: `\n    <button type=\"button\" (click)=\"buscar()\" [disabled]=\"carregando()\">🔍 Buscar petiscos</button>\n    <div class=\"area\" [attr.aria-busy]=\"carregando()\">\n      @if (carregando()) { <span role=\"status\">Farejando…</span> }\n      @for (r of resultados(); track r) { <span class=\"res\">{{ r }}</span> }\n    </div>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"carregando() ? v : 0\" [espelhar]=\"v < 0\" acaoMovendo=\"farejar\"\n      [acaoParado]=\"carregando() ? 'farejar' : resultados().length ? 'abanar-rabo' : 'sentar'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"70\" orelhas=\"caidas\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #0e7490; color: #fff; padding: 5px 14px; cursor: pointer; }\n    button:disabled { opacity: .5; }\n    .area { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }\n    .res { background: #fff; border-radius: 8px; padding: 2px 8px; animation: entra .3s; }\n    @keyframes entra { from { transform: scale(0); } }\n    .cao { position: absolute; left: 0; bottom: 8px; }\n  `,\n})\nexport class FarejadorCarregando {\n  /** Pelagem do farejador. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Segundos que a busca falsa demora. */\n  readonly demora = input(4);\n\n  protected readonly carregando = signal(false);\n  protected readonly resultados = signal<string[]>([]);\n  protected readonly x = signal(20);\n  protected v = 28;\n  private timer = 0;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n    criarLoop((dt) => {\n      if (!this.carregando()) return;\n      const W = (this.host.clientWidth || 400) - 80;\n      if (this.x() > W) this.v = -28;\n      if (this.x() < 10) this.v = 28;\n      this.x.update((x) => x + this.v * dt);\n    });\n  }\n\n  protected buscar(): void {\n    this.resultados.set([]);\n    this.carregando.set(true);\n    this.timer = window.setTimeout(() => {\n      this.carregando.set(false);\n      this.resultados.set(['🦴 Osso de couro', '🍖 Bifinho', '🥕 Cenoura', '🧀 Queijinho']);\n    }, this.demora() * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do farejador."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "demora",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Segundos que a busca falsa demora."
      }
    ]
  },
  "farejador-cavar.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * ⛏️ \"Carregar mais\" cavando: ao clicar, o cão cava um buraco e novos\n * itens brotam da terra, um por um, no fim da lista.\n */\n@Component({\n  selector: 'app-farejador-cavar',\n  imports: [MiniCao],\n  template: `\n    <ul>\n      @for (i of itens(); track i) { <li>{{ i }}</li> }\n    </ul>\n    <div class=\"chao\">\n      <app-mini-cao [acao]=\"cavando() ? 'cavar' : 'sentar'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"72\" />\n      <button type=\"button\" (click)=\"cavar()\" [disabled]=\"cavando()\">{{ cavando() ? 'Cavando…' : '⛏️ Carregar mais' }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }\n    ul { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 0; overflow: auto; }\n    li { background: #fff; border-radius: 6px; padding: 2px 8px; animation: brota .4s; }\n    @keyframes brota { from { transform: translateY(20px) scale(.3); opacity: 0; } }\n    .chao { display: flex; align-items: end; justify-content: space-between; border-bottom: 6px solid #8a5a2b; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #8a5a2b; color: #fff; padding: 4px 12px; margin-bottom: 6px; cursor: pointer; }\n  `,\n})\nexport class FarejadorCavar {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Quantos itens aparecem a cada \"cavada\". */\n  readonly porVez = input(4);\n\n  protected readonly itens = signal(['🦴 1', '🦴 2', '🦴 3', '🦴 4']);\n  protected readonly cavando = signal(false);\n  private timers: number[] = [];\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));\n  }\n\n  protected cavar(): void {\n    this.cavando.set(true);\n    for (let k = 0; k < this.porVez(); k++) {\n      this.timers.push(window.setTimeout(() => this.itens.update((l) => [...l.length > 20 ? [] : l, `🦴 ${l.length > 20 ? 1 : l.length + 1}`]), 900 + k * 300));\n    }\n    this.timers.push(window.setTimeout(() => this.cavando.set(false), 900 + this.porVez() * 300));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "porVez",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Quantos itens aparecem a cada \"cavada\"."
      }
    ]
  },
  "farejador-texto.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { normalizar } from '../compartilhado/comandos';\n\n/**\n * 🔎 Localizar no texto com farejador: as ocorrências da palavra ficam\n * marcadas e o cão pula de uma para outra com \"anterior / próxima\",\n * sentando em cima da marca atual (como o Ctrl+F do navegador).\n */\n@Component({\n  selector: 'app-farejador-texto',\n  imports: [MiniCao],\n  template: `\n    <div class=\"barra\">\n      <input type=\"search\" [value]=\"termo()\" (input)=\"termo.set($any($event.target).value); atual.set(0)\" aria-label=\"Localizar\" />\n      <span aria-live=\"polite\">{{ total() ? atual() + 1 + ' de ' + total() : '0 de 0' }}</span>\n      <button type=\"button\" (click)=\"ir(-1)\" aria-label=\"Anterior\">↑</button>\n      <button type=\"button\" (click)=\"ir(1)\" aria-label=\"Próxima\">↓</button>\n    </div>\n    <p>\n      @for (p of pedacos(); track $index) {\n        @if (p.marca >= 0) {\n          <mark #m [class.atual]=\"p.marca === atual()\">{{ p.texto }}\n            @if (p.marca === atual()) { <app-mini-cao class=\"cao\" acao=\"farejar\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"caidas\" [tamanho]=\"44\" /> }\n          </mark>\n        } @else { {{ p.texto }} }\n      }\n    </p>\n  `,\n  styles: `\n    :host { display: block; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    .barra { display: flex; gap: 4px; align-items: center; }\n    input { flex: 1; font: inherit; padding: 4px 8px; border-radius: 8px; border: 2px solid #0e7490; min-width: 0; }\n    button { font: inherit; font-weight: 800; width: 28px; border-radius: 6px; border: 2px solid #0e7490; background: #fff; cursor: pointer; }\n    p { line-height: 2.4; margin: 6px 0 0; }\n    mark { position: relative; background: #fde68a; border-radius: 3px; }\n    mark.atual { background: #f59e0b; color: #fff; }\n    .cao { position: absolute; left: 50%; bottom: 70%; transform: translateX(-50%); pointer-events: none; }\n  `,\n})\nexport class FarejadorTexto {\n  /** Texto onde a busca acontece. */\n  readonly texto = input('O cão farejador sente o cheiro de longe. Um bom cão de faro encontra o osso escondido, depois outro osso, e ainda acha o osso que você nem sabia que existia.');\n  /** Palavra inicial. */\n  readonly palavra = input('osso');\n  /** Pelagem do farejador. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly termo = signal('');\n  protected readonly atual = signal(0);\n  private readonly marcas = viewChildren<ElementRef>('m');\n  private readonly host = inject(ElementRef);\n\n  protected readonly pedacos = computed(() => {\n    const txt = this.texto(), t = normalizar(this.termo());\n    if (!t) return [{ texto: txt, marca: -1 }];\n    const base = normalizar(txt);\n    const out: { texto: string; marca: number }[] = [];\n    let i = 0, n = 0;\n    for (let j = base.indexOf(t); j >= 0; j = base.indexOf(t, j + t.length)) {\n      out.push({ texto: txt.slice(i, j), marca: -1 }, { texto: txt.slice(j, j + t.length), marca: n++ });\n      i = j + t.length;\n    }\n    out.push({ texto: txt.slice(i), marca: -1 });\n    return out;\n  });\n  protected readonly total = computed(() => this.pedacos().filter((p) => p.marca >= 0).length);\n\n  constructor() {\n    queueMicrotask(() => this.termo.set(this.palavra()));\n  }\n\n  protected ir(d: number): void {\n    const n = this.total();\n    if (n) this.atual.update((a) => (a + d + n) % n);\n  }\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'O cão farejador sente o cheiro de longe. Um bom cão de faro encontra o osso escondido, depois outro osso, e ainda acha o osso que você nem sabia que existia.'",
        "descricao": "Texto onde a busca acontece."
      },
      {
        "nome": "palavra",
        "tipo": "string",
        "padrao": "'osso'",
        "descricao": "Palavra inicial."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do farejador."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "farejador-vazio.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🤷 \"Nada encontrado\": estado vazio de busca com o cão inclinando a\n * cabeça, confuso, e uma sugestão do que tentar.\n */\n@Component({\n  selector: 'app-farejador-vazio',\n  imports: [MiniCao],\n  template: `\n    <span class=\"interrogacao\" aria-hidden=\"true\">?</span>\n    <app-mini-cao acao=\"inclinar-cabeca\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"caidas\" [tamanho]=\"100\" />\n    <strong>Nenhum resultado para “{{ termo() }}”</strong>\n    <small>Tente outra palavra ou confira a ortografia.</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; font-size: 13px; text-align: center; }\n    .interrogacao { font-size: 26px; font-weight: 900; color: #0e7490; animation: pisca 1.4s infinite; }\n    @keyframes pisca { 50% { transform: translateY(-4px) rotate(10deg); } }\n    small { opacity: .75; }\n  `,\n})\nexport class FarejadorVazio {\n  /** O termo buscado que não deu resultado. */\n  readonly termo = input('gato');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n}\n",
    "parametros": [
      {
        "nome": "termo",
        "tipo": "string",
        "padrao": "'gato'",
        "descricao": "O termo buscado que não deu resultado."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guarda-botao-perigoso.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ⚠️ Botão perigoso vigiado: o cão de guarda rosna quando o mouse (ou o foco)\n * chega no botão \"Excluir conta\". Para confirmar é preciso SEGURAR o botão\n * (mouse, toque ou Espaço/Enter) até a barra encher, evitando cliques sem querer.\n */\n@Component({\n  selector: 'app-guarda-botao-perigoso',\n  imports: [MiniCao],\n  template: `\n    <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [tamanho]=\"96\" />\n    <button type=\"button\" (mouseenter)=\"perto.set(true)\" (mouseleave)=\"perto.set(false); soltar()\" (focus)=\"perto.set(true)\" (blur)=\"perto.set(false); soltar()\"\n      (pointerdown)=\"segurando.set(true)\" (pointerup)=\"soltar()\" (keydown.space)=\"segurando.set(true); $event.preventDefault()\" (keyup.space)=\"soltar()\"\n      (keydown.enter)=\"segurando.set(true)\" (keyup.enter)=\"soltar()\" [attr.aria-describedby]=\"'dica-excluir'\">\n      <span class=\"enche\" [style.width.%]=\"progresso() * 100\"></span>\n      <span class=\"txt\">{{ feito() ? '✔ Conta excluída' : '🗑️ Excluir conta' }}</span>\n    </button>\n    <small id=\"dica-excluir\">Segure por {{ segundos() }} s para confirmar.</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; }\n    button { position: relative; overflow: hidden; font: inherit; font-weight: 800; border: 2px solid #dc2626; background: #fff; color: #dc2626; border-radius: 10px; padding: 8px 18px; cursor: pointer; user-select: none; touch-action: none; }\n    .enche { position: absolute; inset: 0 auto 0 0; background: #dc2626; }\n    .txt { position: relative; mix-blend-mode: difference; color: #fff; }\n    small { font-size: 11px; opacity: .75; }\n  `,\n})\nexport class GuardaBotaoPerigoso {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Segundos segurando para confirmar. */\n  readonly segundos = input(1.5);\n\n  protected readonly perto = signal(false);\n  protected readonly segurando = signal(false);\n  protected readonly progresso = signal(0);\n  protected readonly feito = signal(false);\n  protected readonly acao = computed<AcaoMini>(() => (this.feito() ? 'fingir-de-morto' : this.segurando() ? 'latir' : this.perto() ? 'rosnar' : 'sentar'));\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n    criarLoop((dt) => {\n      if (this.feito()) return;\n      const p = this.progresso() + (this.segurando() ? dt / this.segundos() : -dt * 2);\n      this.progresso.set(Math.max(0, Math.min(1, p)));\n      if (p >= 1) {\n        this.feito.set(true);\n        this.timer = window.setTimeout(() => { this.feito.set(false); this.progresso.set(0); this.segurando.set(false); }, 4000);\n      }\n    });\n  }\n\n  protected soltar(): void {\n    this.segurando.set(false);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "segundos",
        "tipo": "number",
        "padrao": "1.5",
        "descricao": "Segundos segurando para confirmar."
      }
    ]
  },
  "guarda-caps-lock.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * ⇪ Aviso de Caps Lock: ao digitar a senha com o Caps Lock ligado, o cão\n * late e mostra o aviso (usa `KeyboardEvent.getModifierState('CapsLock')`).\n */\n@Component({\n  selector: 'app-guarda-caps-lock',\n  imports: [MiniCao],\n  template: `\n    <label>Senha\n      <input type=\"password\" (keydown)=\"ver($event)\" (keyup)=\"ver($event)\" (blur)=\"caps.set(false)\" aria-describedby=\"aviso-caps\" />\n    </label>\n    <div class=\"linha\">\n      <span id=\"aviso-caps\" role=\"status\">{{ caps() ? '⇪ Caps Lock está ligado!' : '' }}</span>\n      <app-mini-cao [acao]=\"caps() ? 'latir' : 'deitar'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" [tamanho]=\"80\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 8px; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; font-size: 13px; }\n    label { display: flex; flex-direction: column; gap: 3px; font-weight: 800; }\n    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }\n    .linha { display: flex; align-items: end; justify-content: space-between; }\n    span { font-weight: 800; color: #b91c1c; }\n  `,\n})\nexport class GuardaCapsLock {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly caps = signal(false);\n\n  protected ver(e: KeyboardEvent): void {\n    this.caps.set(!!e.getModifierState?.('CapsLock'));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guarda-codigo.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔢 Código de verificação (2 etapas) com cão de guarda: 4 caixinhas que\n * pulam sozinhas para a próxima. Código errado: o cão rosna e as caixas\n * tremem. Certo (`2468` na demonstração): ele dá a pata.\n */\n@Component({\n  selector: 'app-guarda-codigo',\n  imports: [MiniCao],\n  template: `\n    <div #digitos class=\"digitos\" [class.treme]=\"erro()\" role=\"group\" aria-label=\"Código de 4 dígitos\">\n      @for (i of [0, 1, 2, 3]; track i) {\n        <input inputmode=\"numeric\" maxlength=\"1\" [attr.aria-label]=\"'Dígito ' + (i + 1)\"\n          (input)=\"digitou(i, $any($event.target), digitos)\" (keydown.backspace)=\"voltar(i, $any($event.target), digitos)\" />\n      }\n    </div>\n    <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [tamanho]=\"86\" />\n    <small role=\"status\">{{ ok() ? '✔ Verificado!' : erro() ? 'Grrr… código errado.' : 'Digite o código (2468).' }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 100%; }\n    .digitos { display: flex; gap: 6px; }\n    input { width: 34px; height: 40px; text-align: center; font: inherit; font-size: 20px; font-weight: 800; border-radius: 8px; border: 2px solid #0003; }\n    .treme { animation: treme .3s 2; }\n    @keyframes treme { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }\n    small { font-weight: 700; }\n  `,\n})\nexport class GuardaCodigo {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Código correto da demonstração. */\n  readonly codigo = input('2468');\n\n  protected readonly erro = signal(false);\n  protected readonly ok = signal(false);\n  protected readonly acao = computed<AcaoMini>(() => (this.ok() ? 'dar-pata' : this.erro() ? 'rosnar' : 'sentar'));\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  protected digitou(i: number, el: HTMLInputElement, pai: HTMLElement): void {\n    el.value = el.value.replace(/\\D/g, '');\n    const campos = [...pai.querySelectorAll('input')] as HTMLInputElement[];\n    if (el.value && i < 3) campos[i + 1].focus();\n    const valor = campos.map((c) => c.value).join('');\n    if (valor.length < 4) return;\n    clearTimeout(this.timer);\n    if (valor === this.codigo()) this.ok.set(true);\n    else {\n      this.erro.set(true);\n      campos.forEach((c) => (c.value = ''));\n      campos[0].focus();\n    }\n    this.timer = window.setTimeout(() => { this.erro.set(false); this.ok.set(false); }, 2500);\n  }\n\n  protected voltar(i: number, el: HTMLInputElement, pai: HTMLElement): void {\n    if (!el.value && i > 0) ((pai.querySelectorAll('input')[i - 1]) as HTMLInputElement).focus();\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "codigo",
        "tipo": "string",
        "padrao": "'2468'",
        "descricao": "Código correto da demonstração."
      }
    ]
  },
  "guarda-login.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🚪 Portão de login com cão de guarda: cada senha errada ele late; depois\n * de 3 erros o formulário trava por alguns segundos (com contagem\n * regressiva) e ele fica rosnando. Senha certa: ele rola de alegria.\n * (A senha da demonstração é `osso123`.)\n */\n@Component({\n  selector: 'app-guarda-login',\n  imports: [MiniCao],\n  template: `\n    <form (submit)=\"entrar($event, s.value); s.value = ''\">\n      <input type=\"text\" value=\"caramelo\" aria-label=\"Usuário\" [disabled]=\"travado() > 0\" />\n      <input #s type=\"password\" placeholder=\"senha (osso123)\" aria-label=\"Senha\" [disabled]=\"travado() > 0\" />\n      <button type=\"submit\" [disabled]=\"travado() > 0\">{{ travado() > 0 ? '🔒 ' + travado() + ' s' : 'Entrar' }}</button>\n    </form>\n    <div class=\"cao\">\n      <span role=\"alert\" class=\"msg\">{{ mensagem() }}</span>\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [tamanho]=\"90\" />\n    </div>\n  `,\n  styles: `\n    :host { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    form { display: flex; flex-direction: column; gap: 6px; }\n    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 8px; background: #7c2d12; color: #fff; padding: 6px; cursor: pointer; }\n    button:disabled { background: #999; }\n    .cao { display: flex; flex-direction: column; align-items: center; gap: 4px; }\n    .msg { font-weight: 800; min-height: 1.3em; text-align: center; max-width: 150px; }\n  `,\n})\nexport class GuardaLogin {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Senha correta da demonstração. */\n  readonly senhaCerta = input('osso123');\n  /** Tentativas antes de travar. */\n  readonly tentativas = input(3);\n\n  protected readonly erros = signal(0);\n  protected readonly travado = signal(0);\n  protected readonly ok = signal(false);\n  protected readonly latindo = signal(false);\n  protected readonly mensagem = signal('');\n  protected readonly acao = computed<AcaoMini>(() => (this.ok() ? 'rolar' : this.travado() > 0 ? 'rosnar' : this.latindo() ? 'latir' : 'sentar'));\n  private timers: number[] = [];\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));\n  }\n\n  protected entrar(e: Event, senha: string): void {\n    e.preventDefault();\n    if (senha === this.senhaCerta()) {\n      this.erros.set(0);\n      this.ok.set(true);\n      this.mensagem.set('🦴 Bem-vindo!');\n      this.timers.push(window.setTimeout(() => { this.ok.set(false); this.mensagem.set(''); }, 3500));\n      return;\n    }\n    this.erros.update((n) => n + 1);\n    this.latindo.set(true);\n    this.timers.push(window.setTimeout(() => this.latindo.set(false), 1500));\n    const resta = this.tentativas() - this.erros();\n    this.mensagem.set(resta > 0 ? `Au! Senha errada (${resta} tentativa${resta > 1 ? 's' : ''})` : 'Grrr! Travado.');\n    if (resta <= 0) {\n      this.travado.set(10);\n      const conta = () => {\n        this.travado.update((t) => t - 1);\n        if (this.travado() > 0) this.timers.push(window.setTimeout(conta, 1000));\n        else { this.erros.set(0); this.mensagem.set(''); }\n      };\n      this.timers.push(window.setTimeout(conta, 1000));\n    }\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "senhaCerta",
        "tipo": "string",
        "padrao": "'osso123'",
        "descricao": "Senha correta da demonstração."
      },
      {
        "nome": "tentativas",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Tentativas antes de travar."
      }
    ]
  },
  "guarda-patrulha.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🚧 Área restrita com patrulha: o cão de guarda anda de um lado para o\n * outro na frente da cerca. Se o mouse entra na área restrita, ele corre\n * até lá e late; quando o mouse sai, volta a patrulhar.\n */\n@Component({\n  selector: 'app-guarda-patrulha',\n  imports: [CaoPerfil],\n  host: { '(mousemove)': 'mover($event)', '(mouseleave)': 'intruso.set(null)' },\n  template: `\n    <div class=\"restrita\" [class.alerta]=\"intruso() !== null\">🔒 Área restrita</div>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"olhaEsquerda()\"\n      [acaoParado]=\"intruso() !== null ? 'latir' : 'parado'\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden;\n      background: repeating-linear-gradient(90deg, transparent 0 22px, #8b5e3c55 22px 26px) bottom 40px left 0 / 100% 50px no-repeat; }\n    .restrita { position: absolute; right: 0; top: 0; bottom: 0; width: 35%; display: grid; place-items: start center; padding-top: 40px; font-weight: 800; background: #fef3c7aa; border-left: 3px dashed #b45309; }\n    .restrita.alerta { background: #fecaca; color: #991b1b; }\n    .cao { position: absolute; left: 0; bottom: 12px; }\n  `,\n})\nexport class GuardaPatrulha {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(84);\n\n  protected readonly x = signal(10);\n  protected readonly v = signal(0);\n  protected readonly olhaEsquerda = signal(false);\n  protected readonly intruso = signal<number | null>(null);\n  private sentido = 1;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected mover(e: MouseEvent): void {\n    const r = this.host.getBoundingClientRect();\n    const x = e.clientX - r.left;\n    this.intruso.set(x > r.width * 0.65 ? x : null);\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const W = this.host.clientWidth || 400;\n      const alvo = this.intruso();\n      let v: number;\n      if (alvo !== null) {\n        const d = alvo - this.tamanho() / 2 - this.x();\n        v = Math.abs(d) < 6 ? 0 : Math.sign(d) * Math.min(260, Math.abs(d) * 3);\n        if (!v) this.olhaEsquerda.set(false);\n      } else {\n        // patrulha devagar, no passo, entre a borda e a cerca\n        if (this.x() > W * 0.55 - this.tamanho()) this.sentido = -1;\n        if (this.x() < 10) this.sentido = 1;\n        v = 30 * this.sentido;\n      }\n      if (v) this.olhaEsquerda.set(v < 0);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura do cão em pixels."
      }
    ]
  },
  "guarda-privacidade.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🙈 Mostrar senha com discrição: quando a senha fica visível, o cão vira\n * de costas e deita para \"não olhar\". O botão usa `aria-pressed` e troca o\n * `type` do campo entre `password` e `text`.\n */\n@Component({\n  selector: 'app-guarda-privacidade',\n  imports: [MiniCao],\n  template: `\n    <div class=\"campo\">\n      <input [type]=\"visivel() ? 'text' : 'password'\" value=\"biscoito-de-carne\" aria-label=\"Senha\" />\n      <button type=\"button\" [attr.aria-pressed]=\"visivel()\" (click)=\"visivel.set(!visivel())\">{{ visivel() ? '🙈 Esconder' : '👁️ Mostrar' }}</button>\n    </div>\n    <app-mini-cao [acao]=\"visivel() ? 'deitar' : 'sentar'\" [espelhar]=\"visivel()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" [tamanho]=\"90\" />\n    <small>{{ visivel() ? 'Pode digitar, eu não estou olhando!' : 'Senha escondida.' }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    .campo { display: flex; gap: 6px; width: 100%; }\n    input { flex: 1; font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; min-width: 0; }\n    button { font: inherit; font-weight: 800; border: 2px solid #7c2d12; border-radius: 8px; background: #fff; color: #7c2d12; cursor: pointer; }\n    small { font-weight: 700; }\n  `,\n})\nexport class GuardaPrivacidade {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly visivel = signal(false);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guarda-senha.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔐 Medidor de força da senha com cão de guarda: senha fraca, ele ROSNA;\n * média, LATE avisando; forte, abana o rabo. A força conta tamanho,\n * maiúsculas, números e símbolos, e as dicas aparecem embaixo.\n */\n@Component({\n  selector: 'app-guarda-senha',\n  imports: [MiniCao],\n  template: `\n    <div class=\"linha\">\n      <label>Senha <input type=\"password\" autocomplete=\"new-password\" (input)=\"senha.set($any($event.target).value)\" aria-describedby=\"forca-senha\" /></label>\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [tamanho]=\"84\" />\n    </div>\n    <div class=\"barra\"><span [style.width.%]=\"pontos() * 25\" [style.background]=\"corBarra()\"></span></div>\n    <p id=\"forca-senha\" aria-live=\"polite\"><strong>{{ rotulo() }}</strong> {{ dica() }}</p>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; padding: 10px 14px; box-sizing: border-box; font-size: 13px; }\n    .linha { display: flex; align-items: end; justify-content: space-between; gap: 10px; }\n    label { display: flex; flex-direction: column; gap: 3px; font-weight: 800; flex: 1; }\n    input { font: inherit; padding: 6px 8px; border-radius: 8px; border: 2px solid #0003; }\n    .barra { height: 8px; border-radius: 999px; background: #0001; margin-top: 8px; overflow: hidden; }\n    .barra span { display: block; height: 100%; transition: width .2s, background .2s; }\n    p { margin: 6px 0 0; min-height: 2.4em; }\n  `,\n})\nexport class GuardaSenha {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Tamanho mínimo da senha. */\n  readonly minimo = input(10);\n\n  protected readonly senha = signal('');\n  protected readonly pontos = computed(() => {\n    const s = this.senha();\n    if (!s) return 0;\n    let n = s.length >= this.minimo() ? 1 : 0;\n    if (/[A-Z]/.test(s) && /[a-z]/.test(s)) n++;\n    if (/\\d/.test(s)) n++;\n    if (/[^\\w\\s]/.test(s)) n++;\n    return Math.max(n, 0.4);\n  });\n  protected readonly acao = computed<AcaoMini>(() => {\n    const p = this.pontos();\n    return !this.senha() ? 'sentar' : p < 2 ? 'rosnar' : p < 4 ? 'latir' : 'abanar-rabo';\n  });\n  protected readonly rotulo = computed(() => (!this.senha() ? 'Digite uma senha.' : this.pontos() < 2 ? '😠 Fraca!' : this.pontos() < 4 ? '🐕 Quase lá.' : '🦴 Forte! Pode passar.'));\n  protected readonly corBarra = computed(() => (this.pontos() < 2 ? '#dc2626' : this.pontos() < 4 ? '#f59e0b' : '#16a34a'));\n  protected readonly dica = computed(() => {\n    const s = this.senha();\n    if (!s) return '';\n    const falta: string[] = [];\n    if (s.length < this.minimo()) falta.push(`${this.minimo()}+ caracteres`);\n    if (!(/[A-Z]/.test(s) && /[a-z]/.test(s))) falta.push('maiúsculas e minúsculas');\n    if (!/\\d/.test(s)) falta.push('um número');\n    if (!/[^\\w\\s]/.test(s)) falta.push('um símbolo');\n    return falta.length ? 'Falta: ' + falta.join(', ') + '.' : '';\n  });\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "minimo",
        "tipo": "number",
        "padrao": "10",
        "descricao": "Tamanho mínimo da senha."
      }
    ]
  },
  "guarda-sessao.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ⏲️ Sessão expirando: enquanto você mexe o mouse ou digita, o cão vigia\n * deitado. Parado demais, ele cochila; perto do fim, LATE avisando que a\n * sessão vai expirar (como pede a WCAG 2.2.1, há um botão para continuar).\n */\n@Component({\n  selector: 'app-guarda-sessao',\n  imports: [MiniCao],\n  host: { '(mousemove)': 'mexeu()', '(keydown)': 'mexeu()', '(pointerdown)': 'mexeu()' },\n  template: `\n    <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" orelhas=\"em-pe\" acessorio=\"coleira\" corColeira=\"#111\" [tamanho]=\"96\" />\n    <div class=\"tempo\" [class.aviso]=\"resta() <= aviso()\">\n      @if (resta() > 0) { Sessão expira em <strong>{{ resta() }} s</strong> } @else { <strong>Sessão expirada 💤</strong> }\n    </div>\n    @if (resta() <= aviso()) {\n      <button type=\"button\" (click)=\"mexeu()\" role=\"alert\">Continuar conectado</button>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; font-size: 13px; }\n    .tempo.aviso { color: #b91c1c; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #7c2d12; color: #fff; padding: 4px 14px; cursor: pointer; }\n  `,\n})\nexport class GuardaSessao {\n  /** Pelagem do cão de guarda. */\n  readonly pelagem = input<NomePelagem>('capa-preta');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Segundos de inatividade até expirar. */\n  readonly duracao = input(20);\n  /** Faltando quantos segundos ele começa a latir. */\n  readonly aviso = input(6);\n\n  private readonly parado = signal(0);\n  protected readonly resta = computed(() => Math.max(0, Math.ceil(this.duracao() - this.parado())));\n  protected readonly acao = computed<AcaoMini>(() => {\n    const r = this.resta();\n    return r === 0 ? 'dormir' : r <= this.aviso() ? 'latir' : this.parado() > 3 ? 'deitar' : 'sentar';\n  });\n\n  constructor() {\n    criarLoop((dt) => this.parado.update((p) => p + dt));\n  }\n\n  protected mexeu(): void {\n    if (this.resta() > 0) this.parado.set(0);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'capa-preta'",
        "descricao": "Pelagem do cão de guarda."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "20",
        "descricao": "Segundos de inatividade até expirar."
      },
      {
        "nome": "aviso",
        "tipo": "number",
        "padrao": "6",
        "descricao": "Faltando quantos segundos ele começa a latir."
      }
    ]
  },
  "guia-anuncio.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 📣 Mensagem com `aria-live`: o cão-guia traz o aviso trotando até o meio\n * da caixa. O texto entra numa região `role=\"status\"`, então leitores de\n * tela anunciam a mensagem sem roubar o foco de quem está usando a página.\n */\n@Component({\n  selector: 'app-guia-anuncio',\n  imports: [CaoPerfil],\n  template: `\n    <div class=\"aviso\" role=\"status\" aria-live=\"polite\">{{ chegou() ? mensagem() : '' }}</div>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\"\n      acaoParado=\"abanar-rabo\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"72\" />\n    <button type=\"button\" (click)=\"avisar()\">📨 Enviar aviso</button>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .aviso { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); background: #1d4ed8; color: #fff; font-weight: 800; padding: 4px 12px; border-radius: 8px; white-space: nowrap; }\n    .aviso:empty { display: none; }\n    .cao { position: absolute; left: 0; bottom: 44px; }\n    button { position: absolute; left: 10px; bottom: 8px; font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 4px 12px; cursor: pointer; }\n  `,\n})\nexport class GuiaAnuncio {\n  /** Texto do aviso. */\n  readonly mensagem = input('✅ Seu cadastro foi salvo!');\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly x = signal(-100);\n  protected readonly v = signal(0);\n  protected readonly chegou = signal(false);\n  private alvo = -100;\n  private timer = 0;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n    this.timer = window.setTimeout(() => this.avisar(), 800);\n    criarLoop((dt) => {\n      const d = this.alvo - this.x();\n      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * 90;\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n      if (!v && this.alvo > 0 && !this.chegou()) {\n        this.chegou.set(true);\n        this.timer = window.setTimeout(() => { this.chegou.set(false); this.alvo = (this.host.clientWidth || 400) + 20; }, 2500);\n      }\n      if (this.x() > (this.host.clientWidth || 400)) { this.x.set(-100); this.alvo = -100; }\n    });\n  }\n\n  protected avisar(): void {\n    this.x.set(-90);\n    this.chegou.set(false);\n    this.alvo = (this.host.clientWidth || 400) / 2 - 36;\n  }\n}\n",
    "parametros": [
      {
        "nome": "mensagem",
        "tipo": "string",
        "padrao": "'✅ Seu cadastro foi salvo!'",
        "descricao": "Texto do aviso."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guia-contraste.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🌓 Botão de alto contraste com cão-guia. Um `role=\"switch\"` com\n * `aria-checked` liga o modo de alto contraste (fundo preto, texto amarelo,\n * bordas grossas). O cão-guia senta ao lado do botão e se levanta quando muda.\n */\n@Component({\n  selector: 'app-guia-contraste',\n  imports: [MiniCao],\n  template: `\n    <div class=\"cartao\" [class.alto]=\"ligado()\">\n      <strong>Consulta no veterinário</strong>\n      <p>Terça, 14h · Vacina anual e vermífugo.</p>\n      <a href=\"#\" (click)=\"$event.preventDefault()\">Ver endereço</a>\n    </div>\n    <div class=\"linha\">\n      <button type=\"button\" role=\"switch\" [attr.aria-checked]=\"ligado()\" (click)=\"trocar()\">\n        <span class=\"trilho\"><span class=\"bolinha\"></span></span> Alto contraste\n      </button>\n      <app-mini-cao [acao]=\"mexeu() ? 'abanar-rabo' : 'sentar'\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"70\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    .cartao { padding: 10px; border-radius: 10px; background: #fff; color: #555; border: 1px solid #ddd; transition: all .2s; }\n    .cartao p { margin: 4px 0; }\n    .cartao a { color: #6b8; }\n    .cartao.alto { background: #000; color: #ffeb3b; border: 3px solid #ffeb3b; font-size: 15px; }\n    .cartao.alto a { color: #00e5ff; text-decoration: underline 2px; }\n    .linha { display: flex; align-items: end; justify-content: space-between; }\n    button { display: flex; align-items: center; gap: 8px; font: inherit; font-weight: 800; border: none; background: none; cursor: pointer; }\n    button:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; border-radius: 8px; }\n    .trilho { width: 40px; height: 22px; border-radius: 999px; background: #999; position: relative; transition: background .2s; }\n    .bolinha { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: left .2s; }\n    [aria-checked=true] .trilho { background: #1d4ed8; }\n    [aria-checked=true] .bolinha { left: 21px; }\n  `,\n})\nexport class GuiaContraste {\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly ligado = signal(false);\n  protected readonly mexeu = signal(false);\n\n  protected trocar(): void {\n    this.ligado.update((v) => !v);\n    this.mexeu.set(true);\n    setTimeout(() => this.mexeu.set(false), 1200);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guia-foco.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🦮 Cão-guia do foco: navegue pelos campos com Tab (ou clique) e o cão-guia,\n * de arreio, caminha até ficar embaixo do campo que está com o foco.\n * Ajuda quem usa teclado a não se perder na página. Usa `focusin`, então\n * funciona com qualquer elemento focável dentro dele.\n */\n@Component({\n  selector: 'app-guia-foco',\n  imports: [CaoPerfil],\n  host: { '(focusin)': 'focou($event)' },\n  template: `\n    <div class=\"campos\">\n      <label>Nome <input /></label>\n      <label>E-mail <input type=\"email\" /></label>\n      <label>Cidade <input /></label>\n      <button type=\"button\">Enviar</button>\n    </div>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\"\n      acaoParado=\"sentar\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    .campos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; align-items: end; font-size: 12px; font-weight: 700; }\n    label { display: flex; flex-direction: column; gap: 2px; }\n    input, button { font: inherit; padding: 5px; border-radius: 6px; border: 2px solid #0003; min-width: 0; }\n    input:focus-visible, button:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }\n    button { background: #1d4ed8; color: #fff; border-color: #1d4ed8; cursor: pointer; }\n    .cao { position: absolute; left: 0; bottom: 10px; }\n  `,\n})\nexport class GuiaFoco {\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(80);\n  /** Velocidade máxima em px/s. */\n  readonly velocidadeMax = input(140);\n\n  protected readonly x = signal(10);\n  protected readonly v = signal(0);\n  private alvo = 10;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected focou(e: FocusEvent): void {\n    const el = e.target as HTMLElement;\n    const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();\n    this.alvo = r.left - h.left + r.width / 2 - this.tamanho() / 2;\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const d = this.alvo - this.x();\n      // desacelera chegando perto, como um cão-guia de verdade\n      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(this.velocidadeMax(), Math.abs(d) * 2.2 + 20);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "velocidadeMax",
        "tipo": "number",
        "padrao": "140",
        "descricao": "Velocidade máxima em px/s."
      }
    ]
  },
  "guia-leitor.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔊 Leitor em voz alta com cão-guia: o texto é lido pelo navegador\n * (`speechSynthesis`, em pt-BR) e o cão-guia caminha pelas palavras,\n * destacando a que está sendo falada. Sem voz disponível, ele lê no ritmo\n * de 3 palavras por segundo só com o destaque.\n */\n@Component({\n  selector: 'app-guia-leitor',\n  imports: [MiniCao],\n  template: `\n    <p class=\"texto\" aria-live=\"off\">\n      @for (p of palavras(); track $index) {\n        <span [class.lida]=\"$index === atual()\" [class.ja]=\"$index < atual()\">{{ p }}\n          @if ($index === atual()) { <app-mini-cao class=\"cao\" acao=\"andar\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"40\" /> }\n        </span>{{ ' ' }}\n      }\n    </p>\n    <button type=\"button\" (click)=\"lendo() ? parar() : ler()\">{{ lendo() ? '⏹ Parar' : '🔊 Ler em voz alta' }}</button>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    .texto { font-size: 15px; line-height: 2.6; margin: 0; }\n    span { position: relative; border-radius: 4px; }\n    .ja { opacity: .6; }\n    .lida { background: #fde68a; }\n    .cao { position: absolute; left: 50%; bottom: -14px; transform: translateX(-50%); pointer-events: none; }\n    button { align-self: start; font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 5px 14px; cursor: pointer; }\n  `,\n})\nexport class GuiaLeitor {\n  /** Texto a ser lido. */\n  readonly texto = input('O cão-guia conduz a pessoa pelo caminho, desviando de obstáculos e parando nas escadas e calçadas.');\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Velocidade da fala (1 = normal). */\n  readonly ritmo = input(1);\n\n  protected readonly palavras = computed(() => this.texto().split(/\\s+/));\n  protected readonly atual = signal(-1);\n  protected readonly lendo = signal(false);\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => this.parar());\n  }\n\n  protected ler(): void {\n    this.lendo.set(true);\n    this.atual.set(0);\n    const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;\n    if (synth) {\n      const fala = new SpeechSynthesisUtterance(this.texto());\n      fala.lang = 'pt-BR';\n      fala.rate = this.ritmo();\n      // `boundary` avisa o começo de cada palavra\n      fala.onboundary = (e) => {\n        if (e.name && e.name !== 'word') return;\n        this.atual.set(this.texto().slice(0, e.charIndex).split(/\\s+/).filter(Boolean).length);\n      };\n      fala.onend = () => this.parar();\n      synth.cancel();\n      synth.speak(fala);\n    }\n    // plano B (e garantia de que o cão anda mesmo se o navegador não avisar as palavras)\n    const passo = () => {\n      if (!this.lendo()) return;\n      if (!synth || !synth.speaking) this.atual.update((i) => i + 1);\n      if (this.atual() >= this.palavras().length) return this.parar();\n      this.timer = window.setTimeout(passo, 330 / this.ritmo());\n    };\n    this.timer = window.setTimeout(passo, 330);\n  }\n\n  protected parar(): void {\n    clearTimeout(this.timer);\n    if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();\n    this.lendo.set(false);\n    this.atual.set(-1);\n  }\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'O cão-guia conduz a pessoa pelo caminho, desviando de obstáculos e parando nas escadas e calçadas.'",
        "descricao": "Texto a ser lido."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "ritmo",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade da fala (1 = normal)."
      }
    ]
  },
  "guia-movimento.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * ⏸️ Pausar animações: respeita a preferência do sistema\n * `prefers-reduced-motion` e ainda oferece um botão para parar tudo.\n * Com movimento reduzido o cão-guia deita e fica quietinho (velocidade 0).\n */\n@Component({\n  selector: 'app-guia-movimento',\n  imports: [MiniCao],\n  template: `\n    <div class=\"caes\">\n      @for (a of acoes; track a) {\n        <app-mini-cao [acao]=\"parado() ? 'deitar' : a\" [velocidade]=\"parado() ? 0 : 1\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"64\" acessorio=\"arreio-guia\" orelhas=\"caidas\" />\n      }\n    </div>\n    <button type=\"button\" [attr.aria-pressed]=\"parado()\" (click)=\"parado.set(!parado())\">\n      {{ parado() ? '▶ Retomar animações' : '⏸ Pausar animações' }}\n    </button>\n    <small>{{ sistema ? 'Seu sistema pede menos movimento, então começamos pausados.' : 'Seu sistema não pede movimento reduzido.' }}</small>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: space-between; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    .caes { display: flex; gap: 10px; align-items: end; flex: 1; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 5px 14px; cursor: pointer; margin-top: 6px; }\n    small { font-size: 11px; opacity: .75; margin-top: 4px; }\n  `,\n})\nexport class GuiaMovimento {\n  /** Pelagem dos cães. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly acoes = ['trotar', 'abanar-rabo', 'brincar'] as const;\n  protected readonly sistema = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;\n  protected readonly parado = signal(this.sistema);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem dos cães."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guia-passos.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal, viewChildren } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🪜 Passo a passo com cão-guia: um \"stepper\" acessível (`aria-current=\"step\"`)\n * em que o cão-guia caminha até a etapa atual. Avançar e voltar fazem o cão\n * trotar para a frente ou para trás.\n */\n@Component({\n  selector: 'app-guia-passos',\n  imports: [CaoPerfil],\n  template: `\n    <ol>\n      @for (p of passos(); track p; let i = $index) {\n        <li #passo [attr.aria-current]=\"i === atual() ? 'step' : null\" [class.feito]=\"i < atual()\">\n          <span class=\"n\">{{ i < atual() ? '✓' : i + 1 }}</span>{{ p }}\n        </li>\n      }\n    </ol>\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\"\n      acaoParado=\"sentar\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"64\" />\n    <div class=\"botoes\">\n      <button type=\"button\" (click)=\"ir(-1)\" [disabled]=\"atual() === 0\">← Voltar</button>\n      <button type=\"button\" (click)=\"ir(1)\" [disabled]=\"atual() === passos().length - 1\">Avançar →</button>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 12px; }\n    ol { list-style: none; display: flex; justify-content: space-between; padding: 0; margin: 0; }\n    li { display: flex; flex-direction: column; align-items: center; gap: 2px; font-weight: 700; opacity: .6; flex: 1; text-align: center; }\n    li[aria-current] { opacity: 1; color: #1d4ed8; }\n    .feito { opacity: .9; }\n    .n { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: #fff; border: 2px solid currentColor; }\n    .cao { position: absolute; left: 0; top: 70px; }\n    .botoes { position: absolute; bottom: 8px; left: 10px; right: 10px; display: flex; justify-content: space-between; }\n    button { font: inherit; font-weight: 800; border: none; border-radius: 999px; background: #1d4ed8; color: #fff; padding: 4px 12px; cursor: pointer; }\n    button:disabled { opacity: .4; }\n  `,\n})\nexport class GuiaPassos {\n  /** Nome de cada etapa. */\n  readonly passos = input(['Dados', 'Endereço', 'Pagamento', 'Pronto']);\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly atual = signal(0);\n  protected readonly x = signal(0);\n  protected readonly v = signal(0);\n  private readonly itens = viewChildren<ElementRef<HTMLElement>>('passo');\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected ir(d: number): void {\n    this.atual.update((a) => Math.max(0, Math.min(this.passos().length - 1, a + d)));\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      const el = this.itens()[this.atual()]?.nativeElement;\n      if (!el) return;\n      const r = el.getBoundingClientRect(), h = this.host.getBoundingClientRect();\n      const alvo = r.left - h.left + r.width / 2 - 32;\n      const d = alvo - this.x();\n      const v = Math.abs(d) < 2 ? 0 : Math.sign(d) * Math.min(110, Math.abs(d) * 2 + 15);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "passos",
        "tipo": "string[]",
        "padrao": "['Dados', 'Endereço', 'Pagamento', 'Pronto']",
        "descricao": "Nome de cada etapa."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "guia-pular-conteudo.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * ⏭️ Link \"Pular para o conteúdo\" com cão-guia. O link fica escondido até\n * receber foco pelo teclado (aperte Tab dentro da caixa); aí ele aparece com\n * o cão-guia apontando o caminho. Ao ativar, o foco pula o menu e vai direto\n * para o conteúdo principal, como manda a WCAG (critério 2.4.1).\n */\n@Component({\n  selector: 'app-guia-pular-conteudo',\n  imports: [MiniCao],\n  template: `\n    <a class=\"pular\" href=\"#\" (click)=\"pular($event, principal)\" (focus)=\"visivel.set(true)\" (blur)=\"visivel.set(false)\">\n      <app-mini-cao acao=\"trotar\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"56\" />\n      {{ texto() }}\n    </a>\n    <nav aria-label=\"Menu de exemplo\"><a href=\"#\" (click)=\"$event.preventDefault()\">Início</a> <a href=\"#\" (click)=\"$event.preventDefault()\">Ração</a> <a href=\"#\" (click)=\"$event.preventDefault()\">Brinquedos</a> <a href=\"#\" (click)=\"$event.preventDefault()\">Contato</a></nav>\n    <main #principal tabindex=\"-1\" [class.chegou]=\"chegou()\">\n      <strong>Conteúdo principal</strong>\n      <p>{{ chegou() ? '🦮 Chegamos! O foco pulou o menu.' : 'Clique na caixa e aperte Tab para ver o link escondido.' }}</p>\n    </main>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; font-size: 13px; }\n    .pular { position: absolute; left: 10px; top: -80px; display: flex; align-items: center; gap: 8px; background: #1d4ed8; color: #fff; font-weight: 800; padding: 4px 12px 4px 4px; border-radius: 10px; text-decoration: none; transition: top .2s; z-index: 2; }\n    .pular:focus { top: 8px; outline: 3px solid #fbbf24; }\n    nav { display: flex; gap: 10px; padding: 8px; background: #0001; border-radius: 8px; margin-top: 64px; }\n    nav a { color: inherit; }\n    main { margin-top: 10px; padding: 8px; border-radius: 8px; border: 2px dashed #0003; }\n    main.chegou { border: 3px solid #1d4ed8; }\n    main:focus { outline: none; }\n    p { margin: 4px 0 0; }\n  `,\n})\nexport class GuiaPularConteudo {\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Texto do link. */\n  readonly texto = input('Pular para o conteúdo');\n\n  protected readonly visivel = signal(false);\n  protected readonly chegou = signal(false);\n\n  protected pular(e: Event, alvo: HTMLElement): void {\n    e.preventDefault();\n    alvo.focus();\n    this.chegou.set(true);\n    setTimeout(() => this.chegou.set(false), 2500);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Pular para o conteúdo'",
        "descricao": "Texto do link."
      }
    ]
  },
  "guia-tamanho-texto.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔠 A− / A+ com cão-guia: aumenta e diminui o tamanho do texto (em `rem`,\n * para respeitar o zoom do navegador). O cão cresce junto e o nível atual\n * é anunciado para leitores de tela com `aria-live`.\n */\n@Component({\n  selector: 'app-guia-tamanho-texto',\n  imports: [MiniCao],\n  template: `\n    <div class=\"barra\">\n      <button type=\"button\" (click)=\"mudar(-1)\" [disabled]=\"nivel() === 0\" aria-label=\"Diminuir texto\">A−</button>\n      <span aria-live=\"polite\">Texto {{ rotulo() }}</span>\n      <button type=\"button\" (click)=\"mudar(1)\" [disabled]=\"nivel() === tamanhos.length - 1\" aria-label=\"Aumentar texto\">A+</button>\n    </div>\n    <p [style.font-size.rem]=\"tamanhos[nivel()]\">Passear todo dia faz bem para o cão e para você.</p>\n    <app-mini-cao class=\"cao\" acao=\"ofegar\" acessorio=\"arreio-guia\" orelhas=\"caidas\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"40 + nivel() * 14\" />\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; position: relative; }\n    .barra { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 13px; }\n    button { font: inherit; font-weight: 900; width: 38px; height: 32px; border-radius: 8px; border: 2px solid #1d4ed8; background: #fff; color: #1d4ed8; cursor: pointer; }\n    button:disabled { opacity: .4; }\n    p { margin: 8px 0; line-height: 1.3; transition: font-size .2s; max-width: 75%; }\n    .cao { position: absolute; right: 10px; bottom: 10px; }\n  `,\n})\nexport class GuiaTamanhoTexto {\n  /** Pelagem do cão-guia. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly tamanhos = [0.85, 1, 1.25, 1.5, 1.8];\n  private readonly nomes = ['pequeno', 'normal', 'grande', 'maior', 'enorme'];\n  protected readonly nivel = signal(1);\n  protected readonly rotulo = computed(() => this.nomes[this.nivel()]);\n\n  protected mudar(d: number): void {\n    this.nivel.update((n) => Math.max(0, Math.min(this.tamanhos.length - 1, n + d)));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão-guia."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "matilha.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem, pelagemAleatoria } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🐕🐶🐶 Mãe e filhotes: a mãe caramelo trota na frente e os filhotes, cada\n * um de uma cor, vão atrás em fila. Os filhotes têm pernas mais curtas, então\n * dão passos mais rápidos para acompanhar (o ritmo é calculado pelo tamanho).\n */\n@Component({\n  selector: 'app-matilha',\n  imports: [MiniCao],\n  template: `\n    <app-mini-cao class=\"cao\" [style.transform]=\"'translateX(' + pos(0) + 'px)'\" acao=\"trotar\" [velocidade]=\"ritmo(tamanho())\" [pelagem]=\"pelagemMae()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n    @for (p of cores; track $index; let i = $index) {\n      <app-mini-cao class=\"cao\" [style.transform]=\"'translateX(' + pos(i + 1) + 'px)'\" acao=\"trotar\" [velocidade]=\"ritmo(tamanho() * 0.55)\" [pelagem]=\"p\" [tamanho]=\"tamanho() * 0.55\" />\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .cao { position: absolute; left: 0; bottom: 8px; }\n  `,\n})\nexport class Matilha {\n  /** Pelagem da mãe. */\n  readonly pelagemMae = input<NomePelagem>('caramelo');\n  /** Quantos filhotes. */\n  readonly filhotes = input(4);\n  /** Largura da mãe em pixels. */\n  readonly tamanho = input(84);\n  /** Velocidade em px/s. */\n  readonly pxPorSegundo = input(50);\n\n  protected cores: NomePelagem[] = [];\n  private readonly x = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  protected ritmo(t: number): number {\n    return ritmoDasPatas(this.pxPorSegundo(), t, 'trote');\n  }\n\n  protected pos(i: number): number {\n    const W = this.host.clientWidth || 400;\n    const total = W + this.tamanho() * (1 + this.filhotes() * 0.7) + 40;\n    const atras = i === 0 ? 0 : this.tamanho() * 0.3 + i * this.tamanho() * 0.62;\n    return ((this.x() - atras) % total + total) % total - this.tamanho();\n  }\n\n  constructor() {\n    queueMicrotask(() => (this.cores = Array.from({ length: this.filhotes() }, (_, i) => (i === 0 ? this.pelagemMae() : pelagemAleatoria()))));\n    criarLoop((dt) => this.x.update((x) => x + this.pxPorSegundo() * dt));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagemMae",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem da mãe."
      },
      {
        "nome": "filhotes",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Quantos filhotes."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura da mãe em pixels."
      },
      {
        "nome": "pxPorSegundo",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Velocidade em px/s."
      }
    ]
  },
  "mini-folha-sprites.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { QUADROS } from '../compartilhado/pixel-cao';\n\n/**\n * 🎞️ Folha de sprites: todos os quadros de uma ação lado a lado (como nas\n * folhas de sprite de videogame), com a animação rodando no começo da linha.\n */\n@Component({\n  selector: 'app-mini-folha-sprites',\n  imports: [MiniCao],\n  template: `\n    @for (a of acoes(); track a) {\n      <div class=\"linha\">\n        <app-mini-cao class=\"vivo\" [acao]=\"a\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n        @for (q of quadros(a); track q) {\n          <app-mini-cao [acao]=\"a\" [quadro]=\"q\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n        }\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 4px; width: 100%; height: 100%; padding: 6px; box-sizing: border-box; overflow: auto; }\n    .linha { display: flex; gap: 3px; align-items: end; }\n    .vivo { background: #fff6e6; border-radius: 4px; margin-right: 6px; }\n  `,\n})\nexport class MiniFolhaSprites {\n  /** Ações mostradas, uma por linha. */\n  readonly acoes = input<AcaoMini[]>(['andar', 'trotar', 'galopar', 'pular']);\n  /** Pelagem dos quadros. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Largura de cada quadro em pixels. */\n  readonly tamanho = input(40);\n\n  protected readonly quadros = (a: AcaoMini) => Array.from({ length: QUADROS[a] }, (_, i) => i);\n}\n",
    "parametros": [
      {
        "nome": "acoes",
        "tipo": "AcaoMini[]",
        "padrao": "['andar', 'trotar', 'galopar', 'pular']",
        "descricao": "Ações mostradas, uma por linha."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem dos quadros."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Largura de cada quadro em pixels."
      }
    ]
  },
  "mini-pixels-gigantes.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔬 Pixels gigantes: o sprite ampliado com uma grade por cima, para ver\n * cada um dos 36 × 26 pixels mudando quadro a quadro.\n */\n@Component({\n  selector: 'app-mini-pixels-gigantes',\n  imports: [MiniCao],\n  template: `\n    <div class=\"zoom\" [style.width.px]=\"36 * escala()\" [style.height.px]=\"26 * escala()\" [style.--e.px]=\"escala()\">\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"36 * escala()\" [velocidade]=\"velocidade()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .zoom { position: relative; }\n    .zoom::after { content: ''; position: absolute; inset: 0; pointer-events: none;\n      background-image: linear-gradient(#0002 1px, transparent 1px), linear-gradient(90deg, #0002 1px, transparent 1px);\n      background-size: var(--e) var(--e); }\n  `,\n})\nexport class MiniPixelsGigantes {\n  /** Ação ampliada. */\n  readonly acao = input<AcaoMini>('trotar');\n  /** Pelagem. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Tamanho de cada pixel do sprite na tela. */\n  readonly escala = input(8);\n  /** Velocidade (devagar ajuda a ver os quadros). */\n  readonly velocidade = input(0.35);\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'trotar'",
        "descricao": "Ação ampliada."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem."
      },
      {
        "nome": "escala",
        "tipo": "number",
        "padrao": "8",
        "descricao": "Tamanho de cada pixel do sprite na tela."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "0.35",
        "descricao": "Velocidade (devagar ajuda a ver os quadros)."
      }
    ]
  },
  "mini-tamanhos.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 📏 Do filhotinho ao grandão: o mesmo sprite em vários tamanhos.\n * Como é pixel art, ele continua nítido em qualquer escala.\n */\n@Component({\n  selector: 'app-mini-tamanhos',\n  imports: [MiniCao],\n  template: `\n    @for (t of tamanhos(); track t) {\n      <app-mini-cao [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"t\" />\n    }\n  `,\n  styles: `:host { display: flex; align-items: end; justify-content: center; gap: 10px; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }`,\n})\nexport class MiniTamanhos {\n  /** Larguras, em pixels, de cada cão. */\n  readonly tamanhos = input([36, 54, 72, 108, 144]);\n  /** O que todos estão fazendo. */\n  readonly acao = input<AcaoMini>('abanar-rabo');\n  /** Pelagem. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n}\n",
    "parametros": [
      {
        "nome": "tamanhos",
        "tipo": "string[]",
        "padrao": "[36, 54, 72, 108, 144]",
        "descricao": "Larguras, em pixels, de cada cão."
      },
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'abanar-rabo'",
        "descricao": "O que todos estão fazendo."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem."
      }
    ]
  },
  "notificacao-cao.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoPerfil } from '../compartilhado/cao-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 📰 Notificação entregue pelo cão: ele chega trotando com a mensagem\n * (como o cão que busca o jornal), larga o cartãozinho no canto, senta e,\n * quando você fecha, sai correndo.\n */\n@Component({\n  selector: 'app-notificacao-cao',\n  imports: [CaoPerfil],\n  template: `\n    @if (cartao()) {\n      <div class=\"toast\" role=\"status\">📰 {{ mensagem() }} <button type=\"button\" (click)=\"fechar()\" aria-label=\"Fechar\">✕</button></div>\n    }\n    <app-cao-perfil class=\"cao\" [style.transform]=\"'translateX(' + x() + 'px)'\" [pxPorSegundo]=\"v()\" [espelhar]=\"v() < 0\"\n      [acaoMovendo]=\"cartao() || v() < 0 ? '' : 'carregar-bola'\" acaoParado=\"sentar\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"70\" acessorio=\"coleira\" />\n    <button type=\"button\" class=\"nova\" (click)=\"chamar()\">Nova notificação</button>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .toast { position: absolute; right: 10px; top: 10px; background: #fff; border-radius: 10px; padding: 8px 10px; font-weight: 700; font-size: 13px; box-shadow: 0 4px 12px #0002; animation: cai .3s; }\n    .toast button { border: none; background: none; cursor: pointer; font-weight: 900; }\n    @keyframes cai { from { transform: translateY(30px) scale(.4); opacity: 0; } }\n    .cao { position: absolute; left: 0; bottom: 12px; }\n    .nova { position: absolute; left: 10px; top: 10px; font: inherit; font-size: 12px; font-weight: 800; border: none; border-radius: 999px; background: #b45309; color: #fff; padding: 4px 10px; cursor: pointer; }\n  `,\n})\nexport class NotificacaoCao {\n  /** Texto da notificação. */\n  readonly mensagem = input('Você tem 3 novos amigos!');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly x = signal(-90);\n  protected readonly v = signal(0);\n  protected readonly cartao = signal(false);\n  private alvo = -90;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private timer = 0;\n\n  constructor() {\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n    this.timer = window.setTimeout(() => this.chamar(), 600);\n    criarLoop((dt) => {\n      const d = this.alvo - this.x();\n      const v = Math.abs(d) < 3 ? 0 : Math.sign(d) * (d < 0 ? 200 : 70);\n      this.v.set(v);\n      this.x.update((x) => x + v * dt);\n      if (!v && this.alvo > 0 && !this.cartao()) this.cartao.set(true);\n    });\n  }\n\n  protected chamar(): void {\n    this.cartao.set(false);\n    this.x.set(-90);\n    this.alvo = (this.host.clientWidth || 400) - 120;\n  }\n\n  protected fechar(): void {\n    this.cartao.set(false);\n    this.alvo = -120;\n  }\n}\n",
    "parametros": [
      {
        "nome": "mensagem",
        "tipo": "string",
        "padrao": "'Você tem 3 novos amigos!'",
        "descricao": "Texto da notificação."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "olhos-seguem-mouse.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { CaoFrente } from '../compartilhado/cao-frente';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { Orelhas } from '../compartilhado/pixel-cao';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 👀 Carinha de frente com olhos que seguem o mouse pela página inteira.\n * De vez em quando pisca. Ótimo para cabeçalhos e páginas de login.\n */\n@Component({\n  selector: 'app-olhos-seguem-mouse',\n  imports: [CaoFrente],\n  host: { '(document:pointermove)': 'mover($event)' },\n  template: `<app-cao-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [orelhas]=\"orelhas()\" [tamanho]=\"tamanho()\" [olharX]=\"ox()\" [olharY]=\"oy()\" [fechado]=\"piscando()\" />`,\n  styles: `:host { display: inline-flex; align-items: center; justify-content: center; }`,\n})\nexport class OlhosSeguemMouse {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Formato das orelhas. */\n  readonly orelhas = input<Orelhas>('dobradas');\n  /** Largura em pixels. */\n  readonly tamanho = input(110);\n\n  protected readonly ox = signal(0);\n  protected readonly oy = signal(0);\n  protected readonly piscando = signal(false);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private proximaPiscada = 2;\n\n  protected mover(e: PointerEvent): void {\n    const r = this.host.getBoundingClientRect();\n    this.ox.set((e.clientX - (r.left + r.width / 2)) / 200);\n    this.oy.set((e.clientY - (r.top + r.height / 2)) / 200);\n  }\n\n  constructor() {\n    criarLoop((dt) => {\n      this.proximaPiscada -= dt;\n      if (this.proximaPiscada < 0) {\n        this.piscando.set(!this.piscando());\n        this.proximaPiscada = this.piscando() ? 0.15 : 2 + Math.random() * 3;\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "orelhas",
        "tipo": "Orelhas",
        "padrao": "'dobradas'",
        "descricao": "Formato das orelhas."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura em pixels."
      }
    ]
  },
  "pagina-404.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🕳️ Página 404 \"o cão enterrou\": ele cava sem parar, jogando terra para\n * trás, e o 404 aparece meio enterrado no monte de terra.\n */\n@Component({\n  selector: 'app-pagina-404',\n  imports: [MiniCao],\n  template: `\n    <div class=\"cena\">\n      <strong class=\"num\">4<span>🦴</span>4</strong>\n      <app-mini-cao [acao]=\"'cavar'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"96\" [espelhar]=\"true\" />\n    </div>\n    <p>{{ texto() }}</p>\n    <a href=\"#\" (click)=\"$event.preventDefault()\">Voltar para o início</a>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; text-align: center; }\n    .cena { display: flex; align-items: end; gap: 6px; border-bottom: 8px solid #8a5a2b; }\n    .num { font-size: 52px; line-height: .8; color: #8a5a2b; letter-spacing: -2px; clip-path: inset(0 0 18% 0); }\n    .num span { font-size: 36px; }\n    p { margin: 8px 0 2px; font-weight: 800; }\n    a { color: #b45309; font-weight: 700; font-size: 13px; }\n  `,\n})\nexport class Pagina404 {\n  /** Mensagem embaixo. */\n  readonly texto = input('Ops! O cachorro enterrou esta página.');\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Ops! O cachorro enterrou esta página.'",
        "descricao": "Mensagem embaixo."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "passeio-parque.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { ritmoDasPatas } from '../compartilhado/cao-perfil';\n\n/**\n * 🌳 Passeio no parque: o cão fica no meio e o cenário passa por trás em\n * camadas (paralaxe: nuvens devagar, árvores mais rápido, chão no ritmo das\n * patas). A guia sai da coleira para fora da tela, como se o dono estivesse ali.\n */\n@Component({\n  selector: 'app-passeio-parque',\n  imports: [MiniCao],\n  template: `\n    <div class=\"ceu\" [style.background-position-x.px]=\"-x() * 0.1\"></div>\n    <div class=\"arvores\" [style.background-position-x.px]=\"-x() * 0.5\"></div>\n    <div class=\"chao\" [style.background-position-x.px]=\"-x()\"></div>\n    <svg class=\"guia\" viewBox=\"0 0 100 40\" preserveAspectRatio=\"none\"><path d=\"M100 40 Q 60 10 0 0\" fill=\"none\" stroke=\"#e63946\" stroke-width=\"2\" /></svg>\n    <app-mini-cao class=\"cao\" [acao]=\"marcha()\" [velocidade]=\"ritmo\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"coleira\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#bae6fd, #e0f2fe); }\n    .ceu, .arvores, .chao { position: absolute; left: 0; right: 0; }\n    .ceu { top: 10px; height: 40px; background: radial-gradient(ellipse 30px 12px at 40px 20px, #fff 98%, transparent) 0 0 / 180px 40px repeat-x; }\n    .arvores { bottom: 26px; height: 90px; background:\n      radial-gradient(circle 26px at 40px 34px, #4d7c0f 98%, transparent) 0 0 / 140px 90px repeat-x,\n      linear-gradient(90deg, transparent 36px, #78350f 36px 44px, transparent 44px) 0 0 / 140px 90px repeat-x; }\n    .chao { bottom: 0; height: 30px; background: repeating-linear-gradient(90deg, #65a30d 0 18px, #4d7c0f 18px 22px); border-top: 4px solid #3f6212; }\n    .guia { position: absolute; left: calc(50% + 20px); bottom: 58px; width: 50%; height: 50px; }\n    .cao { position: absolute; left: calc(50% - 50px); bottom: 26px; }\n  `,\n})\nexport class PasseioParque {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(100);\n  /** `andar` (passeio calmo) ou `trotar` (passeio animado). */\n  readonly marcha = input<'andar' | 'trotar'>('andar');\n\n  protected readonly x = signal(0);\n  protected ritmo = 1;\n\n  constructor() {\n    criarLoop((dt) => {\n      // velocidade do chão = velocidade natural da marcha escolhida\n      const v = (this.marcha() === 'andar' ? 7 / 36 : 16.5 / 36) * this.tamanho();\n      this.ritmo = ritmoDasPatas(v, this.tamanho(), this.marcha() === 'andar' ? 'andar' : 'trote');\n      this.x.update((x) => x + v * dt);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "marcha",
        "tipo": "'andar' | 'trotar'",
        "padrao": "'andar'",
        "descricao": "`andar` (passeio calmo) ou `trotar` (passeio animado)."
      }
    ]
  },
  "pegadas-andando.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { Pegada } from '../compartilhado/pegada';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐾 Trilha de pegadas: patinhas aparecem em zigue-zague (esquerda,\n * direita) atravessando a caixa e vão sumindo, como um cão invisível\n * passeando. Bom como fundo de seção ou tela de carregamento.\n */\n@Component({\n  selector: 'app-pegadas-andando',\n  imports: [Pegada],\n  template: `\n    @for (p of pegadas(); track p.id) {\n      <app-pegada class=\"p\" [style.left.px]=\"p.x\" [style.top.px]=\"p.y\" [style.transform]=\"'rotate(' + p.ang + 'deg)'\" [tamanho]=\"tamanho()\" [cor]=\"cor()\" />\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .p { position: absolute; animation: some 3s forwards; }\n    @keyframes some { 0% { opacity: 0; } 10% { opacity: 1; } 100% { opacity: 0; } }\n  `,\n})\nexport class PegadasAndando {\n  /** Cor das pegadas. */\n  readonly cor = input('#7c4a1e');\n  /** Tamanho de cada pegada. */\n  readonly tamanho = input(16);\n  /** Passos por segundo. */\n  readonly ritmo = input(3);\n\n  protected readonly pegadas = signal<{ id: number; x: number; y: number; ang: number }[]>([]);\n  private id = 0;\n  private acum = 0;\n  private x = -20;\n  private y = 100;\n  private dir = 0;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => {\n      this.acum += dt;\n      if (this.acum < 1 / this.ritmo()) return;\n      this.acum = 0;\n      const W = this.host.clientWidth || 400, H = this.host.clientHeight || 200;\n      this.dir += (Math.random() - 0.5) * 0.5 - (this.y - H / 2) / H * 0.3;\n      this.x += 22 * Math.cos(this.dir);\n      this.y += 22 * Math.sin(this.dir);\n      if (this.x > W + 20) { this.x = -20; this.y = H / 2; this.dir = 0; }\n      const lado = this.id % 2 ? 1 : -1;\n      const p = { id: this.id++, x: this.x - 8 * Math.sin(this.dir) * lado, y: this.y + 8 * Math.cos(this.dir) * lado, ang: (this.dir * 180) / Math.PI + 90 };\n      this.pegadas.update((l) => [...l.slice(-14), p]);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#7c4a1e'",
        "descricao": "Cor das pegadas."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "16",
        "descricao": "Tamanho de cada pegada."
      },
      {
        "nome": "ritmo",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Passos por segundo."
      }
    ]
  },
  "pegadas-digitando.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { Pegada } from '../compartilhado/pegada';\n\n/**\n * ⌨️ Pegadas digitando: cada tecla apertada no campo deixa uma patinha\n * carimbada embaixo do texto, alternando pata esquerda e direita.\n */\n@Component({\n  selector: 'app-pegadas-digitando',\n  imports: [Pegada],\n  template: `\n    <textarea placeholder=\"Escreva aqui…\" (keydown)=\"carimbar()\" aria-label=\"Escreva algo\"></textarea>\n    <div class=\"trilha\" aria-hidden=\"true\">\n      @for (p of pegadas(); track p.id) {\n        <app-pegada [style.transform]=\"'translateY(' + (p.id % 2 ? 6 : -6) + 'px) rotate(90deg)'\" [tamanho]=\"14\" [cor]=\"cor()\" />\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; gap: 8px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    textarea { flex: 1; font: inherit; padding: 8px; border-radius: 8px; border: 2px solid #0003; resize: none; }\n    .trilha { display: flex; gap: 3px; min-height: 30px; align-items: center; overflow: hidden; }\n    app-pegada { animation: carimba .2s; }\n    @keyframes carimba { from { transform: scale(1.8); opacity: 0; } }\n  `,\n})\nexport class PegadasDigitando {\n  /** Cor das pegadas. */\n  readonly cor = input('#7c4a1e');\n  /** Quantas pegadas ficam visíveis no máximo. */\n  readonly maximo = input(24);\n\n  protected readonly pegadas = signal<{ id: number }[]>([]);\n  private id = 0;\n\n  protected carimbar(): void {\n    this.pegadas.update((l) => [...l.slice(-(this.maximo() - 1)), { id: this.id++ }]);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#7c4a1e'",
        "descricao": "Cor das pegadas."
      },
      {
        "nome": "maximo",
        "tipo": "number",
        "padrao": "24",
        "descricao": "Quantas pegadas ficam visíveis no máximo."
      }
    ]
  },
  "pilha-dormindo.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 💤 Filhotes dormindo amontoados numa caminha, cada um respirando no seu\n * próprio ritmo, com os \"z\" subindo.\n */\n@Component({\n  selector: 'app-pilha-dormindo',\n  imports: [MiniCao],\n  template: `\n    <div class=\"cama\">\n      @for (p of pelagens(); track $index; let i = $index) {\n        <app-mini-cao class=\"f\" [style.left.px]=\"(i % 3) * 46\" [style.bottom.px]=\"14 + Math.floor(i / 3) * 18\" [espelhar]=\"i % 2 === 1\"\n          acao=\"dormir\" [velocidade]=\"0.7 + (i % 3) * 0.15\" [pelagem]=\"p\" [tamanho]=\"64\" />\n      }\n      <span class=\"z\">z</span><span class=\"z dois\">z</span>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: end; justify-content: center; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }\n    .cama { position: relative; width: 160px; height: 90px; border-radius: 50% / 40%; background: radial-gradient(ellipse at 50% 70%, #fda4af, #be123c); }\n    .f { position: absolute; }\n    .z { position: absolute; right: -10px; top: -10px; font-weight: 900; color: #64748b; animation: z 2.4s infinite; }\n    .z.dois { animation-delay: 1.2s; }\n    @keyframes z { from { opacity: 0; transform: translate(0, 10px) scale(.6); } 50% { opacity: 1; } to { opacity: 0; transform: translate(14px, -24px) scale(1.2); } }\n  `,\n})\nexport class PilhaDormindo {\n  /** Pelagens dos filhotes. */\n  readonly pelagens = input<NomePelagem[]>(['caramelo', 'preto', 'malhado', 'branco', 'chocolate']);\n\n  protected readonly Math = Math;\n}\n",
    "parametros": [
      {
        "nome": "pelagens",
        "tipo": "NomePelagem[]",
        "padrao": "['caramelo', 'preto', 'malhado', 'branco', 'chocolate']",
        "descricao": "Pelagens dos filhotes."
      }
    ]
  },
  "rolagem-progresso.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 📜 Indicador de leitura: role o texto e o cão caminha na barrinha do\n * topo, do começo ao fim do artigo. No fim, ele senta.\n */\n@Component({\n  selector: 'app-rolagem-progresso',\n  imports: [MiniCao],\n  template: `\n    <div class=\"barra\"><app-mini-cao class=\"cao\" [style.left]=\"'calc(' + pct() + '% - ' + pct() * 0.4 + 'px)'\" [acao]=\"acao()\" [velocidade]=\"mexendo() ? 1 : 0\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"40\" /></div>\n    <article (scroll)=\"rolou($event)\" tabindex=\"0\">\n      @for (p of paragrafos; track $index) { <p>{{ p }}</p> }\n    </article>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; }\n    .barra { position: relative; height: 34px; border-bottom: 3px solid #f59e0b; }\n    .cao { position: absolute; bottom: 0; }\n    article { flex: 1; overflow: auto; padding: 0 12px; font-size: 13px; line-height: 1.5; }\n  `,\n})\nexport class RolagemProgresso {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly paragrafos = [\n    'O vira-lata caramelo é quase um símbolo nacional: está nas praças, nos postos de gasolina e até em notas de dinheiro em memes.',\n    'Ele é resultado de muitas misturas de raças ao longo de gerações, o que costuma dar uma saúde de ferro.',\n    'Pelo curto, orelhas meio dobradas e rabo em foice são as marcas mais comuns.',\n    'Adotar um caramelo é ganhar um amigo esperto, leal e adaptável.',\n    'Role até o fim para ver o cãozinho chegar!',\n  ];\n  protected readonly pct = signal(0);\n  protected readonly mexendo = signal(false);\n  protected readonly acao = computed(() => (this.pct() >= 99 ? 'sentar' : 'andar'));\n  private timer = 0;\n\n  protected rolou(e: Event): void {\n    const el = e.target as HTMLElement;\n    this.pct.set((el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100);\n    this.mexendo.set(true);\n    clearTimeout(this.timer);\n    this.timer = window.setTimeout(() => this.mexendo.set(false), 150);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "rotina-truques.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { COMANDOS } from '../compartilhado/comandos';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🎪 Apresentação de truques: o cão faz todos os comandos em sequência,\n * sozinho, com a plaquinha dizendo qual é o truque da vez.\n */\n@Component({\n  selector: 'app-rotina-truques',\n  imports: [MiniCao],\n  template: `\n    <span class=\"placa\">{{ atual().emoji }} {{ atual().nome }}!</span>\n    <app-mini-cao [acao]=\"atual().acao\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" acessorio=\"lenco\" />\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 8px; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }\n    .placa { background: #7c2d12; color: #fff; padding: 3px 12px; border-radius: 6px; font-weight: 800; }\n  `,\n})\nexport class RotinaTruques {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(110);\n  /** Segundos em cada truque. */\n  readonly segundos = input(3);\n\n  private readonly t = signal(0);\n  protected readonly atual = computed(() => COMANDOS[Math.floor(this.t() / this.segundos()) % COMANDOS.length]);\n\n  constructor() {\n    criarLoop((dt) => this.t.update((x) => x + dt));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "segundos",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Segundos em cada truque."
      }
    ]
  },
  "spinner-rabo.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🌀 Carregando = correndo atrás do rabo! O cão galopa em círculo, girando\n * em volta do centro (o sprite é rotacionado ao longo do círculo).\n */\n@Component({\n  selector: 'app-spinner-rabo',\n  imports: [MiniCao],\n  template: `\n    <div class=\"roda\" [style.animation-duration.s]=\"volta()\" role=\"status\" aria-label=\"Carregando\">\n      <app-mini-cao class=\"cao\" [style.transform]=\"'translate(-50%, -100%) translateY(' + -raio() + 'px)'\" acao=\"galopar\" [velocidade]=\"0.9\"\n        [espelhar]=\"true\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <span>{{ texto() }}</span>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; font-weight: 800; }\n    .roda { position: relative; width: 0; height: 0; margin: 70px 0 60px; animation: gira linear infinite reverse; }\n    .cao { position: absolute; left: 0; top: 0; transform-origin: 50% 100%; }\n    @keyframes gira { to { transform: rotate(360deg); } }\n  `,\n})\nexport class SpinnerRabo {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(60);\n  /** Raio do círculo em pixels. */\n  readonly raio = input(26);\n  /** Segundos por volta. */\n  readonly volta = input(1.2);\n  /** Texto embaixo. */\n  readonly texto = input('Carregando…');\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "raio",
        "tipo": "number",
        "padrao": "26",
        "descricao": "Raio do círculo em pixels."
      },
      {
        "nome": "volta",
        "tipo": "number",
        "padrao": "1.2",
        "descricao": "Segundos por volta."
      },
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Carregando…'",
        "descricao": "Texto embaixo."
      }
    ]
  },
  "toggle-cao.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 💡 Interruptor \"acordado / dormindo\": um `role=\"switch\"` em que o cão\n * dorme quando está desligado e acorda abanando o rabo quando liga.\n */\n@Component({\n  selector: 'app-toggle-cao',\n  imports: [MiniCao],\n  template: `\n    <button type=\"button\" role=\"switch\" [attr.aria-checked]=\"ligado()\" (click)=\"ligado.set(!ligado())\" [class.on]=\"ligado()\">\n      <span class=\"trilho\">\n        <app-mini-cao class=\"cao\" [acao]=\"ligado() ? 'abanar-rabo' : 'dormir'\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"54\" />\n      </span>\n      {{ ligado() ? rotuloLigado() : rotuloDesligado() }}\n    </button>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    button { display: flex; align-items: center; gap: 12px; font: inherit; font-weight: 800; background: none; border: none; cursor: pointer; }\n    .trilho { position: relative; width: 120px; height: 46px; border-radius: 999px; background: #334155; transition: background .3s; box-shadow: inset 0 3px 0 #0003; }\n    .on .trilho { background: #f59e0b; }\n    .cao { position: absolute; left: 4px; bottom: 4px; transition: left .4s; }\n    .on .cao { left: 62px; }\n    button:focus-visible .trilho { outline: 3px solid #1d4ed8; outline-offset: 3px; }\n  `,\n})\nexport class ToggleCao {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Texto quando ligado. */\n  readonly rotuloLigado = input('Notificações ligadas');\n  /** Texto quando desligado. */\n  readonly rotuloDesligado = input('Modo soneca');\n\n  protected readonly ligado = signal(false);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "rotuloLigado",
        "tipo": "string",
        "padrao": "'Notificações ligadas'",
        "descricao": "Texto quando ligado."
      },
      {
        "nome": "rotuloDesligado",
        "tipo": "string",
        "padrao": "'Modo soneca'",
        "descricao": "Texto quando desligado."
      }
    ]
  },
  "tooltip-cao.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { CaoFrente } from '../compartilhado/cao-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 💭 Dicas (tooltips) faladas pelo cão: ao passar o mouse ou focar um item,\n * a carinha do cão aparece com um balão explicando. Usa `aria-describedby`.\n */\n@Component({\n  selector: 'app-tooltip-cao',\n  imports: [CaoFrente],\n  template: `\n    <div class=\"itens\">\n      @for (d of dicas(); track d.rotulo; let i = $index) {\n        <button type=\"button\" (mouseenter)=\"atual.set(i)\" (mouseleave)=\"atual.set(-1)\" (focus)=\"atual.set(i)\" (blur)=\"atual.set(-1)\"\n          [attr.aria-describedby]=\"atual() === i ? 'dica-cao' : null\">{{ d.rotulo }}</button>\n      }\n    </div>\n    <div class=\"dica\" [class.visivel]=\"atual() >= 0\">\n      <app-cao-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"56\" />\n      <span id=\"dica-cao\" role=\"tooltip\" class=\"balao\">{{ atual() >= 0 ? dicas()[atual()].texto : '' }}</span>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 12px; box-sizing: border-box; }\n    .itens { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }\n    button { font: inherit; font-weight: 800; border: 2px solid #b45309; border-radius: 10px; background: #fff; color: #7c2d12; padding: 6px 12px; cursor: help; }\n    .dica { display: flex; align-items: center; gap: 8px; opacity: 0; transform: translateY(20px); transition: all .25s; }\n    .dica.visivel { opacity: 1; transform: none; }\n    .balao { background: #fff; border-radius: 12px; padding: 6px 10px; font-size: 13px; font-weight: 700; position: relative; }\n    .balao::before { content: ''; position: absolute; left: -8px; top: 50%; border: 6px solid transparent; border-right-color: #fff; transform: translateY(-50%); }\n  `,\n})\nexport class TooltipCao {\n  /** Itens e o texto de cada dica. */\n  readonly dicas = input([\n    { rotulo: '💉 Vacinas', texto: 'A antirrábica é anual!' },\n    { rotulo: '🛁 Banho', texto: 'A cada 15 dias está ótimo.' },\n    { rotulo: '🦴 Petisco', texto: 'Só depois do truque, hein!' },\n  ]);\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n\n  protected readonly atual = signal(-1);\n}\n",
    "parametros": [
      {
        "nome": "dicas",
        "tipo": "string[]",
        "padrao": "[ { rotulo: '💉 Vacinas', texto: 'A antirrábica é anual!' }, { rotulo: '🛁 Banho', texto: 'A cada 15 dias está ótimo.' }, { rotulo: '🦴 Petisco', texto: 'Só depois do truque, hein!' }, ]",
        "descricao": "Itens e o texto de cada dica."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      }
    ]
  },
  "uivo-lua.ts": {
    "pasta": "src/app/caezinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { MiniCao } from '../compartilhado/mini-cao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🌕 Uivando para a lua: cena noturna com estrelas piscando e o cão\n * sentado no morro uivando. O \"Auuuu\" sobe e some junto com o uivo.\n */\n@Component({\n  selector: 'app-uivo-lua',\n  imports: [MiniCao],\n  template: `\n    <span class=\"lua\"></span>\n    @for (e of estrelas; track $index) { <span class=\"estrela\" [style.left.%]=\"e[0]\" [style.top.%]=\"e[1]\" [style.animation-delay.s]=\"e[2]\"></span> }\n    <div class=\"morro\">\n      <span class=\"auu\">Auuuu…</span>\n      <app-mini-cao acao=\"uivar\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [orelhas]=\"orelhas()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#0b1026, #24305e); }\n    .lua { position: absolute; right: 18%; top: 14%; width: 46px; height: 46px; border-radius: 50%; background: #fef9c3; box-shadow: 0 0 30px #fef9c3aa; }\n    .estrela { position: absolute; width: 3px; height: 3px; background: #fff; animation: pisca 2s infinite; }\n    @keyframes pisca { 50% { opacity: .2; } }\n    .morro { position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: #111827; border-radius: 50% 50% 0 0 / 30px 30px 0 0; display: flex; justify-content: center; }\n    .morro app-mini-cao { position: absolute; bottom: 30px; }\n    .auu { position: absolute; bottom: 110px; left: 52%; color: #e0e7ff; font-weight: 800; font-style: italic; animation: auu 2.7s infinite; }\n    @keyframes auu { 0%, 25% { opacity: 0; transform: translateY(10px); } 50% { opacity: 1; } 100% { opacity: 0; transform: translate(20px, -24px); } }\n  `,\n})\nexport class UivoLua {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo. */\n  readonly cor = input('');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(90);\n  /** Formato das orelhas. */\n  readonly orelhas = input<'dobradas' | 'em-pe' | 'caidas'>('em-pe');\n\n  protected readonly estrelas = Array.from({ length: 18 }, () => [Math.random() * 100, Math.random() * 55, Math.random() * 2]);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "orelhas",
        "tipo": "'dobradas' | 'em-pe' | 'caidas'",
        "padrao": "'em-pe'",
        "descricao": "Formato das orelhas."
      }
    ]
  },
  "animacao.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { DestroyRef, inject } from '@angular/core';\n\n/**\n * Cria um laço de animação com `requestAnimationFrame`.\n *\n * - `passo(dt)` é chamado a cada quadro; `dt` é o tempo (em segundos)\n *   desde o quadro anterior, limitado a 0,05s para evitar \"saltos\"\n *   quando a aba fica em segundo plano.\n * - O laço é cancelado automaticamente quando o componente é destruído.\n *\n * ⚠️ Precisa ser chamado num contexto de injeção (construtor ou\n * inicialização de campo de um componente), por causa do `inject()`.\n */\nexport function criarLoop(passo: (dt: number) => void): void {\n  const destroyRef = inject(DestroyRef);\n  let id = 0;\n  let ultimo = performance.now();\n\n  const quadro = (agora: number) => {\n    const dt = Math.min((agora - ultimo) / 1000, 0.05);\n    ultimo = agora;\n    passo(dt);\n    id = requestAnimationFrame(quadro);\n  };\n\n  id = requestAnimationFrame(quadro);\n  destroyRef.onDestroy(() => cancelAnimationFrame(id));\n}\n\n/**\n * Interpolação linear: aproxima `de` em direção a `para`.\n * `fator` = 0 não se move, 1 chega instantaneamente.\n */\nexport function lerp(de: number, para: number, fator: number): number {\n  return de + (para - de) * fator;\n}\n\n/** Limita `valor` ao intervalo [min, max]. */\nexport function limitar(valor: number, min: number, max: number): number {\n  return Math.max(min, Math.min(max, valor));\n}\n\n/** Número aleatório entre `min` e `max`. */\nexport function aleatorio(min: number, max: number): number {\n  return min + Math.random() * (max - min);\n}\n",
    "parametros": []
  },
  "bolinha.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, input } from '@angular/core';\n\n/**\n * 🎾 Bolinha de tênis em pixel art (10 × 10), com a costura branca.\n * `girando` faz a costura rodar enquanto ela rola.\n */\n@Component({\n  selector: 'app-bolinha',\n  template: `\n    <svg viewBox=\"0 0 10 10\" [attr.width]=\"tamanho()\" [attr.height]=\"tamanho()\" shape-rendering=\"crispEdges\" [class.gira]=\"girando()\" aria-hidden=\"true\">\n      <path fill=\"#2d3a0c\" d=\"M3 0h4v1h2v2h1v4h-1v2h-2v1h-4v-1h-2v-2h-1v-4h1v-2h2z\" />\n      <path [attr.fill]=\"cor()\" d=\"M3 1h4v1h1v1h1v4h-1v1h-1v1h-4v-1h-1v-1h-1v-4h1v-1h1z\" />\n      <path fill=\"#fffbe6\" d=\"M2 3h1v1h1v2h-1v1h-1v-1h1v-2h-1zM7 3h1v1h-1v2h1v1h-1v-1h-1v-2h1z\" />\n      <path fill=\"#ffffff\" opacity=\".6\" d=\"M3 2h2v1h-2z\" />\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { display: block; image-rendering: pixelated; }\n    .gira { animation: gira 0.5s steps(4) infinite; }\n    @keyframes gira { to { transform: rotate(360deg); } }\n  `,\n})\nexport class Bolinha {\n  /** Tamanho da bolinha em pixels. */\n  readonly tamanho = input(20);\n  /** Cor da bolinha. */\n  readonly cor = input('#c6e03a');\n  /** Se `true`, a bolinha gira (rolando). */\n  readonly girando = input(false);\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "20",
        "descricao": "Tamanho da bolinha em pixels."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#c6e03a'",
        "descricao": "Cor da bolinha."
      },
      {
        "nome": "girando",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, a bolinha gira (rolando)."
      }
    ]
  },
  "cao-frente.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from './cores';\nimport { Orelhas } from './pixel-cao';\n\nconst L = 26;\nconst A = 24;\n\ntype Forma = { t: 'e'; x: number; y: number; rx: number; ry: number; c: string } | { t: 'tri'; p: number[]; c: string };\n\n/**\n * 🐶 Carinha de cão DE FRENTE em pixel art (26 × 24), com olhos que podem\n * olhar para qualquer lado (`olharX`, `olharY` de -1 a 1), língua para fora,\n * orelhas configuráveis e piscadinha.\n */\n@Component({\n  selector: 'app-cao-frente',\n  template: `\n    <svg [attr.viewBox]=\"'0 0 ' + L + ' ' + A\" [attr.width]=\"tamanho()\" [attr.height]=\"tamanho() * A / L\" shape-rendering=\"crispEdges\" role=\"img\" aria-label=\"Carinha de cachorro\">\n      @for (c of camadas(); track c.cor) {\n        <path [attr.d]=\"c.d\" [attr.fill]=\"c.cor\" />\n      }\n    </svg>\n  `,\n  styles: `:host { display: inline-block; line-height: 0; } svg { display: block; image-rendering: pixelated; }`,\n})\nexport class CaoFrente {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Formato das orelhas: `dobradas`, `em-pe` ou `caidas`. */\n  readonly orelhas = input<Orelhas>('dobradas');\n  /** Largura em pixels. */\n  readonly tamanho = input(96);\n  /** Para onde as pupilas olham na horizontal (-1 esquerda, 1 direita). */\n  readonly olharX = input(0);\n  /** Para onde as pupilas olham na vertical (-1 cima, 1 baixo). */\n  readonly olharY = input(0);\n  /** Olhos fechados (piscando ou dormindo). */\n  readonly fechado = input(false);\n  /** Língua para fora. */\n  readonly lingua = input(true);\n\n  protected readonly L = L;\n  protected readonly A = A;\n\n  protected readonly camadas = computed(() => {\n    const p = montarPelagem(this.pelagem(), this.cor());\n    const claro = p.padrao === 'peito-branco' || p.padrao === 'liso' ? p.detalhe : p.padrao === 'capa-preta' ? p.cor : p.cor;\n    const pelo = p.padrao === 'capa-preta' ? p.detalhe : p.cor;\n    const orelha = p.padrao === 'mascara' || p.padrao === 'malhado' || p.padrao === 'capa-preta' ? p.detalhe : p.cor;\n    const focinho = p.padrao === 'mascara' ? p.detalhe : claro;\n    const f: Forma[] = [];\n    const o = this.orelhas();\n    if (o === 'em-pe') {\n      f.push({ t: 'tri', p: [4, 9, 6, 0.5, 11, 6], c: orelha }, { t: 'tri', p: [22, 9, 20, 0.5, 15, 6], c: orelha });\n    } else if (o === 'dobradas') {\n      f.push({ t: 'tri', p: [4, 9, 5.5, 2, 11, 6], c: orelha }, { t: 'tri', p: [22, 9, 20.5, 2, 15, 6], c: orelha });\n      f.push({ t: 'tri', p: [5, 2.4, 9, 3.6, 6.4, 6], c: orelha }, { t: 'tri', p: [21, 2.4, 17, 3.6, 19.6, 6], c: orelha });\n    }\n    f.push({ t: 'e', x: 13, y: 11, rx: 8.4, ry: 7.6, c: pelo });\n    if (o === 'caidas') {\n      f.push({ t: 'e', x: 4.6, y: 11, rx: 2.4, ry: 5.4, c: orelha }, { t: 'e', x: 21.4, y: 11, rx: 2.4, ry: 5.4, c: orelha });\n    }\n    if (p.padrao === 'malhado') f.push({ t: 'e', x: 9, y: 9, rx: 3.4, ry: 3.2, c: p.detalhe });\n    if (p.padrao === 'capa-preta') f.push({ t: 'e', x: 13, y: 15.4, rx: 6, ry: 4.6, c: p.cor });\n    f.push({ t: 'e', x: 13, y: 16, rx: 5.2, ry: 4, c: focinho });\n    // olhos\n    const ox = Math.max(-1, Math.min(1, this.olharX())) * 0.9;\n    const oy = Math.max(-1, Math.min(1, this.olharY())) * 0.7;\n    if (this.fechado()) {\n      f.push({ t: 'e', x: 9, y: 10.2, rx: 1.6, ry: 0.4, c: p.contorno }, { t: 'e', x: 17, y: 10.2, rx: 1.6, ry: 0.4, c: p.contorno });\n    } else {\n      f.push({ t: 'e', x: 9, y: 10, rx: 1.9, ry: 2, c: '#ffffff' }, { t: 'e', x: 17, y: 10, rx: 1.9, ry: 2, c: '#ffffff' });\n      f.push({ t: 'e', x: 9 + ox, y: 10 + oy, rx: 1.1, ry: 1.3, c: p.olhos }, { t: 'e', x: 17 + ox, y: 10 + oy, rx: 1.1, ry: 1.3, c: p.olhos });\n    }\n    // nariz e boca\n    f.push({ t: 'e', x: 13, y: 14, rx: 2.2, ry: 1.4, c: p.nariz });\n    f.push({ t: 'e', x: 11.4, y: 17.6, rx: 1.6, ry: 0.4, c: p.contorno }, { t: 'e', x: 14.6, y: 17.6, rx: 1.6, ry: 0.4, c: p.contorno });\n    f.push({ t: 'e', x: 13, y: 16.4, rx: 0.4, ry: 1.2, c: p.contorno });\n    if (this.lingua()) f.push({ t: 'e', x: 13, y: 19.6, rx: 1.6, ry: 2, c: '#ec7a8c' });\n\n    const g: string[] = new Array(L * A).fill('');\n    const dentro = (s: Forma, x: number, y: number) => {\n      if (s.t === 'e') return ((x - s.x) / s.rx) ** 2 + ((y - s.y) / s.ry) ** 2 <= 1;\n      const [ax, ay, bx, by, cx, cy] = s.p;\n      const lado = (px: number, py: number, qx: number, qy: number) => (x - qx) * (py - qy) - (px - qx) * (y - qy);\n      const d1 = lado(ax, ay, bx, by), d2 = lado(bx, by, cx, cy), d3 = lado(cx, cy, ax, ay);\n      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));\n    };\n    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) for (const s of f) if (dentro(s, x + 0.5, y + 0.5)) g[y * L + x] = s.c;\n    // contorno\n    const out = g.slice();\n    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) {\n      if (g[y * L + x]) continue;\n      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[(y + dy) * L + x + dx] && x + dx >= 0 && x + dx < L && y + dy >= 0 && y + dy < A)) out[y * L + x] = p.contorno;\n    }\n    const caminhos = new Map<string, string>();\n    for (let y = 0; y < A; y++) {\n      let x = 0;\n      while (x < L) {\n        const c = out[y * L + x];\n        if (!c) { x++; continue; }\n        let fim = x + 1;\n        while (fim < L && out[y * L + fim] === c) fim++;\n        caminhos.set(c, (caminhos.get(c) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);\n        x = fim;\n      }\n    }\n    return [...caminhos].map(([cor, d]) => ({ cor, d }));\n  });\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "orelhas",
        "tipo": "Orelhas",
        "padrao": "'dobradas'",
        "descricao": "Formato das orelhas: `dobradas`, `em-pe` ou `caidas`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "96",
        "descricao": "Largura em pixels."
      },
      {
        "nome": "olharX",
        "tipo": "number",
        "padrao": "0",
        "descricao": "Para onde as pupilas olham na horizontal (-1 esquerda, 1 direita)."
      },
      {
        "nome": "olharY",
        "tipo": "number",
        "padrao": "0",
        "descricao": "Para onde as pupilas olham na vertical (-1 cima, 1 baixo)."
      },
      {
        "nome": "fechado",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Olhos fechados (piscando ou dormindo)."
      },
      {
        "nome": "lingua",
        "tipo": "boolean",
        "padrao": "true",
        "descricao": "Língua para fora."
      }
    ]
  },
  "cao-perfil.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem } from './cores';\nimport { MiniCao } from './mini-cao';\nimport { AcaoMini, Acessorio, LARGURA, Orelhas } from './pixel-cao';\n\n/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida). */\nexport type Marcha = 'andar' | 'trote' | 'galope';\n\n/**\n * Quantos \"corpos\" (larguras do sprite) o cão anda por segundo em cada\n * marcha, com `velocidade = 1`. Vem do tamanho da passada no sprite:\n * andar = 7 px por ciclo (1 ciclo/s), trote = 9 px × 1,83 ciclo/s,\n * galope ≈ 6 px por quadro de apoio × 14 quadros/s (≈ 82 px/s, como a galga Maggie).\n */\nconst CORPOS_POR_SEGUNDO: Record<Marcha, number> = { andar: 7 / LARGURA, trote: 16.5 / LARGURA, galope: 82 / LARGURA };\n\n/**\n * Converte uma velocidade em pixels/segundo no multiplicador de passadas\n * (input `velocidade`), para as patas acompanharem o chão sem \"patinar\".\n */\nexport function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {\n  return Math.max(pxPorSegundo / (CORPOS_POR_SEGUNDO[marcha] * tamanho), 0.2);\n}\n\n/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de cão. */\nexport function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {\n  const corposPorSegundo = pxPorSegundo / tamanho;\n  return corposPorSegundo < 0.35 ? 'andar' : corposPorSegundo < 1 ? 'trote' : 'galope';\n}\n\n/** Ação do sprite para cada marcha. */\nexport const ACAO_DA_MARCHA: Record<Marcha, AcaoMini> = { andar: 'andar', trote: 'trotar', galope: 'galopar' };\n\n/**\n * 🐕 Cãozinho de PERFIL que se desloca: escolhe sozinho a marcha certa\n * (passo, trote ou galope) para a velocidade em px/s e acerta o ritmo das\n * patas com o chão. Quando `pxPorSegundo` é 0, fica na `acaoParado`.\n */\n@Component({\n  selector: 'app-cao-perfil',\n  imports: [MiniCao],\n  template: `\n    <app-mini-cao\n      [acao]=\"acao()\" [velocidade]=\"ritmo()\" [tamanho]=\"tamanho()\" [espelhar]=\"espelhar()\"\n      [pelagem]=\"pelagem()\" [cor]=\"cor()\" [orelhas]=\"orelhas()\" [acessorio]=\"acessorio()\" [corColeira]=\"corColeira()\"\n    />\n  `,\n  styles: `:host { display: inline-block; line-height: 0; }`,\n})\nexport class CaoPerfil {\n  /** Pelagem do cão. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Formato das orelhas. */\n  readonly orelhas = input<Orelhas>('dobradas');\n  /** Acessório desenhado no cão. */\n  readonly acessorio = input<Acessorio>('nenhum');\n  /** Cor da coleira / lenço. */\n  readonly corColeira = input('#e63946');\n  /** Largura do cão em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade de deslocamento em px/s (0 = parado). */\n  readonly pxPorSegundo = input(0);\n  /** Ação quando está parado. */\n  readonly acaoParado = input<AcaoMini>('parado');\n  /** Ação ao se mover no lugar da marcha automática (ex.: `farejar`). Vazio = automática. */\n  readonly acaoMovendo = input<AcaoMini | ''>('');\n  /** Se `true`, olha para a esquerda. */\n  readonly espelhar = input(false);\n\n  protected readonly marcha = computed(() => marchaPara(Math.abs(this.pxPorSegundo()), this.tamanho()));\n  protected readonly acao = computed(() => (Math.abs(this.pxPorSegundo()) < 1 ? this.acaoParado() : this.acaoMovendo() || ACAO_DA_MARCHA[this.marcha()]));\n  protected readonly ritmo = computed(() =>\n    Math.abs(this.pxPorSegundo()) < 1 ? 1 : ritmoDasPatas(Math.abs(this.pxPorSegundo()), this.tamanho(), this.acaoMovendo() ? 'andar' : this.marcha()),\n  );\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem do cão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "orelhas",
        "tipo": "Orelhas",
        "padrao": "'dobradas'",
        "descricao": "Formato das orelhas."
      },
      {
        "nome": "acessorio",
        "tipo": "Acessorio",
        "padrao": "'nenhum'",
        "descricao": "Acessório desenhado no cão."
      },
      {
        "nome": "corColeira",
        "tipo": "string",
        "padrao": "'#e63946'",
        "descricao": "Cor da coleira / lenço."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do cão em pixels."
      },
      {
        "nome": "pxPorSegundo",
        "tipo": "number",
        "padrao": "0",
        "descricao": "Velocidade de deslocamento em px/s (0 = parado)."
      },
      {
        "nome": "acaoParado",
        "tipo": "AcaoMini",
        "padrao": "'parado'",
        "descricao": "Ação quando está parado."
      },
      {
        "nome": "acaoMovendo",
        "tipo": "AcaoMini | ''",
        "padrao": "''",
        "descricao": "Ação ao se mover no lugar da marcha automática (ex.: `farejar`). Vazio = automática."
      },
      {
        "nome": "espelhar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, olha para a esquerda."
      }
    ]
  },
  "comandos.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { AcaoMini } from './pixel-cao';\n\n/**\n * 🗣️ Comandos de adestramento e a ação do sprite que cada um dispara.\n * `palavras` são os jeitos de falar/escrever o comando (sem acento).\n */\nexport interface Comando {\n  nome: string;\n  acao: AcaoMini;\n  emoji: string;\n  tecla: string;\n  palavras: string[];\n  /** Quanto tempo (s) o truque dura antes de voltar a sentar. */\n  duracao: number;\n}\n\nexport const COMANDOS: Comando[] = [\n  { nome: 'Senta', acao: 'sentar', emoji: '🪑', tecla: 's', palavras: ['senta', 'sentar', 'sit'], duracao: 0 },\n  { nome: 'Deita', acao: 'deitar', emoji: '🛏️', tecla: 'd', palavras: ['deita', 'deitar', 'down'], duracao: 0 },\n  { nome: 'Rola', acao: 'rolar', emoji: '🔄', tecla: 'r', palavras: ['rola', 'rolar', 'roll'], duracao: 3.2 },\n  { nome: 'Finge de morto', acao: 'fingir-de-morto', emoji: '💀', tecla: 'm', palavras: ['finge de morto', 'morto', 'bang', 'fingir'], duracao: 5 },\n  { nome: 'Dá a pata', acao: 'dar-pata', emoji: '🐾', tecla: 'p', palavras: ['da a pata', 'pata', 'toca aqui', 'paw'], duracao: 3 },\n  { nome: 'Pede', acao: 'pedir', emoji: '🙏', tecla: 'e', palavras: ['pede', 'pedir', 'implora', 'beg'], duracao: 3 },\n  { nome: 'Fala', acao: 'latir', emoji: '🔊', tecla: 'f', palavras: ['fala', 'late', 'latir', 'speak'], duracao: 2 },\n  { nome: 'Pula', acao: 'pular', emoji: '⤴️', tecla: 'j', palavras: ['pula', 'pular', 'hop', 'jump'], duracao: 0.8 },\n  { nome: 'Brinca', acao: 'brincar', emoji: '🎉', tecla: 'b', palavras: ['brinca', 'brincar', 'play'], duracao: 3 },\n  { nome: 'Uiva', acao: 'uivar', emoji: '🌕', tecla: 'u', palavras: ['uiva', 'uivar', 'canta', 'howl'], duracao: 3 },\n  { nome: 'Fica', acao: 'parado', emoji: '✋', tecla: 'k', palavras: ['fica', 'ficar', 'stay', 'parado'], duracao: 0 },\n];\n\n/** Tira acentos e espaços extras para comparar o que a pessoa digitou. */\nexport function normalizar(texto: string): string {\n  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();\n}\n\n/** Procura o comando que combina com um texto (ou `undefined`). */\nexport function acharComando(texto: string): Comando | undefined {\n  const t = normalizar(texto);\n  if (!t) return undefined;\n  return COMANDOS.find((c) => c.palavras.some((p) => t.includes(p)));\n}\n",
    "parametros": []
  },
  "cores.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 🎨 PELAGENS\n *\n * Cada pelagem define as cores de um cão de verdade:\n * - `cor`      → cor principal do pelo\n * - `detalhe`  → cor do peito/patinhas claras, das manchas ou da \"capa\" preta\n * - `padrao`   → desenho do pelo (veja `Padrao` em pixel-cao.ts)\n * - `olhos`    → cor dos olhos\n * - `contorno` → cor do traço em volta do desenho\n * - `nariz`    → cor da trufa (narizinho)\n *\n * A base é o CARAMELO, o vira-lata mais famoso do Brasil.\n * Todos os cães aceitam `pelagem=\"preto\"` (ou outra) e, se quiser,\n * `cor`, `corDetalhe` e `corOlhos` para personalizar.\n */\nimport { Padrao } from './pixel-cao';\n\nexport type NomePelagem = 'caramelo' | 'mascarado' | 'preto' | 'branco' | 'malhado' | 'capa-preta' | 'chocolate' | 'cinza';\n\nexport interface Pelagem {\n  cor: string;\n  detalhe: string;\n  padrao: Padrao;\n  olhos: string;\n  contorno: string;\n  nariz: string;\n}\n\nexport const PELAGENS: Record<NomePelagem, Pelagem> = {\n  caramelo: { cor: '#d98c3a', detalhe: '#fbeedd', padrao: 'peito-branco', olhos: '#2a160c', contorno: '#3b1f0c', nariz: '#22140e' },\n  mascarado: { cor: '#c98b45', detalhe: '#2b1d16', padrao: 'mascara', olhos: '#2a160c', contorno: '#2b1a10', nariz: '#120c0a' },\n  preto: { cor: '#2a2523', detalhe: '#f2ede6', padrao: 'peito-branco', olhos: '#7a4a1e', contorno: '#0c0a0a', nariz: '#0c0a0a' },\n  branco: { cor: '#f6f1ea', detalhe: '#e9dccb', padrao: 'liso', olhos: '#2a160c', contorno: '#5a4636', nariz: '#2a1d18' },\n  malhado: { cor: '#f6f1ea', detalhe: '#3a2c26', padrao: 'malhado', olhos: '#2a160c', contorno: '#2e221c', nariz: '#2a1d18' },\n  'capa-preta': { cor: '#c97b34', detalhe: '#2b2321', padrao: 'capa-preta', olhos: '#2a160c', contorno: '#160f0c', nariz: '#120c0a' },\n  chocolate: { cor: '#6e4127', detalhe: '#f0e0cc', padrao: 'peito-branco', olhos: '#c98a2e', contorno: '#2a160c', nariz: '#3a2216' },\n  cinza: { cor: '#8f9098', detalhe: '#ecebef', padrao: 'peito-branco', olhos: '#4b3a22', contorno: '#2b2c33', nariz: '#2b2c33' },\n};\n\n/** Lista com o nome de todas as pelagens, na ordem de exibição. */\nexport const NOMES_PELAGENS = Object.keys(PELAGENS) as NomePelagem[];\n\n/** Nomes \"bonitos\" para mostrar na tela. */\nexport const ROTULOS_PELAGENS: Record<NomePelagem, string> = {\n  caramelo: 'Caramelo',\n  mascarado: 'Caramelo de máscara',\n  preto: 'Pretinho',\n  branco: 'Branquinho',\n  malhado: 'Malhado',\n  'capa-preta': 'Preto e caramelo',\n  chocolate: 'Chocolate',\n  cinza: 'Cinza',\n};\n\n/**\n * Junta uma pelagem pronta com cores personalizadas.\n * Valores vazios ('') mantêm a cor original da pelagem.\n */\nexport function montarPelagem(nome: NomePelagem, cor = '', detalhe = '', olhos = ''): Pelagem {\n  const base = PELAGENS[nome] ?? PELAGENS.caramelo;\n  return { ...base, cor: cor || base.cor, detalhe: detalhe || base.detalhe, olhos: olhos || base.olhos };\n}\n\n/** Sorteia o nome de uma pelagem. */\nexport function pelagemAleatoria(): NomePelagem {\n  return NOMES_PELAGENS[Math.floor(Math.random() * NOMES_PELAGENS.length)];\n}\n\n/** Escurece (fator < 1) ou clareia (fator > 1) uma cor hexadecimal. */\nexport function ajustarCor(hex: string, fator: number): string {\n  const m = /^#?([\\da-f]{2})([\\da-f]{2})([\\da-f]{2})$/i.exec(hex);\n  if (!m) return hex; // cores CSS por nome ficam como estão\n  const canal = (v: string) => Math.max(0, Math.min(255, Math.round(parseInt(v, 16) * fator)));\n  return '#' + [m[1], m[2], m[3]].map((v) => canal(v).toString(16).padStart(2, '0')).join('');\n}\n\n/** `true` se a cor (hex) for escura. */\nexport function ehCorEscura(hex: string): boolean {\n  const m = /^#?([\\da-f]{2})([\\da-f]{2})([\\da-f]{2})$/i.exec(hex);\n  if (!m) return false;\n  const [r, g, b] = [m[1], m[2], m[3]].map((v) => parseInt(v, 16));\n  return r * 0.3 + g * 0.59 + b * 0.11 < 70;\n}\n",
    "parametros": []
  },
  "galope-real.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 📷 Silhuetas de um cão REAL galopando, quadro a quadro.\n *\n * Fonte: Eadweard Muybridge, \"Animal Locomotion\", prancha 709 — \"Dog galloping;\n * white racing hound Maggie\" (1887, domínio público). As fotos (cópias do\n * acervo digital da Northwestern University, github.com/nulib-ds/muybridge)\n * foram recortadas em silhuetas e vetorizadas com potrace.\n * Cada string é o `d` de um `<path>` num quadro de 240 × 97.\n */\nexport const LARGURA_GALOPE_REAL = 240;\nexport const ALTURA_GALOPE_REAL = 97;\n\nexport const GALOPE_REAL: readonly string[] = [\n  'M120.8 96.5C120.4 96.3 118.7 94.9 117.0 93.4C115.4 91.9 113.1 90.1 111.9 89.5C108.8 87.8 107.2 85.3 107.6 82.8C107.9 81.0 107.3 79.4 105.2 76.0C104.9 75.6 104.6 74.3 104.4 73.3C104.1 71.2 101.4 67.7 100.2 67.7C99.8 67.7 99.0 68.0 98.4 68.3C97.6 68.8 96.9 68.4 92.6 64.4C90.0 61.9 87.7 59.9 87.5 59.9C87.3 59.9 85.9 58.3 84.3 56.5C81.9 53.6 80.7 52.7 75.8 50.0C72.6 48.4 69.2 46.9 68.3 46.7C66.0 46.2 63.2 44.0 62.5 42.1C61.4 38.9 58.6 39.5 54.5 43.9C52.8 45.7 50.6 48.6 49.6 50.4C48.4 52.6 46.7 54.6 44.3 56.5C42.4 58.1 39.5 60.5 37.8 61.9C29.4 68.9 19.7 67.1 15.2 57.6C12.3 51.7 16.9 50.8 20.2 56.7C23.2 61.9 28.1 62.5 33.8 58.1C35.4 56.9 37.7 55.3 38.9 54.4C42.1 52.3 44.6 49.3 45.3 46.9C45.8 45.3 47.2 43.6 50.6 40.3C55.6 35.5 56.7 34.9 60.1 34.9C62.5 34.9 64.0 33.6 64.0 31.6C64.0 30.1 67.8 24.9 70.9 22.2C82.0 12.2 97.6 10.8 118.7 18.0C128.0 21.1 131.5 21.8 140.6 22.2C144.1 22.3 147.8 22.5 148.7 22.5C149.7 22.5 151.3 22.0 152.9 21.0C154.5 19.9 156.9 19.0 159.5 18.5C164.0 17.6 164.0 17.6 171.2 9.3C175.5 4.4 187.9 5.5 195.2 11.5C198.1 13.8 199.8 14.8 202.5 15.6C207.7 17.2 209.1 18.5 208.1 20.8C206.8 23.9 206.1 24.2 199.4 24.2C193.1 24.2 191.6 24.5 192.7 25.8C193.0 26.2 193.7 26.6 194.1 26.6C195.5 26.6 198.6 28.6 198.0 29.2C197.7 29.5 194.0 29.8 189.7 30.0C185.5 30.1 181.2 30.3 180.4 30.4C179.5 30.5 177.5 30.6 176.0 30.7L173.1 30.7L168.9 35.2C166.5 37.6 164.3 40.4 163.8 41.3C163.4 42.2 162.4 44.5 161.6 46.3C159.5 51.0 156.2 53.1 146.0 56.0C141.0 57.4 140.7 58.4 144.4 60.2C145.3 60.6 146.8 61.5 147.7 62.2C148.6 62.8 151.0 63.8 153.1 64.3C159.4 65.8 162.0 68.3 160.5 71.3C159.1 74.2 157.0 74.9 155.2 73.2C150.4 68.6 135.8 62.2 126.3 60.4C124.6 60.1 122.9 59.6 122.5 59.3C121.4 58.3 121.7 55.9 123.3 54.0C126.1 50.7 126.2 50.6 125.5 49.8C125.0 49.1 124.4 49.3 121.8 51.1C117.4 54.0 112.5 53.7 108.0 50.2C107.0 49.5 106.1 48.9 105.9 48.9C105.8 48.9 104.8 48.3 103.9 47.6C102.5 46.5 102.1 46.4 101.6 47.0C101.0 47.7 103.1 52.5 104.9 54.7C105.3 55.1 106.1 57.2 106.6 59.3C107.2 61.5 108.5 65.5 109.5 68.2C110.5 70.9 111.6 74.0 111.9 75.0C113.0 77.9 113.6 78.2 118.0 78.5C123.0 78.8 125.0 79.7 123.6 81.3C123.0 81.9 122.0 82.3 120.5 82.3C115.0 82.3 117.2 87.2 125.3 93.0C128.0 94.9 128.5 95.5 128.0 96.1C127.4 96.8 122.4 97.1 120.8 96.5Z',\n  'M42.8 94.6C41.0 92.4 41.4 91.4 45.7 87.8C48.0 85.9 50.6 83.5 51.4 82.4C52.2 81.3 53.6 79.5 54.5 78.4C55.5 77.3 56.2 75.8 56.2 75.1C56.2 74.3 57.0 72.9 58.0 71.8C59.9 69.7 60.7 66.6 60.4 61.5C60.3 58.2 59.6 56.6 57.3 54.4C56.2 53.3 55.7 52.4 55.7 51.2C55.7 49.1 53.5 47.1 50.5 46.7C47.7 46.2 44.9 47.6 37.8 53.0C29.7 59.1 25.0 60.5 19.3 58.6C15.0 57.2 9.6 51.4 10.9 49.7C12.1 48.3 14.2 48.8 16.4 51.1C19.8 54.6 24.1 55.7 27.7 53.8C33.3 50.9 42.5 42.7 43.9 39.4C44.7 37.4 49.4 33.7 53.7 31.5C56.3 30.2 60.6 29.7 61.2 30.7C61.8 31.7 63.3 31.2 64.8 29.7C66.9 27.5 72.9 23.6 75.5 22.6C85.5 19.1 102.9 17.8 117.6 19.5C126.2 20.5 128.5 20.3 135.1 18.2C138.3 17.1 141.8 16.4 146.0 16.1C151.3 15.6 158.1 14.4 169.5 11.9C174.8 10.8 182.5 11.6 184.6 13.6C185.8 14.7 188.2 13.9 188.2 12.4C188.2 10.2 189.4 9.8 195.2 10.0C202.6 10.3 206.2 11.9 210.3 16.6C211.9 18.5 213.9 20.3 214.9 20.6C217.5 21.7 222.1 24.8 222.5 25.7C222.6 26.1 222.1 27.4 221.3 28.5C219.4 31.1 218.0 31.3 212.3 30.3C208.7 29.7 208.0 29.7 207.3 30.4C206.7 31.0 206.8 31.3 208.2 32.3C209.7 33.3 209.8 33.6 209.2 34.2C208.1 35.2 198.3 34.3 191.3 32.5C182.8 30.4 181.3 30.8 174.6 37.0C172.5 39.0 169.9 41.2 168.9 41.9C168.0 42.7 167.0 43.7 166.9 44.2C166.7 44.8 165.7 46.2 164.8 47.5C162.3 50.5 163.1 51.2 170.1 52.0C172.9 52.3 177.3 52.8 179.8 53.1C185.1 53.7 186.1 54.2 187.9 57.2C188.7 58.5 190.5 61.0 192.1 62.8C193.7 64.7 195.5 67.1 196.0 68.1C196.6 69.2 197.3 70.4 197.7 70.9C198.9 72.3 197.3 73.1 193.8 72.7C190.4 72.3 189.8 71.8 184.5 64.8C180.6 59.6 179.5 59.2 169.6 59.1C165.2 59.1 158.5 59.2 154.6 59.3C145.2 59.6 144.6 59.3 144.2 54.6C144.0 51.5 142.7 48.4 141.7 48.4C141.5 48.4 140.7 49.0 140.0 49.7C138.7 51.1 135.3 52.3 133.9 51.8C133.4 51.7 132.3 52.0 131.5 52.6C128.6 54.5 118.5 53.5 115.8 51.0C114.6 49.9 111.1 48.3 109.6 48.1C109.0 48.0 107.2 47.8 105.6 47.7C103.9 47.5 101.6 46.9 100.4 46.3C98.0 45.0 97.0 45.2 92.3 47.4C90.6 48.3 88.9 48.9 88.6 48.9C87.9 48.9 84.3 52.9 82.9 55.3C81.7 57.2 80.6 60.9 80.0 65.0C79.8 66.3 79.0 68.3 78.3 69.6C77.6 70.8 77.1 72.1 77.3 72.4C77.9 73.2 74.6 76.4 72.4 77.1C71.4 77.4 69.6 78.6 68.3 79.7C67.1 80.9 65.6 81.7 64.9 81.7C64.2 81.7 63.0 82.5 61.9 83.6C60.9 84.6 58.8 86.4 57.2 87.5C55.6 88.6 53.7 90.2 53.0 91.2C50.6 94.3 44.3 96.5 42.8 94.6Z',\n  'M225.5 77.9C225.0 77.4 225.0 76.8 225.4 75.7C226.1 73.9 225.6 73.3 222.2 71.9C220.7 71.2 218.1 70.1 216.5 69.2C207.7 64.6 192.5 59.9 185.6 59.7C183.4 59.6 182.4 59.3 181.4 58.3C179.8 56.8 177.5 52.6 177.5 51.1C177.5 50.1 177.0 49.2 172.2 43.0C168.8 38.7 168.2 38.3 166.2 39.1C162.4 40.7 161.5 41.2 160.4 42.4C159.3 43.5 158.7 43.7 156.3 43.7C154.1 43.7 153.1 44.0 151.8 45.0C150.7 45.9 149.9 46.1 149.4 45.8C148.9 45.5 148.3 45.7 147.4 46.4C146.3 47.2 145.6 47.3 141.7 47.0C139.2 46.9 136.9 46.5 136.6 46.3C136.3 46.0 135.2 45.8 134.3 45.8C129.4 45.9 124.6 44.8 123.7 43.3C123.4 42.9 123.0 42.9 122.1 43.3C121.0 43.8 120.6 43.7 119.8 43.0C119.0 42.3 118.6 42.2 117.6 42.7C116.8 43.2 115.9 43.2 114.1 42.7C112.5 42.3 111.6 42.3 111.2 42.7C110.3 43.6 108.5 43.3 107.3 41.9C106.4 41.0 105.8 40.8 105.4 41.1C105.0 41.5 104.2 41.4 102.9 40.9C101.8 40.4 100.7 40.2 100.4 40.4C100.1 40.6 99.6 40.4 99.1 40.1C98.5 39.5 98.1 39.6 97.2 40.5C96.1 41.5 95.9 41.6 95.2 40.8C94.0 39.7 91.2 40.7 87.9 43.3C86.5 44.4 85.2 45.3 84.9 45.3C84.6 45.3 83.6 46.0 82.6 46.9C81.6 47.7 80.6 48.4 80.3 48.4C80.0 48.4 79.5 48.8 79.1 49.2C78.0 50.5 73.8 52.3 72.0 52.1C71.1 52.1 69.5 52.4 68.4 52.9C67.3 53.4 66.2 53.8 66.0 53.8C65.8 53.9 65.5 54.1 65.3 54.3C65.1 54.5 64.6 54.4 64.3 54.1C63.8 53.8 63.5 53.8 63.1 54.3C62.6 54.9 62.6 55.2 63.2 55.7C63.7 56.1 64.0 56.1 64.3 55.7C64.5 55.3 64.9 55.3 65.4 55.7C66.2 56.4 65.4 58.0 64.5 57.5C64.2 57.3 63.7 57.4 63.3 57.8C62.7 58.3 62.2 58.1 61.0 57.2C59.7 56.3 59.2 56.2 58.6 56.7C58.2 57.1 57.6 57.2 57.4 57.1C57.1 56.9 56.4 57.4 55.7 58.1C55.0 58.8 53.9 59.3 53.1 59.3C52.3 59.3 51.3 59.8 50.8 60.4C49.0 62.3 42.5 63.4 21.2 65.3C17.5 65.6 16.3 64.6 18.6 63.2C19.4 62.7 21.1 61.6 22.3 60.8C23.8 59.8 25.7 59.1 27.6 58.8C33.6 58.0 41.7 55.1 43.1 53.5C44.4 51.9 40.8 50.0 36.4 50.0C34.3 50.0 31.4 49.9 29.9 49.9C25.9 49.7 18.2 50.9 15.9 52.0C12.9 53.4 9.7 53.9 8.9 52.9C8.1 51.9 8.9 51.3 12.5 50.5C17.1 49.4 23.2 46.3 22.6 45.3C21.9 44.1 23.9 43.7 27.2 44.3C29.0 44.6 33.4 44.9 37.0 45.0C43.4 45.0 43.5 45.0 45.3 43.6C46.2 42.8 48.1 41.6 49.4 40.9C53.7 38.7 56.5 35.6 57.5 31.9C58.6 28.0 60.5 26.1 65.7 23.5C71.1 20.9 72.6 20.9 74.9 23.4C77.4 26.2 79.8 25.6 83.8 21.3L85.6 19.3L92.1 18.7C95.7 18.4 99.5 18.0 100.5 17.7C104.3 16.7 113.7 16.1 124.9 16.2C137.8 16.2 139.3 16.0 151.4 12.0C162.0 8.5 185.4 10.8 198.5 16.6C204.4 19.2 204.4 19.2 203.6 21.9C202.6 25.2 204.4 26.6 207.1 24.7C208.0 24.0 208.2 23.5 208.0 22.4C206.8 16.9 221.6 21.5 225.0 27.7C225.8 29.1 227.5 30.9 229.6 32.4C231.5 33.7 233.8 35.5 234.8 36.4L236.6 37.9L235.6 39.8C233.7 43.4 233.3 43.5 227.9 42.2C223.3 41.0 222.9 41.0 219.6 41.8C215.1 42.7 210.2 41.4 206.3 38.2C203.1 35.4 201.9 34.8 198.6 34.6C197.0 34.5 194.9 34.0 193.8 33.6C191.1 32.4 190.5 33.2 190.3 38.3C190.0 45.6 192.6 50.1 199.7 55.0C202.1 56.6 208.1 59.2 210.6 59.6C213.3 60.1 214.7 60.9 220.4 64.8C223.6 66.9 226.4 68.4 229.1 69.2C236.6 71.5 239.0 72.5 239.8 73.6C241.0 75.4 239.8 75.9 234.0 76.1C229.3 76.1 228.7 76.3 227.5 77.4C226.3 78.5 226.0 78.5 225.5 77.9Z',\n  'M150.6 91.6C149.4 90.9 148.9 90.1 148.6 88.7C148.1 86.3 144.5 78.4 143.4 77.6C142.8 77.1 142.3 77.1 141.1 77.6C139.8 78.1 139.4 78.1 138.7 77.6C137.5 76.6 137.8 75.7 139.8 74.2C142.0 72.4 142.0 72.7 139.5 69.3C137.1 66.1 137.0 65.6 138.7 61.9C141.5 55.5 142.0 48.2 139.8 46.4C139.0 45.7 136.0 46.0 135.2 46.8C134.9 47.1 134.1 47.4 133.4 47.4C132.2 47.4 131.6 47.6 127.7 49.7C126.7 50.2 125.8 50.5 125.6 50.3C125.4 50.2 123.7 49.9 121.8 49.8C117.2 49.3 115.0 48.8 111.3 46.9C109.5 46.1 106.7 44.8 105.0 44.2C103.3 43.6 101.1 42.5 100.0 41.7C93.8 37.5 85.9 35.9 81.7 38.0C78.3 39.7 77.7 40.4 75.4 45.2C74.3 47.7 72.8 50.3 72.1 51.1C71.4 52.0 70.8 53.1 70.8 53.6C70.8 55.1 68.4 57.6 66.0 58.8C60.7 61.3 59.5 61.4 47.5 61.4C28.5 61.3 24.8 62.3 24.8 67.7C24.7 69.2 24.3 70.1 23.0 71.4C22.1 72.4 21.3 73.7 21.3 74.3C21.3 76.8 19.3 78.1 15.1 78.4C10.6 78.8 9.0 78.0 10.9 76.3C11.5 75.8 11.8 75.0 11.6 74.6C11.5 74.2 11.8 73.3 12.5 72.6C13.1 71.9 13.5 71.0 13.4 70.6C13.0 69.7 13.8 69.0 15.7 68.5C18.7 67.8 20.3 65.8 20.3 62.8C20.3 60.3 20.5 59.8 22.3 57.7C23.4 56.5 24.4 55.0 24.6 54.6C24.8 54.1 25.7 53.3 26.7 52.9C27.7 52.5 28.6 51.9 28.8 51.7C29.3 50.9 26.6 48.7 23.4 47.1C19.7 45.3 14.1 39.0 14.9 37.5C16.3 35.3 21.3 37.1 22.7 40.3C23.9 43.2 27.1 44.1 29.6 42.4C30.7 41.6 30.7 41.5 30.0 40.6C28.4 38.9 30.0 38.4 35.4 38.8C40.7 39.2 41.0 39.1 43.0 35.8C44.2 33.9 44.5 32.1 44.2 27.2C44.1 26.0 47.1 19.0 48.4 17.5C49.9 15.7 52.2 14.9 56.5 14.8C61.2 14.7 65.1 13.4 66.1 11.4C67.2 9.4 69.9 8.8 80.2 8.3C92.6 7.7 105.3 9.2 117.4 12.7C122.2 14.1 126.2 14.6 135.4 15.1C142.0 15.4 145.4 15.8 148.1 16.6C150.1 17.2 154.0 17.9 156.7 18.2C163.6 18.9 174.7 21.1 179.5 22.8C183.3 24.2 183.6 24.3 184.7 26.8C185.4 28.2 185.8 29.6 185.6 30.1C185.3 30.9 186.2 32.3 186.9 32.3C187.2 32.3 188.0 31.7 188.9 30.9C190.3 29.8 190.4 29.5 189.9 28.4C188.5 25.3 192.1 24.7 199.0 26.9C203.6 28.3 206.1 30.3 207.5 33.7C208.3 35.5 210.7 37.5 213.4 38.7C219.1 41.1 220.2 44.1 216.8 47.7L215.0 49.6L210.7 49.2C205.7 48.8 205.5 48.8 203.0 49.2C201.7 49.4 200.6 49.3 199.5 48.7C198.6 48.3 197.3 47.9 196.7 47.9C194.4 47.9 189.3 45.7 187.3 43.9C186.2 43.0 185.0 42.1 184.7 42.1C180.9 41.8 171.9 41.9 171.4 42.3C171.1 42.6 170.8 43.2 170.8 43.8C170.8 44.7 166.8 47.9 165.6 47.9C165.3 47.9 164.3 48.9 163.4 50.1C162.4 51.3 160.4 53.4 158.9 54.9C154.2 59.3 152.5 61.9 152.5 64.9C152.5 66.8 152.8 67.8 153.6 68.4C154.5 69.3 154.5 69.5 153.8 70.5C152.2 72.9 154.3 88.8 156.5 90.6C158.7 92.5 153.5 93.4 150.6 91.6Z',\n  'M51.1 68.6C50.8 68.3 50.5 67.5 50.5 67.0C50.5 66.5 50.1 65.4 49.5 64.6C46.9 61.0 48.0 57.8 52.1 57.0C57.8 55.9 63.7 53.4 66.6 50.7L69.4 48.1L68.5 45.7C67.7 43.4 61.5 36.8 59.0 35.5C57.0 34.4 56.1 37.5 57.0 42.3C57.5 44.5 57.1 44.9 49.9 50.6C38.3 59.8 30.0 59.2 24.3 48.7C21.6 43.8 21.6 42.2 24.4 42.2C26.4 42.2 28.5 43.9 29.8 46.7C32.8 52.9 38.0 53.1 44.2 47.2C47.7 43.8 48.4 42.3 48.4 38.2C48.3 29.1 48.7 27.0 50.7 23.0C51.9 20.7 52.8 20.2 56.8 19.8C60.5 19.4 60.6 19.3 63.0 16.6C64.3 15.1 65.8 13.1 66.4 12.0C69.1 7.3 79.8 4.3 92.1 4.9C104.0 5.5 109.2 6.6 121.3 11.5C126.7 13.6 136.1 16.3 140.6 16.9C141.9 17.1 144.9 18.1 147.3 19.1L151.6 20.9L161.1 20.3C177.9 19.2 181.5 20.5 176.3 25.9C174.5 27.8 175.0 29.2 177.5 29.2C179.1 29.2 180.6 27.9 179.6 27.3C179.3 27.1 179.9 26.0 181.1 24.6C182.2 23.2 183.2 21.7 183.3 21.1C183.8 18.8 188.5 18.1 194.6 19.5C199.1 20.6 200.7 21.5 204.4 25.0C206.2 26.7 209.1 28.8 211.4 29.9C216.4 32.4 217.1 33.1 217.1 35.3C217.1 40.0 216.1 40.4 197.6 42.2C192.4 42.7 182.0 41.8 178.8 40.6C177.1 40.0 172.6 40.5 170.8 41.5C167.1 43.5 166.2 44.2 164.9 46.3C164.0 47.5 162.5 49.0 161.3 49.7C160.1 50.6 159.2 51.5 159.0 52.5C157.9 57.8 157.6 58.7 155.6 60.8C153.4 63.2 153.2 65.2 154.9 67.2C156.2 68.7 154.8 69.2 149.6 69.2C143.5 69.2 142.8 68.7 145.9 65.8C148.4 63.4 151.5 59.7 151.5 58.9C151.5 58.7 151.0 58.0 150.4 57.5C149.4 56.6 149.2 56.6 144.8 57.4C129.3 60.4 123.0 62.7 118.0 67.6L116.3 69.2L109.8 69.2C100.9 69.2 100.8 69.2 107.0 63.0C111.5 58.5 112.0 57.8 112.7 54.9C113.2 53.3 114.0 51.1 114.6 50.2L115.6 48.5L114.4 47.7C113.8 47.2 112.9 46.9 112.5 46.9C112.0 46.9 110.1 45.9 108.3 44.8C106.4 43.7 104.1 42.3 103.0 41.7C102.0 41.1 100.3 39.6 99.3 38.3C96.3 34.7 94.4 33.5 93.3 34.5C92.5 35.3 92.5 35.6 93.4 38.4C94.9 42.9 95.7 47.3 95.4 48.6C95.0 50.0 89.8 55.4 87.7 56.4C85.9 57.3 80.8 58.4 73.4 59.6C65.3 60.9 63.5 61.6 61.2 64.3C60.1 65.6 59.4 67.0 59.5 67.4C59.7 67.8 59.5 68.3 59.2 68.7C58.4 69.4 51.9 69.4 51.1 68.6Z',\n  'M105.8 78.1C104.9 77.9 103.2 77.1 102.2 76.4C101.1 75.6 97.8 74.0 94.9 72.7C92.0 71.4 88.1 69.5 86.2 68.5C84.3 67.5 82.4 66.6 82.1 66.6C81.7 66.6 80.4 65.6 79.2 64.3L76.9 62.0L79.9 58.5C81.6 56.5 84.0 53.8 85.2 52.5C87.3 50.4 87.6 49.8 87.7 47.2C87.8 45.5 88.2 43.9 88.5 43.4C89.0 42.8 89.0 42.5 88.2 41.6C86.3 39.5 84.3 38.9 78.7 38.7L73.4 38.6L70.2 35.7C68.5 34.1 66.6 32.8 66.1 32.8C62.4 32.8 59.3 37.9 58.7 44.8C58.3 48.4 58.2 48.8 56.6 50.0C55.7 50.7 53.4 52.9 51.5 54.9C44.0 62.8 37.8 64.7 30.1 61.3C25.3 59.2 18.7 50.6 20.4 48.6C22.2 46.4 26.8 49.0 29.3 53.6C31.1 57.0 36.7 57.8 40.9 55.1C47.9 50.7 51.0 46.6 51.0 41.8C51.0 38.4 51.8 36.4 54.6 32.6C58.0 28.0 59.0 27.4 63.1 27.8C65.5 28.0 66.7 27.9 67.0 27.5C67.5 26.9 68.3 20.4 68.3 17.2C68.3 15.4 71.3 10.9 74.0 8.7C80.1 3.8 90.1 1.1 100.4 1.7C106.5 2.1 115.8 3.9 117.6 5.1C122.1 8.1 132.1 11.8 145.0 15.0C150.1 16.3 151.8 16.0 159.4 12.2C167.0 8.3 170.7 8.5 170.0 12.6C169.4 16.1 170.6 17.2 174.9 17.2C180.6 17.2 181.8 14.3 176.4 13.3C173.3 12.8 173.0 11.9 175.5 9.9L177.6 8.2L176.2 6.8L174.8 5.3L176.3 4.3C177.5 3.6 178.8 3.4 183.5 3.4C190.3 3.5 194.0 4.9 197.1 8.6C198.7 10.6 199.5 11.0 204.0 12.5C209.8 14.3 210.6 14.9 210.1 17.1C209.3 20.5 206.0 21.6 199.6 20.6C194.7 19.8 193.4 19.9 191.6 21.6C189.8 23.3 185.1 23.4 180.9 21.9C179.2 21.3 177.6 20.9 177.3 21.0C177.0 21.1 175.6 23.1 174.2 25.4C172.9 27.7 171.2 30.0 170.4 30.5C169.6 31.0 168.1 32.2 166.9 33.3C165.7 34.4 164.0 35.7 163.0 36.2C162.1 36.6 159.0 39.3 156.3 42.1C149.2 49.3 148.1 49.7 138.5 48.2C135.8 47.8 133.6 47.7 132.9 48.0C132.2 48.2 131.0 48.4 130.1 48.4C128.6 48.4 127.7 49.2 128.0 50.5C128.2 52.1 124.5 55.7 122.7 55.7C119.9 55.7 117.3 52.6 116.9 48.7C116.7 47.0 116.0 44.8 115.5 43.9C114.9 42.9 114.6 42.0 114.8 41.7C114.9 41.5 114.7 41.0 114.3 40.6C113.0 39.5 102.6 45.6 98.5 50.0C94.5 54.3 89.0 61.1 89.0 61.9C89.0 63.6 93.7 66.1 96.8 66.1C97.3 66.1 98.2 66.6 98.7 67.2C99.3 67.8 101.0 69.0 102.6 69.8C104.1 70.5 106.8 71.9 108.4 72.9C111.0 74.3 112.0 74.5 115.4 74.6C120.1 74.7 121.5 75.8 119.3 77.6C118.0 78.7 109.6 79.0 105.8 78.1Z',\n  'M132.5 90.1C128.9 88.8 112.7 81.1 111.7 80.2C111.0 79.6 111.0 79.4 111.7 78.4C112.8 76.9 112.7 76.2 110.8 73.9C109.3 72.0 109.2 71.6 109.2 68.0C109.2 64.3 109.1 64.0 107.5 62.0C105.4 59.6 102.8 58.3 100.1 58.3C98.0 58.3 95.8 57.2 92.3 54.3C90.0 52.5 89.6 51.2 90.7 50.0C91.2 49.5 91.0 49.0 89.3 47.6C84.4 43.4 83.7 43.1 77.2 42.4C67.4 41.2 66.7 41.0 64.6 38.6C62.5 36.1 61.0 35.9 57.8 37.5C55.0 38.9 50.8 44.1 50.0 47.1C48.7 52.2 36.1 61.6 29.6 62.3C23.5 62.9 19.4 60.5 15.0 53.6C13.7 51.6 13.6 51.2 14.3 50.5C15.5 49.4 17.6 50.7 19.0 53.4C20.5 56.5 21.2 57.1 23.9 58.0C27.7 59.3 30.4 58.5 36.7 54.3C42.4 50.4 44.5 47.9 45.1 44.3C45.6 41.2 46.3 40.2 50.7 36.4C55.2 32.6 57.5 31.8 60.5 33.0C62.5 33.9 62.7 33.9 63.8 32.7C64.6 32.0 65.1 31.0 65.1 29.9C65.1 27.6 67.1 21.8 68.4 20.4C70.4 18.1 76.3 14.7 80.3 13.3C89.8 10.1 105.1 11.1 121.0 16.0C122.9 16.6 126.3 16.9 132.5 17.0C137.4 17.0 143.1 17.2 145.3 17.4C150.0 17.9 152.7 16.9 158.5 12.8C165.1 8.1 169.5 6.7 172.3 8.7L173.5 9.5L171.8 10.9L170.1 12.3L172.5 15.8C175.0 19.3 175.1 19.4 174.0 23.1C173.9 23.7 171.9 26.1 169.7 28.4C167.3 30.9 165.5 33.3 165.3 34.2C164.2 39.2 161.7 43.4 159.6 44.0C159.0 44.2 157.2 44.9 155.7 45.6C154.1 46.2 151.4 47.2 149.7 47.7C146.1 48.7 143.1 50.1 142.2 51.2C141.4 52.2 142.1 52.8 145.8 53.8C147.7 54.3 149.7 55.5 151.3 56.8C152.7 57.9 155.4 59.7 157.2 60.6C159.1 61.6 161.3 63.1 162.1 64.0C163.6 65.5 163.6 65.6 162.7 66.6C161.3 68.2 159.5 67.9 156.1 65.5C154.4 64.2 151.7 62.3 150.1 61.1C146.1 58.3 137.4 54.2 133.8 53.5C131.1 53.0 129.1 51.9 129.1 50.9C129.1 50.7 129.9 49.4 130.9 48.1C135.2 42.5 132.9 40.1 126.0 43.1C125.0 43.5 122.5 43.9 120.5 43.9C116.9 44.0 116.8 44.0 114.7 42.0C112.9 40.3 112.4 40.0 111.8 40.5C111.2 41.0 110.5 41.0 108.9 40.4C107.1 39.8 106.6 39.8 105.7 40.4C104.5 41.3 104.6 41.6 107.3 46.3C108.3 48.2 109.7 51.4 110.3 53.4C110.9 55.4 111.8 58.3 112.4 59.9C112.9 61.4 113.7 64.1 114.0 65.8C114.6 68.2 115.1 69.1 116.7 70.4C117.8 71.2 118.7 72.2 118.7 72.6C118.7 73.6 120.4 74.9 122.2 75.3C124.8 75.8 125.3 76.8 123.9 78.4C122.3 80.0 122.7 80.7 126.5 83.4C130.6 86.3 134.1 87.5 139.0 87.5C143.7 87.5 144.9 88.2 143.1 89.8C141.5 91.3 135.9 91.4 132.5 90.1Z',\n  'M54.5 96.4C52.7 94.4 53.4 92.9 58.4 87.6C62.9 82.7 63.1 82.4 62.8 80.6C62.5 78.7 62.6 78.6 64.6 77.3C67.0 75.8 67.1 75.4 65.3 74.0C64.3 73.2 63.7 73.0 63.0 73.4C62.0 73.9 45.1 73.7 42.1 73.1C40.4 72.8 39.9 73.0 38.3 74.3C37.3 75.1 36.3 75.8 36.1 75.8C34.9 75.8 34.3 76.6 34.9 77.4C35.3 77.9 35.7 77.9 36.1 77.6C37.7 76.3 40.4 79.4 39.1 80.9C38.0 82.2 32.7 81.7 32.0 80.3C30.2 76.7 27.4 78.1 16.6 88.3C12.0 92.7 8.6 94.1 4.5 93.5C-0.1 92.8 0.4 90.9 5.8 89.4C8.5 88.6 13.5 85.3 13.5 84.2C13.5 83.9 15.4 81.9 17.7 79.8L21.9 75.8L20.8 74.7C19.4 73.1 20.2 72.6 24.5 72.2C29.2 71.9 31.3 70.6 36.6 65.0C39.1 62.3 42.1 59.2 43.2 58.0C44.4 56.9 45.3 55.6 45.3 55.2C45.3 53.9 46.7 52.2 49.7 50.0C52.2 48.1 52.5 47.7 52.8 45.4C53.1 43.4 53.6 42.4 55.0 41.1C56.9 39.2 57.1 38.5 56.0 37.5C55.2 36.8 53.9 37.9 51.1 41.6C50.3 42.7 48.7 43.6 45.7 44.8C43.4 45.7 39.6 47.3 37.4 48.5C27.2 53.6 20.0 53.3 13.6 47.6C9.9 44.2 9.9 43.2 13.9 43.2C15.7 43.2 16.5 43.5 18.2 45.1C21.8 48.3 25.8 48.5 30.5 45.8C31.9 44.9 34.2 43.7 35.7 43.1C43.2 39.7 44.5 38.8 46.3 36.0C49.8 30.9 61.7 26.6 66.6 28.6C68.1 29.2 68.3 29.1 71.9 26.3C75.9 23.1 77.2 22.5 86.4 20.5C92.2 19.1 93.0 19.1 111.1 19.0C132.0 18.9 130.2 19.2 139.8 14.9C142.2 13.9 145.9 12.8 148.6 12.3C151.2 11.9 157.8 10.0 163.2 8.1C176.7 3.5 184.8 2.1 186.6 4.1C187.4 5.0 187.4 5.1 186.7 5.7C185.5 6.7 185.7 7.6 187.4 10.2C189.2 12.8 189.3 13.7 188.3 17.4C187.7 19.6 187.2 20.4 184.9 22.1C183.4 23.3 181.2 25.7 180.0 27.6C178.8 29.5 176.4 33.3 174.5 36.1C171.5 40.8 171.2 41.3 172.0 42.1C173.0 43.1 176.9 43.6 183.3 43.7C188.8 43.7 191.4 44.3 192.8 46.0C193.7 47.0 193.7 47.1 192.4 48.3C191.2 49.6 191.0 49.6 188.4 49.0C185.5 48.4 175.3 48.9 171.3 49.9C170.3 50.2 166.9 50.5 163.8 50.7L158.2 51.1L156.4 49.1C155.4 48.0 154.4 46.5 154.3 45.7C153.5 42.2 151.2 42.1 148.6 45.6C147.8 46.7 146.8 47.4 146.1 47.4C145.4 47.4 144.7 47.7 144.3 48.0C143.4 49.0 135.4 49.0 131.3 48.1C129.4 47.7 125.2 46.8 122.1 46.1C118.9 45.4 115.2 44.5 113.8 44.0C109.7 42.6 103.5 42.7 101.9 44.1C101.3 44.7 99.7 45.6 98.4 46.1C93.1 48.2 92.1 49.7 90.9 58.3C90.4 61.6 89.5 65.4 89.0 66.7C88.4 68.1 88.0 70.0 88.0 71.0C88.0 73.1 86.4 74.7 83.7 75.2C80.3 75.8 64.3 91.6 64.7 94.0C64.7 94.7 64.4 95.7 63.8 96.3C62.5 97.8 55.8 97.9 54.5 96.4Z',\n  'M0.5 70.0C-0.3 69.0 3.1 66.3 6.3 65.4C8.0 64.9 9.8 64.1 10.5 63.6C11.2 63.1 14.0 61.3 16.8 59.6C22.7 56.1 23.4 55.5 22.3 54.4C21.6 53.7 21.0 53.9 16.9 55.9C8.3 60.0 5.0 60.6 2.5 58.4C0.3 56.4 1.0 55.4 5.2 55.0C8.4 54.8 9.8 54.1 19.3 48.6L23.7 46.1L33.1 46.1L42.4 46.1L48.0 43.4C53.8 40.5 56.2 38.3 58.4 34.3C59.5 31.9 59.6 31.1 58.6 30.2C58.0 29.7 56.3 30.1 49.9 32.5C39.4 36.2 37.7 36.6 32.9 36.3C27.9 36.0 26.2 35.2 21.7 31.5L18.1 28.4L19.3 27.5C20.6 26.4 22.9 26.6 24.7 27.9C29.2 31.1 29.9 31.4 32.2 31.6C34.8 31.8 36.5 31.3 46.0 27.4C52.0 24.9 55.2 23.0 56.5 21.0C58.3 18.2 67.6 15.3 73.3 15.7C75.9 16.0 76.4 16.2 77.7 17.9C79.5 20.1 79.7 20.2 83.0 18.4C86.5 16.5 87.7 16.3 93.8 15.9C96.8 15.7 101.3 15.3 103.9 15.0C106.9 14.7 113.0 14.6 121.0 14.8C135.5 15.2 138.0 14.9 145.9 11.5C152.1 8.9 155.5 7.9 159.8 7.5C161.7 7.3 166.7 6.3 171.0 5.2C186.0 1.4 198.6 1.2 203.4 4.6C205.6 6.2 206.9 6.0 209.2 3.9C211.7 1.7 213.5 1.6 217.6 3.4C220.7 4.7 224.4 7.5 224.4 8.5C224.4 9.6 227.1 11.8 230.6 13.5C236.3 16.3 237.2 18.0 234.5 20.7C233.2 22.0 233.0 22.0 229.4 21.6C224.9 21.1 221.1 21.1 218.8 21.6C217.7 21.8 216.8 21.8 216.3 21.4C215.9 21.0 214.2 20.3 212.6 19.8C210.9 19.2 208.5 18.4 207.2 18.0C205.0 17.2 204.8 17.2 203.1 18.1C202.0 18.7 199.9 19.3 198.2 19.5C194.6 20.0 194.5 20.1 193.5 25.0C190.5 39.0 191.6 40.4 206.2 41.7C217.7 42.7 220.2 43.7 225.9 50.1C230.4 55.1 230.7 55.8 229.1 56.9C226.2 58.9 219.2 56.2 219.2 53.1C219.2 49.0 211.7 47.7 197.0 49.2C191.9 49.7 187.7 50.4 187.0 50.8C184.0 52.8 180.5 50.7 179.1 46.3C176.8 38.5 168.2 33.7 168.2 40.2C168.2 43.1 161.8 45.0 159.0 43.0C158.1 42.3 157.8 42.4 156.4 43.8C154.5 45.6 154.2 45.6 141.3 45.1C128.8 44.6 123.8 44.3 122.2 43.8C121.3 43.5 119.1 43.1 117.4 43.0C115.7 42.8 113.4 42.4 112.4 42.1C111.3 41.9 107.3 41.5 103.4 41.4C93.9 41.0 88.2 42.3 80.8 46.5C64.1 55.9 63.3 56.3 57.7 56.8C55.2 57.0 53.0 57.3 52.7 57.4C52.5 57.6 48.8 58.1 44.5 58.6C40.2 59.0 35.4 59.8 33.8 60.2C32.1 60.6 29.5 60.9 27.8 60.9C24.8 60.9 21.1 62.2 19.3 63.7C18.8 64.1 17.6 64.7 16.5 65.1C15.4 65.4 13.0 66.7 11.1 68.0C8.1 70.1 7.4 70.3 4.4 70.4C2.4 70.5 0.8 70.3 0.5 70.0Z',\n  'M227.2 82.5C221.7 81.0 215.9 77.9 210.9 73.6C198.7 63.2 192.0 59.0 186.0 58.0C183.2 57.6 181.5 56.3 179.3 52.8C177.6 50.2 175.2 48.1 169.3 43.9C166.6 42.0 164.8 42.0 161.1 43.7C159.7 44.4 158.1 45.1 157.5 45.4C156.9 45.6 154.6 45.7 152.3 45.7C150.0 45.6 147.1 45.7 145.8 46.1C143.5 46.7 137.5 46.6 135.9 45.9C135.4 45.8 134.7 45.6 134.3 45.5C132.8 45.2 129.3 44.3 126.5 43.5C124.9 43.0 122.2 42.4 120.4 42.1C118.6 41.9 115.4 41.0 113.4 40.3C111.3 39.5 108.7 38.6 107.5 38.2C106.4 37.8 104.6 37.1 103.7 36.6C102.4 36.1 100.1 35.8 96.1 35.7C90.7 35.7 90.1 35.8 87.3 37.1C83.5 39.0 78.8 43.7 76.5 47.9C73.1 54.3 66.3 56.2 56.5 53.7C53.9 53.1 50.3 52.2 48.4 51.7C46.5 51.2 41.9 50.7 37.9 50.6C29.9 50.4 28.5 50.8 27.5 53.6C26.8 55.8 21.2 60.3 18.8 60.6C17.8 60.8 15.4 61.3 13.5 61.7C9.2 62.7 8.2 62.7 7.1 61.5C6.4 60.7 6.3 60.5 7.0 59.6C7.4 59.0 7.8 58.1 7.8 57.5C7.9 56.0 10.5 52.5 12.3 51.5C20.6 47.3 23.8 44.9 25.5 41.6C26.0 40.6 27.4 38.8 28.5 37.6C31.3 34.6 33.4 34.6 40.7 37.5C47.0 40.1 51.1 40.5 53.5 38.7C54.8 37.7 55.0 37.2 55.4 33.1C55.9 27.0 55.5 26.4 51.5 28.3C44.3 31.6 34.6 32.6 28.6 30.5C22.4 28.3 14.3 17.7 16.7 14.8C18.5 12.7 22.7 14.4 24.8 18.2C28.2 24.1 32.2 26.1 37.7 24.7C43.6 23.2 45.7 21.9 47.9 18.8C53.1 11.1 61.8 6.9 68.7 8.7L72.2 9.6L77.4 8.1C82.5 6.6 82.6 6.6 92.7 6.9C104.8 7.3 109.4 7.9 126.0 11.4C132.9 12.9 139.1 12.6 146.3 10.4C147.3 10.1 150.8 9.9 154.1 10.0C158.7 10.0 161.1 9.8 164.3 9.0C173.5 6.5 187.0 5.5 191.1 6.8C192.1 7.2 193.8 8.3 194.8 9.3L196.7 11.1L198.9 9.6C204.6 5.6 204.2 5.7 208.5 7.3C212.0 8.6 214.7 10.9 216.1 13.6C216.9 15.1 217.9 16.0 220.7 17.5C226.9 20.7 228.3 23.3 225.4 26.1C223.5 27.8 223.0 27.9 212.2 27.1C208.0 26.8 205.2 26.3 204.7 25.9C203.2 24.7 198.3 22.4 197.2 22.4C196.6 22.4 195.1 22.8 194.0 23.4C192.8 23.9 190.6 24.5 189.1 24.7C185.0 25.1 184.6 25.6 185.0 29.7C185.2 31.6 185.8 34.2 186.3 35.5C186.9 36.7 187.6 38.9 188.0 40.3C189.5 46.3 194.9 49.2 205.4 49.7C212.1 49.9 215.7 51.0 222.6 54.7C225.1 56.0 228.5 57.5 230.1 58.0C235.2 59.5 237.7 61.6 236.4 63.3C234.7 65.2 229.0 63.8 220.0 59.2C215.5 57.0 215.0 56.8 209.5 56.5C203.2 56.1 201.8 56.6 203.0 58.7C203.8 60.3 209.2 64.7 213.2 67.1C215.1 68.3 217.5 70.1 218.3 71.1C220.8 74.1 226.4 76.5 230.7 76.5C233.9 76.5 234.4 76.7 236.0 78.1C237.7 79.6 237.7 79.6 236.6 80.6C235.5 81.6 231.6 83.3 230.5 83.3C230.1 83.2 228.7 82.9 227.2 82.5Z',\n  'M144.8 91.0C144.5 90.5 144.5 89.3 144.8 87.2C145.5 82.9 144.6 74.8 143.2 73.0C142.6 72.3 142.1 71.3 142.1 70.8C142.1 70.3 141.5 69.4 140.8 68.7C137.7 65.8 137.1 62.1 139.2 58.3C141.7 53.4 142.1 46.7 139.9 44.9C138.8 44.0 131.5 43.5 130.2 44.2C129.4 44.7 128.9 44.7 128.4 44.3C128.0 44.0 127.5 43.7 127.2 43.8C127.0 43.9 126.4 43.8 126.0 43.6C124.7 43.1 119.8 42.2 118.3 42.2C117.6 42.2 116.0 41.4 114.8 40.3C113.5 39.3 112.2 38.5 111.8 38.5C111.4 38.5 110.7 38.2 110.1 37.9C109.5 37.5 108.1 36.9 107.0 36.5C105.8 36.1 103.9 35.0 102.7 34.0C97.1 29.5 92.6 28.2 90.3 30.4C89.1 31.6 89.0 32.0 89.0 38.0L89.0 44.3L86.5 47.0C83.3 50.3 80.3 51.5 73.4 52.1C63.4 53.0 54.2 55.3 52.1 57.4C50.1 59.6 50.6 64.0 53.3 67.2C54.4 68.4 54.4 68.9 54.0 71.6C53.8 73.3 53.6 75.4 53.5 76.3C53.1 80.3 48.9 81.0 45.7 77.7C43.0 75.0 41.6 68.8 43.0 65.9C43.9 64.0 43.9 63.9 42.5 59.5C40.9 54.8 40.4 49.4 41.2 47.7C41.6 47.1 41.5 45.9 41.1 44.2C40.6 42.2 40.6 41.6 41.1 40.9C42.2 39.6 43.1 39.9 45.6 42.5L47.9 44.9L51.9 44.6C56.8 44.1 61.3 41.5 62.1 38.7C62.9 36.1 59.0 30.1 55.4 28.3C54.6 27.8 53.2 26.9 52.4 26.1L51.0 24.8L48.0 27.9C44.0 32.0 40.8 33.2 32.2 33.7C21.4 34.3 15.4 31.5 10.5 23.6C7.9 19.5 8.4 17.2 11.9 17.2C13.6 17.2 14.3 17.7 17.7 21.3C23.1 27.0 26.3 27.8 33.2 25.2C37.6 23.5 39.4 21.9 40.4 18.3C41.4 14.9 46.7 9.2 50.7 7.3C53.1 6.2 53.4 6.1 56.7 6.8L60.2 7.4L65.9 4.6C72.5 1.2 75.3 0.5 81.9 0.5C92.0 0.5 110.6 4.8 119.0 9.0C123.6 11.3 132.7 13.5 137.5 13.5C139.3 13.5 142.5 13.9 144.6 14.4C148.8 15.4 153.3 15.0 162.2 13.0C171.0 11.0 176.9 11.2 179.4 13.6C180.9 15.0 181.0 16.2 179.6 17.4C178.2 18.7 178.3 21.0 179.8 22.7L181.0 24.2L178.4 27.3C176.9 29.0 174.4 31.7 172.7 33.3L169.7 36.3L169.7 40.1C169.7 43.0 170.0 44.3 170.8 45.6C172.5 48.3 171.7 48.9 167.5 48.1C162.9 47.1 161.7 47.7 157.7 52.4C155.9 54.5 153.8 56.4 153.2 56.6C151.3 57.0 149.8 59.6 150.1 61.6C151.1 66.4 151.1 67.6 150.0 71.1C147.7 79.0 148.0 87.3 150.7 89.5C151.3 90.0 151.4 90.4 150.9 90.9C150.2 91.8 145.6 91.9 144.8 91.0Z',\n  'M95.8 70.4C92.2 68.7 89.4 66.3 87.5 63.4C86.7 62.1 84.0 59.4 81.5 57.3C77.4 53.9 77.0 53.4 77.2 51.9C77.3 50.5 77.7 50.0 79.7 49.0C89.4 43.8 93.6 40.3 94.1 37.1C94.4 34.6 93.6 33.3 91.0 32.0C89.0 30.9 81.4 29.2 78.8 29.2C76.2 29.2 75.5 28.6 73.0 25.0C71.1 22.3 70.9 22.1 69.0 22.3C66.0 22.5 64.3 23.6 59.0 28.9C53.4 34.4 52.3 34.9 41.4 36.1C30.8 37.4 24.8 35.2 19.0 28.0C15.1 23.2 14.7 21.3 17.3 19.8C19.3 18.7 21.8 20.0 24.7 23.8C28.9 29.2 32.3 30.1 42.1 28.4C47.0 27.5 47.9 27.0 52.9 22.6C59.5 16.9 66.7 14.2 69.9 16.2C73.1 18.3 74.4 17.5 77.6 11.6C81.4 4.7 83.6 3.1 92.0 1.1C103.3 -1.5 117.0 0.6 130.1 7.0C133.2 8.5 137.9 10.3 140.8 11.0C158.5 15.6 158.1 15.6 165.8 13.6C173.3 11.6 172.9 11.6 176.7 13.6C183.0 16.8 183.5 18.4 179.1 21.6C177.2 23.0 176.4 24.0 176.2 25.2C175.4 29.2 173.3 31.9 169.5 33.9C165.3 36.0 159.9 39.0 155.5 41.6C152.5 43.3 149.9 45.9 149.9 47.1C149.9 48.0 146.9 50.7 144.0 52.4C142.3 53.4 140.7 55.0 139.4 56.9C138.2 58.7 136.5 60.3 135.4 60.9C134.4 61.4 133.1 62.3 132.5 62.9C130.7 65.0 127.1 66.8 126.2 66.1C125.1 65.2 125.3 64.6 127.8 61.2C129.1 59.5 130.4 57.2 130.7 56.0C131.3 53.8 132.4 52.0 135.8 47.9C137.1 46.2 137.9 44.7 137.8 44.2C137.6 43.6 138.5 42.4 140.1 40.8C141.5 39.4 142.6 37.9 142.6 37.4C142.6 35.3 136.6 30.7 133.6 30.7C133.0 30.7 131.9 30.3 131.2 29.9C130.5 29.5 128.5 29.2 126.8 29.2C125.0 29.2 122.9 28.9 122.0 28.7C120.0 28.1 118.7 29.4 118.7 31.9C118.7 32.7 117.9 34.8 116.9 36.6C114.4 41.3 112.3 42.4 105.7 42.3C98.9 42.2 97.3 42.8 94.3 46.3C93.0 47.9 90.9 50.1 89.7 51.2C88.5 52.4 87.5 53.7 87.5 54.1C87.5 55.0 95.1 63.0 98.0 65.2C99.7 66.5 100.0 67.0 100.0 68.7C100.0 71.7 99.1 72.0 95.8 70.4Z',\n];\n",
    "parametros": []
  },
  "mini-cao.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { NomePelagem, ajustarCor, ehCorEscura, montarPelagem } from './cores';\nimport { criarLoop } from './animacao';\nimport { ACOES, ALTURA, AcaoMini, Acessorio, FPS, LARGURA, Mat, Orelhas, quadros } from './pixel-cao';\n\nexport { ACOES };\nexport type { AcaoMini, Acessorio, Orelhas };\n\n/**\n * 👾 MINI CÃOZINHO em pixel art (36 × 26 pixels), como um sprite de videogame.\n *\n * Ele sabe fazer várias ações (`acao`): andar, trotar, galopar, pular, sentar,\n * deitar, rolar, fingir de morto, dar a pata, latir, rosnar, farejar, cavar...\n * Os quadros são gerados por `pixel-cao.ts` e pintados aqui com as cores da pelagem.\n *\n * Cada cor vira um único `<path>` (um retângulo por sequência de pixels),\n * então mesmo dezenas de cães na tela continuam leves.\n */\n@Component({\n  selector: 'app-mini-cao',\n  template: `\n    <svg\n      [attr.viewBox]=\"'0 0 ' + L + ' ' + A\"\n      [attr.width]=\"tamanho()\"\n      [attr.height]=\"tamanho() * A / L\"\n      [class.espelhado]=\"espelhar()\"\n      shape-rendering=\"crispEdges\"\n      role=\"img\"\n      [attr.aria-label]=\"'Cãozinho: ' + acao()\"\n    >\n      @for (c of camadas(); track c.cor) {\n        <path [attr.d]=\"c.d\" [attr.fill]=\"c.cor\" />\n      }\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { display: block; overflow: visible; image-rendering: pixelated; }\n    .espelhado { transform: scaleX(-1); }\n  `,\n})\nexport class MiniCao {\n  /** O que o cãozinho está fazendo (veja a lista `ACOES`). */\n  readonly acao = input<AcaoMini>('andar');\n  /** Pelagem: `caramelo`, `mascarado`, `preto`, `branco`, `malhado`, `capa-preta`, `chocolate` ou `cinza`. */\n  readonly pelagem = input<NomePelagem>('caramelo');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Cor personalizada do peito / manchas / capa. */\n  readonly corDetalhe = input('');\n  /** Cor personalizada dos olhos. */\n  readonly corOlhos = input('');\n  /** Formato das orelhas: `dobradas` (vira-lata), `em-pe` ou `caidas`. */\n  readonly orelhas = input<Orelhas>('dobradas');\n  /** Acessório: `nenhum`, `coleira`, `lenco` ou `arreio-guia` (cão-guia). */\n  readonly acessorio = input<Acessorio>('nenhum');\n  /** Cor da coleira / lenço. */\n  readonly corColeira = input('#e63946');\n  /** Largura do sprite em pixels da tela (cada pixel do cão fica com tamanho/36). */\n  readonly tamanho = input(72);\n  /** Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela. */\n  readonly velocidade = input(1);\n  /** Se `true`, olha para a esquerda. */\n  readonly espelhar = input(false);\n  /** Mostra sempre este quadro (número), em vez de animar. -1 = anima. */\n  readonly quadro = input(-1);\n\n  protected readonly L = LARGURA;\n  protected readonly A = ALTURA;\n\n  private readonly tempo = signal(Math.random() * 10);\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));\n\n  /** Lista de quadros já rasterizados (cache por ação + padrão + orelhas + acessório). */\n  private readonly lista = computed(() => quadros(this.acao(), this.p().padrao, this.orelhas(), this.acessorio()));\n\n  /** Índice do quadro atual. */\n  protected readonly indice = computed(() => {\n    const n = this.lista().length;\n    const fixo = this.quadro();\n    if (fixo >= 0) return Math.min(fixo, n - 1);\n    const i = Math.floor(this.tempo() * FPS[this.acao()]) % n;\n    return i < 0 ? i + n : i; // velocidade negativa = animação ao contrário\n  });\n\n  /** Paleta: material → cor. */\n  private readonly paleta = computed(() => {\n    const p = this.p();\n    // patas do lado de lá: mais claras num cão escuro, mais escuras num cão claro\n    const longe = (c: string) => ajustarCor(c, ehCorEscura(c) ? 1.6 : 0.8);\n    return {\n      [Mat.Pelo]: p.cor,\n      [Mat.Mancha]: p.detalhe,\n      [Mat.Claro]: p.detalhe,\n      [Mat.Longe]: longe(p.cor),\n      [Mat.LongeMancha]: longe(p.detalhe),\n      [Mat.LongeClaro]: longe(p.detalhe),\n      [Mat.Olho]: p.olhos,\n      [Mat.Nariz]: p.nariz,\n      [Mat.Lingua]: '#ec7a8c',\n      [Mat.Boca]: '#5a1c22',\n      [Mat.Contorno]: p.contorno,\n      [Mat.Coleira]: this.corColeira(),\n      [Mat.Arreio]: '#1d4ed8',\n      [Mat.Dente]: '#ffffff',\n      [Mat.Bola]: '#c6e03a',\n      [Mat.Terra]: '#8a5a2b',\n      [Mat.Agua]: '#5ab4e8',\n    } as Record<number, string>;\n  });\n\n  /** Um `<path>` por cor, juntando pixels vizinhos da mesma linha. */\n  protected readonly camadas = computed(() => {\n    const g = this.lista()[this.indice()];\n    if (!g) return [];\n    const pal = this.paleta();\n    const caminhos = new Map<string, string>();\n    for (let y = 0; y < ALTURA; y++) {\n      let x = 0;\n      while (x < LARGURA) {\n        const m = g[y * LARGURA + x];\n        if (!m) { x++; continue; }\n        let fim = x + 1;\n        while (fim < LARGURA && g[y * LARGURA + fim] === m) fim++;\n        const cor = pal[m];\n        caminhos.set(cor, (caminhos.get(cor) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);\n        x = fim;\n      }\n    }\n    return [...caminhos].map(([cor, d]) => ({ cor, d }));\n  });\n\n  constructor() {\n    criarLoop((dt) => {\n      if (this.quadro() < 0 && this.velocidade()) this.tempo.update((t) => t + dt * this.velocidade());\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'andar'",
        "descricao": "O que o cãozinho está fazendo (veja a lista `ACOES`)."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'caramelo'",
        "descricao": "Pelagem: `caramelo`, `mascarado`, `preto`, `branco`, `malhado`, `capa-preta`, `chocolate` ou `cinza`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "corDetalhe",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do peito / manchas / capa."
      },
      {
        "nome": "corOlhos",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada dos olhos."
      },
      {
        "nome": "orelhas",
        "tipo": "Orelhas",
        "padrao": "'dobradas'",
        "descricao": "Formato das orelhas: `dobradas` (vira-lata), `em-pe` ou `caidas`."
      },
      {
        "nome": "acessorio",
        "tipo": "Acessorio",
        "padrao": "'nenhum'",
        "descricao": "Acessório: `nenhum`, `coleira`, `lenco` ou `arreio-guia` (cão-guia)."
      },
      {
        "nome": "corColeira",
        "tipo": "string",
        "padrao": "'#e63946'",
        "descricao": "Cor da coleira / lenço."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "72",
        "descricao": "Largura do sprite em pixels da tela (cada pixel do cão fica com tamanho/36)."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela."
      },
      {
        "nome": "espelhar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, olha para a esquerda."
      },
      {
        "nome": "quadro",
        "tipo": "number",
        "padrao": "-1",
        "descricao": "Mostra sempre este quadro (número), em vez de animar. -1 = anima."
      }
    ]
  },
  "pegada.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, input } from '@angular/core';\n\n/** 🐾 Uma pegada de cachorro em pixel art (almofada + 4 dedos, com marquinha de unha). */\n@Component({\n  selector: 'app-pegada',\n  template: `\n    <svg viewBox=\"0 0 9 10\" [attr.width]=\"tamanho()\" [attr.height]=\"tamanho() * 10 / 9\" shape-rendering=\"crispEdges\" aria-hidden=\"true\">\n      <path [attr.fill]=\"cor()\" d=\"M1 3h2v2h-2zM6 3h2v2h-2zM2 0h2v2h-2zM5 0h2v2h-2zM3 5h3v1h1v3h-1v1h-3v-1h-1v-3h1z\" />\n    </svg>\n  `,\n  styles: `:host { display: inline-block; line-height: 0; } svg { display: block; }`,\n})\nexport class Pegada {\n  /** Largura em pixels. */\n  readonly tamanho = input(18);\n  /** Cor da pegada. */\n  readonly cor = input('#7c4a1e');\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "18",
        "descricao": "Largura em pixels."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#7c4a1e'",
        "descricao": "Cor da pegada."
      }
    ]
  },
  "pixel-cao.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 👾 MINI CÃEZINHOS EM PIXEL ART — o \"motor\" dos sprites.\n *\n * Cada pose é descrita com formas simples (elipses para tronco, peito e\n * cabeça, \"cápsulas\" para pescoço, pernas e rabo) e depois RASTERIZADA numa\n * grade pequena de 36 × 26 pixels, como um sprite de videogame. Um contorno\n * de 1 pixel é adicionado no final.\n *\n * Os movimentos seguem cães reais fotografados por Muybridge (1887,\n * \"Animal Locomotion\", domínio público):\n * - andar (prancha 704, o mastim Dread): as 4 patas em sequência lateral\n *   (traseira esquerda, dianteira esquerda, traseira direita, dianteira direita);\n * - trote (prancha 705): pares diagonais juntos, com um instante no ar;\n * - galope (prancha 709, a galga Maggie): galope rotatório com DOIS voos,\n *   um esticado e outro encolhido.\n *\n * Este arquivo não depende do Angular: ele só devolve grades de números\n * (um \"material\" por pixel). Quem pinta é o componente `MiniCao`.\n */\n\nexport const LARGURA = 36;\nexport const ALTURA = 26;\nconst CHAO = 25;\nconst PE = CHAO - 0.6;\n\n/** Material de cada pixel. 0 = vazio. */\nexport enum Mat {\n  Vazio = 0,\n  Pelo = 1,\n  Mancha = 2, // manchas, máscara, capa preta\n  Claro = 3, // peito, patinhas e focinho claros\n  Longe = 4, // pernas do lado de lá (um pouco mais escuras)\n  LongeMancha = 5,\n  LongeClaro = 6,\n  Olho = 7,\n  Nariz = 8,\n  Lingua = 9,\n  Boca = 10,\n  Contorno = 11,\n  Coleira = 12,\n  Arreio = 13,\n  Dente = 14,\n  Bola = 15,\n  Terra = 16,\n  Agua = 17,\n}\n\n/** Todas as ações que um mini cãozinho sabe fazer. */\nexport const ACOES = [\n  'andar', 'trotar', 'galopar', 'pular', 'parado', 'ofegar', 'abanar-rabo', 'sentar', 'deitar',\n  'rolar', 'fingir-de-morto', 'dar-pata', 'pedir', 'latir', 'rosnar', 'uivar', 'farejar', 'cavar',\n  'cocar', 'brincar', 'dormir', 'sacudir', 'espreguicar', 'carregar-bola', 'inclinar-cabeca', 'lamber',\n] as const;\nexport type AcaoMini = (typeof ACOES)[number];\n\n/** Quadros por segundo sugeridos para cada ação. */\nexport const FPS: Record<AcaoMini, number> = {\n  andar: 8, trotar: 11, galopar: 14, pular: 10, parado: 3, ofegar: 8, 'abanar-rabo': 12, sentar: 3,\n  deitar: 2, rolar: 5, 'fingir-de-morto': 3, 'dar-pata': 4, pedir: 5, latir: 8, rosnar: 10, uivar: 3,\n  farejar: 6, cavar: 12, cocar: 14, brincar: 7, dormir: 2, sacudir: 14, espreguicar: 2,\n  'carregar-bola': 11, 'inclinar-cabeca': 2, lamber: 6,\n};\n\n/** Número de quadros de cada ação (o ciclo é dividido igualmente). */\nexport const QUADROS: Record<AcaoMini, number> = {\n  andar: 8, trotar: 6, galopar: 6, pular: 8, parado: 10, ofegar: 4, 'abanar-rabo': 4, sentar: 8,\n  deitar: 8, rolar: 8, 'fingir-de-morto': 8, 'dar-pata': 4, pedir: 4, latir: 4, rosnar: 4, uivar: 8,\n  farejar: 8, cavar: 4, cocar: 4, brincar: 6, dormir: 6, sacudir: 6, espreguicar: 4,\n  'carregar-bola': 6, 'inclinar-cabeca': 6, lamber: 6,\n};\n\n/** Formato das orelhas. */\nexport type Orelhas = 'dobradas' | 'em-pe' | 'caidas';\n/** Desenho do pelo. */\nexport type Padrao = 'liso' | 'peito-branco' | 'mascara' | 'malhado' | 'capa-preta';\n/** Acessório desenhado no próprio sprite. */\nexport type Acessorio = 'nenhum' | 'coleira' | 'lenco' | 'arreio-guia';\n\ntype P = { x: number; y: number };\nconst p = (x: number, y: number): P => ({ x, y });\n\n// ───────────────────────── formas ─────────────────────────\n\n/** Parte do corpo (decide manchas, peito branco, capa preta...). */\ntype Parte =\n  | 'corpo' | 'anca' | 'peito' | 'barriga' | 'pescoco' | 'cabeca' | 'focinho' | 'orelha'\n  | 'rabo' | 'perna' | 'pata' | 'detalhe';\n\ntype Forma = (\n  | { t: 'elipse'; c: P; rx: number; ry: number; ang: number }\n  | { t: 'linha'; pts: P[]; r: number | number[] }\n  | { t: 'tri'; a: P; b: P; c: P }\n) & { mat: Mat; parte: Parte; longe?: boolean };\n\nfunction distSeg(q: P, a: P, b: P): { d: number; t: number } {\n  const dx = b.x - a.x, dy = b.y - a.y;\n  const l2 = dx * dx + dy * dy || 1e-6;\n  const t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l2));\n  return { d: Math.hypot(q.x - (a.x + t * dx), q.y - (a.y + t * dy)), t };\n}\n\n/** Coordenadas locais normalizadas de um ponto numa elipse (u, v entre -1 e 1). */\nfunction local(f: { c: P; rx: number; ry: number; ang: number }, q: P): { u: number; v: number } {\n  const r = (f.ang * Math.PI) / 180;\n  const dx = q.x - f.c.x, dy = q.y - f.c.y;\n  return { u: (dx * Math.cos(r) + dy * Math.sin(r)) / f.rx, v: (-dx * Math.sin(r) + dy * Math.cos(r)) / f.ry };\n}\n\nfunction dentro(f: Forma, q: P): boolean {\n  if (f.t === 'elipse') {\n    const { u, v } = local(f, q);\n    return u * u + v * v <= 1;\n  }\n  if (f.t === 'linha') {\n    const rs = Array.isArray(f.r) ? f.r : [f.r, f.r];\n    for (let i = 0; i < f.pts.length - 1; i++) {\n      const { d, t } = distSeg(q, f.pts[i], f.pts[i + 1]);\n      const r0 = rs[Math.min(i, rs.length - 1)], r1 = rs[Math.min(i + 1, rs.length - 1)];\n      if (d <= r0 + (r1 - r0) * t) return true;\n    }\n    return false;\n  }\n  const s = (a: P, b: P) => (q.x - b.x) * (a.y - b.y) - (a.x - b.x) * (q.y - b.y);\n  const d1 = s(f.a, f.b), d2 = s(f.b, f.c), d3 = s(f.c, f.a);\n  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));\n}\n\n// ───────────────────────── esqueleto da pose ─────────────────────────\n\n/** Uma perna: lista de pontos (raiz → pata). */\ntype Perna = P[];\n\ntype Olhos = 'aberto' | 'fechado' | 'morto';\n\ninterface Pose {\n  /** Tronco (elipse). */\n  corpo: { c: P; rx: number; ry: number; ang: number };\n  /** Anca (garupa) e peito, que dão o formato de cachorro. */\n  anca: P;\n  peito: P;\n  /** Pescoço: do peito até a base da cabeça. */\n  pescoco?: [P, P];\n  cabeca: { c: P; ang: number };\n  rabo: P[];\n  /** tl/tp = traseira longe/perto; fl/fp = dianteira longe/perto. */\n  pernas: { tl?: Perna; tp?: Perna; fl?: Perna; fp?: Perna };\n  olhos?: Olhos;\n  /** 0 fechada, 1 entreaberta, 2 aberta, 3 rosnando (dentes à mostra). */\n  boca?: 0 | 1 | 2 | 3;\n  lingua?: number; // comprimento da língua para fora (0 = sem)\n  /** Pelos do lombo arrepiados (cão bravo). */\n  arrepiado?: boolean;\n  /** Bolinha na boca. */\n  bola?: boolean;\n  /** Partículas extras (terra, gotas...). */\n  particulas?: { c: P; mat: Mat }[];\n  /** Gira e sobe a pose inteira. */\n  giro?: number;\n  sobe?: number;\n  /** Barriga para cima (inverte as orelhas). */\n  deCostas?: boolean;\n}\n\n/** Cinemática inversa de 2 ossos (devolve a articulação do meio). */\nfunction joelho(raiz: P, alvo: P, a: number, b: number, dobra: 1 | -1): P {\n  const dx = alvo.x - raiz.x, dy = alvo.y - raiz.y;\n  const d = Math.min(Math.hypot(dx, dy), a + b - 0.01);\n  const ang = Math.atan2(dy, dx);\n  const abre = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));\n  const t = ang + dobra * abre;\n  return p(raiz.x + a * Math.cos(t), raiz.y + a * Math.sin(t));\n}\n\n/** Perna traseira: quadril → joelho (para a frente) → jarrete (para trás) → pata. */\nfunction traseira(quadril: P, pata: P, inclina = 0.28): Perna {\n  const jarrete = p(pata.x - 3 * Math.sin(inclina), pata.y - 3 * Math.cos(inclina));\n  return [quadril, joelho(quadril, jarrete, 4.6, 4.2, -1), jarrete, pata];\n}\n\n/** Perna dianteira: ombro → cotovelo (para trás) → punho → pata. */\nfunction dianteira(ombro: P, pata: P, dobraPunho = 0): Perna {\n  const punho = p(pata.x - 0.3 - dobraPunho, pata.y - 1.6 + Math.abs(dobraPunho) * 0.4);\n  return [ombro, joelho(ombro, punho, 4.4, 4.6, 1), punho, pata];\n}\n\nconst suave = (t: number) => t * t * (3 - 2 * t);\nconst frac = (t: number) => t - Math.floor(t);\nconst onda = (t: number, n = 1) => Math.sin(2 * Math.PI * n * t);\n\n/** Onde está uma pata na fase `u` do passo (apoio no chão, depois arco no ar). */\nfunction pisada(u: number, x0: number, apoio: number, passada: number, altura: number): P {\n  if (u < apoio) return p(x0 + passada * (0.5 - u / apoio), PE);\n  const w = (u - apoio) / (1 - apoio);\n  return p(x0 + passada * (-0.5 + suave(w)), PE - altura * Math.sin(Math.PI * w));\n}\n\n/** Rabo como curva: base, direção inicial (graus), curvatura por segmento. */\nfunction rabo(base: P, ang: number, curva: number, seg = 4, comp = 2.3): P[] {\n  const pts = [base];\n  let a = (ang * Math.PI) / 180;\n  for (let i = 0; i < seg; i++) {\n    const u = pts[pts.length - 1];\n    pts.push(p(u.x + comp * Math.cos(a), u.y + comp * Math.sin(a)));\n    a += (curva * Math.PI) / 180;\n  }\n  return pts;\n}\n\n// Proporções do cão em pé (olhando para a direita)\nconst QUADRIL = p(10.6, 13.6);\nconst OMBRO = p(22.6, 14.2);\n\n/** Rabo de vira-lata: sobe e faz uma curva para a frente (\"foice\"). `abano` de -1 a 1. */\nconst raboFoice = (base: P, abano = 0, alto = 1) => rabo(base, 232 + 16 * abano - 24 * (1 - alto), (30 + 8 * abano) * alto, 4, 2.2);\n\nfunction emPe(extra: Partial<Pose> = {}): Pose {\n  return {\n    corpo: { c: p(16.4, 12.8), rx: 8, ry: 3.3, ang: 0 },\n    anca: p(10.8, 12.6),\n    peito: p(22, 14),\n    pescoco: [p(22.6, 12.4), p(26.4, 8)],\n    cabeca: { c: p(27.6, 6.6), ang: 0 },\n    rabo: raboFoice(p(7.4, 10.6)),\n    pernas: {\n      tl: traseira(p(11.2, 13.6), p(12.2, PE)),\n      tp: traseira(QUADRIL, p(9.8, PE)),\n      fl: dianteira(p(23.2, 14.2), p(23.9, PE)),\n      fp: dianteira(OMBRO, p(22.2, PE)),\n    },\n    ...extra,\n  };\n}\n\n/** Andar (sequência lateral) e trote (pares diagonais), com a cabeça balançando. */\nfunction marcha(t: number, trote: boolean, extra: Partial<Pose> = {}, nariz = 0): Pose {\n  const apoio = trote ? 0.44 : 0.66;\n  const passada = trote ? 9 : 7;\n  const altura = trote ? 2.2 : 1.4;\n  // ordem: tp, tl, fp, fl\n  const fases = trote ? [0, 0.5, 0.5, 0] : [0, 0.5, 0.25, 0.75];\n  const f = (i: number) => frac(t - fases[i]);\n  const tp = pisada(f(0), 10.6, apoio, passada, altura);\n  const tl = pisada(f(1), 11.8, apoio, passada, altura);\n  const fp = pisada(f(2), 22.9, apoio, passada, altura);\n  const fl = pisada(f(3), 24, apoio, passada, altura);\n  // o corpo sobe quando as patas de apoio passam embaixo dele\n  const sobe = (trote ? 0.5 : 0.35) * Math.cos(4 * Math.PI * t);\n  const cab = nariz ? 0 : (trote ? 0.2 : 0.5) * Math.cos(4 * Math.PI * t + 1); // cabeça balança no passo\n  const q = p(QUADRIL.x, QUADRIL.y - sobe);\n  const o = p(OMBRO.x, OMBRO.y - sobe * 0.7);\n  const cabeca = nariz\n    ? { c: p(29.2, 14.6 + nariz + 0.4 * onda(t, 2)), ang: 52 }\n    : { c: p(27.8 + (trote ? 0.6 : 0), 6.8 - sobe * 0.5 + cab + (trote ? 0.6 : 0)), ang: trote ? 6 : 0 };\n  return {\n    ...emPe(),\n    corpo: { c: p(16.4, 12.8 - sobe * 0.8), rx: 8, ry: 3.3, ang: 0 },\n    anca: p(10.8, 12.6 - sobe),\n    peito: p(22, 14 - sobe * 0.7),\n    pescoco: nariz ? [p(22.6, 12.6), p(27.4, 13.2 + nariz)] : [p(22.6, 12.4 - sobe * 0.6), p(cabeca.c.x - 1.2, cabeca.c.y + 1.4)],\n    cabeca,\n    rabo: raboFoice(p(7.4, 10.6 - sobe), 0.6 * onda(t, trote ? 2 : 1), trote ? 0.7 : 1),\n    pernas: {\n      tl: traseira(p(q.x + 0.6, q.y), tl, tl.y < PE - 0.1 ? 0.75 : 0.28),\n      tp: traseira(q, tp, tp.y < PE - 0.1 ? 0.75 : 0.28),\n      fl: dianteira(p(o.x + 0.6, o.y), fl, fl.y < PE - 0.1 ? 1.4 : 0),\n      fp: dianteira(o, fp, fp.y < PE - 0.1 ? 1.4 : 0),\n    },\n    ...extra,\n  };\n}\n\n/**\n * Galope rotatório em 6 quadros-chave, copiados das fotos da galga Maggie\n * (Muybridge, prancha 709): encolhido com a traseira pousando → traseiras\n * empurram → voo ESTICADO → dianteira pousa → dianteiras empurram → voo ENCOLHIDO.\n * Os números são a posição de cada pata em relação ao quadril/ombro (x) e\n * ao chão (y; 0 = apoiada).\n */\nconst GALOPE: { sobe: number; estica: number; tl: P; tp: P; fl: P; fp: P }[] = [\n  { sobe: 0.2, estica: -0.6, tp: p(4.2, 0), tl: p(2.6, -1.8), fp: p(-4.8, -0.8), fl: p(-3.2, -2.6) },\n  { sobe: 0.5, estica: 0.2, tp: p(-1.6, 0), tl: p(0.2, 0), fp: p(4.6, -3.6), fl: p(6.2, -4.6) },\n  { sobe: 1.5, estica: 1, tp: p(-7.8, -3), tl: p(-6.4, -2.2), fp: p(7.6, -3.4), fl: p(6.2, -2.4) },\n  { sobe: 0.7, estica: 0.6, tp: p(-6.2, -4.2), tl: p(-4.8, -4.8), fp: p(4.4, 0), fl: p(6, -1.8) },\n  { sobe: 0.1, estica: -0.2, tp: p(-1.8, -4.4), tl: p(-0.4, -5), fp: p(-1.6, 0), fl: p(0.6, 0) },\n  { sobe: 1.3, estica: -0.8, tp: p(3, -4.2), tl: p(4.2, -4.8), fp: p(-3.4, -4.4), fl: p(-2, -5) },\n];\n\nfunction galope(t: number, extra: Partial<Pose> = {}): Pose {\n  const k = Math.floor(frac(t) * GALOPE.length);\n  const g = GALOPE[k];\n  const q = p(QUADRIL.x - 0.9 * g.estica + 0.3, QUADRIL.y - 0.6 - g.sobe);\n  const o = p(OMBRO.x + 0.9 * g.estica - 0.3, OMBRO.y - 0.6 - g.sobe);\n  const chao = (b: P, d: P) => p(b.x + d.x, PE + d.y);\n  const meio = (q.x + o.x) / 2;\n  const cab = { c: p(o.x + 6.6 + g.estica * 0.4, 9 - g.sobe), ang: 14 };\n  return {\n    corpo: { c: p(meio, 12.6 - g.sobe), rx: 7.4 + 0.9 * g.estica, ry: 3.1 - 0.3 * g.estica, ang: g.estica < 0 ? 3 : 0 },\n    anca: p(q.x + 0.2, q.y - 1 + (g.estica < 0 ? -0.6 : 0)),\n    peito: p(o.x - 0.6, o.y - 0.2),\n    pescoco: [p(o.x, o.y - 1.6), p(cab.c.x - 1.6, cab.c.y + 1.2)],\n    cabeca: cab,\n    rabo: rabo(p(q.x - 3.2, q.y - 2), 188 + 18 * g.estica, -10 - 6 * g.estica, 4, 2.4),\n    boca: 1,\n    lingua: 1.2,\n    pernas: {\n      tl: traseira(p(q.x + 0.6, q.y), chao(q, g.tl), g.tl.y === 0 ? 0.5 : 1.2),\n      tp: traseira(q, chao(q, g.tp), g.tp.y === 0 ? 0.5 : 1.2),\n      fl: dianteira(p(o.x + 0.6, o.y), chao(o, g.fl), g.fl.y === 0 ? 0 : g.fl.x < 0 ? -1.4 : 1.2),\n      fp: dianteira(o, chao(o, g.fp), g.fp.y === 0 ? 0 : g.fp.x < 0 ? -1.4 : 1.2),\n    },\n    ...extra,\n  };\n}\n\n/** Quanto o cão está no ar em cada quadro do pulo (0–1). O componente faz a subida. */\nexport const ALTURA_PULO = [0, 0, 0.3, 0.9, 1, 0.6, 0.05, 0];\n\n/** Pulo em 8 quadros (como o mastim Dread saltando, prancha 712). */\nfunction pulo(t: number): Pose {\n  const k = Math.floor(frac(t) * 8);\n  const agachado = (fundo: number): Pose =>\n    emPe({\n      corpo: { c: p(16.4, 14 + fundo), rx: 7.8, ry: 3.3, ang: -5 },\n      anca: p(10.8, 14.4 + fundo),\n      peito: p(22, 15 + fundo * 0.6),\n      pescoco: [p(22.6, 13.4 + fundo * 0.6), p(26.4, 9.2 + fundo * 0.5)],\n      cabeca: { c: p(27.6, 7.8 + fundo * 0.5), ang: 0 },\n      rabo: raboFoice(p(7.4, 12 + fundo), 0, 0.6),\n      pernas: {\n        tl: traseira(p(11.2, 15.4 + fundo), p(13.2, PE), 1.1),\n        tp: traseira(p(10.6, 15.4 + fundo), p(12.2, PE), 1.1),\n        fl: dianteira(p(23.2, 15.2 + fundo), p(24.4, PE)),\n        fp: dianteira(p(22.6, 15.2 + fundo), p(23.4, PE)),\n      },\n    });\n  switch (k) {\n    case 0: return agachado(0.6);\n    case 1: return agachado(1.8);\n    case 2: // impulso: traseiras esticadas, corpo apontando para cima\n      return {\n        corpo: { c: p(16.6, 12), rx: 8.4, ry: 3.1, ang: -26 },\n        anca: p(10.6, 15.2), peito: p(22, 10),\n        pescoco: [p(22.4, 9), p(25.2, 4.4)], cabeca: { c: p(26.4, 3), ang: -16 },\n        rabo: rabo(p(7.6, 15.4), 170, -8),\n        pernas: {\n          tl: traseira(p(11, 16), p(7.2, PE), 0.1), tp: traseira(p(10.4, 16), p(6.4, PE - 0.2), 0.1),\n          fl: dianteira(p(22.8, 10.6), p(27.2, 10.2), 1.6), fp: dianteira(p(22.2, 10.8), p(26.4, 11.4), 1.6),\n        },\n        sobe: -2,\n      };\n    case 3: case 4: // voo: estica e depois encolhe as patas\n      return {\n        corpo: { c: p(16.6, 11.4), rx: k === 3 ? 8.6 : 7.8, ry: 3.2, ang: k === 3 ? -8 : 2 },\n        anca: p(10.6, 11.6), peito: p(22.4, 12),\n        pescoco: [p(22.8, 10.6), p(26.6, 6.8)], cabeca: { c: p(27.8, 5.6), ang: 4 },\n        rabo: rabo(p(7.2, 10.6), 190, k === 3 ? -4 : 10),\n        pernas: k === 3\n          ? {\n            tl: traseira(p(11, 13), p(5.6, 16.6), 1.5), tp: traseira(p(10.4, 13.2), p(4.6, 17.4), 1.5),\n            fl: dianteira(p(23, 12.8), p(29, 14), 1.6), fp: dianteira(p(22.4, 13), p(28.2, 15), 1.6),\n          }\n          : {\n            tl: traseira(p(11, 13.2), p(14.2, 18.4), 1.5), tp: traseira(p(10.4, 13.4), p(13.2, 19), 1.5),\n            fl: dianteira(p(23, 13), p(25, 19.4), -1.2), fp: dianteira(p(22.4, 13.2), p(24, 19.8), -1.2),\n          },\n        sobe: -2,\n      };\n    case 5: // descendo: dianteiras procuram o chão\n      return {\n        corpo: { c: p(16.4, 12.2), rx: 8.4, ry: 3.2, ang: 16 },\n        anca: p(10.6, 10.6), peito: p(22.4, 15),\n        pescoco: [p(22.6, 13.6), p(27, 11)], cabeca: { c: p(28.4, 10.4), ang: 14 },\n        rabo: rabo(p(7.4, 9), 206, 12),\n        pernas: {\n          tl: traseira(p(11, 10.6), p(8.6, 14.6), 1.4), tp: traseira(p(10.4, 10.8), p(7.6, 15.2), 1.4),\n          fl: dianteira(p(23.2, 16), p(26, 24), 0.4), fp: dianteira(p(22.6, 16.2), p(25.2, 24.2), 0.4),\n        },\n        sobe: -1,\n      };\n    case 6: // pouso\n      return {\n        corpo: { c: p(16.2, 14), rx: 8, ry: 3.3, ang: 8 },\n        anca: p(10.6, 13.4), peito: p(22.4, 15.6),\n        pescoco: [p(22.8, 14), p(26.8, 10.6)], cabeca: { c: p(28, 9.6), ang: 8 },\n        rabo: raboFoice(p(7.4, 12), 0, 0.5),\n        pernas: {\n          tl: traseira(p(11, 14.4), p(13.4, 21.2), 1.2), tp: traseira(p(10.4, 14.6), p(12.4, 21.8), 1.2),\n          fl: dianteira(p(23.4, 16.4), p(24.6, PE)), fp: dianteira(p(22.8, 16.6), p(23.6, PE)),\n        },\n      };\n    default:\n      return agachado(1.2);\n  }\n}\n\n// ── sentado, deitado e de costas ──\n\nfunction sentado(extra: Partial<Pose> & { pataErguida?: P } = {}): Pose {\n  const pata = extra.pataErguida;\n  const ombro = p(20.4, 12);\n  return {\n    corpo: { c: p(16.4, 15.2), rx: 3.8, ry: 6.4, ang: 26 },\n    anca: p(13.4, 19.4),\n    peito: p(20, 12.6),\n    pescoco: [p(20.4, 10.6), p(22.4, 7)],\n    cabeca: { c: p(23.4, 5.2), ang: 0 },\n    rabo: [p(10.4, 22.6), p(7.6, 23.8), p(4.8, 24), p(2.6, 23)],\n    pernas: {\n      tl: [p(14.6, 19), p(18, 19.6), p(16.6, 23.4), p(18.4, PE)],\n      tp: [p(13.8, 19.4), p(17.4, 20.2), p(15.8, 23.6), p(17.6, PE)],\n      fl: dianteira(p(21, 12), p(21.6, PE)),\n      fp: pata ? [ombro, joelho(ombro, pata, 4, 3.6, 1), pata] : dianteira(ombro, p(20.8, PE)),\n    },\n    ...extra,\n  };\n}\n\nfunction deitado(extra: Partial<Pose> = {}): Pose {\n  return {\n    corpo: { c: p(15.6, 20.6), rx: 8.4, ry: 3.4, ang: 0 },\n    anca: p(10.4, 20.8),\n    peito: p(21.6, 20.6),\n    pescoco: [p(22, 19), p(24.6, 14.6)],\n    cabeca: { c: p(25.8, 13.2), ang: 0 },\n    rabo: [p(7.6, 21.4), p(5.2, 23.2), p(2.8, 23.8), p(0.8, 23.6)],\n    pernas: {\n      tp: [p(11, 20.6), p(15, 22), p(11.6, 23.8), p(14, PE)],\n      fl: [p(22.2, 21.6), p(26, 23.6), p(30.4, 23.9)],\n      fp: [p(21.6, 22), p(25.2, 24), p(29.6, PE)],\n    },\n    ...extra,\n  };\n}\n\n/** Deitado de lado (dormindo de lado, fingindo de morto...). */\nfunction deLado(extra: Partial<Pose> = {}, patas = 0): Pose {\n  return {\n    corpo: { c: p(16, 21.4), rx: 8.6, ry: 3, ang: 0 },\n    anca: p(10.4, 21),\n    peito: p(21.4, 21.4),\n    pescoco: [p(22, 21.4), p(25.4, 21.6)],\n    cabeca: { c: p(27.4, 21.6), ang: 78 },\n    rabo: [p(7.4, 21.6), p(4.8, 22.6), p(2.4, 23)],\n    pernas: {\n      tp: [p(11, 22), p(14.4 + patas, 23.2), p(16.6 + patas, 24.2)],\n      tl: [p(11.4, 22.2), p(14.8 - patas, 23.6), p(17.4 - patas, 24.4)],\n      fp: [p(21.6, 22.4), p(24.4 + patas, 23.6), p(27 + patas, 24)],\n      fl: [p(21.2, 22.8), p(24.2 - patas, 24), p(26.6 - patas, PE)],\n    },\n    olhos: 'fechado',\n    ...extra,\n  };\n}\n\n/** De barriga para cima, patas para o ar (`mexe` balança as patinhas). */\nfunction deCostas(mexe: number, extra: Partial<Pose> = {}): Pose {\n  return {\n    corpo: { c: p(16.2, 21), rx: 8.4, ry: 3.2, ang: 0 },\n    anca: p(10.8, 21.2),\n    peito: p(21.6, 21),\n    pescoco: [p(22.2, 21.6), p(25.6, 22.4)],\n    cabeca: { c: p(27.8, 21.6), ang: 0 },\n    rabo: [p(7.6, 21.4), p(5, 22.8), p(2.6, 23.6)],\n    pernas: {\n      tl: [p(11.6, 19), p(10.2 + mexe, 15), p(12.4 + mexe, 12.4), p(13.4 + mexe, 11.4)],\n      tp: [p(11, 19.2), p(8.8 - mexe, 15.4), p(10.8 - mexe, 12.8), p(11.8 - mexe, 11.8)],\n      fl: [p(21.4, 18.8), p(23 - mexe, 15), p(22.6 - mexe, 12.4), p(21.4 - mexe, 11.6)],\n      fp: [p(20.8, 19), p(22 + mexe, 15.2), p(21.4 + mexe, 12.8), p(20.2 + mexe, 12)],\n    },\n    deCostas: true,\n    ...extra,\n  };\n}\n\n/** Monta a pose de uma ação num instante `t` (0–1 = um ciclo completo). */\nexport function pose(acao: AcaoMini, t: number): Pose {\n  t = frac(t);\n  const k = (n: number) => Math.floor(t * n);\n  switch (acao) {\n    case 'andar': return marcha(t, false);\n    case 'trotar': return marcha(t, true);\n    case 'galopar': return galope(t);\n    case 'carregar-bola': return { ...marcha(t, true), bola: true, boca: 1 };\n    case 'farejar': return marcha(t / 1, false, {}, 0.4);\n    case 'pular': return pulo(t);\n    case 'parado': return emPe({ olhos: t > 0.85 ? 'fechado' : 'aberto', rabo: raboFoice(p(7.4, 10.6), 0.3 * onda(t)) });\n    case 'ofegar': {\n      const r = k(4) % 2;\n      return emPe({ boca: 2, lingua: 2.2 + r * 0.5, corpo: { c: p(16.4, 12.8 - r * 0.25), rx: 8, ry: 3.3 + r * 0.25, ang: 0 }, rabo: raboFoice(p(7.4, 10.6), r ? 0.5 : -0.5) });\n    }\n    case 'abanar-rabo': {\n      const a = [1, 0, -1, 0][k(4)];\n      return emPe({ rabo: rabo(p(7.4, 10.6), 232 - 30 * a, 14 - 12 * a, 4, 2.3), anca: p(10.8 - 0.3 * a, 12.6), boca: 2, lingua: 1.4 });\n    }\n    case 'sentar': return sentado({ olhos: t > 0.85 ? 'fechado' : 'aberto', boca: 0 });\n    case 'deitar': return deitado({ olhos: t > 0.85 ? 'fechado' : 'aberto' });\n    case 'dormir': {\n      // deitado com a cabeça apoiada nas patas, respirando devagar\n      const r = 0.3 * onda(t);\n      return deitado({\n        corpo: { c: p(15.6, 20.6 - r), rx: 8.4, ry: 3.4 + r, ang: 0 },\n        pescoco: [p(22, 19.6), p(25, 20.2)], cabeca: { c: p(26.6, 20.6), ang: 6 }, olhos: 'fechado',\n      });\n    }\n    case 'rolar': {\n      // deitado → de lado → barriga para cima → do outro lado → deitado\n      const f = k(8);\n      if (f < 2) return deitado();\n      if (f === 2) return deLado({ olhos: 'aberto' }, 1);\n      if (f === 3 || f === 4) return deCostas(f === 3 ? 1 : -1, { boca: 2, lingua: 1.2, olhos: 'aberto' });\n      if (f === 5) return { ...deLado({ olhos: 'aberto' }, -1), giro: 0, pernas: {} };\n      return deitado({ olhos: 'aberto' });\n    }\n    case 'fingir-de-morto': {\n      const f = k(8);\n      if (f === 0) return emPe();\n      if (f === 1) return { ...emPe(), giro: 40, sobe: -2 };\n      if (f === 2) return deLado({ olhos: 'morto', boca: 2, lingua: 1.8 });\n      // morto, de patas para o ar; no fim espia com um olho\n      return deCostas(0, { olhos: f === 6 ? 'aberto' : 'morto', boca: 2, lingua: 2 });\n    }\n    case 'dar-pata': {\n      const y = [14.2, 13.4, 14.2, 15][k(4)];\n      return sentado({ pataErguida: p(26, y), boca: 2, lingua: 1.2 });\n    }\n    case 'pedir': {\n      // sentado nas patas de trás, com as dianteiras dobradas na frente do peito\n      const s = 0.6 * [0, 1, 0, -1][k(4)];\n      return {\n        corpo: { c: p(15.6, 15.4 - s), rx: 3.4, ry: 6.6, ang: 8 },\n        anca: p(13.4, 19.6), peito: p(17.4, 11.4 - s),\n        pescoco: [p(17.6, 9.4 - s), p(18.6, 5 - s)], cabeca: { c: p(19.6, 3.6 - s), ang: -6 },\n        rabo: [p(10.4, 22.6), p(7.6, 23.8), p(4.8, 24), p(2.6, 23)],\n        pernas: {\n          tl: [p(14.6, 19), p(18, 19.6), p(16.6, 23.4), p(18.4, PE)],\n          tp: [p(13.8, 19.4), p(17.4, 20.2), p(15.8, 23.6), p(17.6, PE)],\n          fl: [p(18, 11.6 - s), p(21, 12.6 - s), p(21.6, 14.6 - s)],\n          fp: [p(17.4, 12 - s), p(20.4, 13.2 - s), p(20.8, 15.2 - s)],\n        },\n        boca: 2, lingua: 1.4,\n      };\n    }\n    case 'latir': {\n      const f = k(4);\n      const aberta = f === 1 || f === 2;\n      return emPe({\n        corpo: { c: p(16.4, 12.8 + (aberta ? -0.3 : 0)), rx: 8, ry: 3.3, ang: -2 },\n        pescoco: [p(22.6, 12.4), p(26.8, 8.4)],\n        cabeca: { c: p(28.2, 7.2 - (f === 1 ? 0.6 : 0)), ang: aberta ? -12 : 0 },\n        boca: aberta ? 2 : 0,\n        rabo: raboFoice(p(7.4, 10.6), 0, 1.1),\n        pernas: {\n          tl: traseira(p(11.2, 13.6), p(12.6, PE)), tp: traseira(QUADRIL, p(10.2, PE)),\n          fl: dianteira(p(23.2, 14.2), p(25.4, PE)), fp: dianteira(OMBRO, p(24.4, PE)),\n        },\n      });\n    }\n    case 'rosnar': {\n      const tremor = k(4) % 2 ? 0.25 : -0.25;\n      return {\n        corpo: { c: p(16.6, 13.6), rx: 8, ry: 3.4, ang: 6 },\n        anca: p(10.8, 12.4), peito: p(22.4, 15.2),\n        pescoco: [p(22.8, 14), p(27, 12.6)], cabeca: { c: p(28.4 + tremor, 12.4), ang: 10 },\n        rabo: rabo(p(7.4, 10.6), 250, 4, 4, 2.4),\n        pernas: {\n          tl: traseira(p(11.2, 13.6), p(12.2, PE), 0.5), tp: traseira(QUADRIL, p(9.4, PE), 0.5),\n          fl: dianteira(p(23.2, 15.6), p(26, PE)), fp: dianteira(p(22.6, 15.8), p(24.8, PE)),\n        },\n        boca: 3, arrepiado: true,\n      };\n    }\n    case 'uivar': {\n      const aberta = t > 0.25;\n      return sentado({\n        pescoco: [p(20.4, 10.4), p(22, 5)],\n        cabeca: { c: p(22.4, 3.4), ang: -44 }, olhos: 'fechado', boca: aberta ? 2 : 0,\n      });\n    }\n    case 'cavar': {\n      const f = k(4);\n      const terra = f % 2 === 0\n        ? [{ c: p(4, 17), mat: Mat.Terra }, { c: p(6.5, 14.5), mat: Mat.Terra }, { c: p(2.4, 20.6), mat: Mat.Terra }]\n        : [{ c: p(3, 15.6), mat: Mat.Terra }, { c: p(5.4, 19.2), mat: Mat.Terra }, { c: p(1.6, 12.6), mat: Mat.Terra }];\n      return {\n        corpo: { c: p(17, 15.4), rx: 8, ry: 3.2, ang: 18 },\n        anca: p(10.6, 12.2), peito: p(22.6, 18.2),\n        pescoco: [p(23, 17), p(27, 18.4)], cabeca: { c: p(28.8, 19.4), ang: 34 },\n        rabo: raboFoice(p(7.2, 10.2), f % 2 ? 0.8 : -0.8),\n        pernas: {\n          tl: traseira(p(11.2, 13), p(12.4, PE), 0.4), tp: traseira(p(10.6, 13.2), p(10, PE), 0.4),\n          fl: dianteira(p(23.4, 18.6), f < 2 ? p(26.4, PE) : p(24.6, 21.6), 1),\n          fp: dianteira(p(22.8, 18.8), f < 2 ? p(23.8, 22) : p(26, PE), 1),\n        },\n        particulas: terra,\n      };\n    }\n    case 'cocar': {\n      const y = k(4) % 2 ? 7.2 : 8.6;\n      return sentado({\n        cabeca: { c: p(23, 5.2), ang: 18 }, olhos: 'fechado', boca: 1, lingua: 0.8,\n        pernas: {\n          tp: [p(13.8, 18.8), p(18.6, 16.2), p(19.4, 11.6), p(21.4, y)],\n          fl: dianteira(p(21, 12), p(21.6, PE)),\n          fp: dianteira(p(20.4, 12), p(20.8, PE)),\n        },\n      });\n    }\n    case 'brincar': {\n      // \"reverência\" de brincadeira: frente no chão, bumbum para cima, rabo abanando\n      const f = k(6);\n      const pula = f === 2 || f === 3 ? 1 : 0;\n      return {\n        corpo: { c: p(16.6, 15.4 - pula), rx: 8.2, ry: 3.2, ang: 22 },\n        anca: p(10.6, 11.6 - pula), peito: p(22.6, 18.6 - pula),\n        pescoco: [p(23, 17.6 - pula), p(26.6, 15.8 - pula)], cabeca: { c: p(28, 15 - pula), ang: 0 },\n        rabo: rabo(p(7.6, 9.6 - pula), 240 + 26 * (f % 2 ? 1 : -1), 10, 4, 2.3),\n        pernas: {\n          tl: traseira(p(11.2, 12.6 - pula), p(12, PE), 0.3), tp: traseira(p(10.6, 12.8 - pula), p(9.6, PE), 0.3),\n          fl: [p(23.2, 20 - pula), p(27.4, 23.6), p(31.2, PE)], fp: [p(22.6, 20.2 - pula), p(26.6, 24), p(30.2, PE)],\n        },\n        boca: 2, lingua: 1.4,\n      };\n    }\n    case 'sacudir': {\n      const f = k(6);\n      const lado = f % 2 ? 1 : -1;\n      const gotas = [\n        { c: p(4 + lado, 8 + f), mat: Mat.Agua }, { c: p(31 - lado, 3 + (f % 3)), mat: Mat.Agua },\n        { c: p(16 + 2 * lado, 6 - (f % 2)), mat: Mat.Agua }, { c: p(9 - lado, 4 + (f % 3)), mat: Mat.Agua },\n      ];\n      return emPe({\n        corpo: { c: p(16.4 + 0.4 * lado, 12.8), rx: 8, ry: 3.5, ang: 3 * lado },\n        anca: p(10.8 - 0.4 * lado, 12.4), pescoco: [p(22.6, 12.4), p(26.4 + 0.6 * lado, 8)],\n        cabeca: { c: p(27.6 + 0.6 * lado, 6.8), ang: 14 * lado }, olhos: 'fechado',\n        rabo: raboFoice(p(7.4, 10.6), lado), particulas: gotas,\n      });\n    }\n    case 'espreguicar': {\n      const f = k(4);\n      if (f < 2) return pose('brincar', 0);\n      // depois estica as patas de trás\n      return emPe({\n        corpo: { c: p(17, 12.8), rx: 8, ry: 3.2, ang: -4 },\n        anca: p(11.4, 13.6), olhos: 'fechado', boca: f === 3 ? 2 : 0,\n        pescoco: [p(22.8, 12), p(27.4, 7.4)], cabeca: { c: p(28.8, 6), ang: -14 },\n        pernas: {\n          tl: traseira(p(12, 14), p(6.6, PE), -0.6), tp: traseira(p(11.4, 14.2), p(5.4, PE), -0.6),\n          fl: dianteira(p(23.2, 14.2), p(23.9, PE)), fp: dianteira(OMBRO, p(22.2, PE)),\n        },\n      });\n    }\n    case 'inclinar-cabeca': {\n      const ang = [0, -18, -18, 0, 16, 16][k(6)];\n      return sentado({ cabeca: { c: p(23.4, 4.4), ang }, boca: 0 });\n    }\n    case 'lamber': {\n      const f = k(6);\n      return sentado({ boca: f % 2 ? 2 : 1, lingua: f % 2 ? 1.6 : 0.6, olhos: f > 3 ? 'fechado' : 'aberto' });\n    }\n  }\n}\n\n// ───────────────────────── rasterização ─────────────────────────\n\n/** Cabeça: crânio, focinho, orelhas, olho, nariz, boca e língua (relativos ao centro, girados). */\nfunction formasCabeca(ps: Pose, orelhas: Orelhas, acessorio: Acessorio): { atras: Forma[]; frente: Forma[] } {\n  const { c, ang } = ps.cabeca;\n  const r = (ang * Math.PI) / 180;\n  const inv = ps.deCostas ? -1 : 1; // de barriga para cima, a cabeça fica de ponta-cabeça\n  const g = (x: number, y0: number) => {\n    const y = y0 * inv;\n    return p(c.x + x * Math.cos(r) - y * Math.sin(r), c.y + x * Math.sin(r) + y * Math.cos(r));\n  };\n  const olhos = ps.olhos ?? 'aberto';\n  const boca = ps.boca ?? 0;\n  const atras: Forma[] = [];\n  const f: Forma[] = [];\n  // orelha do lado de lá aparece só um pouquinho atrás da cabeça\n  if (orelhas !== 'caidas') atras.push({ t: 'tri', a: g(0.2, -1.6), b: g(1.4, -4.6), c: g(2.4, -1.4), mat: Mat.Pelo, parte: 'orelha', longe: true });\n  f.push({ t: 'elipse', c: g(0, 0), rx: 3.2, ry: 2.8, ang, mat: Mat.Pelo, parte: 'cabeca' });\n  // focinho comprido, com a mandíbula embaixo\n  const queixo = boca >= 2 ? 1.2 : boca === 1 ? 0.5 : 0;\n  f.push({ t: 'elipse', c: g(3.3, 0.9), rx: 2.5, ry: 1.45, ang, mat: Mat.Pelo, parte: 'focinho' });\n  f.push({ t: 'elipse', c: g(2.8 + queixo * 0.2, 1.9 + queixo), rx: 2.1, ry: 0.8, ang: ang + inv * queixo * 12, mat: Mat.Pelo, parte: 'focinho' });\n  if (boca >= 2) f.push({ t: 'elipse', c: g(3.4, 1.6 + queixo / 2), rx: 1.6, ry: 0.4 + queixo / 2.4, ang, mat: Mat.Boca, parte: 'detalhe' });\n  if (boca === 3) {\n    f.push({ t: 'linha', pts: [g(2.6, 1.6), g(5.2, 1.4)], r: 0.45, mat: Mat.Dente, parte: 'detalhe' });\n    f.push({ t: 'linha', pts: [g(2, -0.2), g(3.4, -0.6)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' }); // focinho franzido\n  }\n  if (ps.lingua) {\n    const L = ps.lingua;\n    f.push({ t: 'linha', pts: [g(2.8, 1.9), g(3.2 + L * 0.2, 2.2 + L)], r: [0.6, 0.55], mat: Mat.Lingua, parte: 'detalhe' });\n  }\n  if (ps.bola) f.push({ t: 'elipse', c: g(5.2, 1.6), rx: 1.6, ry: 1.6, ang: 0, mat: Mat.Bola, parte: 'detalhe' });\n  // nariz na ponta do focinho\n  f.push({ t: 'elipse', c: g(5.6, 0.1), rx: 0.75, ry: 0.7, ang: 0, mat: Mat.Nariz, parte: 'detalhe' });\n  // olho\n  if (olhos === 'aberto') f.push({ t: 'elipse', c: g(1.4, -0.7), rx: 0.6, ry: 0.75, ang: 0, mat: Mat.Olho, parte: 'detalhe' });\n  else if (olhos === 'fechado') f.push({ t: 'linha', pts: [g(0.6, -0.4), g(1.8, -0.4)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' });\n  else {\n    // olhinho em \"X\" de desenho animado\n    f.push({ t: 'linha', pts: [g(0.6, -1.2), g(1.8, 0.1)], r: 0.28, mat: Mat.Contorno, parte: 'detalhe' });\n    f.push({ t: 'linha', pts: [g(0.6, 0.1), g(1.8, -1.2)], r: 0.28, mat: Mat.Contorno, parte: 'detalhe' });\n  }\n  // orelha do lado de cá\n  if (orelhas === 'em-pe') f.push({ t: 'tri', a: g(-2, -1.2), b: g(-1.2, -5.2), c: g(0.4, -1.8), mat: Mat.Pelo, parte: 'orelha' });\n  else if (orelhas === 'dobradas') {\n    f.push({ t: 'tri', a: g(-2.2, -1.2), b: g(-1.4, -4.2), c: g(0.4, -1.8), mat: Mat.Pelo, parte: 'orelha' });\n    f.push({ t: 'tri', a: g(-1.6, -4.3), b: g(0.2, -3.6), c: g(-0.6, -2.8), mat: Mat.Pelo, parte: 'orelha' }); // pontinha dobrada para a frente\n  } else {\n    f.push({ t: 'elipse', c: g(-1.4, 0.9), rx: 1.15, ry: 2.5, ang: ang + 14 * inv, mat: Mat.Pelo, parte: 'orelha' });\n  }\n  if (acessorio === 'lenco') {\n    f.push({ t: 'tri', a: g(-2.4, 2), b: g(0.8, 2.6), c: g(-1.6, 5.4), mat: Mat.Coleira, parte: 'detalhe' });\n  }\n  return { atras, frente: f };\n}\n\nfunction formasPose(ps: Pose, orelhas: Orelhas, acessorio: Acessorio): Forma[] {\n  const f: Forma[] = [];\n  const perna = (pts: Perna | undefined, longe: boolean, traseiraGrossa: boolean) => {\n    if (!pts) return;\n    f.push({ t: 'linha', pts, r: traseiraGrossa ? [1.7, 1.05, 0.8, 0.75] : [1.2, 0.9, 0.8, 0.8], mat: Mat.Pelo, parte: 'perna', longe });\n    const fim = pts[pts.length - 1];\n    f.push({ t: 'elipse', c: p(fim.x + 0.5, fim.y), rx: 1.15, ry: 0.7, ang: 0, mat: Mat.Pelo, parte: 'pata', longe });\n  };\n  const cab = formasCabeca(ps, orelhas, acessorio);\n  perna(ps.pernas.tl, true, true);\n  perna(ps.pernas.fl, true, false);\n  f.push(...cab.atras);\n  f.push({ t: 'linha', pts: ps.rabo, r: [1.15, 0.95, 0.8, 0.7, 0.6], mat: Mat.Pelo, parte: 'rabo' });\n  const cp = ps.corpo;\n  if (ps.arrepiado) {\n    // pelos do lombo em pé: dentinhos de serra nas costas\n    for (let i = -2; i <= 2; i++) {\n      const x = cp.c.x + i * 2.2, y = cp.c.y - cp.ry - 0.1 + Math.abs(i) * 0.2;\n      f.push({ t: 'tri', a: p(x - 1, y + 1), b: p(x + 0.3, y - 1.4), c: p(x + 1, y + 1), mat: Mat.Pelo, parte: 'corpo' });\n    }\n  }\n  f.push({ t: 'elipse', c: ps.anca, rx: 3.3, ry: 3.3, ang: 0, mat: Mat.Pelo, parte: 'anca' });\n  f.push({ t: 'elipse', ...cp, mat: Mat.Pelo, parte: 'corpo' });\n  f.push({ t: 'elipse', c: ps.peito, rx: 2.8, ry: 3.4, ang: cp.ang, mat: Mat.Pelo, parte: 'peito' });\n  // barriga (clara no \"peito branco\")\n  const rb = (cp.ang * Math.PI) / 180;\n  f.push({\n    t: 'elipse', c: p(cp.c.x + 2 * Math.cos(rb) - cp.ry * 0.6 * Math.sin(rb), cp.c.y + 2 * Math.sin(rb) + cp.ry * 0.6 * Math.cos(rb)),\n    rx: cp.rx * 0.5, ry: cp.ry * 0.42, ang: cp.ang, mat: Mat.Pelo, parte: 'barriga',\n  });\n  if (ps.pescoco) f.push({ t: 'linha', pts: ps.pescoco, r: [2.4, 1.9], mat: Mat.Pelo, parte: 'pescoco' });\n  perna(ps.pernas.tp, false, true);\n  perna(ps.pernas.fp, false, false);\n  // acessórios no pescoço / no corpo\n  if (ps.pescoco && (acessorio === 'coleira' || acessorio === 'lenco' || acessorio === 'arreio-guia')) {\n    const [a, b] = ps.pescoco;\n    const m = p(a.x + (b.x - a.x) * 0.72, a.y + (b.y - a.y) * 0.72);\n    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;\n    const nx = -dy / l, ny = dx / l;\n    f.push({ t: 'linha', pts: [p(m.x + nx * 2.1, m.y + ny * 2.1), p(m.x - nx * 2.1, m.y - ny * 2.1)], r: 0.55, mat: acessorio === 'arreio-guia' ? Mat.Arreio : Mat.Coleira, parte: 'detalhe' });\n  }\n  if (acessorio === 'arreio-guia') {\n    // cinta atrás das patas da frente + alça rígida para a mão do dono\n    const x = cp.c.x + cp.rx * 0.4;\n    const top = p(x, cp.c.y - cp.ry - 0.2), bot = p(x - 0.4, cp.c.y + cp.ry + 0.2);\n    const giraTopo = (q: P) => p(cp.c.x + (q.x - cp.c.x) * Math.cos(rb) - (q.y - cp.c.y) * Math.sin(rb), cp.c.y + (q.x - cp.c.x) * Math.sin(rb) + (q.y - cp.c.y) * Math.cos(rb));\n    f.push({ t: 'linha', pts: [giraTopo(top), giraTopo(bot)], r: 0.6, mat: Mat.Arreio, parte: 'detalhe' });\n    const t0 = giraTopo(top);\n    f.push({ t: 'linha', pts: [t0, p(t0.x - 3, t0.y - 4.6), p(t0.x - 5.4, t0.y - 4.6)], r: 0.45, mat: Mat.Arreio, parte: 'detalhe' });\n  }\n  f.push(...cab.frente);\n  for (const q of ps.particulas ?? []) f.push({ t: 'elipse', c: q.c, rx: 0.7, ry: 0.7, ang: 0, mat: q.mat, parte: 'detalhe' });\n  return f;\n}\n\n/** Aplica giro/subida em todas as formas. */\nfunction transformar(f: Forma[], giro: number, sobe: number): Forma[] {\n  if (!giro && !sobe) return f;\n  const r = (giro * Math.PI) / 180, c = p(LARGURA / 2, CHAO);\n  const g = (q: P) => p(c.x + (q.x - c.x) * Math.cos(r) - (q.y - c.y) * Math.sin(r), c.y + (q.x - c.x) * Math.sin(r) + (q.y - c.y) * Math.cos(r) - sobe);\n  return f.map((x) =>\n    x.t === 'elipse' ? { ...x, c: g(x.c), ang: x.ang + giro }\n      : x.t === 'linha' ? { ...x, pts: x.pts.map(g) }\n        : { ...x, a: g(x.a), b: g(x.b), c: g(x.c) },\n  );\n}\n\n/** Decide se um pixel de pelo vira mancha, claro ou continua pelo, conforme o padrão. */\nfunction pintarPelo(f: Forma, q: P, padrao: Padrao, ps: Pose): Mat {\n  const parte = f.parte;\n  const lc = f.t === 'elipse' ? local(f, q) : { u: 0, v: 0 };\n  switch (padrao) {\n    case 'peito-branco':\n      if (parte === 'peito' || parte === 'barriga' || parte === 'pata') return Mat.Claro;\n      if (parte === 'focinho' && lc.v > -0.1 && !ps.deCostas) return Mat.Claro;\n      if (parte === 'pescoco' && f.t === 'linha') {\n        // frente do pescoço clara\n        const [a, b] = f.pts;\n        const lado = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);\n        if (lado > 0.6) return Mat.Claro;\n      }\n      return Mat.Pelo;\n    case 'mascara':\n      if (parte === 'focinho' || parte === 'orelha') return Mat.Mancha;\n      return Mat.Pelo;\n    case 'malhado':\n      if (parte === 'orelha') return Mat.Mancha;\n      if (parte === 'cabeca' && lc.u < 0.1 && lc.v < 0.4) return Mat.Mancha;\n      if (parte === 'corpo' && ((lc.u + 0.35) ** 2 * 4 + (lc.v + 0.35) ** 2 * 1.6 < 0.5 || (lc.u - 0.45) ** 2 * 5 + (lc.v + 0.5) ** 2 * 2 < 0.4)) return Mat.Mancha;\n      if (parte === 'anca' && lc.v < 0) return Mat.Mancha;\n      if (parte === 'rabo') return Mat.Mancha;\n      return Mat.Pelo;\n    case 'capa-preta':\n      if (parte === 'corpo' || parte === 'anca') return lc.v < 0.3 ? Mat.Mancha : Mat.Pelo;\n      if (parte === 'cabeca') return lc.v < 0.15 && lc.u < 0.75 ? Mat.Mancha : Mat.Pelo;\n      if (parte === 'orelha' || parte === 'rabo') return Mat.Mancha;\n      if (parte === 'pescoco' && f.t === 'linha') {\n        const [a, b] = f.pts;\n        const lado = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);\n        return lado < 0.8 ? Mat.Mancha : Mat.Pelo;\n      }\n      return Mat.Pelo;\n    default:\n      return Mat.Pelo;\n  }\n}\n\nconst LONGE: Partial<Record<Mat, Mat>> = { [Mat.Pelo]: Mat.Longe, [Mat.Mancha]: Mat.LongeMancha, [Mat.Claro]: Mat.LongeClaro };\n\n/**\n * Desenha um quadro: devolve um array LARGURA × ALTURA com o material de\n * cada pixel (veja `Mat`).\n */\nexport function rasterizar(ps: Pose, padrao: Padrao, orelhas: Orelhas = 'dobradas', acessorio: Acessorio = 'nenhum'): Uint8Array {\n  const formas = transformar(formasPose(ps, orelhas, acessorio), ps.giro ?? 0, ps.sobe ?? 0);\n  const g = new Uint8Array(LARGURA * ALTURA);\n  for (let y = 0; y < ALTURA; y++) {\n    for (let x = 0; x < LARGURA; x++) {\n      const q = p(x + 0.5, y + 0.5);\n      for (const f of formas) {\n        if (!dentro(f, q)) continue;\n        let m = f.mat === Mat.Pelo ? pintarPelo(f, q, padrao, ps) : f.mat;\n        if (f.longe) m = LONGE[m] ?? m;\n        g[y * LARGURA + x] = m; // formas seguintes ficam por cima\n      }\n    }\n  }\n  // Contorno de 1 pixel em volta de tudo\n  const out = g.slice();\n  for (let y = 0; y < ALTURA; y++) {\n    for (let x = 0; x < LARGURA; x++) {\n      if (g[y * LARGURA + x]) continue;\n      const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => {\n        const nx = x + dx, ny = y + dy;\n        const v = nx >= 0 && ny >= 0 && nx < LARGURA && ny < ALTURA ? g[ny * LARGURA + nx] : 0;\n        return v && v !== Mat.Contorno && v !== Mat.Terra && v !== Mat.Agua;\n      });\n      if (viz) out[y * LARGURA + x] = Mat.Contorno;\n    }\n  }\n  return out;\n}\n\nconst cache = new Map<string, Uint8Array[]>();\n\n/** Todos os quadros de uma ação (guardados em cache). */\nexport function quadros(acao: AcaoMini, padrao: Padrao, orelhas: Orelhas = 'dobradas', acessorio: Acessorio = 'nenhum'): Uint8Array[] {\n  const chave = [acao, padrao, orelhas, acessorio].join('|');\n  let q = cache.get(chave);\n  if (!q) {\n    const n = QUADROS[acao];\n    q = Array.from({ length: n }, (_, i) => rasterizar(pose(acao, i / n), padrao, orelhas, acessorio));\n    cache.set(chave, q);\n  }\n  return q;\n}\n",
    "parametros": []
  }
};
