import { ChordExplorer } from '../components/ChordExplorer';
import { useSettings } from '../state/useSettings';

export function ChordsPage() {
  const { settings } = useSettings();
  return (
    <div className="page">
      <h1>Acordes</h1>
      <p>Explore qualidades, notas, inversões, diagramas, escala sugerida e transposição. Use afinação/capo/config canhoto das Configurações.</p>
      <ChordExplorer tuning={settings.tuningId} capo={settings.capo} leftHanded={settings.leftHanded} fretCount={settings.fretCount} />
    </div>
  );
}
