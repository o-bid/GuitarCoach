import type { Exercise, Lesson, Level, Module, QuizQuestion, TabEvent } from '../types';

function q(id: string, prompt: string, options: string[], answerIndex: number, explanation: string): QuizQuestion {
  return { id, prompt, options, answerIndex, explanation };
}

function makeLesson(opts: {
  id: string;
  moduleId: string;
  title: string;
  level: Level;
  durationMin?: number;
  summary: string;
  objectives: string[];
  theory: string[];
  keyTerms?: { term: string; definition: string }[];
  example?: Lesson['example'];
  exercise: Exercise;
  tips?: string[];
  commonMistakes?: string[];
  quiz?: QuizQuestion[];
  xp?: number;
}): Lesson {
  return {
    id: opts.id,
    moduleId: opts.moduleId,
    title: opts.title,
    level: opts.level,
    durationMin: opts.durationMin ?? 15,
    summary: opts.summary,
    objectives: opts.objectives,
    theory: opts.theory,
    keyTerms: opts.keyTerms ?? [],
    example: opts.example,
    exercise: opts.exercise,
    tips: opts.tips ?? [],
    commonMistakes: opts.commonMistakes ?? [],
    quiz: opts.quiz ?? [],
    xp: opts.xp ?? 20
  };
}

const STRING_PLAYABLE: TabEvent[] = [
  { string: 6, fret: 0, start: 0, duration: 4 },
  { string: 5, fret: 0, start: 4, duration: 4 },
  { string: 4, fret: 0, start: 8, duration: 4 },
  { string: 3, fret: 0, start: 12, duration: 4 },
  { string: 2, fret: 0, start: 16, duration: 4 },
  { string: 1, fret: 0, start: 20, duration: 4 }
];

