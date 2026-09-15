// ─────────────────────────────────────────────────────────────
//  API base client — wraps fetch with auth headers
// ─────────────────────────────────────────────────────────────
import { createClient } from '@/lib/supabase/client';

export function getApiUrl(): string {
  if (typeof window !== 'undefined') {
    if (window.location.hostname.includes('builtwithrocket.new')) {
      return 'https://organchain9572back.builtwithrocket.new/api';
    }
  }
  return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api';
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token
    ? { Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' }
    : { 'Content-Type': 'application/json' };
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = await getAuthHeaders();
  const apiBase = getApiUrl();
  const res = await fetch(`${apiBase}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers ?? {}) },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? 'API error');
  return json;
}
