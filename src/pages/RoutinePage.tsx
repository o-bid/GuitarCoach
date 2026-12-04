import { useEffect, useMemo, useState } from 'react';
import { Link } from '../router';
import { Metronome } from '../components/Metronome';
import { routineById } from '../data/routines';
import { useProgress } from '../state/useProgress';

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function RoutinePage({ routineId }: { routineId: string }) {
  const routine = routineById(routineId);
  const { practice } = useProgress();
  const [stepIndex, setStepIndex] = useState(0);
  const [remaining, setRemaining] = useState(routine.steps[0].durationMin * 60);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState('');
  const [finishedSteps, setFinishedSteps] = useState<number[]>([]);
  const currentStep = routine.steps[stepIndex];
  const totalSeconds = routine.totalMin * 60;
  const progressPercent = Math.min(100, Math.round((elapsed / totalSeconds) * 100));
  const remainingLabel = useMemo(() => formatTime(remaining), [remaining]);

  useEffect(() => {
    if (!running || completed) return;
    const timer = window.setInterval(() => {
      setElapsed((value) => value + 1);
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, completed]);

  useEffect(() => {
    if (!running || remaining !== 0 || completed) return;
    setFinishedSteps((steps) => steps.includes(stepIndex) ? steps : [...steps, stepIndex]);
    if (stepIndex < routine.steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      setRemaining(routine.steps[next].durationMin * 60);
    } else {
      setRunning(false);
      setFinishedSteps(routine.steps.map((_, index) => index));
      setCompleted(true);
      practice(Math.max(1, Math.ceil(elapsed / 60)), routine.name, notes || 'Rotina guiada concluída');
    }
  }, [remaining, running, completed, stepIndex, routine.steps, routine.name, practice, elapsed, notes]);

  function goToStep(index: number) {
    const bounded = Math.max(0, Math.min(routine.steps.length - 1, index));
    setStepIndex(bounded);
    setRemaining(routine.steps[bounded].durationMin * 60);
    setRunning(false);
  }

  function finishSession() {
    if (completed) return;
    setRunning(false);
    setCompleted(true);
    practice(Math.max(1, Math.ceil(elapsed / 60)), routine.name, notes || 'Rotina guiada concluída manualmente');
  }

  function restart() {
    setStepIndex(0);
    setRemaining(routine.steps[0].durationMin * 60);
    setElapsed(0);
    setRunning(false);
    setCompleted(false);
    setNotes('');
    setFinishedSteps([]);
  }

  return (
    <div className="page guided-session">
      <p><Link to="/pratica">← Área de prática</Link></p>
      <div className="session-heading">
        <div><span className="tag">{routine.level} · {routine.totalMin} min</span><h1>{routine.name}</h1><p className="muted">{routine.goal}</p></div>
        <span className="session-status">{completed ? 'Concluída' : running ? 'Em andamento' : 'Pronta para começar'}</span>
      </div>

      {completed ? (
        <section className="card session-complete">
          <div className="complete-icon">🎉</div>
          <span className="eyebrow">SESSÃO FINALIZADA</span>
          <h2>Mandou bem! Você praticou hoje.</h2>
          <p className="muted">Seu treino foi registrado no histórico. A consistência vale mais do que a velocidade.</p>
          <div className="session-summary"><strong>{formatTime(elapsed)}</strong><span>tempo de prática</span><strong>{finishedSteps.length || routine.steps.length}/{routine.steps.length}</strong><span>etapas realizadas</span></div>
          <div className="button-row"><button className="btn primary" onClick={restart}>Repetir rotina</button><Link className="btn" to="/progresso">Ver meu progresso</Link></div>
        </section>
      ) : (
        <div className="session-layout">
          <section className="card session-player">
            <div className="session-progress-top"><span>Etapa {stepIndex + 1} de {routine.steps.length}</span><span>{progressPercent}% do tempo previsto</span></div>
            <div className="progress-bar session-progress"><div style={{ width: `${progressPercent}%` }} /></div>
            <span className="eyebrow">{currentStep.kind.toUpperCase()}</span>
            <h2>{currentStep.title}</h2>
            <p className="session-instructions">{currentStep.instructions}</p>
            <div className="session-clock" aria-live="off">{remainingLabel}</div>
            <p className="muted session-elapsed">Tempo total de prática: {formatTime(elapsed)}</p>
            <div className="button-row session-controls">
              <button className="btn primary" onClick={() => setRunning((value) => !value)}>{running ? 'Pausar' : elapsed > 0 ? 'Continuar' : 'Iniciar etapa'}</button>
              <button className="btn" onClick={() => goToStep(stepIndex + 1)} disabled={stepIndex === routine.steps.length - 1}>Pular etapa →</button>
              <button className="btn" onClick={() => goToStep(stepIndex - 1)} disabled={stepIndex === 0}>← Voltar</button>
            </div>
            <label className="session-notes">Anotações da sessão<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} placeholder="Como foi o exercício? O que deseja melhorar?" /></label>
            <div className="session-footer"><button className="text-button" onClick={restart}>Reiniciar sessão</button><button className="text-button danger-text" onClick={finishSession} disabled={elapsed === 0}>Finalizar e registrar</button></div>
          </section>
          <aside className="session-aside">
            <section className="card">
              <h3>Etapas da rotina</h3>
              <ol className="guided-step-list">
                {routine.steps.map((step, index) => (
                  <li key={`${step.title}-${index}`}>
                    <button className={`guided-step ${index === stepIndex ? 'active' : ''} ${finishedSteps.includes(index) ? 'finished' : ''}`} onClick={() => goToStep(index)}>
                      <span className="guided-step-number">{finishedSteps.includes(index) ? '✓' : String(index + 1).padStart(2, '0')}</span>
                      <span><strong>{step.title}</strong><small>{step.durationMin} min · {step.kind}</small></span>
                    </button>
                  </li>
                ))}
              </ol>
            </section>
            <Metronome />
            <div className="session-tip"><strong>💡 Dica</strong><p>Priorize movimentos relaxados e precisos. Se sentir dor, interrompa o exercício e descanse.</p></div>
          </aside>
        </div>
      )}
    </div>
  );
}
