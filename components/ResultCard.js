import LocationBreakdown from './LocationBreakdown';
import ShareButton from './ShareButton';

const MIN_VOTES = 20;

export default function ResultCard({ question, results }) {
  const { mine, total, a, countries } = results;
  const ready = total >= MIN_VOTES;
  const pctA = Math.round((a / total) * 100);
  const actual = mine.choice === 'a' ? pctA : 100 - pctA;
  const score = ready ? 100 - Math.abs(mine.guess - actual) : null;
  return (
    <>
      {ready ? (
        <>
          {[['a', pctA], ['b', 100 - pctA]].map(([k, pct]) => (
            <div key={k} className="bar" style={{ '--pct': pct + '%' }}>
              <span>{question['option_' + k]}{mine.choice === k && ' (you)'}</span>
              <span>{pct}%</span>
            </div>
          ))}
          <p className="score">You were {score}% in tune. You guessed {mine.guess}%, it’s {actual}% so far.</p>
        </>
      ) : (
        <p className="score">Results still brewing. {total} of {MIN_VOTES} votes in, so share it and check back.</p>
      )}
      <ShareButton number={question.id} score={score} />
      <LocationBreakdown countries={countries} />
    </>
  );
}
