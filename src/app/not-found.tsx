import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container-vitrano flex min-h-[60vh] items-center justify-center py-20">
      <div className="max-w-md text-center">
        <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-sage">
          <Compass className="h-6 w-6 text-forest" strokeWidth={1.6} aria-hidden />
        </span>
        <p className="eyebrow mb-3">Erro 404</p>
        <h1 className="font-display text-[30px] font-semibold leading-tight text-forest sm:text-[36px]">
          Esta página saiu da vitrine
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">
          O endereço não existe ou o produto foi removido. Que tal voltar e procurar outra coisa?
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Voltar ao início
          </Link>
          <Link href="/produtos" className="btn-outline">
            Ver a vitrine
          </Link>
        </div>
      </div>
    </div>
  );
}
