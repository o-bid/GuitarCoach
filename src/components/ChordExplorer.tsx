import { useMemo, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { chordFormulaName, chordToMidiNotes, suggestScaleForChord, CHORD_FORMULAS, transposeChordName } from '../music/harmony';
import { chordShapesFor } from '../music/chords';
import { midiToNoteName, noteToMidi, portugueseNoteName } from '../music/notes';
import { ChordDiagram } from './ChordDiagram';
import { Fretboard } from './Fretboard';

const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const COMMON_SUFFIXES = ['', 'm', '7', 'm7', 'maj7', 'sus4', 'sus2', '5', 'dim', 'aug', 'add9', 'm7b5'];

export function ChordExplorer({ tuning = 'standard', capo = 0, leftHanded = false, fretCount = 24 }: { tuning?: string; capo?: number; leftHanded?: boolean; fretCount?: number }) {
  const [root, setRoot] = useState('C');
  const [suffix, setSuffix] = useState('');
  const [transpose, setTranspose] = useState(0);
  const baseName = `${root}${suffix}`;
  const chordName = transpose ? transposeChordName(baseName, transpose) : baseName;
  const midis = useMemo(() => chordToMidiNotes(chordName), [chordName]);
  const pitchClasses = midis.map((m) => m % 12);
  const shapes = chordShapesFor(chordName);
  const suggestion = suggestScaleForChord(chordName);
  const rootMidi = noteToMidi(chordName.match(/^[A-G][#b]?/)?.[0] ?? 'C', 4);

  const play = async (arpeggiate = false) => {
    await audioEngine.unlock();
    audioEngine.playChord(midis, { duration: 1.2, arpeggiate, strumDelay: 0.03 });
  };

  return (
    <div className="chord-explorer">
      <div className="controls-row">
        <label>Raiz
          <select value={root} onChange={(e) => setRoot(e.target.value)}>
            {ROOTS.map((r) => <option key={r} value={r}>{r} ({portugueseNoteName(r)})</option>)}
          </select>
        </label>
        <label>Qualidade
          <select value={suffix} onChange={(e) => setSuffix(e.target.value)}>
            {COMMON_SUFFIXES.map((s) => <option key={s} value={s}>{s === '' ? 'maior' : s}</option>)}
          </select>
        </label>
        <label>Transpor
          <input type="number" min={-11} max={11} value={transpose} onChange={(e) => setTranspose(Number(e.target.value))} />
        </label>
      </div>
      <div className="chord-info card">
        <h3>{chordName} <small>{chordFormulaName(suffix)}</small></h3>
        <p><strong>Notas:</strong> {midis.map((m) => midiToNoteName(m)).join(' · ')}</p>
        <p><strong>Escala sugerida:</strong> {suggestion.scaleName}. {suggestion.why}</p>
        <div className="button-row">
          <button className="btn primary" onClick={() => play(false)}>▶ Acorde</button>
          <button className="btn" onClick={() => play(true)}>Arpejar</button>
        </div>
      </div>
      {shapes.length > 0 && (
        <div className="shapes-row">
          {shapes.map((s, i) => <ChordDiagram key={i} shape={s} leftHanded={leftHanded} />)}
        </div>
      )}
      <Fretboard
        tuning={tuning}
        capo={capo}
        leftHanded={leftHanded}
        fretCount={fretCount}
        highlightPitchClasses={pitchClasses}
        rootPitchClass={rootMidi % 12}
        title={`Notas de ${chordName} no braço`}
      />
      <details className="card">
        <summary>Ver tabela de qualidades de acorde</summary>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Sufixo</th><th>Nome</th><th>Fórmula</th><th>Uso</th></tr></thead>
            <tbody>
              {CHORD_FORMULAS.map((f) => (
                <tr key={f.suffix + f.name}><td>{f.suffix === '' ? '(nada)' : f.suffix}</td><td>{f.name}</td><td>{f.formula.join(', ')}</td><td>{f.description}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
