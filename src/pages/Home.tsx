import { Link } from '../router';
import { CURRICULUM, getAllLessons } from '../data/curriculum';
import { ROUTINES } from '../data/routines';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

export function Home() {
  const { progress } = useProgress();
  const { settings } = useSettings();
  const lessons = getAllLessons();
  const total = lessons.length;
  const completed = Object.keys(progress.completedLessons).length;
  const pct = total === 0 ? 0 : Math.min(100, Math.round((completed / total) * 100));
  const nextLesson = lessons.find((lesson) => !progress.completedLessons[lesson.id]);
  const lastPractice = progress.practiceLog[0];
  const todayKey = new Date().toLocaleDateString('en-CA');
  const practicedToday = progress.practiceLog.filter((entry) => entry.date === todayKey).reduce((sum, entry) => sum + entry.minutes, 0);
  const dailyGoalPercent = Math.min(100, Math.round((practicedToday / Math.max(1, settings.dailyGoalMin)) * 100));
  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="page home-page">
      <section className="home-welcome">
        <div className="welcome-copy">
          <span className="eyebrow">SEU ESTÚDIO DE APRENDIZADO</span>
          <h1>Vamos tocar hoje?</h1>
          <p className="lead">Um passo de cada vez. Aprenda, pratique e acompanhe sua evolução na guitarra.</p>
          <div className="button-row">
            {nextLesson ? <Link to={`/curso/${nextLesson.moduleId}/${nextLesson.id}`} className="btn primary">▶ Continuar aprendendo</Link> : <Link to="/curso" className="btn primary">Revisar o curso</Link>}
            <Link to="/pratica" className="btn">Começar uma prática</Link>
          </div>
          <small className="welcome-date">{today}</small>
        </div>
        <div className="welcome-art" aria-hidden="true"><span>♫</span><strong>GUITAR<br/>COACH</strong><small>APRENDA NO SEU RITMO</small></div>
      </section>

      <section className="home-stats" aria-label="Resumo do seu progresso">
        <div className="card stat"><span className="stat-icon">🎓</span><strong>{completed}<small> / {total}</small></strong><span>Lições concluídas</span><div className="progress-bar"><div style={{ width: `${pct}%` }} /></div><small>{pct}% do curso completo</small></div>
        <div className="card stat"><span className="stat-icon">⚡</span><strong>{progress.xp}</strong><span>Pontos de experiência</span><small>Continue praticando para ganhar XP</small></div>
        <div className="card stat"><span className="stat-icon">🔥</span><strong>{progress.streak}</strong><span>Dias de sequência</span><small>{progress.streak ? 'Você está criando consistência!' : 'Registre uma prática para começar'}</small></div>
      </section>

      <section className="card daily-goal-card">
        <div className="daily-goal-copy"><span className="eyebrow">META DE HOJE</span><h2>{practicedToday >= settings.dailyGoalMin ? 'Meta alcançada! 🎉' : 'Um pouco de prática já conta'}</h2><p>{practicedToday} de {settings.dailyGoalMin} minutos praticados hoje</p></div>
        <div className="daily-goal-track" role="progressbar" aria-label="Progresso da meta diária" aria-valuenow={dailyGoalPercent} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${dailyGoalPercent}%` }} /></div>
        <strong>{dailyGoalPercent}%</strong>
        <Link to="/configuracoes" className="text-link">Ajustar meta</Link>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">PRÓXIMO PASSO</span><h2>{nextLesson ? 'Sua próxima aula' : 'Trilha concluída!'}</h2></div><Link to="/curso" className="text-link">Ver todas as aulas →</Link></div>
        {nextLesson ? <Link to={`/curso/${nextLesson.moduleId}/${nextLesson.id}`} className="card next-lesson">
          <div className="next-lesson-icon">🎸</div><div className="next-lesson-copy"><span className="tag">{nextLesson.level} · {nextLesson.durationMin} min</span><h3>{nextLesson.title}</h3><p>{nextLesson.summary}</p></div><span className="next-arrow">→</span>
        </Link> : <div className="card"><p>Parabéns! Você concluiu todas as aulas disponíveis. Explore as ferramentas e revise seus temas favoritos.</p></div>}
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">CAIXA DE FERRAMENTAS</span><h2>O que você quer praticar?</h2></div></div>
        <div className="tool-grid">
          <Link to="/afinador" className="card tool-card"><span>🎚️</span><div><h3>Afinador</h3><p>Deixe cada corda no tom.</p></div><b>→</b></Link>
          <Link to="/ritmo" className="card tool-card"><span>⏱️</span><div><h3>Ritmo e metrônomo</h3><p>Treine tempo e precisão.</p></div><b>→</b></Link>
          <Link to="/acordes" className="card tool-card"><span>🎵</span><div><h3>Acordes</h3><p>Explore formas e sonoridades.</p></div><b>→</b></Link>
          <Link to="/braco" className="card tool-card"><span>🎸</span><div><h3>Braço da guitarra</h3><p>Encontre notas pelo braço.</p></div><b>→</b></Link>
          <Link to="/ouvido" className="card tool-card"><span>👂</span><div><h3>Treino de ouvido</h3><p>Desenvolva sua percepção.</p></div><b>→</b></Link>
          <Link to="/solo" className="card tool-card"><span>🎼</span><div><h3>Laboratório de solos</h3><p>Experimente ideias musicais.</p></div><b>→</b></Link>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">PLANO DE ESTUDO</span><h2>Trilha de aprendizado</h2></div><Link to="/curso" className="text-link">Abrir curso →</Link></div>
        <div className="module-list">
          {CURRICULUM.map((m, index) => {
            const done = m.lessons.filter((lesson) => progress.completedLessons[lesson.id]).length;
            const percent = m.lessons.length ? Math.round(done / m.lessons.length * 100) : 0;
            return <Link key={m.id} to={`/curso/${m.id}`} className="card module-progress-card"><span className="module-number">{String(index + 1).padStart(2, '0')}</span><div className="module-progress-copy"><div className="row-between"><h3>{m.title}</h3><small>{done}/{m.lessons.length} aulas</small></div><p>{m.description}</p><div className="progress-bar"><div style={{ width: `${percent}%` }} /></div></div><span className="module-percent">{percent}%</span></Link>;
          })}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">ROTINAS GUIADAS</span><h2>Pratique com um plano pronto</h2></div><Link to="/pratica" className="text-link">Área de prática →</Link></div>
        <div className="grid three">{ROUTINES.map((routine) => <Link key={routine.id} to={`/pratica/rotina/${routine.id}`} className="card routine-card"><span className="tag">{routine.level} · {routine.totalMin} min</span><h3>{routine.name}</h3><p>{routine.goal}</p><span className="text-link">Ver rotina →</span></Link>)}</div>
      </section>
      {lastPractice && <p className="muted last-practice">Sua última prática: {lastPractice.date} · {lastPractice.minutes} min · {lastPractice.focus}</p>}
    </div>
  );
}
