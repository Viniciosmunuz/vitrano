import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Logotipo oficial. A arte tem fundo verde-escuro proprio (#0B291B),
 * entao e sempre aplicada sobre superficies dessa mesma cor.
 */
export function Logo({
  className,
  imageClassName,
  priority = false,
}: {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Vitrano — página inicial"
      className={cn('inline-flex items-center transition-opacity duration-200 hover:opacity-85', className)}
    >
      <Image
        src="/brand/vitrano-logo-compact.png"
        alt="Vitrano — descobertas que valem a pena"
        width={1830}
        height={450}
        priority={priority}
        className={cn('h-10 w-auto sm:h-[52px]', imageClassName)}
      />
    </Link>
  );
}

/** Logotipo sem link, para rodape e paineis. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/vitrano-logo-compact.png"
      alt="Vitrano"
      width={1830}
      height={450}
      className={cn('h-12 w-auto', className)}
    />
  );
}

/** Versao tipografica, para espacos muito pequenos. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-display text-2xl font-semibold tracking-tight', className)}>
      vitrano<span className="text-amber">.</span>
    </span>
  );
}
