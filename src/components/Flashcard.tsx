import { useState } from 'react';

export function Flashcard({ front, back, hint }: { front: string; back: string; hint?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
      <div className="flashcard-inner">
        <div className="flashcard-face flashcard-front">
          <span>{front}</span>
          {hint && <small>{hint}</small>}
          <small className="muted">Clique para virar</small>
        </div>
        <div className="flashcard-face flashcard-back">
          <span>{back}</span>
        </div>
      </div>
    </button>
  );
}
