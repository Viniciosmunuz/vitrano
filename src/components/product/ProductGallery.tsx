'use client';

import { useState } from 'react';
import { ProductImage } from './ProductImage';
import { cn } from '@/lib/utils';

export function ProductGallery({
  name,
  slug,
  mainImage,
  gallery,
}: {
  name: string;
  slug: string;
  mainImage: string | null;
  gallery: string[];
}) {
  const images = [mainImage, ...gallery].filter((value): value is string => Boolean(value));
  const [active, setActive] = useState(0);
  const current = images[active] ?? null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-card border border-forest/10 bg-sage/40">
        <ProductImage
          src={current}
          alt={name}
          seed={slug}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
        />
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Ver imagem ${index + 1} de ${name}`}
              aria-current={index === active}
              className={cn(
                'relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-[8px] border bg-sage/40 transition-colors',
                index === active ? 'border-forest' : 'border-forest/10 hover:border-forest/35',
              )}
            >
              <ProductImage src={image} alt="" seed={`${slug}-${index}`} sizes="74px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
