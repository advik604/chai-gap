const regions = new Intl.DisplayNames(['en'], { type: 'region' });

export default function LocationBreakdown({ countries }) {
  return (
    <section>
      <h2>Where votes came from</h2>
      {countries.map((c) =>
        c.code ? (
          <details key={c.code}>
            <summary><span>{regions.of(c.code)}</span><span>{c.n}</span></summary>
            {c.cities.map((city) => (
              <p key={city.code || 'other'}><span>{city.code || 'Other cities'}</span><span>{city.n}</span></p>
            ))}
          </details>
        ) : (
          <p key="other"><span>Other places</span><span>{c.n}</span></p>
        )
      )}
      <small>Locations are approximate, based on your network. We don’t store IP addresses.</small>
    </section>
  );
}
