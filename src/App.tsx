import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Layout } from './components/Layout';
import { Link, useRoute } from './router';
import { Home } from './pages/Home';
import { Course } from './pages/Course';
import { ModulePage } from './pages/Module';
import { LessonPage } from './pages/Lesson';
import { Practice } from './pages/Practice';
import { TeacherPage } from './pages/TeacherPage';
import { RoutinePage } from './pages/RoutinePage';
import { ScalesPage } from './pages/ScalesPage';
import { ChordsPage } from './pages/ChordsPage';
import { FretboardPage } from './pages/FretboardPage';
import { RhythmPage } from './pages/RhythmPage';
import { EarTraining } from './pages/EarTraining';
import { SoloLab } from './pages/SoloLab';
import { Songbook } from './pages/Songbook';
import { TunerPage } from './pages/TunerPage';
import { ProgressPage } from './pages/Progress';
import { SettingsPage } from './pages/SettingsPage';

function NotFound() {
  return <div className="page"><h1>Página não encontrada</h1><Link to="/">Voltar ao início</Link></div>;
}

export function App() {
  const route = useRoute();
  const segments = route.split('/').filter(Boolean);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);

  let content: ReactNode;
  if (route === '/' || route === '') content = <Home />;
  else if (segments[0] === 'curso' && segments.length === 1) content = <Course />;
  else if (segments[0] === 'curso' && segments.length === 2) content = <ModulePage moduleId={segments[1]} />;
  else if (segments[0] === 'curso' && segments.length >= 3) content = <LessonPage moduleId={segments[1]} lessonId={segments[2]} />;
  else if (segments[0] === 'professor') content = <TeacherPage />;
  else if (segments[0] === 'pratica' && segments[1] === 'rotina' && segments[2]) content = <RoutinePage routineId={segments[2]} />;
  else if (segments[0] === 'pratica') content = <Practice />;
  else if (segments[0] === 'escalas') content = <ScalesPage />;
  else if (segments[0] === 'acordes') content = <ChordsPage />;
  else if (segments[0] === 'braco') content = <FretboardPage />;
  else if (segments[0] === 'ritmo') content = <RhythmPage />;
  else if (segments[0] === 'ouvido') content = <EarTraining />;
  else if (segments[0] === 'solo') content = <SoloLab />;
  else if (segments[0] === 'repertorio') content = <Songbook />;
  else if (segments[0] === 'afinador') content = <TunerPage />;
  else if (segments[0] === 'progresso') content = <ProgressPage />;
  else if (segments[0] === 'configuracoes') content = <SettingsPage />;
  else content = <NotFound />;

  return <Layout>{content}</Layout>;
}
