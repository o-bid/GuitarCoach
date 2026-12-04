import { Link } from '../router';
import { CURRICULUM } from '../data/curriculum';
import { useProgress } from '../state/useProgress';

export function Course() {
  const { progress } = useProgress();
  return (
    <div className="page">
      <h1>Curso</h1>
      <p>Caminho didático do básico ao solo. Cada lição tem teoria, exemplo, exercício, dicas, erros comuns e quiz.</p>
      <div className="grid">
        {CURRICULUM.map((m) => {
          const done = m.lessons.filter((l) => progress.completedLessons[l.id]).length;
          return (
            <Link key={m.id} to={`/curso/${m.id}`} className="card module-card">
              <div className="row-between"><span className="tag">{m.level}</span><span className="muted">{done}/{m.lessons.length}</span></div>
              <h2>{m.title}</h2>
              <p>{m.description}</p>
              <div className="progress-bar"><div style={{ width: `${m.lessons.length ? (done / m.lessons.length) * 100 : 0}%` }} /></div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
