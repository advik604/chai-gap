import { createClient } from '@supabase/supabase-js';

// server only: never import this from a component
export const db = () =>
  createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
