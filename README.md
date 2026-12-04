# Guitar Coach

App web didático para aprender **guitarra desde o básico até solos**, em português. Não precisa de backend nem de arquivos de áudio externos: o som é gerado no navegador com Web Audio API. O progresso fica no `localStorage` do navegador.

## Como rodar

```bash
cd GuitarCoach
npm install
npm run dev
```

Abra `http://localhost:5173`.

Build:

```bash
npm run build
```

Verificação de tipos:

```bash
npm run typecheck
```

## O que tem

### Curso didático (`#/curso`)
Caminho em módulos:

1. **Fundamentos**: postura, partes da guitarra, afinação, cordas/casas/notas, palheta e limpeza.
2. **Primeiros acordes**: acordes abertos maiores/menores, transições, contagem, primeira progressão.
3. **Ritmo e leitura**: tablatura, metrônomo/subdivisões, rasgueado, fingerpicking.
4. **Harmonia básica**: semitons/acidentes, escala maior, campo harmônico, menores/diminutos/inversões, transposição/capo.
5. **Escalas e braço**: pentatônica menor/maior, menores natural/harmônica/melódica, CAGED, três notas por corda.
6. **Técnica**: alternate picking, legato, slides, bending/vibrato, economy/sweep, palm muting.
7. **Improvisação e solos**: primeiro solo, acordes-guia, fraseado/motivos, blues, modos.

Cada lição tem: objetivos, teoria, termos, exemplo (com tablatura/acorde/escala quando aplicável), exercício, dicas, erros comuns, quiz, XP e navegação anterior/próxima.

### Ferramentas interativas
- **Prática (`#/pratica`)**: timer, registro de prática, metrônomo, rotinas prontas (15/20/30/45 min), meta diária.
- **Escalas (`#/escalas`)**: construa escalas, veja fórmula/notas/uso, veja no braço, ouça subindo/descendo. Inclui maior, menores, pentatônicas, blues, modos, diminutas, cromática.
- **Acordes (`#/acordes`)**: qualidades, notas, inversões, diagramas, escala sugerida, transposição, playback/arpejo.
- **Braço (`#/braco`)**: braço clicável, destaque de escala/acorde, afinação, capo, canhoto, número de casas. Clique em nota para ouvir.
- **Ritmo (`#/ritmo`)**: metrônomo, BPM, subdivisões, compassos, contagem, padrões de rasgueado, tap tempo.
- **Ouvido (`#/ouvido`)**: treino de intervalos, acordes, escalas e ritmo com resposta e pontuação.
- **Solo Lab (`#/solo`)**: progressões, tom, escala, backing track gerado, arpejo/baixo, escala no braço, prompts de improvisação, metrônomo, timer.
- **Repertório (`#/repertorio`)**: progressões/músicas simples, acordes, diagramas, transposição, capo, playback, metrônomo.
- **Afinador (`#/afinador`)**: afinador cromático por microfone, nota, frequência, cents, alvos por corda, referência sonora. Precisa permitir microfone.
- **Progresso (`#/progresso`)**: XP, streak, lições, quizzes, histórico, conquistas, por módulo, zerar progresso.
- **Configurações (`#/configuracoes`)**: afinação, capo, casas, canhoto, tema, meta diária, BPM, reset.

### Áudio sem arquivos externos
`src/audio/AudioEngine.ts` gera som de corda com **Karplus-Strong**, acordes, escalas, tablatura, cliques de metrônomo, trilhas harmônicas e referências. `src/audio/pitchDetection.ts` detecta pitch por autocorrelação para o afinador.

## Afinações
Estandard EADGBE, meio tom abaixo, um tom abaixo, Drop D, Drop C, DADGAD, Open G, Open D, Open E, Open A.

## Persistência
- Progresso: `guitar-coach-progress-v1`
- Configurações: `guitar-coach-settings-v1`

## Estrutura
```
src/
  audio/        AudioEngine + pitchDetection
  components/   Fretboard, ChordDiagram, Metronome, Tuner, Quiz, etc.
  data/         curriculum, progressions, routines, songs
  music/        notes, scales, harmony, chords, tunings, fretboard
  pages/        rotas
  state/        progress/settings + hooks
  styles.css
  types.ts
```

## Nota sobre build neste ambiente
O projeto usa a distribuição WebAssembly oficial do Rollup (`@rollup/wasm-node`) para que o Vite funcione em ambientes Windows que bloqueiam binários nativos por política de Controle de Aplicativo.
