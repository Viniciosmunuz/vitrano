import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Aviso de Afiliados',
  description:
    'Como a Vitrano usa links de afiliados e anúncios, e o que isso significa para quem navega no site.',
  alternates: { canonical: '/aviso-de-afiliados' },
};

export default function AvisoAfiliadosPage() {
  return (
    <LegalPage
      title="Aviso de Afiliados"
      intro="Transparência sobre como a Vitrano ganha dinheiro e o que muda (ou não) para você."
    >
      <h2>O essencial</h2>
      <p>
        Alguns links publicados na Vitrano são <strong>links de afiliados</strong>. Quando você clica em
        COMPRAR e conclui uma compra na loja parceira, a Vitrano pode receber uma comissão do programa
        de afiliados dessa loja — atualmente, o programa de afiliados do Mercado Livre.
      </p>
      <p>
        <strong>O preço para você é o mesmo.</strong> A comissão é paga pela loja, a partir da margem
        dela, e não é acrescentada ao valor do produto.
      </p>

      <h2>O que a Vitrano faz</h2>
      <ul>
        <li>Seleciona produtos e os apresenta com fotos, descrição e características.</li>
        <li>Encaminha quem clica em COMPRAR para a página do produto na loja parceira.</li>
        <li>Mantém conteúdos editoriais com recomendações e guias de escolha.</li>
      </ul>

      <h2>O que a Vitrano não faz</h2>
      <ul>
        <li>Não vende produtos e não emite nota fiscal.</li>
        <li>Não processa pagamentos nem armazena dados de cartão.</li>
        <li>Não mantém estoque, não embala e não entrega.</li>
        <li>Não gerencia pedidos, trocas, devoluções ou garantias.</li>
      </ul>
      <p>
        Tudo isso é responsabilidade da loja onde a compra é finalizada, segundo os termos dela.
      </p>

      <h2>Preços e disponibilidade</h2>
      <p>
        Os valores exibidos aqui são os registrados no momento do cadastro ou da última revisão e podem
        mudar a qualquer momento na loja de destino. O preço válido é sempre o que aparece na página da
        loja parceira na hora da compra. Quando mostramos um percentual de desconto, ele é calculado a
        partir de um preço anterior registrado no cadastro do produto — não criamos descontos
        artificiais.
      </p>

      <h2>Independência editorial</h2>
      <p>
        A possibilidade de comissão não compra posição na vitrine. Não publicamos avaliações ou
        depoimentos de clientes inventados e não afirmamos ter testado produtos que não testamos.
      </p>

      <h2>Publicidade</h2>
      <p>
        A Vitrano também pode exibir anúncios de redes de publicidade, como o Google AdSense. Esses
        espaços são identificados e funcionam de forma independente dos links de afiliados. Veja a{' '}
        <Link href="/politica-de-privacidade">Política de Privacidade</Link> e a{' '}
        <Link href="/politica-de-cookies">Política de Cookies</Link> para entender quais dados são
        tratados nesse processo.
      </p>

      <h2>Relação com as lojas citadas</h2>
      <p>
        A Vitrano é uma plataforma independente. Não pertence ao Mercado Livre, não é operada por ele e
        não fala em nome dele. Marcas, nomes e logotipos citados pertencem aos seus respectivos
        titulares.
      </p>
    </LegalPage>
  );
}
