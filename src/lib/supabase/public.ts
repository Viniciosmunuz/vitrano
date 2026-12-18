import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from '@/lib/env';

/**
 * Cliente de leitura pública: sem cookies e sem sessão.
 *
 * As páginas públicas só leem o que a RLS libera para visitantes anônimos.
 * Usar o cliente com cookies aqui tornaria toda página dinâmica
 * (DYNAMIC_SERVER_USAGE) e quebraria o cache ISR.
 */
export function createSupabasePublicClient() {
  if (!isSupabaseConfigured) return null;

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
