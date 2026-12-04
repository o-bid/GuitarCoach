import { Link } from '../router';
import { CURRICULUM, getAllLessons } from '../data/curriculum';
import { useProgress } from '../state/useProgress';

export function ProgressPage() {
  const { progress, reset } = useProgress();
  const total = getAllLessons().length;
  const completed = Object.keys(progress.completedLessons).length;
  const totalMinutes = progress.practiceLog.reduce((s, l) => s + l.minutes, 0);
  const scores = Object.values(progress.quizScores);
  const avgQuiz = scores.length === 0 ? 0 : Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

  return (
    <div className="page">
      <h1>Progresso</h1>
      <div className="grid three">
        <div className="card stat"><strong>{completed}/{total}</strong><span>lições</span></div>
        <div className="card stat"><strong>{progress.xp}</strong><span>XP</span></div>
        <div className="card stat"><strong>{progress.streak}</strong><span>dias seguidos</span></div>
        <div className="card stat"><strong>{totalMinutes}</strong><span>min praticados</span></div>
        <div className="card stat"><strong>{avgQuiz}%</strong><span>média quiz</span></div>
        <div className="card stat"><strong>{progress.badges.length}</strong><span>conquistas</span></div>
      </div>

      <section className="card">
        <h2>Por módulo</h2>
        {CURRICULUM.map((m) => {
          const done = m.lessons.filter((l) => progress.completedLessons[l.id]).length;
          return (
            <div key={m.id} className="progress-row">
              <Link to={`/curso/${m.id}`}>{m.title}</Link>
              <span>{done}/{m.lessons.length}</span>
              <div className="progress-bar"><div style={{ width: `${m.lessons.length ? (done / m.lessons.length) * 100 : 0}%` }} /></div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <h2>Conquistas</h2>
        {progress.badges.length === 0 ? <p className="muted">Complete lições e pratique para ganhar conquistas.</p> : (
          <div className="chips">{progress.badges.map((b) => <span key={b} className="chip">🏅 {b}</span>)}</div>
        )}
      </section>

      <section className="card">
        <h2>Histórico de prática</h2>
        {progress.practiceLog.length === 0 ? <p className="muted">Nenhum registro.</p> : (
          <ul className="log-list">{progress.practiceLog.slice(0, 30).map((l) => <li key={l.id}><strong>{l.date}</strong> · {l.minutes} min · {l.focus}{l.notes ? ` · ${l.notes}` : ''}</li>)}</ul>
        )}
      </section>

      <section className="card danger-zone">
        <h2>Zerar progresso</h2>
        <p>Remove lições concluídas, XP, streak, quizzes e registros deste navegador.</p>
        <button className="btn danger" onClick={() => { if (confirm('Zerar todo o progresso?')) reset(); }}>Zerar progresso</button>
      </section>
    </div>
  );
}
