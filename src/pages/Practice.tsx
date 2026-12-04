import { Link } from '../router';
import { Metronome } from '../components/Metronome';
import { PracticeTimer } from '../components/PracticeTimer';
import { ROUTINES } from '../data/routines';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

export function Practice() {
  const { progress, practice } = useProgress();
  const { settings } = useSettings();
  const todayMin = progress.practiceLog.filter((l) => l.date === new Date().toISOString().slice(0, 10)).reduce((s, l) => s + l.minutes, 0);

  return (
    <div className="page">
      <h1>Prática</h1>
      <p>Meta diária: <strong>{todayMin}/{settings.dailyGoalMin}</strong> min. Pratique devagar, com metrônomo, e registre.</p>

      <section className="grid two">
        <PracticeTimer focus="Prática livre" onComplete={(minutes, focus, notes) => practice(minutes, focus, notes)} />
        <Metronome initialBpm={settings.metronomeBpm} />
      </section>

      <section className="card virtual-teacher-promo">
        <div><span className="eyebrow">TREINE COM FEEDBACK</span><h2>Professor virtual</h2><p>Reconheça notas pelo microfone, pratique ritmo e acompanhe sua precisão.</p></div>
        <Link to="/professor" className="btn primary">Começar treinamento →</Link>
      </section>

      <section>
        <h2>Rotinas</h2>
        <div className="grid">
          {ROUTINES.map((r) => (
            <Link key={r.id} to={`/pratica/rotina/${r.id}`} className="card">
              <span className="tag">{r.level}</span>
              <h3>{r.name}</h3>
              <p>{r.goal}</p>
              <small>{r.totalMin} min</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Registro recente</h2>
        {progress.practiceLog.length === 0 ? <p className="muted">Nenhuma prática registrada ainda.</p> : (
          <ul className="log-list">
            {progress.practiceLog.slice(0, 10).map((l) => <li key={l.id}><strong>{l.date}</strong> · {l.minutes} min · {l.focus}{l.notes ? ` · ${l.notes}` : ''}</li>)}
          </ul>
        )}
      </section>
    </div>
  );
}
