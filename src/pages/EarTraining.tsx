import { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { chordToMidiNotes } from '../music/harmony';
import { midiToNoteName } from '../music/notes';
import { SCALES, scaleNotesInOctaves } from '../music/scales';
import { noteToMidi } from '../music/notes';

type Mode = 'intervalos' | 'acordes' | 'escalas' | 'ritmo';
type Question = { prompt: string; options: string[]; answer: string; midis?: number[]; sequence?: number[][]; };

const INTERVALS = [
  { name: '2ª menor', semis: 1 }, { name: '2ª maior', semis: 2 }, { name: '3ª menor', semis: 3 }, { name: '3ª maior', semis: 4 },
  { name: '4ª justa', semis: 5 }, { name: 'Trítono', semis: 6 }, { name: '5ª justa', semis: 7 }, { name: '6ª menor', semis: 8 },
  { name: '6ª maior', semis: 9 }, { name: '7ª menor', semis: 10 }, { name: '7ª maior', semis: 11 }, { name: 'Oitava', semis: 12 }
];
const CHORD_QUALITIES = [
  { name: 'Maior', suffix: '' }, { name: 'Menor', suffix: 'm' }, { name: 'Dominante 7', suffix: '7' },
  { name: 'Menor 7', suffix: 'm7' }, { name: 'Sétima maior', suffix: 'maj7' }, { name: 'Diminuto', suffix: 'dim' }, { name: 'Sus4', suffix: 'sus4' }
];
const RHYTHMS = [
  { name: '1&2&3&4&', pattern: [1, 1, 1, 1, 1, 1, 1, 1] },
  { name: '1-2-3-4', pattern: [1, 0, 1, 0, 1, 0, 1, 0] },
  { name: 'Sincopado', pattern: [1, 0, 0, 1, 0, 1, 0, 0] },
  { name: 'Semicolcheias', pattern: [1, 1, 1, 1, 1, 1, 1, 1] }
];

function random<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

export function EarTraining() {
  const [mode, setMode] = useState<Mode>('intervalos');
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const generate = (m: Mode): Question => {
    if (m === 'intervalos') {
      const interval = random(INTERVALS);
      const root = 55 + Math.floor(Math.random() * 12);
      const options = shuffle([interval.name, ...shuffle(INTERVALS.filter((i) => i.name !== interval.name)).slice(0, 3).map((i) => i.name)]);
      return { prompt: 'Qual intervalo você ouviu?', options, answer: interval.name, midis: [root, root + interval.semis] };
    }
    if (m === 'acordes') {
      const quality = random(CHORD_QUALITIES);
      const root = 48 + Math.floor(Math.random() * 12);
      const rootName = midiToNoteName(root);
      const options = shuffle([quality.name, ...shuffle(CHORD_QUALITIES.filter((q) => q.name !== quality.name)).slice(0, 3).map((q) => q.name)]);
      return { prompt: `Qualidade do acorde em ${rootName}?`, options, answer: quality.name, midis: chordToMidiNotes(`${rootName}${quality.suffix}`) };
    }
    if (m === 'escalas') {
      const scale = random(SCALES.filter((s) => s.formula.length >= 5));
      const root = noteToMidi(random(['C', 'D', 'E', 'F', 'G', 'A']), 4);
      const options = shuffle([scale.name, ...shuffle(SCALES.filter((s) => s.id !== scale.id)).slice(0, 3).map((s) => s.name)]);
      return { prompt: 'Qual escala você ouviu?', options, answer: scale.name, midis: scaleNotesInOctaves(root, scale, 1) };
    }
    // ritmo
    const rhythm = random(RHYTHMS);
    const options = shuffle([rhythm.name, ...shuffle(RHYTHMS.filter((r) => r.name !== rhythm.name)).slice(0, 3).map((r) => r.name)]);
    return { prompt: 'Qual ritmo você ouviu?', options, answer: rhythm.name, sequence: [rhythm.pattern] };
  };

  const next = (m: Mode = mode) => { setQuestion(generate(m)); setAnswer(null); };

  const startMode = (m: Mode) => { setMode(m); setScore(0); setTotal(0); next(m); };

  const play = async () => {
    if (!question) return;
    await audioEngine.unlock();
    if (mode === 'intervalos' && question.midis) {
      audioEngine.playSequence(question.midis, 120, 0.45);
    } else if (mode === 'acordes' && question.midis) {
      audioEngine.playChord(question.midis, { duration: 1.0 });
    } else if (mode === 'escalas' && question.midis) {
      audioEngine.playScale(question.midis, { bpm: 140, direction: 'up' });
    } else if (mode === 'ritmo' && question.sequence) {
      const pattern = question.sequence[0];
      pattern.forEach((on, i) => { if (on) window.setTimeout(() => audioEngine.playClick(i % 2 === 0), i * 150); });
    }
  };

  const check = (opt: string) => {
    if (answer !== null || !question) return;
    setAnswer(opt);
    setTotal((t) => t + 1);
    if (opt === question.answer) setScore((s) => s + 1);
  };

  return (
    <div className="page">
      <h1>Ouvido</h1>
      <p>Treine intervalos, acordes, escalas e ritmo. Ouça, responda, veja explicação.</p>
      <div className="tabs">
        {(['intervalos', 'acordes', 'escalas', 'ritmo'] as Mode[]).map((m) => (
          <button key={m} className={mode === m ? 'active' : ''} onClick={() => startMode(m)}>
            {m === 'intervalos' ? 'Intervalos' : m === 'acordes' ? 'Acordes' : m === 'escalas' ? 'Escalas' : 'Ritmo'}
          </button>
        ))}
      </div>
      <div className="card">
        <p>Pontos: {score}/{total}</p>
        {question ? (
          <>
            <p className="quiz-prompt">{question.prompt}</p>
            <button className="btn primary" onClick={play}>▶ Ouvir novamente</button>
            <div className="quiz-options">
              {question.options.map((o) => (
                <button key={o} className={`quiz-option ${answer !== null ? (o === question.answer ? 'correct' : answer === o ? 'wrong' : '') : ''}`} onClick={() => check(o)} disabled={answer !== null}>{o}</button>
              ))}
            </div>
            {answer !== null && (
              <div className={`quiz-feedback ${answer === question.answer ? 'ok' : 'bad'}`}>
                <p>{answer === question.answer ? 'Correto!' : `Resposta: ${question.answer}`}</p>
                <button className="btn" onClick={() => next()}>Próxima</button>
              </div>
            )}
          </>
        ) : <button className="btn primary" onClick={() => next()}>Começar</button>}
      </div>
    </div>
  );
}
