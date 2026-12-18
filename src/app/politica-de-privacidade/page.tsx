import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/layout/LegalPage';
import { contactEmail } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Como a Vitrano trata dados de navegação, cookies e publicidade.',
  alternates: { canonical: '/politica-de-privacidade' },
};

export default function PoliticaPrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      intro="Esta política explica quais dados a Vitrano trata quando você navega pelo site e com quem eles são compartilhados."
    >
      <h2>1. Quem somos</h2>
      <p>
        A Vitrano é uma vitrine digital independente de descoberta e recomendação de produtos. Não
        vendemos produtos, não processamos pagamentos e não realizamos entregas.
      </p>

      <h2>2. Dados que tratamos</h2>
      <ul>
        <li>
          <strong>Dados de navegação:</strong> páginas visitadas, tempo de permanência, origem do
          acesso, tipo de dispositivo e navegador, endereço IP (de forma geralmente agregada pelas
          ferramentas de medição).
        </li>
        <li>
          <strong>Dados que você envia espontaneamente:</strong> se você nos escrever, trataremos o
          conteúdo da mensagem e o endereço usado para responder.
        </li>
      </ul>
      <p>
        Não solicitamos dados de pagamento, documentos ou endereço de entrega. Se alguma página pedir
        esses dados dizendo ser a Vitrano, não preencha e avise.
      </p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Manter o site funcionando e corrigir erros.</li>
        <li>Entender quais conteúdos e produtos são mais procurados, para melhorar a seleção.</li>
        <li>Exibir publicidade e medir o desempenho dos links de afiliados.</li>
        <li>Cumprir obrigações legais.</li>
      </ul>

      <h2>4. Base legal (LGPD)</h2>
      <p>
        O tratamento se apoia principalmente no legítimo interesse (operação e melhoria do site), no
        consentimento (cookies não essenciais e publicidade personalizada, quando aplicável) e no
        cumprimento de obrigação legal.
      </p>

      <h2>5. Cookies e terceiros</h2>
      <p>
        O site pode usar cookies próprios e de terceiros. Serviços de publicidade, como o Google
        AdSense, e ferramentas de medição podem usar cookies para exibir e medir anúncios. Programas de
        afiliados usam parâmetros de rastreamento para atribuir uma eventual comissão à Vitrano.
        Detalhes na <Link href="/politica-de-cookies">Política de Cookies</Link>.
      </p>
      <p>
        Quando você clica em COMPRAR, é direcionado para o site da loja parceira. A partir desse
        momento, valem a política de privacidade e os termos dessa loja — que não controlamos.
      </p>

      <h2>6. Compartilhamento</h2>
      <p>
        Não vendemos dados pessoais. Podemos compartilhar dados com provedores de infraestrutura,
        análise e publicidade estritamente para as finalidades acima, e com autoridades quando houver
        obrigação legal.
      </p>

      <h2>7. Retenção</h2>
      <p>
        Mantemos os dados pelo tempo necessário às finalidades descritas ou pelos prazos exigidos em
        lei, o que for maior.
      </p>

      <h2>8. Seus direitos</h2>
      <p>
        A LGPD garante, entre outros, os direitos de confirmação de tratamento, acesso, correção,
        anonimização, portabilidade, eliminação e revogação do consentimento. Para exercê-los, use a
        página de <Link href="/contato">contato</Link>
        {contactEmail ? ` ou escreva para ${contactEmail}` : ''}.
      </p>

      <h2>9. Crianças e adolescentes</h2>
      <p>
        O site não é direcionado a menores de 16 anos e não coletamos intencionalmente dados desse
        público.
      </p>

      <h2>10. Alterações</h2>
      <p>
        Esta política pode ser atualizada. A data de atualização no topo desta página indica a versão
        vigente.
      </p>
    </LegalPage>
  );
}
