import { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { Fretboard } from '../components/Fretboard';
import { Metronome } from '../components/Metronome';
import { PracticeTimer } from '../components/PracticeTimer';
import { PROGRESSIONS, progressionById, progressionChordsInKey } from '../data/progressions';
import { parseChordName, suggestScaleForChord } from '../music/harmony';
import { noteToMidi } from '../music/notes';
import { SCALES, scaleById, scaleNotesInOctaves } from '../music/scales';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

const KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const PROMPTS = [
  'Comece em uma nota-guia (1,3,5,7) do acorde atual.',
  'Crie um motivo de 3 notas e repita.',
  'Deixe espaço. Silêncio é parte.',
  'Resolva no final em nota da acorde.',
  'Varie ritmo, não só notas.',
  'Call-and-response: responda ao que tocou.',
  'Bend/slide pequeno para expressão.',
  'Mude de acorde exatamente no tempo.',
  'Use menos notas por vez.',
  'Termine o solo em tônica.'
];

export function SoloLab() {
  const { settings } = useSettings();
  const { practice } = useProgress();
  const [key, setKey] = useState('A');
  const [progressionId, setProgressionId] = useState('blues12');
  const [tempo, setTempo] = useState(80);
  const [scaleId, setScaleId] = useState('pentatonica-menor');
  const progression = progressionById(progressionId);
  const chords = progressionChordsInKey(progression, key);
  const suggestion = suggestScaleForChord(chords[0] ?? key);
  const scale = scaleById(scaleId);
  const firstRoot = parseChordName(chords[0] ?? key).root;
  const rootMidi = noteToMidi(firstRoot, 4);
  const scaleNotes = scaleNotesInOctaves(rootMidi, scale, 1);
  const pitchClasses = scale.formula.map((i) => (rootMidi + i) % 12);

  const playBacking = async (style: 'block' | 'arpeggio' | 'bass' = 'block') => {
    await audioEngine.unlock();
    audioEngine.playBackingTrack(chords, { bpm: tempo, barsPerChord: progression.barsPerChord ?? 4, repeats: 1, style });
  };

  const playScale = async () => {
    await audioEngine.unlock();
    audioEngine.playScale(scaleNotes, { bpm: 120, direction: 'up-down' });
  };

  return (
    <div className="page">
      <h1>Solo Lab</h1>
      <p>Crie backing track, escolha progressão/tom/escala, veja notas no braço e pratique improvisação. Do básico ao solo avançado.</p>

      <section className="controls-row card">
        <label>Tom<select value={key} onChange={(e) => setKey(e.target.value)}>{KEYS.map((k) => <option key={k} value={k}>{k}</option>)}</select></label>
        <label>Progressão<select value={progressionId} onChange={(e) => setProgressionId(e.target.value)}>{PROGRESSIONS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Escala<select value={scaleId} onChange={(e) => setScaleId(e.target.value)}>{SCALES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <label>BPM<input type="number" min={40} max={200} value={tempo} onChange={(e) => setTempo(Number(e.target.value))} /></label>
      </section>

      <section className="card">
        <h2>{progression.name}</h2>
        <p>{progression.notes}</p>
        <p><strong>Acordes em {key}:</strong> {chords.join(' · ')}</p>
        <p><strong>Escala sugerida pelo app:</strong> {suggestion.scaleName}. {suggestion.why}</p>
        <div className="button-row">
          <button className="btn primary" onClick={() => playBacking('block')}>▶ Backing track</button>
          <button className="btn" onClick={() => playBacking('arpeggio')}>Arpejado</button>
          <button className="btn" onClick={() => playBacking('bass')}>Baixo</button>
          <button className="btn" onClick={playScale}>Ouvir escala</button>
        </div>
      </section>

      <section>
        <h2>Escala no braço</h2>
        <Fretboard tuning={settings.tuningId} capo={settings.capo} leftHanded={settings.leftHanded} fretCount={settings.fretCount} highlightPitchClasses={pitchClasses} rootPitchClass={rootMidi % 12} title={`${scale.name} sobre ${chords.join(' | ')}`} />
      </section>

      <section className="grid two">
        <div className="card"><Metronome initialBpm={tempo} onBpmChange={setTempo} /></div>
        <div className="card"><PracticeTimer focus={`Solo: ${progression.name} em ${key}`} onComplete={(minutes, focus, notes) => practice(minutes, focus, notes)} /></div>
      </section>

      <section className="card">
        <h2>Prompts de improvisação</h2>
        <ul className="prompt-list">{PROMPTS.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </section>

      <section className="card">
        <h2>Roteiro para solo didático</h2>
        <ol>
          <li>Ouça backing track. Conte o tempo.</li>
          <li>Toque só notas-guia primeiro.</li>
          <li>Adicione escala. Evite encher.</li>
          <li>Crie motivo. Repita/varie.</li>
          <li>Resolva. Termine limpo.</li>
        </ol>
      </section>
    </div>
  );
}
