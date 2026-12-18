import { Info } from 'lucide-react';
import { isDemoMode } from '@/lib/env';

/**
 * Aviso honesto: enquanto o Supabase nao esta conectado, o catalogo
 * exibido e de demonstracao e nada e gravado.
 */
export function DemoNotice({ className = '' }: { className?: string }) {
  if (!isDemoMode) return null;
  return (
    <div
      className={`flex items-start gap-2.5 rounded-[8px] border border-amber/40 bg-amber-soft/40 px-4 py-3 text-[13px] leading-relaxed text-forest-800 ${className}`}
    >
      <Info className="mt-[2px] h-4 w-4 shrink-0 text-amber-deep" aria-hidden />
      <p>
        <strong className="font-semibold">Catálogo de demonstração.</strong> O banco de dados ainda não
        foi conectado: os produtos abaixo servem para montar e testar o layout e não possuem links de
        compra ativos.
      </p>
    </div>
  );
}
