'use client';
import { useEffect, useState } from 'react';
import VoteCard from '@/components/VoteCard';
import ResultCard from '@/components/ResultCard';
import { anonId } from '@/lib/anonId';

async function api(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export default function Home() {
  const [questions, setQuestions] = useState();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const question = questions?.[index];

  const loadResults = async (q) =>
    setResults(await api(`/api/results?q=${q.id}&id=${anonId()}`));
  const fail = () => setError('Something went wrong. Refresh and try again.');

  useEffect(() => {
    api('/api/question').then((d) => setQuestions(d.questions)).catch(fail);
  }, []);

  useEffect(() => {
    if (question) loadResults(question).catch(fail);
  }, [question]);

  const next = () => {
    setResults(undefined);
    setError('');
    setIndex(index + 1);
  };

  async function vote(choice, guess) {
    setBusy(true);
    setError('');
    try {
      await api('/api/vote', {
        method: 'POST',
        body: JSON.stringify({ anonId: anonId(), questionId: question.id, choice, guess }),
      });
      await loadResults(question);
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  }

  return (
    <main>
      <header>Chai Gap ☕</header>
      {error && <p role="alert">{error}</p>}
      {!questions && !error && <p>Brewing…</p>}
      {questions?.length === 0 && <p>No questions today. Come back tomorrow.</p>}
      {question && (
        <>
          <p>Question {index + 1} of {questions.length}</p>
          <h1>{question.text}</h1>
          {!results ? (
            <p>Brewing…</p>
          ) : results.voted ? (
            <>
              <ResultCard question={question} results={results} />
              {index + 1 < questions.length ? (
                <p><button className="primary" onClick={next}>Next question</button></p>
              ) : (
                <p>That’s all for today. Come back tomorrow.</p>
              )}
            </>
          ) : (
            <VoteCard key={question.id} question={question} onSubmit={vote} busy={busy} />
          )}
        </>
      )}
    </main>
  );
}