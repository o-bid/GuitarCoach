import { useMemo, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { midiToNoteName, noteToMidi, portugueseNoteName } from '../music/notes';
import { SCALES, scaleById, scaleFormulaNames, scaleNotesInOctaves } from '../music/scales';
import { Fretboard } from './Fretboard';

const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function ScaleExplorer({ tuning = 'standard', capo = 0, leftHanded = false, fretCount = 24 }: { tuning?: string; capo?: number; leftHanded?: boolean; fretCount?: number }) {
  const [root, setRoot] = useState('A');
  const [scaleId, setScaleId] = useState('pentatonica-menor');
  const [octaves, setOctaves] = useState(1);
  const scale = scaleById(scaleId);
  const rootMidi = noteToMidi(root, 4);
  const notes = useMemo(() => scaleNotesInOctaves(rootMidi, scale, octaves), [rootMidi, scale, octaves]);
  const pitchClasses = useMemo(() => scale.formula.map((i) => (rootMidi + i) % 12), [rootMidi, scale]);
  const rootPc = rootMidi % 12;

  const play = async (direction: 'up' | 'down' | 'up-down' = 'up') => {
    await audioEngine.unlock();
    audioEngine.playScale(notes, { bpm: 120, direction });
  };

  return (
    <div className="scale-explorer">
      <div className="controls-row">
        <label>Tônica
          <select value={root} onChange={(e) => setRoot(e.target.value)}>
            {ROOTS.map((r) => <option key={r} value={r}>{r} ({portugueseNoteName(r)})</option>)}
          </select>
        </label>
        <label>Escala
          <select value={scaleId} onChange={(e) => setScaleId(e.target.value)}>
            {SCALES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label>Oitavas
          <select value={octaves} onChange={(e) => setOctaves(Number(e.target.value))}>
            <option value={1}>1</option><option value={2}>2</option><option value={3}>3</option>
          </select>
        </label>
      </div>
      <div className="scale-info card">
        <h3>{scale.name} em {root}</h3>
        <p>{scale.description}</p>
        <p><strong>Uso:</strong> {scale.use}</p>
        <p><strong>Fórmula:</strong> {scaleFormulaNames(scale).join(' · ')}</p>
        <p><strong>Notas:</strong> {notes.map((n) => midiToNoteName(n)).filter((n, i, a) => a.indexOf(n) === i).join(' · ')}</p>
        <div className="button-row">
          <button className="btn primary" onClick={() => play('up')}>▶ Subindo</button>
          <button className="btn" onClick={() => play('down')}>▼ Descendo</button>
          <button className="btn" onClick={() => play('up-down')}>↕ Subindo e descendo</button>
        </div>
      </div>
      <Fretboard
        tuning={tuning}
        capo={capo}
        leftHanded={leftHanded}
        fretCount={fretCount}
        highlightPitchClasses={pitchClasses}
        rootPitchClass={rootPc}
        title={`${scale.name} em ${root} no braço`}
      />
    </div>
  );
}
