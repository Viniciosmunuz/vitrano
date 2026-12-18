import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel = 'Ver tudo',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow mb-2">{eyebrow}</p> : null}
        <h2 className="font-display text-[26px] font-semibold leading-tight text-forest sm:text-[32px]">
          {title}
        </h2>
        {description ? <p className="mt-2 text-[15px] text-graphite/70">{description}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-amber-deep"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
