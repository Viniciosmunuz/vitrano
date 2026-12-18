import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Info, ShieldCheck, Truck } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProductGallery } from '@/components/product/ProductGallery';
import { PriceTag } from '@/components/product/PriceTag';
import { BuyButton } from '@/components/product/BuyButton';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AdSlot } from '@/components/ads/AdSlot';
import { AffiliateDisclosure } from '@/components/layout/AffiliateDisclosure';
import { getAllProductSlugs, getProductBySlug, getRelatedProducts } from '@/lib/data/repository';
import { isDemoMode, siteUrl } from '@/lib/env';
import { discountPercent, truncate } from '@/lib/utils';

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  if (!isDemoMode) return [];
  const slugs = await getAllProductSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Produto não encontrado' };

  const description = product.description
    ? truncate(product.description, 158)
    : `${product.name} na vitrine da Vitrano.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/produto/${product.slug}` },
    openGraph: {
      type: 'article',
      title: product.name,
      description,
      url: `${siteUrl}/produto/${product.slug}`,
      images: product.image_url ? [{ url: product.image_url, alt: product.name }] : undefined,
    },
  };
}

export default async function ProdutoPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.is_active) notFound();

  const related = await getRelatedProducts(product, 4);
  const discount = discountPercent(product.price, product.previous_price);
  const available = Boolean(product.affiliate_url);

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description ?? undefined,
    image: product.image_url ? [product.image_url] : undefined,
    category: product.category?.name,
    url: `${siteUrl}/produto/${product.slug}`,
    ...(product.price
      ? {
          offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'BRL',
            url: `${siteUrl}/produto/${product.slug}`,
          },
        }
      : {}),
  };

  return (
    <div className="container-vitrano py-10">
      <Breadcrumbs
        items={[
          { label: 'Vitrine', href: '/produtos' },
          ...(product.category
            ? [{ label: product.category.name, href: `/categorias/${product.category.slug}` }]
            : []),
          { label: truncate(product.name, 48) },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ProductGallery
            name={product.name}
            slug={product.slug}
            mainImage={product.image_url}
            gallery={product.gallery}
          />
        </div>

        <div className="lg:col-span-6">
          {product.category ? (
            <Link
              href={`/categorias/${product.category.slug}`}
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-forest/50 transition-colors hover:text-forest"
            >
              {product.category.name}
            </Link>
          ) : null}

          <h1 className="mt-2 font-display text-[28px] font-semibold leading-[1.2] text-forest sm:text-[34px]">
            {product.name}
          </h1>

          <div className="mt-6">
            <PriceTag price={product.price} previousPrice={product.previous_price} size="lg" />
            {discount && product.previous_price ? (
              <p className="mt-1.5 text-[13px] text-graphite/55">
                Preço anterior registrado no cadastro deste produto.
              </p>
            ) : null}
          </div>

          <div className="mt-7 max-w-md">
            <BuyButton slug={product.slug} available={available} size="lg" />
            <p className="mt-2.5 text-center text-[12.5px] text-graphite/55">
              {available
                ? 'Você será direcionado à loja parceira para concluir a compra.'
                : 'Produto de demonstração: nenhum link de compra cadastrado.'}
            </p>
          </div>

          {product.description ? (
            <div className="mt-8 border-t border-forest/10 pt-7">
              <h2 className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-forest/60">
                Descrição
              </h2>
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-graphite/80">
                {product.description}
              </p>
            </div>
          ) : null}

          {product.features.length ? (
            <div className="mt-7">
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-forest/60">
                Características
              </h2>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14.5px] text-graphite/80">
                    <Check className="mt-[3px] h-4 w-4 shrink-0 text-amber-deep" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8 space-y-3 rounded-card border border-forest/10 bg-white p-5">
            <p className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-graphite/70">
              <Truck className="mt-[2px] h-4 w-4 shrink-0 text-forest/45" aria-hidden />
              Prazo, frete, formas de pagamento, troca e garantia são definidos e informados pela loja
              parceira no momento da compra.
            </p>
            <p className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-graphite/70">
              <ShieldCheck className="mt-[2px] h-4 w-4 shrink-0 text-forest/45" aria-hidden />
              A Vitrano não vende, não mantém estoque e não processa pagamentos.
            </p>
            <p className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-graphite/70">
              <Info className="mt-[2px] h-4 w-4 shrink-0 text-forest/45" aria-hidden />
              Preços e disponibilidade podem mudar na loja de destino sem aviso prévio.
            </p>
            <AffiliateDisclosure className="pt-1" />
          </div>
        </div>
      </div>

      <div className="pt-16">
        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_PRODUCT} className="mx-auto max-w-3xl" />
      </div>

      {related.length ? (
        <section className="pt-16">
          <SectionHeader eyebrow="Para comparar" title="Produtos relacionados" />
          <ProductGrid products={related} />
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
    </div>
  );
}
