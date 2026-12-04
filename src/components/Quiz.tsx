import { useState } from 'react';
import type { QuizQuestion } from '../types';

export function Quiz({ questions, onComplete }: { questions: QuizQuestion[]; onComplete?: (score: number, total: number) => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) return null;
  const q = questions[index];

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === q.answerIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      onComplete?.(score, questions.length);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  if (finished) {
    return (
      <div className="quiz card">
        <h3>Quiz concluído</h3>
        <p>Você acertou <strong>{score}</strong> de <strong>{questions.length}</strong>.</p>
        <button className="btn" onClick={() => { setIndex(0); setSelected(null); setAnswered(false); setScore(0); setFinished(false); }}>Tentar novamente</button>
      </div>
    );
  }

  return (
    <div className="quiz card">
      <div className="quiz-header">
        <span>Questão {index + 1} de {questions.length}</span>
        <span>Pontos: {score}</span>
      </div>
      <p className="quiz-prompt">{q.prompt}</p>
      <div className="quiz-options">
        {q.options.map((opt, i) => {
          const cls = [
            'quiz-option',
            answered && i === q.answerIndex ? 'correct' : '',
            answered && i === selected && i !== q.answerIndex ? 'wrong' : '',
            selected === i ? 'selected' : ''
          ].join(' ');
          return <button key={i} className={cls} onClick={() => choose(i)} disabled={answered}>{opt}</button>;
        })}
      </div>
      {answered && (
        <div className={`quiz-feedback ${selected === q.answerIndex ? 'ok' : 'bad'}`}>
          <strong>{selected === q.answerIndex ? 'Correto!' : 'Não foi dessa vez.'}</strong>
          <p>{q.explanation}</p>
          <button className="btn" onClick={next}>{index + 1 >= questions.length ? 'Ver resultado' : 'Próxima'}</button>
        </div>
      )}
    </div>
  );
}
