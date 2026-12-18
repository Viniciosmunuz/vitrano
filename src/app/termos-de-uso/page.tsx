import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/layout/LegalPage';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Condições de uso do site Vitrano.',
  alternates: { canonical: '/termos-de-uso' },
};

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      intro="Ao navegar pela Vitrano, você concorda com as condições abaixo."
    >
      <h2>1. Objeto</h2>
      <p>
        A Vitrano é uma vitrine digital que seleciona e apresenta produtos de terceiros. O site tem
        finalidade informativa e de recomendação. Nenhuma compra é concluída dentro da Vitrano.
      </p>

      <h2>2. Relação com as lojas de destino</h2>
      <p>
        Ao clicar em COMPRAR, você é direcionado ao site de uma loja parceira. A partir daí, a relação
        de consumo é exclusivamente entre você e essa loja, que responde por preço, disponibilidade,
        pagamento, entrega, troca, devolução e garantia, nos termos do Código de Defesa do Consumidor e
        das próprias condições dela.
      </p>

      <h2>3. Informações exibidas</h2>
      <p>
        Fazemos esforço razoável para manter nomes, descrições e preços corretos, mas essas informações
        podem ficar desatualizadas entre uma revisão e outra. O preço válido é sempre o exibido na loja
        de destino no momento da compra. A Vitrano não garante disponibilidade de nenhum item.
      </p>

      <h2>4. Links de afiliados e publicidade</h2>
      <p>
        Parte dos links pode gerar comissão para a Vitrano, sem custo adicional para você, conforme o{' '}
        <Link href="/aviso-de-afiliados">Aviso de Afiliados</Link>. O site também pode exibir anúncios.
      </p>

      <h2>5. Propriedade intelectual</h2>
      <p>
        O nome, o logotipo, o layout e os textos editoriais da Vitrano são protegidos. Imagens, marcas e
        descrições de produtos pertencem aos seus respectivos titulares e são exibidas para fins de
        identificação e informação.
      </p>

      <h2>6. Uso permitido</h2>
      <ul>
        <li>Não é permitido copiar o conteúdo editorial do site sem autorização.</li>
        <li>Não é permitido usar robôs ou raspagem automatizada contra as condições deste site.</li>
        <li>Não é permitido tentar burlar, sobrecarregar ou comprometer a plataforma.</li>
      </ul>

      <h2>7. Limitação de responsabilidade</h2>
      <p>
        Na medida permitida pela lei, a Vitrano não responde por prejuízos decorrentes de compras
        realizadas em sites de terceiros, indisponibilidade do site ou decisões tomadas com base nas
        informações aqui publicadas.
      </p>

      <h2>8. Alterações</h2>
      <p>
        Estes termos podem ser alterados a qualquer momento. A data no topo da página indica a versão
        vigente.
      </p>

      <h2>9. Foro e legislação</h2>
      <p>Aplica-se a legislação brasileira.</p>
    </LegalPage>
  );
}