export const CURRICULUM: Module[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    description: 'Postura, partes da guitarra, afinação, cordas, casas, notas naturais e ritmo básico.',
    level: 'iniciante',
    order: 1,
    lessons: [
      makeLesson({
        id: 'partes-postura',
        moduleId: 'fundamentos',
        title: 'Partes da guitarra e postura',
        level: 'iniciante',
        summary: 'Conhecer o instrumento, sentar/em pé com equilíbrio e segurar a guitarra sem tensão.',
        objectives: ['Nomear as partes da guitarra', 'Ajustar altura e ângulo', 'Relaxar ombros e punhos'],
        theory: [
          'A guitarra tem corpo, braço, cabeça, cordas, trastes, casas, pestana, ponte, micro-afinadores e, em elétricas, captadores e controles. O braço inclui o rastilho e a escala. O traste é o metal; a casa é o espaço entre dois trastes.',
          'Postura: sente com costas eretas, guitarra no centro. A corda grave fica perto da sua perna (canhoto: invertido). Cotovelo do braço da mão de dedilhar apoiado no corpo ou na riba; antebraço livre para mover a mão. Mão da esquerda (ou direita no canhoto) atrás do braço, dedos curvos sobre os trastes.',
          'Regra de ouro: nenhum ombro sobe, nenhum punho dobra em ângulo feio. Se doer, pare. Ajuste a altura do banco ou apoio para que o braço da mão de dedilhar fique mais ou menos reto.'
        ],
        keyTerms: [
          { term: 'Traste', definition: 'Barra metálica que divide as casas; a nota soa no traste logo depois do espaço.' },
          { term: 'Casa', definition: 'Espaço entre dois trastes onde você pressiona a corda.' },
          { term: 'Pestana', definition: 'Traste zero no começo da escala; cordas soltas.' },
          { term: 'Ponte', definition: 'Segura a ponta das cordas e define a escala.' }
        ],
        example: { title: 'Teste de tensão', explanation: 'Faça uma escala devagar, uma nota por vez. Se ombro ou punho apertarem, pare e ajuste postura.' },
        exercise: { title: 'Aquecimento sem som', instructions: ['Sente e ajuste a guitarra.', 'Mão da escala atrás do braço, dedos curvos.', 'Mão de dedilhar relaxada.', 'Faça movimentos pequenos no ar por 1 minuto.', 'Toque uma corda solta por vez, com volume baixo.'], durationMin: 5, focus: 'Postura e relaxamento' },
        tips: ['Menos força = mais velocidade depois.', 'Pare se houver dor, não apenas cansaço.', 'Grave um vídeo curto para ver postura.'],
        commonMistakes: ['Cotovelo colado ao corpo demais.', 'Punho da mão da escala dobrado.', 'Ombro subido.', 'Pressionar a corda com a ponta do dedo em vez da yema.'],
        quiz: [
          q('partes1', 'Onde fica o traste?', ['Espaço entre dois trastes', 'Barra metálica que divide casas', 'A pestana', 'A ponte'], 1, 'Traste é o metal; a casa é o espaço entre trastes.'),
          q('partes2', 'A casa 0 é...', ['Antes do primeiro traste (corda solta)', 'Entre o 1º e 2º traste', 'A ponte', 'A cabeça'], 0, 'Casa 0 = corda solta, antes do traste 1.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'afinacao',
        moduleId: 'fundamentos',
        title: 'Afinação e o braço',
        level: 'iniciante',
        summary: 'Afinar por oitavas, entender semitom/tom e usar o Afinador do app.',
        objectives: ['Afinar E A D G B E', 'Diferenciar semitom e tom', 'Usar referência e micro-afinador'],
        theory: [
          'Afinação padrão de baixo para cima: E (grave), A, D, G, B, E (aguda). Mnemônico em inglês: EADGBE; em português: "E A D G B E".',
          'Um tom inteiro = 2 semitons. Entre B e C e entre E e F só há semitom. Todas as outras notas naturais têm semitom entre elas e a próxima.',
          'Afinação por oitavas: corda 6 (E grave) afina com 5ª casa da corda 5; corda 5 com 5ª casa da 4; corda 4 com 5ª casa da 3; corda 3 com 4ª casa da 2 (exceção); corda 2 com 5ª casa da 1.',
          'O braço tem 12 casas por oitava. Na 12ª casa, cada corda repete o nome da solta, uma oitava acima.'
        ],
        keyTerms: [
          { term: 'Semitom', definition: 'Menor distância entre notas; 1/12 de oitava.' },
          { term: 'Tom', definition: 'Dois semitons.' },
          { term: 'Oitava', definition: '12 semitons; mesma nota, altura dobrada.' },
          { term: 'Micro-afinador', definition: 'Ajuste fino de tensão em cada corda.' }
        ],
        example: { title: 'Afinar com o app', explanation: 'Abra Afinador, ative o microfone e afine uma corda por vez. Mire cents entre -5 e +5.', tempo: undefined },
        exercise: { title: 'Afinar e verificar 12ª casa', instructions: ['Afine E A D G B E.', 'Compare corda solta com 12ª casa da mesma corda.', 'Compare oitavas por cordas (5ª/4ª casa).', 'Refaça até estabilizar.'], durationMin: 8, focus: 'Afinação' },
        tips: ['Afine sempre antes de praticar.', 'Se a corda desafina logo, pode estar velha ou mal colocada.', 'Comece com referência do app.'],
        commonMistakes: ['Afinar uma corda e desafinar anteriores.', 'Não deixar a corda estabilizar.', 'Confundir 5ª casa com 4ª.'],
        quiz: [
          q('af1', 'Quantas semitons tem um tom?', ['1', '2', '3', '12'], 1, 'Tom = 2 semitons.'),
          q('af2', 'Entre quais notas naturais só há semitom?', ['C-D e F-G', 'B-C e E-F', 'C-E e G-B', 'A-B e D-E'], 1, 'Só há semitom entre B-C e E-F.'),
          q('af3', 'Na 12ª casa...', ['A nota repete uma oitava acima', 'A nota repete igual', 'A corda fica mais grave', 'Nada muda'], 0, '12 semitons = oitava.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'cordas-casas-notas',
        moduleId: 'fundamentos',
        title: 'Cordas, casas e notas naturais',
        level: 'iniciante',
        summary: 'Mapear notas no braço, saber pressionar no lugar certo e usar o Braço do app.',
        objectives: ['Tocar cordas soltas e casas 1,3,5,7,12', 'Nomear notas naturais', 'Usar Braço para visualizar'],
        theory: [
          'Cordas soltas padrão: 6=E, 5=A, 4=D, 3=G, 2=B, 1=E. Pressionar na casa 1 soa semitom acima da solta; casa 2, tom acima; casa 3, 3 semitons; casa 12, oitava.',
          'Notas naturais: C D E F G A B. Acidentes: sustenido (#) sobe semitom; bemol (b) desce semitom. Em português: Dó Ré Mi Fá Sol Lá Si.',
          'Para uma nota soar limpa: dedo curvo, yema pressionando a corda logo depois do traste, sem tocar cordas vizinhas.'
        ],
        keyTerms: [
          { term: 'Nota natural', definition: 'C D E F G A B, sem acidente.' },
          { term: 'Sustenido', definition: '#; sobe semitom.' },
          { term: 'Bemol', definition: 'b; desce semitom.' },
          { term: 'Yema', definition: 'Ponta da ponta do dedo; melhor parte para pressionar.' }
        ],
        example: { title: 'Cordas soltas', explanation: 'Toque uma corda por vez. Depois toque cada corda na casa 12.', playable: STRING_PLAYABLE },
        exercise: { title: 'Mapear notas', instructions: ['Comece com cordas soltas.', 'Toque casa 12 de cada corda.', 'No braço do app, destaque C D E F G A B.', 'Encontre C em pelo menos 3 posições.'], durationMin: 8, focus: 'Notas no braço' },
        tips: ['Comece pela corda 6 e 1, depois 5 e 2.', 'Não precisa decorar tudo no dia 1.', 'Use Braço para conferir.'],
        commonMistakes: ['Pressionar no traste em vez de depois.', 'Dedo "torto" deixando vibrar outra corda.', 'Força excessiva.'],
        quiz: [
          q('corda1', 'Corda 6 solta na afinação padrão é...', ['E grave', 'A', 'D', 'E aguda'], 0, '6ª corda solta = E grave.'),
          q('corda2', 'Pressionar a casa 12...', ['Sobe semitom', 'Sobe oitava', 'Desce oitava', 'Não muda'], 1, 'Casa 12 = oitava.'),
          q('nota1', 'Nota natural após B é...', ['C', 'B#', 'A', 'C#'], 0, 'B -> C é semitom.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'palheta-limpeza',
        moduleId: 'fundamentos',
        title: 'Mão de dedilhar, palheta e limpeza',
        level: 'iniciante',
        summary: 'Escolher palheta, segurar sem tensão, limpar notas e preparar prática.',
        objectives: ['Segurar palheta', 'Tocar down/up limpo', 'Manter instrumento limpo'],
        theory: [
          'Palheta grossa = mais controle e tom; fina = mais facilidade. Posição comum: entre polegar e indicador, bico apontando. Downstroke corta corda para baixo; upstroke, para cima.',
          'Comece com palheta grande e volume baixo. Movimento vem do punho, não do braço inteiro. Alterne down/up em semicolcheias com metrônomo lento.',
          'Limpeza: limpe cordas e trastes com pano; remova sujeira da ponte; troque cordas; verifique afinação. Não puxe cordas com força.'
        ],
        keyTerms: [
          { term: 'Downstroke', definition: 'Movimento de cima para baixo.' },
          { term: 'Upstroke', definition: 'Movimento de baixo para cima.' },
          { term: 'Palheta', definition: 'Plectrum usado para tocar.' }
        ],
        example: { title: 'Down/up', explanation: 'Em uma corda, faça D U D U com metrônomo. Depois duas cordas.', tempo: 60 },
        exercise: { title: 'Alternate picking iniciante', instructions: ['Uma corda, uma nota.', 'D U D U com metrônomo 60.', 'Sem acelerar.', 'Depois repita em duas cordas.'], tempo: 60, durationMin: 8, focus: 'Palheta', tab: 'e|0-0-0-0-0-0-0-0|', loop: true },
        tips: ['Menos movimento.', 'Acabe a frase com calma.', 'Limpe antes de praticar.'],
        commonMistakes: ['Apertar palheta.', 'Mover braço inteiro.', 'Perder ritmo.', 'Esquecer de afinar.'],
        quiz: [
          q('palheta1', 'Downstroke é...', ['Movimento de baixo para cima', 'Movimento de cima para baixo', 'Puxar corda com dedo', 'Afinar'], 1, 'Downstroke corta a corda para baixo.'),
          q('limp1', 'O que fazer com cordas velhas?', ['Trocar', 'Apertar mais', 'Dobrar', 'Ignorar'], 0, 'Cordas velhas perdem brilho e afinam mal.')
        ],
        xp: 20
      })
    ]
  },
  {
    id: 'primeiros-acordes',
    title: 'Primeiros acordes',
    description: 'Acordes abertos maiores e menores, transições, contagem e primeira música.',
    level: 'iniciante',
    order: 2,
    lessons: [
      makeLesson({
        id: 'acordes-abertos-maiores',
        moduleId: 'primeiros-acordes',
        title: 'Acordes abertos maiores: E A D G C',
        level: 'iniciante',
        summary: 'Tocar E, A, D, G, C abertos com limpeza.',
        objectives: ['Montar E A D G C', 'Verificar cordas mudas', 'Fazer transições lentas'],
        theory: [
          'Acordes abertos usam cordas soltas. E: 0 2 2 1 0 0. A: x 0 2 2 2 0. D: x x 0 2 3 2. G: 3 2 0 0 0 3. C: x 3 2 0 1 0.',
          'Se uma corda sobra, abafe com dedo ou mão da dedilha. Acorde só está pronto quando cada corda destinada soa limpa.'
        ],
        keyTerms: [
          { term: 'Acorde', definition: 'Três ou mais notas tocadas juntas.' },
          { term: 'Acorde aberto', definition: 'Usa pelo menos uma corda solta.' },
          { term: 'Abafar', definition: 'Silenciar corda que não deve soar.' }
        ],
        example: { title: 'E', explanation: 'Corda 6 solta, 5 casa2, 4 casa2, 3 casa1, 2 e 1 soltas.' },
        exercise: { title: 'Montar e verificar', instructions: ['Monte E e toque corda por corda.', 'Repita A, D, G, C.', 'Toque acorde inteiro só quando cada nota estiver limpa.'], durationMin: 8, focus: 'Acordes abertos' },
        tips: ['Monte o acorde antes de tocar.', 'Use pouca pressão.', 'Se falha, desmonte e remonte.'],
        commonMistakes: ['Não chegar dedo a tempo.', 'Tocar corda abafada.', 'Força excessiva.'],
        quiz: [
          q('ac1', 'E aberto é...', ['0 2 2 1 0 0', 'x 0 2 2 2 0', 'x x 0 2 3 2', '3 2 0 0 0 3'], 0, 'E: corda6 solta, 5/2, 4/2, 3/1, 2 e 1 soltas.'),
          q('ac2', 'C aberto é...', ['x 3 2 0 1 0', '0 2 2 1 0 0', 'x 0 2 2 2 0', 'x x 0 2 3 2'], 0, 'C: x 3 2 0 1 0.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'acordes-menores',
        moduleId: 'primeiros-acordes',
        title: 'Acordes menores abertos: Am Em Dm',
        level: 'iniciante',
        summary: 'Diferenciar maior/menor e tocar Am, Em, Dm.',
        objectives: ['Montar Am Em Dm', 'Ouvir cor menor', 'Transicionar com maiores'],
        theory: [
          'Menor tem terça bemol. Am: x 0 2 2 1 0. Em: 0 2 2 0 0 0. Dm: x x 0 2 3 1.',
          'Em é E com 3ª casa removida. Am é A com 1ª casa removida. Dm é D com 1ª casa na corda aguda.'
        ],
        keyTerms: [{ term: 'Acorde menor', definition: 'Tríade com terça menor (3 semitons acima da raiz).' }],
        example: { title: 'Am', explanation: 'x 0 2 2 1 0.' },
        exercise: { title: 'Am Em Dm', instructions: ['Toque Am, Em, Dm lento.', 'Verifique notas.', 'Misture com A, E, D.'], durationMin: 8, focus: 'Menores' },
        tips: ['Am é um dos acordes mais fáceis.', 'Em usa duas cordas soltas.', 'Dm é mais apertado; pare se doer.'],
        commonMistakes: ['Confundir 1ª corda no Am.', 'Tocar 3ª corda no Em.', 'Força no Dm.'],
        quiz: [
          q('men1', 'Am é...', ['x 0 2 2 1 0', 'x 0 2 2 2 0', '0 2 2 0 0 0', 'x x 0 2 3 1'], 0, 'Am: x 0 2 2 1 0.'),
          q('men2', 'Diferença menor vs maior é...', ['Terça menor vs maior', 'Quinta', 'Raiz', 'Oitava'], 0, 'Menor = b3.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'transicoes-contagem',
        moduleId: 'primeiros-acordes',
        title: 'Transições e contagem',
        level: 'iniciante',
        summary: 'Mudar de acorde no tempo, contar 1-2-3-4 e usar metrônomo.',
        objectives: ['Contar 4 tempos', 'Mudar acorde no tempo', 'Reduzir ruído entre acordes'],
        theory: [
          'Conte 1-2-3-4. Acorde muda no tempo 1 ou em batidas definidas. Primeiro foque em mudar limpo, depois acelere.',
          'Técnica "mão pronta": prepare próximo acorde enquanto acaba atual. Não tente ser rápido antes de ser limpo.'
        ],
        keyTerms: [{ term: 'Tempo', definition: 'Unidade de pulso.' }, { term: 'Compasso', definition: 'Grupo de tempos; 4/4 tem quatro.' }],
        example: { title: 'E <-> Am', explanation: 'Tempo 1: E; tempo 3: Am; ou tempo1 E, tempo2 Am.', tempo: 60 },
        exercise: { title: 'Mudar no tempo', instructions: ['Metrônomo 60.', 'Tempo 1 E, tempo 3 Am.', 'Sem ruído extra.', 'Repita com Am->E.'], tempo: 60, durationMin: 8, focus: 'Transições' },
        tips: ['Conte em voz alta.', 'Aceite lento.', 'Mão pronta reduz atraso.'],
        commonMistakes: ['Mudar fora do tempo.', 'Parar no meio.', 'Acelerar antes de limpo.'],
        quiz: [
          q('trans1', 'Em 4/4, quantos tempos por compasso?', ['2', '3', '4', '8'], 2, '4/4 tem quatro tempos.'),
          q('trans2', 'Melhor ordem...', ['Rápido antes de limpo', 'Limpo antes de rápido', 'Ignorar metrônomo', 'Mão tensa'], 1, 'Limpo primeiro, depois velocidade.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'primeira-musica',
        moduleId: 'primeiros-acordes',
        title: 'Primeira música: progressão pop',
        level: 'iniciante',
        summary: 'Tocar progressão com rasgueado simples e repertório.',
        objectives: ['Tocar C-G-Am-F ou E-A-Am-D', 'Aplicar contagem', 'Fazer repertório'],
        theory: [
          'Progressões comuns: C G Am F; E A Am D; G D Em C; Am F C G. Um acorde por compasso ou dois.',
          'Rasgueado básico em 4/4: D D U U D U ou D D U - D U. Comece só com downstrokes.'
        ],
        keyTerms: [{ term: 'Progressão', definition: 'Sequência de acordes.' }, { term: 'Rasgueado', definition: 'Padrão de strumming.' }],
        example: { title: 'C G Am F', explanation: '4 tempos cada. Rasgueado down em cada tempo.', tempo: 70 },
        exercise: { title: 'Tocar progressão', instructions: ['C G Am F 4 tempos cada.', 'Metrônomo 70.', 'Sem lyrics; depois com canção.'], tempo: 70, durationMin: 10, focus: 'Repertório' },
        tips: ['Escolha canções com poucos acordes.', 'Capo pode ajudar.', 'Grave e ouça.'],
        commonMistakes: ['Mudar antes do tempo.', 'Rasguear antes de acorde limpo.', 'Esquecer contagem.'],
        quiz: [
          q('musica1', 'Rasgueado iniciante mais simples é...', ['Só downstrokes no tempo', 'Sweep avançado', 'Tapping', 'Slides'], 0, 'Comece com downstroke no tempo.'),
          q('musica2', 'Progressão pop comum é...', ['C G Am F', 'Dim7 locriano', 'Cromática', 'Tritone'], 0, 'C G Am F é pop básica.')
        ],
        xp: 30
      })
    ]
  },
  {
    id: 'ritmo-leitura',
    title: 'Ritmo e leitura',
    description: 'Tablatura, metrônomo, subdivisões, rasgueados e fingerpicking.',
    level: 'iniciante',
    order: 3,
    lessons: [
      makeLesson({
        id: 'tablatura',
        moduleId: 'ritmo-leitura',
        title: 'Ler tablatura',
        level: 'iniciante',
        summary: 'Ler corda, casa, duração e símbolos básicos.',
        objectives: ['Saber que linha é corda', 'Ler casa', 'Entender símbolos h/p/s/b'],
        theory: [
          'Tablatura: 6 linhas = cordas. Linha de cima = e aguda (1), linha de baixo = E grave (6). Número = casa; 0 = solta. Tempo flui da esquerda para direita.',
          'Símbolos: h=hammer-on, p=pull-off, s/sl=slide, b=bend, r=release, /\\=slide, x=abafada, ~=vibrato, PM=palm mute.',
          'Tablatura não mostra duração completa sempre; combine com ritmo/contagem.'
        ],
        keyTerms: [{ term: 'Tablatura', definition: 'Notação que mostra corda e casa.' }],
        example: { title: 'Escala E menor pentatônica', explanation: 'e|0-3-5| B|0-3| G|0-2-4| D|0-2-3| A|0-2-3| E|0-3|', tempo: 80, tab: 'e|0-3-5---|\nB|0-3---3-|\nG|0-2-4---|\nD|0-2-3---|\nA|0-2-3---|\nE|0-3---3-|' },
        exercise: { title: 'Ler e tocar', instructions: ['Leia linha por linha.', 'Toque números em ordem.', 'Metrônomo.', 'Sem olhar demais na mão.'], tempo: 80, durationMin: 8, focus: 'Tablatura' },
        tips: ['Corda de cima na tab = corda aguda.', 'Não confundir casa com corda.', 'Use Braço.'],
        commonMistakes: ['Ler corda errada.', 'Ignorar ritmo.', 'Tocar tudo no mesmo tempo.'],
        quiz: [
          q('tab1', 'Linha de cima da tablatura é...', ['E grave', 'e aguda', 'A', 'D'], 1, 'Linha de cima = corda 1 aguda.'),
          q('tab2', 'Número 3 na 5ª linha...', ['Corda 5 casa 3', 'Corda 3 casa 5', 'Casa solta', 'Abafada'], 0, 'Número é casa; linha é corda.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'metronomo-subdivisoes',
        moduleId: 'ritmo-leitura',
        title: 'Metrônomo e subdivisões',
        level: 'iniciante',
        summary: 'Usar BPM, contar, subdividir e manter pulso.',
        objectives: ['Usar metrônomo', 'Contar 1&2&3&4&', 'Entender subdivisão'],
        theory: [
          'BPM = batidas por minuto. Em 4/4, uma batida por tempo. Subdivisão 1/8 = "1 & 2 & 3 & 4 &". Semicolcheia = "1 e & a...".',
          'Comece lento. Não ignore o clique. Use tap tempo. Se não consegue no tempo, reduza.'
        ],
        keyTerms: [{ term: 'BPM', definition: 'Batidas por minuto.' }, { term: 'Subdivisão', definition: 'Divisão interna da batida.' }],
        example: { title: 'Contagem', explanation: '1 & 2 & 3 & 4 &. Acorde no 1; colcheias no 1 e &.', tempo: 80 },
        exercise: { title: 'Metrônomo', instructions: ['Abra Ritmo.', 'BPM 60-80.', 'Conte.', 'Subdivisão 1/8.', 'Toque nota no clique.'], tempo: 80, durationMin: 8, focus: 'Pulso' },
        tips: ['Metrônomo não é inimigo.', 'Acerte antes de acelerar.', 'Use tap tempo.'],
        commonMistakes: ['Ignorar clique.', 'Acelerar.', 'Confundir 1/8 com 1/4.'],
        quiz: [
          q('metro1', 'BPM mede...', ['Batidas por minuto', 'Notas por segundo', 'Casas', 'Cordas'], 0, 'BPM = batidas por minuto.'),
          q('metro2', 'Subdivisão 1/8 adiciona...', ['Um "&" entre tempos', 'Dois acordes', 'Um semitom', 'Um bar'], 0, '1/8: 1 & 2 &...')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'rasgueado',
        moduleId: 'ritmo-leitura',
        title: 'Rasgueado / strumming',
        level: 'iniciante',
        summary: 'Padrões de down/up, acentos e dinâmica.',
        objectives: ['Tocar D D U U D U', 'Acentuar tempo 1', 'Combinar com acordes'],
        theory: [
          'Strumming usa palheta ou dedos. Padrões comuns: D D D D; D D U U D U; D D U - D U; D U D U. Acento no tempo 1 e 3 em 4/4.',
          'Cordas internas em upstrokes evitam bater corda grave. Nem todo tempo precisa som.'
        ],
        keyTerms: [{ term: 'Acento', definition: 'Batida mais forte.' }, { term: 'Silêncio', definition: 'Tempo sem som também conta.' }],
        example: { title: 'D D U U D U', explanation: 'Tempo1 D, tempo2 D, &3 U, &4 U, tempo4 D, &4 U.', tempo: 80 },
        exercise: { title: 'Rasgueado', instructions: ['Um acorde.', 'Metrônomo.', 'D D U U D U.', 'Depois com C G Am F.'], tempo: 80, durationMin: 8, focus: 'Strumming' },
        tips: ['Acentue tempo 1.', 'Upstrokes podem ser só cordas internas.', 'Mova punho contínuo.'],
        commonMistakes: ['Parar punho.', 'Rasguear todas cordas em up.', 'Ignorar silêncios.'],
        quiz: [
          q('rasg1', 'Padrão D D U U D U tem...', ['6 movimentos', '4 movimentos', '8 movimentos', '1 movimento'], 0, 'D D U U D U = seis.'),
          q('rasg2', 'Tempo 1 em 4/4 costuma ser...', ['Acentuado', 'Silenciado', 'Mais grave sempre', 'Mais rápido'], 0, 'Acento no 1.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'fingerpicking',
        moduleId: 'ritmo-leitura',
        title: 'Fingerpicking básico',
        level: 'iniciante',
        summary: 'Usar polegar e dedos para melodia + baixo.',
        objectives: ['Padrão Travis simples', 'Separar baixo e melodia', 'Tocar acorde + linha'],
        theory: [
          'Polegar (P) toca cordas graves; indicador (i), médio (m), anelar (a) tocam agudas. Padrão Travis básico: P em 6, P em 4 + i em 2, P em 5 + m em 1, P em 4 + i em 2...',
          'Comece com acorde aberto e polegar alternando 6/5 ou 6/4. Adicione melodia em cordas 1/2.'
        ],
        keyTerms: [{ term: 'Fingerpicking', definition: 'Tocar com dedos da mão direita.' }, { term: 'Travis picking', definition: 'Polegar alternado + melodia.' }],
        example: { title: 'Travis simples', explanation: 'P6 i P5 m P4 i P4 m...', tempo: 70, tab: 'e|-----0-----0|\nB|---1---1---1|\nG|-0---0---0--|\nD|---0---0---0|\nA|0-----0-----|\nE|------------|' },
        exercise: { title: 'Polegar + indicador', instructions: ['Am.', 'Polegar alterna 6/5.', 'Indicador toca 1 no contratempo.', 'Metrônomo.'], tempo: 70, durationMin: 8, focus: 'Fingerpicking' },
        tips: ['Mão direita relaxada.', 'Separe baixo e melodia.', 'Comece lento.'],
        commonMistakes: ['Cruzar dedos demais.', 'Apertar.', 'Ignorar ritmo.'],
        quiz: [
          q('finger1', 'No fingerpicking, polegar costuma tocar...', ['Cordas graves', 'Corda aguda', 'A palheta', 'A cabeça'], 0, 'Polegar = baixo/grave.'),
          q('finger2', 'Travis picking alterna...', ['Polegar em cordas graves + melodia', 'Só palheta', 'Só sweep', 'Tapping'], 0, 'P alternado + i/m.')
        ],
        xp: 25
      })
    ]
  },
  {
    id: 'harmonia-basica',
    title: 'Harmonia básica',
    description: 'Semitons, notas, escala maior, campo harmônico, acordes menores/diminutos, transposição e capotraste.',
    level: 'intermediario',
    order: 4,
    lessons: [
      makeLesson({
        id: 'semitons-acidentes',
        moduleId: 'harmonia-basica',
        title: 'Semitons, tons e acidentes',
        level: 'intermediario',
        summary: 'Cromática, sustenidos/bemóis, enarmônicos e transposição.',
        objectives: ['Contar semitons', 'Usar #/b', 'Entender enarmônicos'],
        theory: [
          'Cromática em uma corda: a cada casa +1 semitom. 12 casas = oitava. Sustenido sobe semitom; bemol desce. C# = Db; D# = Eb; F# = Gb; G# = Ab; A# = Bb.',
          'Não há nota entre B-C nem E-F; B# = C; Cb = B; E# = F; Fb = E.'
        ],
        keyTerms: [{ term: 'Enarmônico', definition: 'Mesma nota com nomes diferentes.' }, { term: 'Cromática', definition: 'Todas notas por semitom.' }],
        example: { title: 'Cromática', explanation: 'Na corda 6: E F F# G G# A A# B C C# D D# E.' },
        exercise: { title: 'Cromática', instructions: ['Corda 6 casas0-12.', 'Um semitom por casa.', 'Fale nota.'], tempo: 60, durationMin: 8, focus: 'Cromática' },
        tips: ['Não memorize só sustenidos; conheça bemóis.', 'Transpor pode usar nomes diferentes.'],
        commonMistakes: ['Achar que há nota entre B-C.', 'Confundir C#/Db.', 'Achar que tom=semitom.'],
        quiz: [
          q('semi1', 'C# e Db são...', ['Enarmônicos', 'Oitavas', 'Tom e semitom', 'Diferentes sons'], 0, 'C#=Db.'),
          q('semi2', 'Entre E e F há...', ['Semitom', 'Tom', 'Trítono', 'Oitava'], 0, 'E-F semitom.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'escala-maior',
        moduleId: 'harmonia-basica',
        title: 'Escala maior',
        level: 'intermediario',
        summary: 'Fórmula, tons/semitons, notas em C, construção de acordes.',
        objectives: ['Construir escala maior', 'Recitar fórmula', 'Tocar no braço'],
        theory: [
          'Escala maior fórmula: T T S T T T S (ou 2 2 1 2 2 2 1 semitons). Em C: C D E F G A B C.',
          'Escala maior gera campo harmônico; acordes podem ser formados empilhando terças. Notas-guia: 1,3,5,7.'
        ],
        keyTerms: [{ term: 'Tônica', definition: 'Nota 1.' }, { term: 'Terça', definition: 'Nota 3.' }, { term: 'Quinta', definition: 'Nota 5.' }, { term: 'Sétima', definition: 'Nota 7.' }],
        example: { title: 'C maior', explanation: 'C D E F G A B C.', scale: 'maior', tempo: 100 },
        exercise: { title: 'Escala maior', instructions: ['Abra Escalas.', 'Escala maior.', 'Tônica C, depois outra.', 'Suba/descenda.', 'Marque 1-3-5-7.'], tempo: 100, durationMin: 10, focus: 'Escala maior' },
        tips: ['Fórmula vale em qualquer nota.', 'Não memorize só nomes; ouça resolução.', 'Tocar ao metrônomo.'],
        commonMistakes: ['Confundir 4 e 5.', 'Escrever B# em C.', 'Ignorar semitons B-C/E-F.'],
        quiz: [
          q('maior1', 'Fórmula da escala maior é...', ['2 2 1 2 2 2 1', '2 1 2 2 1 2 2', '1 2 1 2 1 2 1', '3 2 3 2 3 2'], 0, 'T T S T T T S.'),
          q('maior2', 'C maior é...', ['C D E F G A B', 'C D Eb F G Ab Bb', 'C D E F# G A B', 'C C# D'], 0, 'C maior = notas naturais.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'campo-harmonico-maior',
        moduleId: 'harmonia-basica',
        title: 'Campo harmônico maior',
        level: 'intermediario',
        summary: 'I ii iii IV V vi vii° e funções.',
        objectives: ['Montar triades diatônicas', 'Recitar campo em C e em qualquer tom', 'Usar funções'],
        theory: [
          'Em C maior: I C, ii Dm, iii Em, IV F, V G, vi Am, vii° Bdim. Campo harmônico = acordes que pertencem ao tom.',
          'Funções: tônica (I), subdominante (IV, ii), dominante (V, vii°), preparação/retorno. V7 é dominante com sétima.',
          'Padrão popular I-V-vi-IV, ii-V-I, I-IV-V, vi-IV-I-V.'
        ],
        keyTerms: [{ term: 'Diatônico', definition: 'Pertencente ao tom.' }, { term: 'Tônica', definition: 'Centro, I.' }, { term: 'Dominante', definition: 'Puxa para I, V/V7.' }, { term: 'Subdominante', definition: 'Afasta da tônica, IV.' }],
        example: { title: 'Campo em C', explanation: 'C Dm Em F G Am Bdim.' },
        exercise: { title: 'Campo harmônico', instructions: ['Tom C.', 'Liste I-ii-iii-IV-V-vi-vii°.', 'Toque cada acorde.', 'Transponha para G.'], durationMin: 10, focus: 'Campo harmônico' },
        tips: ['Decorar em C ajuda, mas função importa mais.', 'ii-V-I resolve.', 'I-V-vi-IV é pop.'],
        commonMistakes: ['Achar que todo acorde serve.', 'Esquecer vii°.', 'Não transpor.'],
        quiz: [
          q('campo1', 'Campo em C é...', ['C Dm Em F G Am Bdim', 'C D E F G A B', 'C E G', 'C F Bb'], 0, 'Campo harmônico maior.'),
          q('campo2', 'Dominante puxa para...', ['Tônica', 'Subdominante', 'VI', 'II'], 0, 'V -> I.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'acordes-menores-diminutos',
        moduleId: 'harmonia-basica',
        title: 'Acordes menores, diminutos e inversões',
        level: 'intermediario',
        summary: 'b3, b5, inversões e baixo.',
        objectives: ['Montar menor/dim', 'Entender inversão', 'Usar baixo invertido'],
        theory: [
          'Menor: 1 b3 5. Diminuto: 1 b3 b5. Diminuto com sétima: 1 b3 b5 bb7. Aumentado: 1 3 #5.',
          'Inversão muda qual nota está no baixo. C/E = C com E no baixo; C/G = C com G no baixo. Raiz no baixo = fundamental.',
          'Em voicings de guitarra, nem sempre precisa repetir todas notas; a tríade pode ser incompleta.'
        ],
        keyTerms: [{ term: 'Inversão', definition: 'Nota diferente da raiz no baixo.' }, { term: 'Diminuto', definition: '1 b3 b5.' }],
        example: { title: 'C/E', explanation: 'C com E no baixo; mesmo acorde, baixo diferente.' },
        exercise: { title: 'Inversões', instructions: ['C, C/E, C/G.', 'Am, Am/E.', 'Veja baixo.', 'Toque transição.'], durationMin: 8, focus: 'Inversões' },
        tips: ['Baixo define função.', 'C/E pode criar melodia.', 'Mantenha acorde limpo.'],
        commonMistakes: ['Confundir menor com diminuto.', 'Achar inversão = acorde novo.', 'Baixo falho.'],
        quiz: [
          q('inv1', 'C/E significa...', ['C com E no baixo', 'C maior com sétima', 'E maior', 'C menor'], 0, 'Inversão.'),
          q('dim1', 'Diminuto tríade é...', ['1 b3 b5', '1 3 5', '1 b3 5', '1 3 #5'], 0, '1 b3 b5.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'transposicao-capo',
        moduleId: 'harmonia-basica',
        title: 'Transposição e capotraste',
        level: 'intermediario',
        summary: 'Mover tonalidade, capo, Nashville e acordes abertos.',
        objectives: ['Transpor acordes', 'Usar capo', 'Relacionar forma com som'],
        theory: [
          'Transpor = mover todos acordes/notas por mesmo número de semitons. C G Am F +2 = D A Bm G.',
          'Capotraste: forma permanece; som sobe casas do capo. Capo 2 com forma G toca A; capo 3 com forma C toca D#. Bom para acordes abertos em qualquer tom.',
          'Sistema Nashville/Romano: I ii iii IV V vi vii°.'
        ],
        keyTerms: [{ term: 'Capotraste', definition: 'Traste móvel que sobe afinação.' }, { term: 'Transpor', definition: 'Mudar tom por semitons.' }],
        example: { title: 'Capo', explanation: 'Forma C com capo 2 soa D; forma G com capo 2 soa A.' },
        exercise: { title: 'Capo', instructions: ['C G Am F.', 'Capo 2, mesma forma, som +2.', 'Ajuste afinação.', 'Escolha tom confortável.'], durationMin: 8, focus: 'Capo/transposição' },
        tips: ['Capo não substitui afinação.', 'Acordes abertos em qualquer tom.', 'Cantores gostam de capo.'],
        commonMistakes: ['Esquecer som do capo.', 'Transpor só raiz.', 'Tom alto demais.'],
        quiz: [
          q('capo1', 'Capo 2 com forma G soa...', ['A', 'F#', 'G', 'D'], 0, '+2 semitons.'),
          q('transp1', 'C G Am F +2 semitons =...', ['D A Bm G', 'B F# G# E', 'C G Am F', 'Db Ab Bbm Gb'], 0, 'D A Bm G.')
        ],
        xp: 25
      })
    ]
  },
  {
    id: 'escalas-braco',
    title: 'Escalas e braço',
    description: 'Pentatônicas, escalas menores, posições CAGED, três notas por corda e transposição.',
    level: 'intermediario',
    order: 5,
    lessons: [
      makeLesson({
        id: 'pentatonica-menor',
        moduleId: 'escalas-braco',
        title: 'Pentatônica menor',
        level: 'intermediario',
        summary: '5 notas, forma, tocar no braço e aplicar em rock/blues.',
        objectives: ['Construir menor pentatônica', 'Tocar forma', 'Usar em solo básico'],
        theory: [
          'Menor pentatônica: 1 b3 4 5 b7. Em A: A C D E G. Remove 2 e 6 da menor natural.',
          'Forma em A (corda 6 casa5): 5-8; 5-7; 5-7; 5-7; 5-8; 5-8. Transponível.'
        ],
        keyTerms: [{ term: 'Pentatônica', definition: 'Escala de 5 notas.' }],
        example: { title: 'A menor pentatônica', explanation: 'A C D E G.', scale: 'pentatonica-menor', tempo: 100, tab: 'e|5-8|\nB|5-8|\nG|5-7|\nD|5-7|\nA|5-7|\nE|5-8|' },
        exercise: { title: 'Forma pentatônica', instructions: ['A menor.', 'Forma.', 'Metrônomo.', 'Toque sobre Am.'], tempo: 100, durationMin: 10, focus: 'Pentatônica menor' },
        tips: ['Menos notas = mais foco.', 'Resolva em A.', 'Não só descer.'],
        commonMistakes: ['Tocar tudo rápido.', 'Ignorar raiz.', 'Só uma forma.'],
        quiz: [
          q('pent1', 'A menor pentatônica é...', ['A C D E G', 'A B C D E', 'A C D E F', 'A C# D E G'], 0, '1 b3 4 5 b7.'),
          q('pent2', 'Fórmula menor pentatônica é...', ['1 b3 4 5 b7', '1 2 3 4 5', '1 3 5', '1 b3 b5'], 0, 'Cinco notas.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'pentatonica-maior',
        moduleId: 'escalas-braco',
        title: 'Pentatônica maior',
        level: 'intermediario',
        summary: '1 2 3 5 6, relação com menor relativa e sons maiores.',
        objectives: ['Construir maior pentatônica', 'Relacionar com menor', 'Tocar'],
        theory: [
          'Maior pentatônica: 1 2 3 5 6. Em C: C D E G A. É menor pentatônica relativa iniciando 3 semitons acima? A menor relativa usa mesmas notas; forma deslocada.',
          'C maior pentatônica = C D E G A. A menor pentatônica = A C D E G. Mesmas notas, tônica diferente.'
        ],
        keyTerms: [{ term: 'Relativa', definition: 'Maior e menor com mesmas notas.' }],
        example: { title: 'C maior pentatônica', explanation: 'C D E G A.', scale: 'pentatonica-maior' },
        exercise: { title: 'Maior pentatônica', instructions: ['C maior.', 'C D E G A.', 'Compare com A menor.', 'Tocar sobre acorde maior.'], tempo: 100, durationMin: 8, focus: 'Pentatônica maior' },
        tips: ['Não confundir com menor.', 'Bom para country/pop.', 'Forma deslocada.'],
        commonMistakes: ['Achar que é só menor.', 'Usar notas erradas.', 'Ignorar resolução.'],
        quiz: [
          q('pentmaior1', 'C maior pentatônica é...', ['C D E G A', 'C D E F G', 'C D E G B', 'C D Eb G A'], 0, '1 2 3 5 6.'),
          q('pentmaior2', 'C maior e A menor pentatônica...', ['Mesmas notas', 'Notas diferentes', 'Oitavas', 'Modos diferentes sempre'], 0, 'Relativas.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'menor-natural-harmonica',
        moduleId: 'escalas-braco',
        title: 'Menor natural, harmônica e melódica',
        level: 'intermediario',
        summary: 'Diferenças, formas e aplicações.',
        objectives: ['Construir menores', 'Diferenciar 6/7', 'Tocar em braço'],
        theory: [
          'Menor natural: 1 2 b3 4 5 b6 b7. Menor harmônica: sobe b7 -> 7 (natural). Menor melódica: sobe b6/b7 -> 6/7 natural.',
          'Menor natural relativa da maior (6º grau). Menor harmônica cria vii°7 e dominante V maior/V7. Menor melódica reduz intervalo b6->7.'
        ],
        keyTerms: [
          { term: 'Menor natural', definition: '1 2 b3 4 5 b6 b7.' },
          { term: 'Menor harmônica', definition: 'b7 vira 7.' },
          { term: 'Menor melódica', definition: 'b6 e b7 viram 6 e 7 subindo.' }
        ],
        example: { title: 'A menores', explanation: 'Natural A B C D E F G; harmônica ... G#; melódica subindo ... F# G#.', scale: 'menor-natural' },
        exercise: { title: 'Comparar menores', instructions: ['A natural.', 'A harmônica (G#).', 'A melódica (F# G#).', 'Ouvir diferença.'], tempo: 90, durationMin: 10, focus: 'Menores' },
        tips: ['Menor harmônica tem intervalo de segunda aumentada.', 'Jazz usa melódica subindo.', 'Não precisa tudo no início.'],
        commonMistakes: ['Achar harmônica=melódica.', 'Escrever errado.', 'Ignorar resolução.'],
        quiz: [
          q('mennat1', 'A menor natural é...', ['A B C D E F G', 'A B C D E F# G#', 'A B C D E F# G', 'A Bb C D E F G'], 0, 'Menor natural.'),
          q('mennat2', 'Menor harmônica sobe...', ['b7 para 7', 'b6 para 6', 'Tudo', 'Raiz'], 0, 'G -> G# em A.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'caged',
        moduleId: 'escalas-braco',
        title: 'Posições CAGED',
        level: 'intermediario',
        summary: '5 formas maiores, relação com acordes, transposição.',
        objectives: ['Nomear C A G E D', 'Tocar forma', 'Conectar acorde+escala'],
        theory: [
          'CAGED: cinco formas de acorde maior que se repetem no braço. Em C, formas C, A, G, E, D cobrindo braço. Cada forma pode virar pentatônica/escala.',
          'Conecta acorde e escala no mesmo lugar. Bom para transposição.'
        ],
        keyTerms: [{ term: 'CAGED', definition: 'Sistema de 5 formas.' }],
        example: { title: 'C maior formas', explanation: 'C, A, G, E, D formas.' },
        exercise: { title: 'CAGED', instructions: ['Em C.', 'Monte forma C, depois A, G, E, D.', 'Conecte formas.', 'Toque escala dentro.'], durationMin: 10, focus: 'CAGED' },
        tips: ['Comece com acorde.', 'Não precisa tudo no dia 1.', 'Conecte.'],
        commonMistakes: ['Só escala sem acorde.', 'Só uma forma.', 'Ignorar raiz.'],
        quiz: [
          q('caged1', 'CAGED são...', ['5 formas C A G E D', '5 cordas', '5 escalas', '5 tempos'], 0, 'CAGED.'),
          q('caged2', 'Bom para...', ['Conectar acorde e escala', 'Afinar', 'Ler partitura', 'Palheta'], 0, 'Transpor e tocar no braço.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'tres-notas-por-corda',
        moduleId: 'escalas-braco',
        title: 'Três notas por corda',
        level: 'intermediario',
        summary: 'Sequências, posições, eficiência e solos.',
        objectives: ['Tocar 3 por corda', 'Conectar', 'Criar sequências'],
        theory: [
          'TNPS: 3 notas por corda. Em menor pentatônica, padrão 3-5-8; 3-5-7... Conecta posições e melhora palheta.',
          'Útil para sequências e jazz. Não só velocidade; fraseado.'
        ],
        keyTerms: [{ term: 'TNPS', definition: 'Three notes per string.' }],
        example: { title: 'Pentatônica TNPS', explanation: '3-5-8 por corda.' },
        exercise: { title: '3 por corda', instructions: ['A menor pentatônica.', '3 notas corda.', 'Conecte.', 'Sequência 1-2-3-1.'], tempo: 100, durationMin: 10, focus: 'TNPS' },
        tips: ['Alternate picking.', 'Metrônomo.', 'Não só velocidade.'],
        commonMistakes: ['Pular cordas.', 'Ignorar ritmo.', 'Só fraseado lick.'],
        quiz: [
          q('tnps1', 'TNPS significa...', ['3 notas por corda', '3 acordes', '3 tempos', '3 cordas'], 0, 'Three notes per string.'),
          q('tnps2', 'Bom para...', ['Conectar posições', 'Afinar', 'Ler lírica', 'Palheta'], 0, 'Eficiência e sequências.')
        ],
        xp: 30
      })
    ]
  },
  {
    id: 'tecnica',
    title: 'Técnica',
    description: 'Alternate picking, legato, slides, bending, vibrato, economy/sweep, palm mute e acentos.',
    level: 'intermediario',
    order: 6,
    lessons: [
      makeLesson({
        id: 'alternate-picking',
        moduleId: 'tecnica',
        title: 'Alternate picking',
        level: 'intermediario',
        summary: 'D/U limpo, sincronia, metrônomo, cordas e velocidade.',
        objectives: ['Alternar D/U', 'Sincronizar mão esquerda', 'Escalas com palheta'],
        theory: [
          'Alternate picking: sempre D U D U. Movimento punho; pequeno. Comece lento. Não acelere até limpo.',
          'Sincronia: mão da escala e palheta juntas. Relaxamento.'
        ],
        keyTerms: [{ term: 'Alternate picking', definition: 'D/U alternado.' }],
        example: { title: 'Escala cromática', explanation: '1-2-3-4 cada corda, D U D U.', tempo: 60, tab: 'e|1-2-3-4|\nB|1-2-3-4|\nG|1-2-3-4|\nD|1-2-3-4|\nA|1-2-3-4|\nE|1-2-3-4|' },
        exercise: { title: 'D U D U', instructions: ['Cromática.', 'Metrônomo 60.', 'D U D U.', 'Suba velocidade só se limpo.'], tempo: 60, durationMin: 10, focus: 'Alternate picking' },
        tips: ['Menos movimento.', 'Relaxe.', 'Metrônomo.'],
        commonMistakes: ['Acelerar.', 'Tensão.', 'Pular palheta.', 'Perder sincronia.'],
        quiz: [
          q('alt1', 'Alternate picking é...', ['D U D U', 'Só D', 'Só U', 'Sweep'], 0, 'Alternar.'),
          q('alt2', 'Primeiro acelerar quando...', ['Limpo e relaxado', 'Apertado', 'Rápido e sujo', 'Sem metrônomo'], 0, 'Limpo primeiro.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'legato',
        moduleId: 'tecnica',
        title: 'Legato: hammer-on e pull-off',
        level: 'intermediario',
        summary: 'Som sem palheta, volume, sincronia, notas-guia.',
        objectives: ['Fazer h/p', 'Equilibrar volume', 'Aplicar'],
        theory: [
          'Hammer-on: pressionar corda com outro dedo para subir nota sem palheta. Pull-off: puxar dedo para baixo voltando nota, sem palheta. Corda precisa estar vibrando.',
          'Dedo destino deve chegar antes/no tempo. Não puxe só dedo; a corda puxada restoa.'
        ],
        keyTerms: [{ term: 'Hammer-on', definition: 'h; subir sem palheta.' }, { term: 'Pull-off', definition: 'p; voltar sem palheta.' }],
        example: { title: 'h/p', explanation: 'E|0-h-2-p-0| etc.', tempo: 80, tab: 'e|0-h2-p0|\nB|---------|\nG|---------|\nD|---------|\nA|---------|\nE|---------|' },
        exercise: { title: 'h/p', instructions: ['0-h2-p0.', 'Volume igual.', 'Palhetar 1ª nota só.', 'Metrônomo.'], tempo: 80, durationMin: 8, focus: 'Legato' },
        tips: ['Mão forte mas relaxada.', 'Volume.', 'Hammer com yema.', 'Pull-off puxa.'],
        commonMistakes: ['Fraco.', 'Chegar atrasado.', 'Palhetar sem querer.', 'Tensão.'],
        quiz: [
          q('leg1', 'Hammer-on sobe nota...', ['Sem palheta', 'Com palheta', 'Afinando', 'Abafando'], 0, 'Sem palheta.'),
          q('leg2', 'Pull-off volta nota...', ['Sem palheta', 'Com palheta', 'Afinando', 'Pulando corda'], 0, 'Sem palheta.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'slides',
        moduleId: 'tecnica',
        title: 'Slides e shifts',
        level: 'intermediario',
        summary: 'Deslizar com mesmo dedo, shifts, slide-in/out.',
        objectives: ['Slide horizontal', 'Shift sem ruído', 'Aplicar'],
        theory: [
          'Slide: mesmo dedo desliza entre casas. Nota inicial só precisa ser tocada se desejar; slide pode entrar sem som antes. Sem palhetar na chegada se não for necessário.',
          'Shift: mover mão preservando forma. Relaxar.'
        ],
        keyTerms: [{ term: 'Slide', definition: 'Deslizar entre casas.' }, { term: 'Shift', definition: 'Mover mão/posição.' }],
        example: { title: 'slide', explanation: 'E|3-s-5| or 3/5.', tempo: 80 },
        exercise: { title: 'Slide', instructions: ['3-s5-s3.', 'Sem palhetar demais.', 'Relaxar.', 'Escala com slides.'], tempo: 80, durationMin: 8, focus: 'Slides' },
        tips: ['Suave.', 'Sem ruído extra.', 'Slide-in.'],
        commonMistakes: ['Apertar.', 'Palhetar demais.', 'Sem tempo.'],
        quiz: [
          q('slide1', 'Slide usa...', ['Mesmo dedo entre casas', 'Palheta sempre', 'Outra corda', 'Afinação'], 0, 'Mesmo dedo.'),
          q('slide2', 'Shift é...', ['Mover mão/posição', 'Bater', 'Afinar', 'Tapping'], 0, 'Mover posição.')
        ],
        xp: 25
      }),
      makeLesson({
        id: 'bending-vibrato',
        moduleId: 'tecnica',
        title: 'Bending e vibrato',
        level: 'intermediario',
        summary: 'Semitom/tom, alvo, punho, vibrato.',
        objectives: ['Bend semitom/tom', 'Acertar nota-alvo', 'Vibrato'],
        theory: [
          'Bend: puxar corda para subir nota. Bend de semitom = +1; tom = +2. Alvo: nota que soará. Apoie com outros dedos. Não estique só punho.',
          'Vibrato: variação contínua. Pulso+punho; uniforme. Em rock/blues, semitom/tom.'
        ],
        keyTerms: [{ term: 'Bend', definition: 'Puxar corda.' }, { term: 'Vibrato', definition: 'Oscilação.' }, { term: 'Release', definition: 'Soltar voltando.' }],
        example: { title: 'Bend', explanation: 'Bend em 5ª casa corda B para nota alvo 7ª? Ajuste.' },
        exercise: { title: 'Alvo', instructions: ['Tome nota-alvo com outra posição.', 'Bend até combinar.', 'Semitom/tom.', 'Vibrato.'], tempo: 80, durationMin: 8, focus: 'Bending/vibrato' },
        tips: ['Apoie dedos.', 'Acerte nota.', 'Não exagere.', 'Vibrato uniforme.'],
        commonMistakes: ['Só punho.', 'Sem alvo.', 'Exagerar.', 'Vibrato torto.'],
        quiz: [
          q('bend1', 'Bend de tom =...', ['+2 semitons', '+1 semitom', '-1', '0'], 0, 'Tom = 2 semitons.'),
          q('bend2', 'Alvo do bend é...', ['Nota final soada', 'Corda abafada', 'Palheta', 'Afinação'], 0, 'Acertar nota.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'economy-sweep',
        moduleId: 'tecnica',
        title: 'Economy picking e sweep picking',
        level: 'avancado',
        summary: 'Economia, varredura, arpejos, sincronia.',
        objectives: ['Entender economy', 'Sweep triade', 'Sincronizar'],
        theory: [
          'Economy picking: usa D/U conveniente, incluindo mesmo sentido ao trocar corda. Reduz movimento. Não confundir com alternate.',
          'Sweep picking: varrer cordas com um movimento contínuo para arpejos. Precisa abafar cada nota e não "sujar". Comece com triades simples.'
        ],
        keyTerms: [{ term: 'Economy picking', definition: 'Minimizar palheta.' }, { term: 'Sweep picking', definition: 'Varrer arpejo.' }],
        example: { title: 'Arpejo', explanation: 'Sweep triade.' },
        exercise: { title: 'Sweep triade', instructions: ['Acorde/arpejo simples.', 'Abafe.', 'Mão esquerda sincronizada.', 'Lento.'], tempo: 70, durationMin: 10, focus: 'Economy/Sweep' },
        tips: ['Limpo antes de rápido.', 'Abafar.', 'Sincronia.'],
        commonMistakes: ['Sujar.', 'Sem abafar.', 'Acelerar.', 'Tensão.'],
        quiz: [
          q('econ1', 'Economy reduz...', ['Movimento da palheta', 'Notas', 'Afinação', 'Cordas'], 0, 'Movimento.'),
          q('sweep1', 'Sweep é...', ['Varrer arpejo', 'Tapping', 'Slide', 'Bending'], 0, 'Sweep picking.')
        ],
        xp: 30
      }),
      makeLesson({
        id: 'palm-muting',
        moduleId: 'tecnica',
        title: 'Palm muting e acentos',
        level: 'intermediario',
        summary: 'Abafar, dinâmica, groove, pocket.',
        objectives: ['PM', 'Acentos', 'Groove'],
        theory: [
          'Palm muting: polegar/antebraço leve sobre cordas perto da ponte. Abafa sem silenciar. Menos = mais brilho; mais = mais percussão.',
          'Dinâmica: forte/piano, acentos. Groove depende de ritmo + mute.'
        ],
        keyTerms: [{ term: 'Palm muting', definition: 'Abafar com mão direita.' }, { term: 'Dinâmica', definition: 'Variação de volume.' }],
        example: { title: 'PM', explanation: 'PM em power chords.' },
        exercise: { title: 'PM', instructions: ['Power chord.', 'PM + solto.', 'Acento.', 'Groove.'], tempo: 100, durationMin: 8, focus: 'Palm muting' },
        tips: ['Perto da ponte.', 'Não silenciar tudo.', 'Dinâmica.'],
        commonMistakes: ['Muito pressão.', 'Sem acento.', 'Ignorar ritmo.'],
        quiz: [
          q('pm1', 'Palm muting abafa...', ['Com mão direita perto da ponte', 'Com palheta', 'Afinando', 'Com ponte'], 0, 'PM.'),
          q('pm2', 'Dinâmica é...', ['Variação de volume', 'Afinação', 'Velocidade', 'Acorde'], 0, 'Forte/piano.')
        ],
        xp: 25
      })
    ]
  },
  {
    id: 'improvisacao-solos',
    title: 'Improvisação e solos',
    description: 'Solo sobre pentatônica, acordes-guia, fraseado, motivos, call-and-response, blues, modos.',
    level: 'avancado',
    order: 7,
    lessons: [
      makeLesson({
        id: 'solo-pentatonica',
        moduleId: 'improvisacao-solos',
        title: 'Primeiro solo com pentatônica',
        level: 'avancado',
        summary: 'Tocar sobre progressão, metrônomo, espaço, resolução.',
        objectives: ['Solo simples', 'Espaço', 'Resolver'],
        theory: [
          'Comece com Am pentatônica sobre Am. Menos notas. Espaço. Repita motivo. Acerte tempo. Termine em nota da acorde (A/C/E).',
          'Solo = frases, não só velocidade.'
        ],
        keyTerms: [{ term: 'Solo', definition: 'Melodia improvisada.' }],
        example: { title: 'Am', explanation: 'A C D E G sobre Am.', scale: 'pentatonica-menor', tempo: 80 },
        exercise: { title: 'Solo básico', instructions: ['Backing track Am.', 'A menor pentatônica.', 'Metrônomo.', 'Espaço.', 'Resolver em A/C/E.'], tempo: 80, durationMin: 10, focus: 'Solo' },
        tips: ['Menos é mais.', 'Repetir motivo.', 'Resolução.'],
        commonMistakes: ['Só velocidade.', 'Sem espaço.', 'Sem tempo.', 'Sem resolução.'],
        quiz: [
          q('solo1', 'Primeiro solo melhor é...', ['Pentatônica + espaço + tempo', 'Tudo rápido', 'Sem acorde', 'Sem metrônomo'], 0, 'Básico limpo.'),
          q('solo2', 'Notas-guia resolvem...', ['Em notas da acorde', 'Qualquer nota', 'Semitom', 'Silêncio'], 0, 'Acorde.')
        ],
        xp: 35
      }),
      makeLesson({
        id: 'acordes-notas-guia',
        moduleId: 'improvisacao-solos',
        title: 'Acordes e notas-guia',
        level: 'avancado',
        summary: '1,3,5,7, frases por acorde, chord tones.',
        objectives: ['Saber notas-guia', 'Mirar acorde', 'Cadências'],
        theory: [
          'Notas-guia: 1,3,5,7. Em ii-V-I, usar acordes em cada trecho. Scale escolhida pelo acorde.',
          'Comece pentatônica; depois inclua notas-guia. Mantenha harmonia.'
        ],
        keyTerms: [{ term: 'Nota-guia', definition: 'Nota que define acorde.' }],
        example: { title: 'ii-V-I', explanation: 'Dm7-G7-Cmaj7.', tempo: 80 },
        exercise: { title: 'Notas-guia', instructions: ['ii-V-I.', '1/3/5/7.', 'Escala por acorde.', 'Frases.'], tempo: 80, durationMin: 10, focus: 'Chord tones' },
        tips: ['Pentatônica + notas-guia.', 'Resolver.', 'Saber acorde.'],
        commonMistakes: ['Escala sem acorde.', 'Sem resolução.', 'Ignorar tensão.'],
        quiz: [
          q('guia1', 'Notas-guia básicas são...', ['1 3 5 7', '1 2 3 4', '5 7', '1 4'], 0, 'Acorde.'),
          q('guia2', 'ii-V-I em C é...', ['Dm7 G7 Cmaj7', 'C G Am F', 'Am F C G', 'E A D'], 0, 'ii-V-I.')
        ],
        xp: 35
      }),
      makeLesson({
        id: 'fraseado-motivos',
        moduleId: 'improvisacao-solos',
        title: 'Fraseado, motivos e repetição',
        level: 'avancado',
        summary: 'Criar motivo, variar, espaço, call-and-response.',
        objectives: ['Criar motivo', 'Variar', 'Espaço'],
        theory: [
          'Motivo: pequena frase. Repetir, variar (transpor, inverter, ritmo). Espaço. Fraseado com pontuação. Call-and-response.',
          'Solo tem início/meio/fim. Não encher.'
        ],
        keyTerms: [{ term: 'Motivo', definition: 'Ideia curta repetida.' }, { term: 'Call-and-response', definition: 'Pergunta/resposta.' }],
        example: { title: 'Motivo', explanation: 'Repetir 3 notas + variar.' },
        exercise: { title: 'Motivo', instructions: ['Crie motivo 3-5 notas.', 'Repita.', 'Varie.', 'Call-response.'], tempo: 80, durationMin: 10, focus: 'Fraseado' },
        tips: ['Espaço.', 'Repetição.', 'Variação pequena.'],
        commonMistakes: ['Sem repetição.', 'Sem espaço.', 'Só velocidade.'],
        quiz: [
          q('frase1', 'Fraseado inclui...', ['Espaço, motivo, pontuação', 'Só velocidade', 'Só acorde', 'Só afinação'], 0, 'Musicalidade.'),
          q('frase2', 'Call-and-response é...', ['Pergunta/resposta', 'Tapping', 'Slide', 'Bending'], 0, 'Diálogo.')
        ],
        xp: 35
      }),
      makeLesson({
        id: 'blues-solo',
        moduleId: 'improvisacao-solos',
        title: 'Blues e scale blues',
        level: 'avancado',
        summary: '12-bar blues, pentatônica+blue, bending, vibrato.',
        objectives: ['12 barras', 'Escala blues', 'Solo blues'],
        theory: [
          'Blues 12 barras em A: A7(4) D7(2) A7(2) E7 D7 A7 E7. A menor pentatônica + blue note (b5). Bending, vibrato.',
          'Slides, hammer, pull. Espaço.'
        ],
        keyTerms: [{ term: 'Blue note', definition: 'b5/b3/ b7 coloração.' }],
        example: { title: 'A blues', explanation: 'A C D D# E G.', scale: 'blues', tempo: 80 },
        exercise: { title: 'Blues', instructions: ['12 barras.', 'A pentatônica + blue.', 'Bend/vibrato.', 'Espaço.'], tempo: 80, durationMin: 10, focus: 'Blues' },
        tips: ['Menos notas.', 'Bending acerte.', 'Groove.'],
        commonMistakes: ['Só velocidade.', 'Sem groove.', 'Sem blue.'],
        quiz: [
          q('blues1', '12-bar blues tem...', ['12 compassos', '12 notas', '12 acordes', '12 tempos'], 0, '12 barras.'),
          q('blues2', 'Escala blues adiciona...', ['Blue note (b5)', 'Oitava', '7', 'Semitom'], 0, 'b5.')
        ],
        xp: 35
      }),
      makeLesson({
        id: 'modos',
        moduleId: 'improvisacao-solos',
        title: 'Modos',
        level: 'avancado',
        summary: 'Dórico, Frígio, Lídio, Mixolídio, Eólio, Locriano; função.',
        objectives: ['Nomear modos', 'Relação com maior', 'Usar sobre acordes'],
        theory: [
          'Modos são escalas maiores iniciando em outros graus. Dórico 1 2 b3 4 5 6 b7; Frígio 1 b2 b3 4 5 b6 b7; Lídio 1 2 3 #4 5 6 7; Mixolídio 1 2 3 4 5 6 b7; Eólio menor natural; Locriano 1 b2 b3 4 b5 b6 b7.',
          'Modalidade foca acorde/centro; não só tocar escala. Dórico sobre m7; Mixolídio sobre 7; Lídio sobre maj7.'
        ],
        keyTerms: [{ term: 'Modo', definition: 'Escala derivada de grau da maior.' }],
        example: { title: 'Dórico', explanation: 'D E F G A B C.', scale: 'dorica' },
        exercise: { title: 'Modos', instructions: ['Mesma escala base.', 'Comece graus.', 'Acorde.', 'Tocar.'], tempo: 90, durationMin: 10, focus: 'Modos' },
        tips: ['Função.', 'Centro.', 'Não só nome.'],
        commonMistakes: ['Só nome.', 'Sem acorde.', 'Ignorar centro.'],
        quiz: [
          q('modo1', 'Dórico é...', ['1 2 b3 4 5 6 b7', '1 2 3 4 5 6 7', '1 b2', '1 3 5'], 0, 'Dórico.'),
          q('modo2', 'Mixolídio sobre...', ['Acorde dominante 7', 'm7', 'dim', 'maj7'], 0, 'V7.')
        ],
        xp: 35
      })
    ]
  }
];

export function getModule(id: string): Module | undefined {
  return CURRICULUM.find((m) => m.id === id);
}

export function getAllLessons(): Lesson[] {
  return CURRICULUM.flatMap((m) => m.lessons);
}

export function getLesson(moduleId: string, lessonId: string): Lesson | undefined {
  return getModule(moduleId)?.lessons.find((l) => l.id === lessonId);
}

export function findLessonById(lessonId: string): { module: Module; lesson: Lesson } | undefined {
  for (const module of CURRICULUM) {
    const lesson = module.lessons.find((l) => l.id === lessonId);
    if (lesson) return { module, lesson };
  }
  return undefined;
}

export function lessonOrder(): Lesson[] {
  return getAllLessons();
}

export function nextLesson(moduleId: string, lessonId: string): Lesson | undefined {
  const all = lessonOrder();
  const idx = all.findIndex((l) => l.moduleId === moduleId && l.id === lessonId);
  return idx >= 0 ? all[idx + 1] : undefined;
}

export function prevLesson(moduleId: string, lessonId: string): Lesson | undefined {
  const all = lessonOrder();
  const idx = all.findIndex((l) => l.moduleId === moduleId && l.id === lessonId);
  return idx > 0 ? all[idx - 1] : undefined;
}
