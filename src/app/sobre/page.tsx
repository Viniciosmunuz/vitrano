import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Sobre a Vitrano',
  description:
    'A Vitrano é uma vitrine digital independente: seleciona e apresenta produtos, mas não vende, não mantém estoque e não realiza entregas.',
  alternates: { canonical: '/sobre' },
};

export default function SobrePage() {
  return (
    <LegalPage
      title="Sobre a Vitrano"
      intro="Uma vitrine digital independente, feita para ajudar você a descobrir produtos úteis sem precisar garimpar listas infinitas."
      showUpdatedAt={false}
    >
      <h2>O que a Vitrano é</h2>
      <p>
        A Vitrano é uma plataforma de descoberta e recomendação de produtos. Reunimos itens de
        categorias diferentes — eletrônicos, informática, casa, cozinha, beleza, moda, games, esporte e
        acessórios — em uma vitrine organizada, com fotos, descrição e características.
      </p>
      <p>
        O critério é simples: o produto precisa resolver alguma coisa. Preferimos uma lista curta e
        revisada a um catálogo gigante que ninguém consegue percorrer.
      </p>

      <h2>O que a Vitrano não é</h2>
      <ul>
        <li>Não somos uma loja: não vendemos, não emitimos nota e não recebemos pagamentos.</li>
        <li>Não temos estoque nem fazemos entregas.</li>
        <li>Não pertencemos ao Mercado Livre nem somos operados por ele.</li>
      </ul>
      <p>
        A compra acontece sempre na loja parceira, que é responsável por preço, disponibilidade, prazo
        de entrega, pagamento, troca e garantia.
      </p>

      <h2>Como nos sustentamos</h2>
      <p>
        Parte dos links da Vitrano são links de afiliados. Se você concluir uma compra na loja parceira
        depois de clicar em um desses links, podemos receber uma comissão — sem nenhum custo adicional
        para você. O site também exibe anúncios. Detalhamos isso no{' '}
        <Link href="/aviso-de-afiliados">Aviso de Afiliados</Link>.
      </p>
      <p>
        Essa receita não muda o que entra na vitrine: não publicamos avaliações inventadas, não criamos
        descontos fictícios e só exibimos “preço anterior” quando ele está registrado no cadastro do
        produto.
      </p>

      <h2>Fale com a gente</h2>
      <p>
        Sugestões de produto, correções de informação e parcerias são bem-vindas pela página de{' '}
        <Link href="/contato">contato</Link>.
      </p>
    </LegalPage>
  );
}
