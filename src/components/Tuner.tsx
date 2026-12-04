import { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { autoCorrelate } from '../audio/pitchDetection';
import { frequencyToNote, noteToMidi, midiToFrequency, midiToNoteName, portugueseNoteName } from '../music/notes';

const STRING_TARGETS = [
  { label: 'E grave (6ª)', midi: 40 },
  { label: 'A (5ª)', midi: 45 },
  { label: 'D (4ª)', midi: 50 },
  { label: 'G (3ª)', midi: 55 },
  { label: 'B (2ª)', midi: 59 },
  { label: 'E aguda (1ª)', midi: 64 }
];

export function Tuner() {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [freq, setFreq] = useState<number | null>(null);
  const [note, setNote] = useState<string>('—');
  const [notePt, setNotePt] = useState<string>('');
  const [cents, setCents] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const stop = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    analyserRef.current = null;
    void ctxRef.current?.close();
    ctxRef.current = null;
    setListening(false);
  };

  const start = async () => {
    setError(null);
    try {
      await audioEngine.unlock();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      streamRef.current = stream;
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;
      const buffer = new Float32Array(analyser.fftSize);
      setListening(true);
      const tick = () => {
        analyser.getFloatTimeDomainData(buffer);
        const f = autoCorrelate(buffer, ctx.sampleRate);
        if (f > 0 && f < 2000) {
          setFreq(f);
          const info = frequencyToNote(f);
          setNote(`${info.note}${info.octave}`);
          setNotePt(portugueseNoteName(info.note));
          setCents(info.cents);
        } else {
          setFreq(null);
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setError('Não foi possível acessar o microfone. Verifique permissões do navegador.');
      stop();
    }
  };

  useEffect(() => () => stop(), []);

  const playReference = (midi: number) => { void audioEngine.unlock(); audioEngine.playReferenceTone(midi, 1.2); };

  return (
    <div className="tuner card">
      <div className="tuner-actions">
        {!listening ? <button className="btn primary" onClick={start}>Ativar microfone</button> : <button className="btn danger" onClick={stop}>Parar</button>}
        {target !== null && <button className="btn" onClick={() => playReference(target)}>Ouvir referência</button>}
      </div>
      {error && <p className="error">{error}</p>}
      <div className="tuner-display">
        <div className="tuner-note">{note}</div>
        <div className="tuner-pt">{notePt}</div>
        <div className="tuner-freq">{freq ? `${freq.toFixed(1)} Hz` : '—'}</div>
        <div className="cents-bar">
          <div className="cents-center" />
          <div className="cents-needle" style={{ left: `${50 + Math.max(-50, Math.min(50, cents))}%` }} />
        </div>
        <div className="cents-label">{cents > 0 ? `+${cents}` : cents} cents {Math.abs(cents) <= 5 ? '· afinado' : cents < 0 ? '· abaixo' : '· acima'}</div>
      </div>
      <div className="string-targets">
        {STRING_TARGETS.map((t) => (
          <button key={t.midi} className={`chip ${target === t.midi ? 'active' : ''}`} onClick={() => setTarget(t.midi)}>
            {t.label} · {midiToNoteName(t.midi)} {midiToFrequency(t.midi).toFixed(1)}Hz
          </button>
        ))}
      </div>
      <p className="muted">Dica: afine uma corda por vez. Toque solta e espere o som estabilizar. Mire o "afinado" (|cents| ≤ 5).</p>
    </div>
  );
}

// Re-export para evitar unused em alguns contextos.
export { noteToMidi };
