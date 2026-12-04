import { useEffect, useRef, useState } from 'react';
import { Link } from '../router';
import { useProgress } from '../state/useProgress';

type Mode = 'notas' | 'ritmo';
type Feedback = 'neutral' | 'good' | 'near' | 'wrong';
type Target = { name: string; midi: number };

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const NOTE_POOL: Target[] = [40, 42, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72].map((midi) => ({
  midi, name: `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`
}));
const STORAGE_KEY = 'guitar-coach-teacher-v1';

function frequencyForMidi(midi: number) { return 440 * Math.pow(2, (midi - 69) / 12); }
function noteFromFrequency(frequency: number) {
  const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const cents = Math.round(1200 * Math.log2(frequency / frequencyForMidi(midi)));
  return { midi, name: `${NOTE_NAMES[(midi % 12 + 12) % 12]}${Math.floor(midi / 12) - 1}`, cents };
}
function detectPitch(buffer: Float32Array, sampleRate: number): number | null {
  let rms = 0;
  for (let i = 0; i < buffer.length; i++) rms += buffer[i] * buffer[i];
  rms = Math.sqrt(rms / buffer.length);
  if (rms < 0.012) return null;
  let bestOffset = -1, bestCorrelation = 0;
  const minLag = Math.floor(sampleRate / 1000);
  const maxLag = Math.min(Math.floor(sampleRate / 65), buffer.length - 1);
  for (let lag = minLag; lag <= maxLag; lag++) {
    let correlation = 0;
    for (let i = 0; i < buffer.length - lag; i += 2) correlation += buffer[i] * buffer[i + lag];
    correlation /= (buffer.length - lag);
    if (correlation > bestCorrelation) { bestCorrelation = correlation; bestOffset = lag; }
  }
  if (bestOffset < 0 || bestCorrelation < 0.01) return null;
  return sampleRate / bestOffset;
}

