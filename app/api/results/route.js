import { db } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
const MIN_NAMED = 5;

// name places with enough votes, lump the rest into "Other"
function group(rows, key) {
  const totals = {};
  for (const r of rows) totals[r[key] || ''] = (totals[r[key] || ''] || 0) + r.n;
  const named = [];
  let other = 0;
  for (const [code, n] of Object.entries(totals)) {
    if (code && n >= MIN_NAMED) named.push({ code, n });
    else other += n;
  }
  named.sort((a, b) => b.n - a.n);
  if (other) named.push({ code: null, n: other });
  return named;
}

export async function GET(req) {
  const p = new URL(req.url).searchParams;
  const qid = Number(p.get('q'));
  const client = db();
  const { data: mine } = await client.from('votes').select('choice, guess')
    .eq('question_id', qid).eq('anon_id', p.get('id')).maybeSingle();
  if (!mine) return Response.json({ voted: false });

  const { data: rows, error } = await client.rpc('vote_counts', { qid });
  if (error) return Response.json({ error: 'Could not load results' }, { status: 500 });

  const total = rows.reduce((s, r) => s + r.n, 0);
  const a = rows.filter((r) => r.choice === 'a').reduce((s, r) => s + r.n, 0);
  const countries = group(rows, 'country').map((c) => ({
    ...c,
    cities: c.code ? group(rows.filter((r) => r.country === c.code), 'city') : [],
  }));
  return Response.json({ voted: true, mine, total, a, countries });
}
