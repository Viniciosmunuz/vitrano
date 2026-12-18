import { NextResponse, type NextRequest } from 'next/server';
import { getProductBySlug } from '@/lib/data/repository';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

/**
 * Redirecionamento de saida.
 *
 * O botao COMPRAR aponta para /ir/[slug]. Aqui resolvemos o link cadastrado
 * do produto e enviamos o visitante para a loja parceira. Funciona igual em
 * desktop e celular porque e um redirecionamento HTTP comum (302).
 */
export async function GET(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const product = await getProductBySlug(slug);

  // Sem produto ativo ou sem link cadastrado: devolve o visitante a vitrine.
  if (!product || !product.is_active || !product.affiliate_url) {
    return NextResponse.redirect(new URL(product ? `/produto/${slug}` : '/produtos', request.url), 302);
  }

  let target: URL;
  try {
    target = new URL(product.affiliate_url);
  } catch {
    return NextResponse.redirect(new URL(`/produto/${slug}`, request.url), 302);
  }

  // Aceita apenas http(s): evita redirecionamento para esquemas perigosos.
  if (target.protocol !== 'https:' && target.protocol !== 'http:') {
    return NextResponse.redirect(new URL(`/produto/${slug}`, request.url), 302);
  }

  // Contador de cliques (melhor esforco, nunca bloqueia o redirecionamento).
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      await admin.rpc('increment_product_views', { product_id: product.id });
    } catch (error) {
      console.error('[vitrano] increment_product_views:', error);
    }
  }

  const response = NextResponse.redirect(target.toString(), 302);
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('Referrer-Policy', 'no-referrer-when-downgrade');
  return response;
}
