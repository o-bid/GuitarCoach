import { Tuner } from '../components/Tuner';

export function TunerPage() {
  return (
    <div className="page">
      <h1>Afinador</h1>
      <p>Afine sua guitarra. Afinação padrão EADGBE. Precisa permitir microfone no navegador.</p>
      <Tuner />
      <section className="card">
        <h2>Como afinar</h2>
        <ol>
          <li>Coloque a guitarra em posição estável e em ambiente com pouco ruído.</li>
          <li>Ative o microfone.</li>
          <li>Toque uma corda solta por vez.</li>
          <li>Ajuste o micro-afinador até ficar entre -5 e +5 cents.</li>
          <li>Repita porque ajustar uma corda pode afetar outras.</li>
        </ol>
        <p className="muted">Afinação padrão: 6ª E grave, 5ª A, 4ª D, 3ª G, 2ª B, 1ª E aguda. Capo/Drop D exigem ajustes.</p>
      </section>
    </div>
  );
}
