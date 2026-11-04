export const SECOES = [
  { id: 'solucao', rotulo: 'A Solução' },
  { id: 'publico', rotulo: 'Público-Alvo' },
  { id: 'galeria', rotulo: 'Galeria' },
  { id: 'equipe', rotulo: 'Nossa Equipe' },
  { id: 'contato', rotulo: 'Contato' },
]

export const SLIDES = [
  {
    id: 'smartlens',
    nome: 'JOVI X300 Ultra',
    titulo: 'Você enquadra. Ela reconhece.',
    texto:
      'O SmartLens lê a cena enquanto você compõe e deixa o modo certo a um toque do polegar.',
    modo: 'Super Macro',
    cena: 'Objeto a 2,4 cm da lente',
    confianca: 96,
    cores: ['#1d3326', '#5f7a3f'],
    foto: '/cenas/macro.webp',
    exif: '24 mm · f/1.8 · 1/200 · ISO 100',
  },
  {
    id: 'noturno',
    nome: 'Noturno Pro',
    titulo: 'A noite entra inteira no quadro.',
    texto:
      'Pouca luz e sem tripé: o card avisa o tempo de exposição antes de você aceitar a sugestão.',
    modo: 'Noturno Pro',
    cena: 'Luz baixa, sem tripé',
    confianca: 91,
    cores: ['#141a33', '#3a3f7a'],
    foto: '/cenas/noturno.webp',
    exif: '24 mm · f/1.6 · 1/6 · ISO 3200',
  },
  {
    id: 'retrato',
    nome: 'Retrato ZEISS',
    titulo: 'O desfoque que a lente faria.',
    texto:
      'Rosto identificado, abertura simulada no card e o desenho das lentes ZEISS Biotar no fundo.',
    modo: 'Retrato ZEISS',
    cena: 'Rosto identificado no quadro',
    confianca: 94,
    cores: ['#2c1a20', '#8a5560'],
    foto: '/cenas/retrato.webp',
    exif: '50 mm · f/1.8 · 1/160 · ISO 200',
  },
]

export const DESTAQUES = [
  {
    id: 'sugestao',
    nome: 'Sugestão inteligente',
    titulo: 'O modo aparece sozinho, no rodapé do visor',
    texto: 'Sem submenu, sem lista de modos, sem perder o assunto de vista.',
    cores: ['#101a3d', '#415fff'],
    foto: '/destaques/sugestao.webp',
  },
  {
    id: 'zeiss',
    nome: 'Óptica ZEISS',
    titulo: '200 MP com os ajustes por conta do sensor',
    texto: 'ISO, abertura e obturador definidos pela leitura da cena.',
    cores: ['#1b1f2b', '#5b6a86'],
    foto: '/destaques/zeiss.webp',
  },
]

export const CAMINHO_HOJE = [
  'Abrir câmera',
  'Mais',
  'Lista de modos',
  'Macro',
  'Enquadrar',
  'Disparar',
]
export const CAMINHO_SMARTLENS = ['Enquadrar', 'Aceitar a sugestão']

export const RECURSOS = [
  {
    id: 'leitura',
    icone: 'leitura',
    titulo: 'Leitura de cena',
    texto:
      'Distância, luz e conteúdo do quadro são avaliados enquanto você enquadra. A sugestão só aparece acima de 80% de confiança.',
  },
  {
    id: 'optica',
    icone: 'lente',
    titulo: 'Óptica ZEISS',
    texto:
      'Sensor de 200 MP e lentes ZEISS T*. O SmartLens define os parâmetros; você escolhe o instante.',
  },
  {
    id: 'toque',
    icone: 'toque',
    titulo: 'Um toque, foco travado',
    texto:
      'O card fica onde o polegar já está. Um toque aplica o modo, outro dispensa. Ele nunca cobre o assunto.',
  },
  {
    id: 'manual',
    icone: 'manual',
    titulo: 'Controle manual sempre à mão',
    texto:
      'Quem prefere ajustar ISO, foco e modo na mão pode ignorar a sugestão a qualquer momento — o SmartLens nunca obriga.',
  },
]

export const MOMENTOS = [
  {
    id: 'inicio',
    marcador: 'Antes',
    titulo: 'O inseto voa',
    texto:
      'Leo aproxima o celular da folha. O foco procura, borra, procura de novo. Ele abre "Mais" e desce a lista atrás do Macro. Quando acha, a folha está vazia.',
    cores: ['#2a2d33', '#565b66'],
    foto: '/momentos/antes.webp',
  },
  {
    id: 'meio',
    marcador: 'Com o SmartLens',
    titulo: 'A sugestão chega antes',
    texto:
      'Mesma trilha, agora com o JOVI X300 Ultra. A 2 cm da folha o SmartLens já leu a distância e ofereceu o Super Macro. Um toque, foco travado.',
    cores: ['#101a3d', '#415fff'],
    foto: '/momentos/meio.webp',
  },
  {
    id: 'fim',
    marcador: 'Resultado',
    titulo: 'O quadro que ele imaginou',
    texto:
      'Nitidez de ponta a ponta, cor ZEISS, nada para corrigir depois. A foto saiu igual à cena que ele viu — sem tirar o olho dela.',
    cores: ['#1d3326', '#5f7a3f'],
    foto: '/momentos/fim.webp',
  },
]

