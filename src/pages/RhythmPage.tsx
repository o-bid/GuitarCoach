import { Metronome } from '../components/Metronome';

const STRUMMING = [
  { name: 'Básico', pattern: 'D D D D', notes: 'Downstroke no tempo.' },
  { name: 'Pop', pattern: 'D D U U D U', notes: 'Tempo1/2 D, &3/&4 U, tempo4 D, &4 U.' },
  { name: 'Rock', pattern: 'D D U - D U', notes: 'Silêncio no &3.' },
  { name: 'Sincopado', pattern: 'D - U D - U', notes: 'Enfatiza contratempos.' },
  { name: 'Bossa', pattern: '1&2&3&4& sincopado', notes: 'Baixo no tempo + acordes sincopados.' },
  { name: 'Funk', pattern: '16ths + espaço', notes: 'Palm mute, groove.' }
];

export function RhythmPage() {
  return (
    <div className="page">
      <h1>Ritmo</h1>
      <p>Metrônomo, BPM, subdivisões, compassos, contagem e padrões. Comece lento.</p>
      <Metronome />
      <section className="card">
        <h2>Contagem</h2>
        <p><strong>4/4:</strong> 1 & 2 & 3 & 4 &. <strong>1/8:</strong> colcheias. <strong>1/16:</strong> semicolcheias. Silêncio conta.</p>
      </section>
      <section>
        <h2>Padrões de rasgueado</h2>
        <div className="grid two">
          {STRUMMING.map((s) => <div key={s.name} className="card"><h3>{s.name}</h3><p className="pattern">{s.pattern}</p><p>{s.notes}</p></div>)}
        </div>
      </section>
      <section className="card">
        <h2>Rotina de ritmo</h2>
        <ol>
          <li>Metrônomo 60. Conte 1-2-3-4.</li>
          <li>Nota no tempo.</li>
          <li>Subdivisão 1/8.</li>
          <li>Padrão D D U U D U.</li>
          <li>Acorde + padrão.</li>
          <li>Acelere só se limpo.</li>
        </ol>
      </section>
    </div>
  );
}
