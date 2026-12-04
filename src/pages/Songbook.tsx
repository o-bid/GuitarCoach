import { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { ChordDiagram } from '../components/ChordDiagram';
import { Metronome } from '../components/Metronome';
import { SONGS } from '../data/songs';
import { chordShapesFor } from '../music/chords';
import { transposeChordName } from '../music/harmony';
import { useSettings } from '../state/useSettings';

export function Songbook() {
  const { settings } = useSettings();
  const [selected, setSelected] = useState(SONGS[0].id);
  const [transpose, setTranspose] = useState(0);
  const song = SONGS.find((s) => s.id === selected) ?? SONGS[0];
  const shift = transpose + song.capo;
  const sections = song.sections.map((sec) => ({ ...sec, chords: sec.chords.map((c) => transposeChordName(c, shift)) }));

  const play = async () => {
    await audioEngine.unlock();
    const allChords = sections.flatMap((s) => s.chords);
    audioEngine.playBackingTrack(allChords, { bpm: song.tempo, barsPerChord: 4, repeats: 1, style: 'block' });
  };

  return (
    <div className="page">
      <h1>Repertório</h1>
      <p>Músicas/progressões simples com acordes, rasgueado, capo, transposição e playback. Originais/simplificadas para estudo.</p>
      <div className="layout-songbook">
        <aside className="card">
          <h2>Músicas</h2>
          <ul className="song-list">
            {SONGS.map((s) => <li key={s.id}><button className={selected === s.id ? 'active' : ''} onClick={() => setSelected(s.id)}>{s.title}</button></li>)}
          </ul>
        </aside>
        <section>
          <div className="card">
            <h2>{song.title}</h2>
            <p className="muted">{song.genre} · Tom {song.key} · {song.tempo} BPM · {song.timeSignature} · capo {song.capo}</p>
            <div className="controls-row">
              <label>Transpor<input type="number" min={-11} max={11} value={transpose} onChange={(e) => setTranspose(Number(e.target.value))} /></label>
              <button className="btn primary" onClick={play}>▶ Playback</button>
            </div>
            {song.notes && <p>{song.notes}</p>}
          </div>
          {sections.map((sec) => (
            <section key={sec.name} className="card">
              <h3>{sec.name} <small className="muted">{sec.strumming}</small></h3>
              <div className="shapes-row">
                {sec.chords.map((c, i) => {
                  const shapes = chordShapesFor(c);
                  return shapes.length > 0 ? <ChordDiagram key={`${c}-${i}`} shape={shapes[0]} leftHanded={settings.leftHanded} width={120} /> : <span key={i} className="chip">{c}</span>;
                })}
              </div>
              {sec.tab && <pre className="tab-pre">{sec.tab}</pre>}
            </section>
          ))}
          <Metronome initialBpm={song.tempo} />
        </section>
      </div>
    </div>
  );
}
