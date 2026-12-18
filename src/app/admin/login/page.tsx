import Link from 'next/link';
import { Wordmark } from '@/components/brand/Logo';
import { LoginForm } from '@/components/admin/LoginForm';
import { isDemoMode } from '@/lib/env';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirecionar?: string }>;
}) {
  const { redirecionar } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5 py-12">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 text-center">
          <Wordmark className="text-cream" />
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-cream/45">
            Painel administrativo
          </p>
        </div>

        <div className="rounded-card bg-white p-7 shadow-lift">
          {isDemoMode ? (
            <div className="space-y-4 text-center">
              <h1 className="font-display text-xl font-semibold text-forest">Modo demonstração</h1>
              <p className="text-[14px] leading-relaxed text-graphite/70">
                O Supabase ainda não foi configurado, então não há autenticação ativa. O painel abre em
                modo somente leitura, com o catálogo de demonstração.
              </p>
              <Link href="/admin" className="btn-primary w-full">
                Abrir o painel
              </Link>
              <p className="text-[12.5px] text-graphite/55">
                Para ativar o login, preencha as variáveis do Supabase e crie um usuário em
                Authentication → Users.
              </p>
            </div>
          ) : (
            <>
              <h1 className="mb-1 font-display text-xl font-semibold text-forest">Entrar</h1>
              <p className="mb-6 text-[13.5px] text-graphite/65">
                Acesso restrito à administração da Vitrano.
              </p>
              <LoginForm redirectTo={redirecionar ?? '/admin'} />
            </>
          )}
        </div>

        <p className="mt-6 text-center text-[13px]">
          <Link href="/" className="text-cream/60 transition-colors hover:text-cream">
            ← Voltar para o site
          </Link>
        </p>
      </div>
    </div>
  );
}
