import { ScaleExplorer } from '../components/ScaleExplorer';
import { SCALES } from '../music/scales';
import { useSettings } from '../state/useSettings';

export function ScalesPage() {
  const { settings } = useSettings();
  return (
    <div className="page">
      <h1>Escalas</h1>
      <p>Construa, veja fórmula, notas, uso, toque no braço e ouça. Total de {SCALES.length} escalas.</p>
      <ScaleExplorer tuning={settings.tuningId} capo={settings.capo} leftHanded={settings.leftHanded} fretCount={settings.fretCount} />
    </div>
  );
}
