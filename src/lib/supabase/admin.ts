import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseUrl } from '@/lib/env';

/**
 * Cliente com service role: SOMENTE no servidor (server actions / route handlers).
 * A chave nunca e enviada ao navegador.
 */
export function createSupabaseAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!isSupabaseConfigured || !serviceKey) return null;
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