export const PERSONAS = [
  {
    id: 'leo',
    nome: 'Leo, 21',
    papel: 'Universitário e criador de conteúdo',
    dor: 'Perde o momento procurando o modo dentro do menu.',
    ganho: 'A sugestão aparece durante o enquadramento, não depois dele.',
  },
  {
    id: 'bia',
    nome: 'Bia, 23',
    papel: 'Entusiasta de fotografia',
    dor: 'Não domina ISO e abertura, e o automático entrega pouco.',
    ganho: 'Resultado de ajuste manual sem precisar aprender parâmetro nenhum.',
  },
  {
    id: 'rafa',
    nome: 'Rafa, 19',
    papel: 'Estudante em tempo integral',
    dor: 'Fotografa quadro da aula, documento e trabalho no mesmo app confuso.',
    ganho: 'Documento e Quadro sugeridos sozinhos, já recortados e legíveis.',
  },
]

export const TELAS = [
  {
    id: 'macro',
    titulo: 'Sugestão Super Macro',
    legenda: 'Aproximação de 2,4 cm detectada. O card sobe no rodapé e o assunto continua livre.',
    modo: 'Super Macro',
    cenaCurta: 'Objeto a 2,4 cm da lente',
    exif: '24 mm · f/1.8 · 1/200 · ISO 100',
    cores: ['#1d3326', '#5f7a3f'],
    foto: '/cenas/macro.webp',
  },
  {
    id: 'noturno',
    titulo: 'Noturno sem tripé',
    legenda: 'Pouca luz: o card informa o tempo de exposição antes de você aceitar.',
    modo: 'Noturno Pro',
    cenaCurta: 'Luz baixa, sem tripé',
    exif: '24 mm · f/1.6 · 1/6 · ISO 3200',
    cores: ['#141a33', '#3a3f7a'],
    foto: '/cenas/noturno.webp',
  },
  {
    id: 'documento',
    titulo: 'Documento e quadro da aula',
    legenda: 'Texto e bordas retas no quadro: recorte e perspectiva já corrigidos na sugestão.',
    modo: 'Documento',
    cenaCurta: 'Texto e bordas retas',
    exif: '24 mm · f/2.2 · 1/120 · ISO 400',
    cores: ['#2e2a1b', '#8c7d4f'],
    foto: '/cenas/documento.webp',
  },
  {
    id: 'retrato',
    titulo: 'Retrato com bokeh ZEISS',
    legenda: 'Rosto identificado: a abertura simulada aparece no card e pode ser recusada.',
    modo: 'Retrato',
    cenaCurta: 'Rosto identificado',
    exif: '50 mm · f/1.8 · 1/160 · ISO 200',
    cores: ['#2c1a20', '#8a5560'],
    foto: '/cenas/retrato.webp',
  },
]

export const EQUIPE = [
  {
    id: 'joao',
    nome: 'João Matheus Feliciano de Bueno',
    rm: '569850',
    funcao: 'Storytelling e conteúdo',
  },
  {
    id: 'pedro',
    nome: 'Pedro Viana',
    rm: '572971',
    funcao: 'Front-end e interface',
  },
  {
    id: 'lucas',
    nome: 'Lucas Kobayashi',
    rm: '569905',
    funcao: 'Python e lógica da solução',
  },
  {
    id: 'jhonathan',
    nome: 'Jhonathan dos Santos Dourado',
    rm: '569568',
    funcao: 'Full stack',
  },
]

export const MODOS_SMARTLENS = [
  {
    id: 'macro',
    nome: 'Super Macro',
    cena: 'Objeto a poucos centímetros da lente',
    dica: 'Foco travado a 2 cm, com estabilização para tremor de mão.',
    cores: ['#1d3326', '#5f7a3f'],
    foto: '/cenas/macro.webp',
  },
  {
    id: 'noturno',
    nome: 'Noturno Pro',
    cena: 'Luz baixa e sem tripé',
    dica: 'Exposição longa com fusão de quadros; segure firme por 2 segundos.',
    cores: ['#141a33', '#3a3f7a'],
    foto: '/cenas/noturno.webp',
  },
  {
    id: 'retrato',
    nome: 'Retrato ZEISS',
    cena: 'Rosto identificado no quadro',
    dica: 'Desfoque de fundo com o desenho das lentes ZEISS Biotar.',
    cores: ['#2c1a20', '#8a5560'],
    foto: '/cenas/retrato.webp',
  },
  {
    id: 'documento',
    nome: 'Documento',
    cena: 'Texto e bordas retas no quadro',
    dica: 'Recorte automático, perspectiva corrigida e contraste de leitura.',
    cores: ['#2e2a1b', '#8c7d4f'],
    foto: '/cenas/documento.webp',
  },
  {
    id: 'paisagem',
    nome: 'Paisagem HDR',
    cena: 'Horizonte amplo e céu claro',
    dica: 'HDR em 200 MP, sem estourar o céu nem fechar as sombras.',
    cores: ['#16262e', '#4d7d86'],
    foto: '/cenas/paisagem.webp',
  },
  {
    id: 'movimento',
    nome: 'Esportivo',
    cena: 'Movimento rápido atravessando o quadro',
    dica: 'Obturador curto para congelar o assunto, com foco contínuo.',
    cores: ['#2a1c14', '#94643a'],
    foto: '/cenas/esportivo.webp',
  },
]
