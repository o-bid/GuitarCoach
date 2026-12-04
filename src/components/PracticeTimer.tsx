import { useEffect, useState } from 'react';

export function PracticeTimer({ focus, onComplete }: { focus: string; onComplete?: (minutes: number, focus: string, notes?: string) => void }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const start = () => { setRunning(true); };
  const stop = () => {
    setRunning(false);
    const minutes = Math.max(1, Math.round(seconds / 60));
    onComplete?.(minutes, focus, notes || undefined);
  };

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="practice-timer card">
      <div className="timer-display">{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</div>
      <div className="muted">Foco: {focus}</div>
      <div className="timer-actions">
        {!running ? <button className="btn primary" onClick={start}>Iniciar prática</button> : <button className="btn danger" onClick={stop}>Parar e registrar</button>}
        <button className="btn" onClick={() => { setRunning(false); setSeconds(0); }}>Resetar</button>
      </div>
      <label className="timer-notes">
        Observações
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="O que praticou? O que ficou difícil?" rows={2} />
      </label>
    </div>
  );
}
