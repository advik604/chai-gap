import { db } from '@/lib/supabase';
import { today } from '@/lib/date';

export async function POST(req) {
  const { anonId, questionId, choice, guess } = await req.json();
  const client = db();
  const { data: q } = await client
    .from('questions').select('id').eq('date', today()).eq('id', questionId).maybeSingle();
  if (!q)
    return Response.json({ error: 'A new question is up. Refresh the page.' }, { status: 409 });

  const dev = process.env.NODE_ENV === 'development';
  const country = req.headers.get('x-vercel-ip-country') || (dev ? 'IN' : null);
  const rawCity = req.headers.get('x-vercel-ip-city') || (dev ? 'Ghaziabad' : null);

  const { error } = await client.from('votes').insert({
    question_id: q.id, anon_id: anonId, choice, guess,
    country, city: rawCity && decodeURIComponent(rawCity),
  });
  // 23505 = already voted, which is fine: show the results
  if (error && error.code !== '23505')
    return Response.json({ error: 'Your vote was not saved. Try again.' }, { status: 400 });
  return Response.json({ ok: true });
}