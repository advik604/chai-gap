import { db } from '@/lib/supabase';
import { today } from '@/lib/date';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, error } = await db()
    .from('questions').select('*').eq('date', today()).order('id');
  if (error) return Response.json({ error: 'Could not load the question' }, { status: 500 });
  return Response.json({ questions: data });
}