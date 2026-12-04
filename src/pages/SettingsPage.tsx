import { TUNINGS } from '../music/tunings';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

export function SettingsPage() {
  const { settings, update, reset } = useSettings();
  const { reset: resetProgress } = useProgress();

  return (
    <div className="page">
      <h1>Configurações</h1>
      <section className="card">
        <h2>Instrumento</h2>
        <div className="form-grid">
          <label>Afinação
            <select value={settings.tuningId} onChange={(e) => update({ tuningId: e.target.value })}>
              {TUNINGS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </label>
          <label>Capotraste<input type="number" min={0} max={11} value={settings.capo} onChange={(e) => update({ capo: Number(e.target.value) })} /></label>
          <label>Número de casas<input type="number" min={12} max={24} value={settings.fretCount} onChange={(e) => update({ fretCount: Number(e.target.value) })} /></label>
          <label className="checkbox"><input type="checkbox" checked={settings.leftHanded} onChange={(e) => update({ leftHanded: e.target.checked })} /> Canhoto (espelhar braço)</label>
        </div>
      </section>

      <section className="card">
        <h2>Prática</h2>
        <div className="form-grid">
          <label>Meta diária (min)<input type="number" min={5} max={120} value={settings.dailyGoalMin} onChange={(e) => update({ dailyGoalMin: Number(e.target.value) })} /></label>
          <label>BPM padrão<input type="number" min={20} max={300} value={settings.metronomeBpm} onChange={(e) => update({ metronomeBpm: Number(e.target.value) })} /></label>
          <label>Tema
            <select value={settings.theme} onChange={(e) => update({ theme: e.target.value as 'dark' | 'light' })}>
              <option value="dark">Escuro</option><option value="light">Claro</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Afinações disponíveis</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Nome</th><th>Cordas</th><th>Descrição</th></tr></thead>
            <tbody>{TUNINGS.map((t) => <tr key={t.id}><td>{t.name}</td><td>{t.notes.join(' ')}</td><td>{t.description}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="card danger-zone">
        <h2>Dados</h2>
        <div className="button-row">
          <button className="btn" onClick={reset}>Resetar configurações</button>
          <button className="btn danger" onClick={() => { if (confirm('Zerar progresso?')) resetProgress(); }}>Zerar progresso</button>
        </div>
        <p className="muted">Dados ficam no seu navegador (localStorage). Nada é enviado a servidores.</p>
      </section>
    </div>
  );
}