export function TeacherPage() {
  const { practice } = useProgress();
  const [mode, setMode] = useState<Mode>('notas');
  const [micState, setMicState] = useState<'off' | 'starting' | 'on' | 'error'>('off');
  const [micMessage, setMicMessage] = useState('Conecte o microfone para começar. Use fones se possível.');
  const [detected, setDetected] = useState<{ name: string; cents: number; frequency: number } | null>(null);
  const [targetIndex, setTargetIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>('neutral');
  const [feedbackText, setFeedbackText] = useState('Toque uma nota limpa e sustente por um instante.');
  const [bpm, setBpm] = useState(60);
  const [beats, setBeats] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [bestAccuracy, setBestAccuracy] = useState(0);
  const [level, setLevel] = useState(1);
  const [suggestion, setSuggestion] = useState('Comece com notas entre E2 e C5.');
  const audioRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const frameRef = useRef<number>(0);
  const bufferRef = useRef<Float32Array | null>(null);
  const lastHitRef = useRef(0);
  const beatTimerRef = useRef<number | null>(null);
  const target = NOTE_POOL[targetIndex];

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      setBestAccuracy(Number(saved.bestAccuracy) || 0);
      setLevel(Math.max(1, Number(saved.level) || 1));
    } catch { /* ignore invalid local data */ }
    return () => stopMicrophone();
  }, []);

  useEffect(() => {
    if (!started) return;
    const timer = window.setInterval(() => setSessionSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started]);

  useEffect(() => {
    if (mode !== 'ritmo' || !started) {
      if (beatTimerRef.current !== null) window.clearInterval(beatTimerRef.current);
      beatTimerRef.current = null;
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    const tick = () => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = beats % 4 === 0 ? 1100 : 760;
      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.14, audio.currentTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.07);
      oscillator.connect(gain); gain.connect(audio.destination);
      oscillator.start(); oscillator.stop(audio.currentTime + 0.08);
      setBeats((b) => b + 1);
    };
    tick();
    beatTimerRef.current = window.setInterval(tick, 60000 / bpm);
    return () => { if (beatTimerRef.current !== null) window.clearInterval(beatTimerRef.current); };
  }, [mode, started, bpm, audioRef.current]);

  function stopMicrophone() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (audioRef.current && audioRef.current.state !== 'closed') void audioRef.current.close();
    audioRef.current = null; analyserRef.current = null; bufferRef.current = null;
    setMicState('off');
  }

  async function startMicrophone() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicState('error'); setMicMessage('Seu navegador não oferece acesso ao microfone. Use uma versão atualizada em HTTPS ou localhost.'); return;
    }
    setMicState('starting'); setMicMessage('Aguardando permissão do navegador…');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio API não disponível neste navegador.');
      const audio = new AudioContextClass();
      await audio.resume();
      const source = audio.createMediaStreamSource(stream);
      const analyser = audio.createAnalyser();
      analyser.fftSize = 8192; analyser.smoothingTimeConstant = 0.1;
      source.connect(analyser);
      streamRef.current = stream; audioRef.current = audio; analyserRef.current = analyser;
      bufferRef.current = new Float32Array(analyser.fftSize);
      setMicState('on'); setMicMessage('Microfone ativo. Toque uma corda ou nota isolada.');
      const loop = () => {
        const node = analyserRef.current; const buffer = bufferRef.current; const context = audioRef.current;
        if (!node || !buffer || !context) return;
        node.getFloatTimeDomainData(buffer);
        const frequency = detectPitch(buffer, context.sampleRate);
        if (frequency && frequency > 60 && frequency < 1400) {
          const note = noteFromFrequency(frequency);
          setDetected({ name: note.name, cents: note.cents, frequency });
          if (mode === 'notas' && performance.now() - lastHitRef.current > 1100) {
            lastHitRef.current = performance.now();
            const correct = note.midi === NOTE_POOL[targetIndex].midi && Math.abs(note.cents) <= 35;
            setAttempts((a) => a + 1);
            if (correct) {
              setScore((s) => s + 1);
              setFeedback('good');
              setFeedbackText(`Correto! ${note.name} está afinada. Próxima nota…`);
              setTargetIndex((i) => (i + 1 + Math.floor(Math.random() * 2)) % NOTE_POOL.length);
            } else {
              setFeedback('wrong');
              setFeedbackText(note.midi === NOTE_POOL[targetIndex].midi
                ? 'Nota certa, mas ajuste a afinação para ficar mais perto do centro.'
                : `Você tocou ${note.name}. Procure ${NOTE_POOL[targetIndex].name}.`);
            }
          }
        } else setDetected(null);
        frameRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      setMicState('error');
      const message = error instanceof Error ? error.message : 'Permissão negada ou microfone indisponível.';
      setMicMessage(message.includes('Permission') || message.includes('denied') ? 'Permita o acesso ao microfone nas configurações do navegador e tente novamente.' : message);
    }
  }

  function registerAttempt(correct: boolean, text: string) {
    setAttempts((a) => a + 1);
    if (correct) setScore((s) => s + 1);
    setFeedback(correct ? 'good' : 'near');
    setFeedbackText(text);
  }

  function finishSession() {
    if (!started) return;
    setStarted(false);
    stopMicrophone();
    const accuracy = attempts ? Math.round((score / attempts) * 100) : 0;
    if (attempts > 0) {
      const nextBest = Math.max(bestAccuracy, accuracy);
      const nextLevel = accuracy >= 85 && attempts >= 8 ? level + 1 : level;
      setBestAccuracy(nextBest); setLevel(nextLevel);
      setSuggestion(accuracy >= 85 ? 'Ótimo controle! Aumente a dificuldade ou pratique em outra região do braço.' : 'Reduza o andamento e repita as notas com mais clareza antes de acelerar.');
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestAccuracy: nextBest, level: nextLevel })); } catch { /* ignore */ }
    }
    practice(Math.max(1, Math.round(sessionSeconds / 60)), mode === 'notas' ? 'Professor virtual · reconhecimento de notas' : 'Professor virtual · treino de ritmo', `${score}/${attempts} acertos. ${attempts ? Math.round((score / attempts) * 100) : 0}% de precisão.`);
  }

  function resetSession() {
    setStarted(false); stopMicrophone(); setScore(0); setAttempts(0); setSessionSeconds(0); setBeats(0);
    setFeedback('neutral'); setFeedbackText('Toque uma nota limpa e sustente por um instante.');
  }

  const accuracy = attempts ? Math.round((score / attempts) * 100) : 0;

  return <div className="page teacher-page">
    <p><Link to="/pratica">← Voltar para prática</Link></p>
    <div className="teacher-header"><div><span className="eyebrow">TREINAMENTO INTERATIVO</span><h1>Professor virtual</h1><p className="muted">Use o microfone para receber feedback imediato enquanto pratica.</p></div><span className="teacher-level">Nível {level}</span></div>
    <div className="teacher-disclaimer">🎧 <span><strong>Antes de começar:</strong> conecte sua guitarra à entrada de áudio ou use o microfone próximo ao instrumento. O reconhecimento funciona melhor com uma nota por vez, pouco ruído e cordas bem audíveis. O áudio é processado localmente e não é enviado a servidores.</span></div>
    <div className="teacher-mode-switch" role="group" aria-label="Tipo de exercício">
      <button className={mode === 'notas' ? 'active' : ''} onClick={() => { setMode('notas'); resetSession(); }}>🎵 Reconhecer notas</button>
      <button className={mode === 'ritmo' ? 'active' : ''} onClick={() => { setMode('ritmo'); resetSession(); }}>🥁 Precisão rítmica</button>
    </div>
    <div className="teacher-grid">
      <section className="card teacher-main">
        <div className="teacher-main-top"><div><span className="eyebrow">{mode === 'notas' ? 'NOTA-ALVO' : 'PULSO'}</span><h2>{mode === 'notas' ? 'Toque a nota indicada' : `${bpm} BPM`}</h2></div><span className={`mic-indicator ${micState}`}>{micState === 'on' ? '● Microfone ativo' : micState === 'starting' ? '● Conectando' : micState === 'error' ? '● Erro no microfone' : '● Microfone desligado'}</span></div>
        {mode === 'notas' ? <div className="note-target"><span>Toque esta nota</span><strong>{target.name}</strong><small>{Math.round(frequencyForMidi(target.midi))} Hz · tolerância ±35 cents</small></div> : <div className="rhythm-panel"><div className="beat-dots">{[0,1,2,3].map((b) => <span key={b} className={beats % 4 === b ? 'current' : ''}>{b + 1}</span>)}</div><label>Andamento: <strong>{bpm} BPM</strong><input type="range" min="40" max="160" step="2" value={bpm} onChange={(e) => setBpm(Number(e.target.value))}/></label><p className="muted">Acompanhe os pulsos e toque junto. O microfone permanece disponível para monitorar o sinal, mas a pontuação rítmica ainda é manual.</p><div className="button-row"><button className="btn" onClick={() => registerAttempt(true, 'Pulso acompanhado! Continue mantendo a regularidade.')}>Acompanhei o pulso</button><button className="btn" onClick={() => registerAttempt(false, 'Tente novamente: conte 1, 2, 3, 4 antes de tocar.')}>Perdi o pulso</button></div></div>}
        <div className={`detected-note ${feedback}`}><div><span className="eyebrow">SINAL DETECTADO</span><strong>{detected?.name ?? '—'}</strong><small>{detected ? `${detected.frequency.toFixed(1)} Hz · ${detected.cents > 0 ? '+' : ''}${detected.cents} cents` : 'Aguardando som do instrumento'}</small></div><div className="feedback-copy">{feedbackText}</div></div>
        <p className="mic-message" role="status">{micMessage}</p>
        <div className="button-row teacher-actions">
          {micState === 'on' ? <button className="btn" onClick={stopMicrophone}>Desligar microfone</button> : <button className="btn primary" onClick={startMicrophone} disabled={micState === 'starting'}>{micState === 'starting' ? 'Conectando…' : 'Ativar microfone'}</button>}
          {!started ? <button className="btn" onClick={() => setStarted(true)}>Iniciar sessão</button> : <button className="btn primary" onClick={finishSession}>Finalizar e salvar</button>}
          <button className="btn" onClick={resetSession}>Zerar</button>
        </div>
      </section>
      <aside className="teacher-side">
        <section className="card teacher-stats"><h3>Seu desempenho</h3><div className="teacher-stat"><strong>{score}</strong><span>acertos</span></div><div className="teacher-stat"><strong>{accuracy}%</strong><span>precisão nesta sessão</span></div><div className="teacher-stat"><strong>{bestAccuracy}%</strong><span>melhor precisão</span></div><div className="teacher-stat"><strong>{Math.floor(sessionSeconds / 60)}:{String(sessionSeconds % 60).padStart(2,'0')}</strong><span>tempo de treino</span></div></section>
        <section className="card"><h3>Adaptação de dificuldade</h3><p className="muted">{suggestion}</p><div className="progress-bar"><div style={{ width: `${Math.min(100, accuracy)}%` }}/></div><small className="muted">A dificuldade aumenta após pelo menos 8 tentativas com 85% de precisão.</small></section>
        <section className="card"><h3>Como melhorar a leitura</h3><ul className="teacher-tips"><li>Toque uma única corda por vez.</li><li>Evite tocar perto de ventiladores ou caixas de som.</li><li>Deixe a nota soar sem vibrato no início.</li><li>Comece devagar e aumente a velocidade gradualmente.</li></ul></section>
      </aside>
    </div>
  </div>;
}
