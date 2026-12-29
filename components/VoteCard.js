'use client';
import { useState } from 'react';

export default function VoteCard({ question, onSubmit, busy }) {
  const [choice, setChoice] = useState(null);
  const [guess, setGuess] = useState(50);
  return (
    <>
      <div className="options">
        {['a', 'b'].map((k) => (
          <button key={k} className="option" aria-pressed={choice === k} onClick={() => setChoice(k)}>
            {question['option_' + k]}
          </button>
        ))}
      </div>
      {choice && (
        <>
          <label>
            What % of people agree with you? <strong>{guess}%</strong>
            <input type="range" min="0" max="100" value={guess} onChange={(e) => setGuess(+e.target.value)} />
          </label>
          <button className="primary" disabled={busy} onClick={() => onSubmit(choice, guess)}>
            Lock my answer
          </button>
        </>
      )}
    </>
  );
}
