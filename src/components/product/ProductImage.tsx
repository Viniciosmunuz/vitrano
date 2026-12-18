import Image from 'next/image';
import { cn } from '@/lib/utils';

const tints = [
  { bg: '#EDF0EA', mark: '#203B35' },
  { bg: '#F1EDE4', mark: '#2A4A42' },
  { bg: '#E7EDE8', mark: '#345248' },
  { bg: '#F3EEE6', mark: '#C98437' },
  { bg: '#E9EDE6', mark: '#3A5D53' },
];

function tintFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  return tints[hash % tints.length];
}

/**
 * Imagem do produto. Quando ainda nao ha foto cadastrada mostramos uma
 * composicao neutra da marca — nunca a foto de outro produto.
 */
export function ProductImage({
  src,
  alt,
  seed,
  sizes = '(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw',
  priority = false,
  className,
}: {
  src: string | null;
  alt: string;
  seed: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover transition-transform duration-500 ease-soft', className)}
      />
    );
  }

  const tint = tintFor(seed);
  const letter = alt.trim().charAt(0).toUpperCase() || 'V';

  return (
    <div
      className={cn('flex h-full w-full items-center justify-center', className)}
      style={{ backgroundColor: tint.bg }}
      role="img"
      aria-label={`${alt} — imagem ainda não cadastrada`}
    >
      <svg viewBox="0 0 120 120" className="h-2/5 w-2/5 opacity-25" aria-hidden>
        <circle cx="60" cy="60" r="46" fill="none" stroke={tint.mark} strokeWidth="1.5" />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Georgia, serif"
          fontSize="40"
          fill={tint.mark}
        >
          {letter}
        </text>
      </svg>
    </div>
  );
}
