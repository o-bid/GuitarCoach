import { Link } from '../router';
import { getModule } from '../data/curriculum';
import { useProgress } from '../state/useProgress';

export function ModulePage({ moduleId }: { moduleId: string }) {
  const module = getModule(moduleId);
  const { progress } = useProgress();
  if (!module) return <div className="page"><h1>Módulo não encontrado</h1><Link to="/curso">Voltar ao curso</Link></div>;
  return (
    <div className="page">
      <p><Link to="/curso">← Curso</Link></p>
      <span className="tag">{module.level}</span>
      <h1>{module.title}</h1>
      <p>{module.description}</p>
      <div className="grid">
        {module.lessons.map((l, i) => (
          <Link key={l.id} to={`/curso/${module.id}/${l.id}`} className={`card lesson-card ${progress.completedLessons[l.id] ? 'done' : ''}`}>
            <div className="row-between"><span className="muted">{i + 1}</span><span>{progress.completedLessons[l.id] ? '✓' : ''}</span></div>
            <h3>{l.title}</h3>
            <p>{l.summary}</p>
            <small>{l.durationMin} min · {l.xp} XP</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
