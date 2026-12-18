import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { Banner } from '@/lib/types';

export function Hero({ banner }: { banner?: Banner }) {
  const title = banner?.title ?? 'Descobertas que valem a pena.';
  const subtitle =
    banner?.subtitle ??
    'Uma seleção enxuta de produtos úteis, revisada à mão. Você conhece o produto aqui e finaliza a compra na loja parceira.';
  const ctaHref = banner?.link_url ?? '/produtos';
  const ctaLabel = banner?.cta_label ?? 'Explorar a vitrine';

  return (
    <section className="border-b border-forest/[0.07] bg-gradient-to-b from-white to-cream">
      <div className="container-vitrano">
        <div className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">Vitrine digital · seleção manual</p>
            <h1 className="font-display text-[34px] font-semibold leading-[1.1] tracking-tight text-forest sm:text-[46px] lg:text-[54px]">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-graphite/75 sm:text-[17px]">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={ctaHref} className="btn-primary group">
                {ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link href="/achadinhos" className="btn-outline">
                Ver achadinhos
              </Link>
            </div>
            <p className="mt-6 text-[12.5px] text-graphite/50">
              Plataforma independente. A compra é concluída na loja parceira.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-card border border-forest/10 bg-white p-8 shadow-card sm:p-12">
              {banner?.image_url ? (
                <div className="relative aspect-[5/4] overflow-hidden rounded-[8px]">
                  <Image
                    src={banner.image_url}
                    alt={banner.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[5/4] items-center justify-center rounded-[8px] bg-sage/50">
                  <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
                    <circle cx="150" cy="40" r="26" fill="#E5A45C" opacity="0.5" />
                    <rect x="24" y="52" width="92" height="76" rx="6" fill="#203B35" opacity="0.9" />
                    <rect x="40" y="88" width="60" height="4" rx="2" fill="#F6F5EF" opacity="0.8" />
                    <rect x="40" y="100" width="36" height="4" rx="2" fill="#F6F5EF" opacity="0.5" />
                    <path
                      d="M44 52c0-14 11-25 25-25s25 11 25 25"
                      fill="none"
                      stroke="#203B35"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M118 120c34-6 58-30 58-56"
                      fill="none"
                      stroke="#E5A45C"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
