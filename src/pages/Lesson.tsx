import { Link } from '../router';
import { audioEngine } from '../audio/AudioEngine';
import { findLessonById, nextLesson, prevLesson } from '../data/curriculum';
import { chordShapesFor } from '../music/chords';
import { noteToMidi } from '../music/notes';
import { scaleById, scaleNotesInOctaves } from '../music/scales';
import { ChordDiagram } from '../components/ChordDiagram';
import { Quiz } from '../components/Quiz';
import { TabView } from '../components/TabView';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

export function LessonPage({ moduleId, lessonId }: { moduleId: string; lessonId: string }) {
  const found = findLessonById(lessonId);
  const { progress, complete } = useProgress();
  const { settings } = useSettings();
  if (!found || found.module.id !== moduleId) {
    return <div className="page"><h1>Lição não encontrada</h1><Link to={`/curso/${moduleId}`}>Voltar ao módulo</Link></div>;
  }
  const { module, lesson } = found;
  const next = nextLesson(moduleId, lessonId);
  const prev = prevLesson(moduleId, lessonId);
  const done = Boolean(progress.completedLessons[lesson.id]);

  const playExample = async () => {
    await audioEngine.unlock();
    const ex = lesson.example;
    if (!ex) return;
    if (ex.playable && ex.playable.length > 0) audioEngine.playTab(ex.playable, settings.tuningId, { bpm: ex.tempo ?? 90, capo: settings.capo });
    if (ex.chord) audioEngine.playChordName(ex.chord, { duration: 1.2 });
    if (ex.scale) {
      const scale = scaleById(ex.scale);
      const notes = scaleNotesInOctaves(noteToMidi('C', 4), scale, 1);
      audioEngine.playScale(notes, { bpm: ex.tempo ?? 100, direction: 'up-down' });
    }
  };

  return (
    <div className="page lesson">
      <p><Link to={`/curso/${module.id}`}>← {module.title}</Link></p>
      <div className="row-between">
        <span className="tag">{lesson.level}</span>
        <span className="muted">{lesson.durationMin} min · {lesson.xp} XP</span>
      </div>
      <h1>{lesson.title}</h1>
      <p className="lead">{lesson.summary}</p>

      <section className="card">
        <h2>Objetivos</h2>
        <ul>{lesson.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
      </section>

      <section>
        <h2>Teoria</h2>
        {lesson.theory.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      {lesson.keyTerms.length > 0 && (
        <section className="card">
          <h2>Termos</h2>
          <dl className="terms">
            {lesson.keyTerms.map((t) => <div key={t.term}><dt>{t.term}</dt><dd>{t.definition}</dd></div>)}
          </dl>
        </section>
      )}

      {lesson.example && (
        <section className="card">
          <h2>Exemplo: {lesson.example.title}</h2>
          <p>{lesson.example.explanation}</p>
          {lesson.example.tempo ? <p className="muted">Tempo sugerido: {lesson.example.tempo} BPM</p> : null}
          {lesson.example.tab && <TabView tab={lesson.example.tab} />}
          {lesson.example.chord && (
            <div className="shapes-row">
              {chordShapesFor(lesson.example.chord).map((s, i) => <ChordDiagram key={i} shape={s} leftHanded={settings.leftHanded} />)}
            </div>
          )}
          <button className="btn primary" onClick={playExample}>▶ Ouvir exemplo</button>
        </section>
      )}

      <section className="card exercise">
        <h2>Exercício: {lesson.exercise.title}</h2>
        <p className="muted">Foco: {lesson.exercise.focus} · {lesson.exercise.durationMin} min{lesson.exercise.tempo ? ` · ${lesson.exercise.tempo} BPM` : ''}</p>
        <ol>{lesson.exercise.instructions.map((s, i) => <li key={i}>{s}</li>)}</ol>
        {lesson.exercise.tab && <TabView tab={lesson.exercise.tab} />}
        <Link to="/pratica" className="btn">Ir para prática</Link>
      </section>

      <section className="grid two">
        <div className="card">
          <h2>Dicas</h2>
          <ul>{lesson.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
        <div className="card">
          <h2>Erros comuns</h2>
          <ul>{lesson.commonMistakes.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      </section>

      {lesson.quiz.length > 0 && (
        <section>
          <h2>Quiz</h2>
          <Quiz questions={lesson.quiz} onComplete={(score, total) => complete(lesson.id, lesson.xp, total === 0 ? 0 : Math.round((score / total) * 100))} />
        </section>
      )}

      <section className="row-between">
        <button className={`btn ${done ? 'success' : 'primary'}`} onClick={() => complete(lesson.id, lesson.xp)}>{done ? 'Concluída ✓' : 'Marcar como concluída'}</button>
        <div className="button-row">
          {prev && <Link to={`/curso/${prev.moduleId}/${prev.id}`} className="btn">← Anterior</Link>}
          {next && <Link to={`/curso/${next.moduleId}/${next.id}`} className="btn">Próxima →</Link>}
        </div>
      </section>
    </div>
  );
}
