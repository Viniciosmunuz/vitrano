import type { Metadata } from 'next';
import { Mail } from 'lucide-react';
import { LegalPage } from '@/components/layout/LegalPage';
import { contactEmail } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com a equipe da Vitrano: sugestões de produtos, correções e parcerias.',
  alternates: { canonical: '/contato' },
};

export default function ContatoPage() {
  return (
    <LegalPage
      title="Contato"
      intro="Sugestões de produto, correção de alguma informação da vitrine, parcerias ou dúvidas sobre o site."
      showUpdatedAt={false}
    >
      {contactEmail ? (
        <p className="not-prose">
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center gap-2 rounded-[8px] border border-forest/15 bg-white px-5 py-3 text-[15px] font-medium text-forest transition-colors hover:border-forest/35"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {contactEmail}
          </a>
        </p>
      ) : (
        <p>
          O canal de contato está sendo configurado. Para ativá-lo, defina a variável de ambiente
          <code className="mx-1 rounded bg-sage px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_CONTACT_EMAIL</code>
          com o e-mail que deve aparecer nesta página.
        </p>
      )}

      <h2>Sobre pedidos e entregas</h2>
      <p>
        A Vitrano não vende os produtos exibidos e não tem acesso a pedidos. Se a sua dúvida é sobre
        pagamento, prazo, rastreio, troca ou devolução, o atendimento precisa ser feito diretamente com
        a loja onde a compra foi concluída — é ela que mantém o registro do pedido.
      </p>

      <h2>Correções</h2>
      <p>
        Preço desatualizado, produto que saiu do ar, descrição imprecisa: avise. Informação errada na
        vitrine é problema nosso e corrigimos assim que conseguimos confirmar.
      </p>
    </LegalPage>
  );
}
