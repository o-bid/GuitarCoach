import { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { Fretboard } from '../components/Fretboard';
import { ScaleExplorer } from '../components/ScaleExplorer';
import { midiToNoteWithOctave, portugueseNoteName } from '../music/notes';
import { tuningById } from '../music/tunings';
import type { FretPosition } from '../music/fretboard';
import { useSettings } from '../state/useSettings';

export function FretboardPage() {
  const { settings, update } = useSettings();
  const [last, setLast] = useState<FretPosition | null>(null);
  const tuning = tuningById(settings.tuningId);

  const onNoteClick = async (pos: FretPosition) => {
    setLast(pos);
    await audioEngine.unlock();
    audioEngine.playNote(pos.midi, { duration: 0.8 });
  };

  return (
    <div className="page">
      <h1>Braço</h1>
      <p>Visualize notas, escalas e acordes. Clique em qualquer nota para ouvir. Canhoto, afinação e capotraste.</p>

      <div className="controls-row card">
        <label>Afinação
          <select value={settings.tuningId} onChange={(e) => update({ tuningId: e.target.value })}>
            {[
              ['standard', 'Estandard'], ['half-down', 'Meio tom abaixo'], ['whole-down', 'Um tom abaixo'], ['drop-d', 'Drop D'], ['drop-c', 'Drop C'], ['dadgad', 'DADGAD'], ['open-g', 'Open G'], ['open-d', 'Open D'], ['open-e', 'Open E'], ['open-a', 'Open A']
            ].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label>Capotraste
          <input type="number" min={0} max={11} value={settings.capo} onChange={(e) => update({ capo: Number(e.target.value) })} />
        </label>
        <label>Casas
          <input type="number" min={12} max={24} value={settings.fretCount} onChange={(e) => update({ fretCount: Number(e.target.value) })} />
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={settings.leftHanded} onChange={(e) => update({ leftHanded: e.target.checked })} /> Canhoto
        </label>
      </div>

      <section className="card">
        <Fretboard
          tuning={tuning}
          capo={settings.capo}
          leftHanded={settings.leftHanded}
          fretCount={settings.fretCount}
          onNoteClick={onNoteClick}
          title="Braço completo"
        />
        {last && <p className="muted">Última nota: {midiToNoteWithOctave(last.midi)} · {portugueseNoteName(last.note)} · corda {last.stringNumber} · casa {last.fret}</p>}
      </section>

      <section>
        <h2>Explorar escala no braço</h2>
        <ScaleExplorer tuning={settings.tuningId} capo={settings.capo} leftHanded={settings.leftHanded} fretCount={settings.fretCount} />
      </section>
    </div>
  );
}
