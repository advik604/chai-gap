'use client';

export default function ShareButton({ number, score }) {
  const share = () => {
    const tune = score === null ? 'I voted' : `I was ${score}% in tune`;
    const text = `Chai Gap #${number}: ${tune} ☕ ${window.location.origin}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  };
  return <button className="primary" onClick={share}>Share on WhatsApp</button>;
}
