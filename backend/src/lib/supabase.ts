// ─────────────────────────────────────────────────────────────
//  Supabase Admin Client (uses service role key — server only)
// ─────────────────────────────────────────────────────────────
import { createClient } from '@supabase/supabase-js';

const supabaseUrl  = process.env.SUPABASE_URL;
const serviceKey   = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.warn('⚠️  SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set in .env');
}

// Service-role client bypasses RLS — use only on the server
export const supabase = createClient(
  supabaseUrl ?? '',
  serviceKey  ?? '',
  { auth: { autoRefreshToken: false, persistSession: false } },
);
