import { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';

export function Metronome({ initialBpm = 80, onBpmChange }: { initialBpm?: number; onBpmChange?: (bpm: number) => void }) {
  const [bpm, setBpm] = useState(initialBpm);
  const [subdivision, setSubdivision] = useState(1);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const tapTimes = useRef<number[]>([]);

  useEffect(() => {
    if (!playing) return;
    audioEngine.startMetronome({
      bpm,
      subdivision,
      beatsPerBar,
      onBeat: (beat) => setCurrentBeat(beat)
    });
    return () => audioEngine.stopMetronome();
  }, [playing, bpm, subdivision, beatsPerBar]);

  const updateBpm = (value: number) => {
    const clamped = Math.max(20, Math.min(300, Math.round(value)));
    setBpm(clamped);
    onBpmChange?.(clamped);
  };

  const tap = () => {
    const now = performance.now();
    const times = [...tapTimes.current.filter((t) => now - t < 2000), now].slice(-8);
    tapTimes.current = times;
    if (times.length >= 2) {
      const intervals = times.slice(1).map((t, i) => t - times[i]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      updateBpm(60000 / avg);
    }
  };

  const toggle = async () => {
    await audioEngine.unlock();
    setPlaying((p) => !p);
  };

  return (
    <div className="metronome card">
      <div className="metronome-top">
        <button className={`btn ${playing ? 'danger' : 'primary'}`} onClick={toggle}>{playing ? 'Parar' : 'Iniciar'}</button>
        <div className="bpm-display">{bpm}<small>BPM</small></div>
        <button className="btn" onClick={tap}>Tap tempo</button>
      </div>
      <div className="beats">
        {Array.from({ length: beatsPerBar }, (_, i) => (
          <span key={i} className={`beat ${i === currentBeat ? 'active' : ''} ${i === 0 ? 'accent' : ''}`} />
        ))}
      </div>
      <div className="metronome-controls">
        <label>
          Andamento
          <input type="range" min={20} max={300} value={bpm} onChange={(e) => updateBpm(Number(e.target.value))} />
        </label>
        <label>
          Subdivisão
          <select value={subdivision} onChange={(e) => setSubdivision(Number(e.target.value))}>
            <option value={1}>1/4 (quartos)</option>
            <option value={2}>1/8 (colcheias)</option>
            <option value={3}>Triolets</option>
            <option value={4}>1/16 (semicolcheias)</option>
            <option value={6}>Semicolcheia triolets</option>
          </select>
        </label>
        <label>
          Batidas por compasso
          <select value={beatsPerBar} onChange={(e) => setBeatsPerBar(Number(e.target.value))}>
            <option value={2}>2/4</option>
            <option value={3}>3/4</option>
            <option value={4}>4/4</option>
            <option value={5}>5/4</option>
            <option value={6}>6/8</option>
            <option value={7}>7/8</option>
          </select>
        </label>
      </div>
    </div>
  );
}
