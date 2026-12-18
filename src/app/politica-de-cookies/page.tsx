import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Quais cookies a Vitrano e seus parceiros podem usar e como você controla isso.',
  alternates: { canonical: '/politica-de-cookies' },
};

export default function PoliticaCookiesPage() {
  return (
    <LegalPage
      title="Política de Cookies"
      intro="Cookies são pequenos arquivos gravados no seu navegador. Veja quais podem ser usados aqui e como desativá-los."
    >
      <h2>Tipos de cookies</h2>
      <ul>
        <li>
          <strong>Essenciais:</strong> necessários para o site funcionar (por exemplo, manter a sessão
          do administrador conectada no painel). Sem eles, partes do site não funcionam.
        </li>
        <li>
          <strong>De desempenho e análise:</strong> ajudam a entender quais páginas são mais visitadas,
          de forma agregada.
        </li>
        <li>
          <strong>De publicidade:</strong> usados por redes como o Google AdSense para exibir anúncios e
          medir seu desempenho. Podem permitir anúncios personalizados conforme as configurações da sua
          conta Google e do seu navegador.
        </li>
        <li>
          <strong>De afiliados:</strong> ao clicar em COMPRAR, a loja parceira pode gravar um cookie que
          atribui a visita à Vitrano por um período determinado por ela. É esse registro que permite o
          pagamento de uma eventual comissão.
        </li>
      </ul>

      <h2>Como controlar</h2>
      <p>
        Todos os navegadores permitem bloquear ou apagar cookies nas configurações de privacidade.
        Bloquear cookies essenciais pode impedir o funcionamento de partes do site. Para anúncios do
        Google, as preferências podem ser ajustadas nas configurações de anúncios da sua conta Google.
      </p>

      <h2>Cookies de terceiros</h2>
      <p>
        Não controlamos os cookies definidos por terceiros (redes de publicidade, programas de
        afiliados e a própria loja de destino). Recomendamos consultar as políticas desses serviços.
      </p>

      <p>
        Veja também a <Link href="/politica-de-privacidade">Política de Privacidade</Link> e o{' '}
        <Link href="/aviso-de-afiliados">Aviso de Afiliados</Link>.
      </p>
    </LegalPage>
  );
}
