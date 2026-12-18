export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';

/**
 * O projeto funciona sem Supabase: nesse caso usamos o catalogo de
 * demonstracao, que e somente leitura e identificado na interface.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const isDemoMode = !isSupabaseConfigured;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://vitrano.netlify.app').replace(/\/$/, '');

export const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? '';
export const adsenseEnabled =
  process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true' && adsenseClientId.startsWith('ca-pub-');
