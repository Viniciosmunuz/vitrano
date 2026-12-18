import type { Article, Banner, Category, Product } from '@/lib/types';

/**
 * CATALOGO DE DEMONSTRACAO
 * Usado apenas enquanto o Supabase nao esta configurado.
 * Nenhum link de afiliado real e nenhuma avaliacao de cliente sao inventados aqui:
 * os produtos existem somente para montar e testar o layout.
 */

export const demoCategories: Category[] = [
  { id: 'cat-eletronicos', name: 'Eletrônicos', slug: 'eletronicos', description: 'Áudio, imagem e aparelhos do dia a dia.', image_url: null, icon: 'Headphones', display_order: 1, is_active: true },
  { id: 'cat-informatica', name: 'Informática', slug: 'informatica', description: 'Periféricos e equipamentos para a mesa de trabalho.', image_url: null, icon: 'Laptop', display_order: 2, is_active: true },
  { id: 'cat-casa', name: 'Casa e Decoração', slug: 'casa-decoracao', description: 'Objetos que mudam a atmosfera de um ambiente.', image_url: null, icon: 'Lamp', display_order: 3, is_active: true },
  { id: 'cat-beleza', name: 'Beleza', slug: 'beleza', description: 'Cuidado diário, sem excessos.', image_url: null, icon: 'Sparkles', display_order: 4, is_active: true },
  { id: 'cat-moda', name: 'Moda', slug: 'moda', description: 'Peças e acessórios de uso constante.', image_url: null, icon: 'Shirt', display_order: 5, is_active: true },
  { id: 'cat-games', name: 'Games', slug: 'games', description: 'Setup, controles e acessórios de jogo.', image_url: null, icon: 'Gamepad2', display_order: 6, is_active: true },
  { id: 'cat-esporte', name: 'Esporte', slug: 'esporte', description: 'Treino em casa, corrida e vida ao ar livre.', image_url: null, icon: 'Dumbbell', display_order: 7, is_active: true },
  { id: 'cat-acessorios', name: 'Acessórios', slug: 'acessorios', description: 'Pequenos itens que resolvem o dia.', image_url: null, icon: 'Watch', display_order: 8, is_active: true },
  { id: 'cat-cozinha', name: 'Cozinha', slug: 'cozinha', description: 'Utensílios e eletroportáteis bem resolvidos.', image_url: null, icon: 'CookingPot', display_order: 9, is_active: true },
  { id: 'cat-ofertas', name: 'Ofertas', slug: 'ofertas', description: 'Seleção com preço anterior comprovado.', image_url: null, icon: 'Tag', display_order: 10, is_active: true },
];

type DemoSeed = Omit<Product, 'category'> & { categorySlug: string };

const seeds: Array<Omit<DemoSeed, 'id' | 'category_id' | 'is_active' | 'views'>> = [
  {
    name: 'Fone de ouvido sem fio com cancelamento de ruído',
    slug: 'fone-de-ouvido-sem-fio-cancelamento-de-ruido',
    description: 'Fone over-ear com cancelamento ativo de ruído, pensado para quem trabalha em ambiente compartilhado e quer silêncio sem perder a percepção do que acontece ao redor.',
    features: ['Cancelamento ativo de ruído', 'Bluetooth multiponto', 'Autonomia aproximada de 30 h', 'Estojo rígido incluso'],
    price: 589.9, previous_price: 749.9, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'eletronicos', is_featured: true, is_deal: true, is_find: false, display_order: 1,
  },
  {
    name: 'Caixa de som portátil à prova d’água',
    slug: 'caixa-de-som-portatil-a-prova-dagua',
    description: 'Caixa compacta para levar na mochila, com vedação contra respingos e som equilibrado em volumes médios — o uso mais comum no dia a dia.',
    features: ['Resistência a respingos', 'Bateria para o dia inteiro', 'Pareamento de duas unidades'],
    price: 229.0, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'eletronicos', is_featured: false, is_deal: false, is_find: true, display_order: 2,
  },
  {
    name: 'Smartwatch com monitor de atividade',
    slug: 'smartwatch-com-monitor-de-atividade',
    description: 'Relógio com tela sempre ativa, acompanhamento de passos, sono e frequência cardíaca. Pulseira de silicone intercambiável.',
    features: ['Tela AMOLED', 'Resistência 5 ATM', 'Notificações do celular'],
    price: 399.0, previous_price: 519.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'eletronicos', is_featured: true, is_deal: true, is_find: false, display_order: 3,
  },
  {
    name: 'Teclado mecânico compacto 75%',
    slug: 'teclado-mecanico-compacto-75',
    description: 'Layout 75% que devolve espaço à mesa sem abrir mão das teclas de função. Estrutura em alumínio e conexão por cabo destacável.',
    features: ['Switches substituíveis a quente', 'Cabo USB-C destacável', 'Keycaps PBT'],
    price: 449.9, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'informatica', is_featured: true, is_deal: false, is_find: false, display_order: 4,
  },
  {
    name: 'Suporte articulado para monitor',
    slug: 'suporte-articulado-para-monitor',
    description: 'Braço com fixação na borda da mesa que libera toda a superfície embaixo do monitor e permite ajustar altura e inclinação ao longo do dia.',
    features: ['Suporta telas de até 32"', 'Passagem interna de cabos', 'Padrão VESA 75 e 100'],
    price: 189.9, previous_price: 249.9, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'informatica', is_featured: false, is_deal: true, is_find: true, display_order: 5,
  },
  {
    name: 'Hub USB-C com sete portas',
    slug: 'hub-usb-c-com-sete-portas',
    description: 'Adaptador para notebooks com poucas entradas: HDMI, leitor de cartões, USB-A e carregamento com passagem de energia.',
    features: ['HDMI 4K', 'Power delivery 100 W', 'Corpo em alumínio'],
    price: 169.0, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'informatica', is_featured: false, is_deal: false, is_find: true, display_order: 6,
  },
  {
    name: 'Luminária de mesa em linho e latão',
    slug: 'luminaria-de-mesa-em-linho-e-latao',
    description: 'Cúpula de linho sobre base de latão escovado. A luz difusa funciona bem em cabeceira e aparador, onde o objetivo é iluminar sem ofuscar.',
    features: ['Cúpula em linho natural', 'Base de latão escovado', 'Compatível com lâmpada E27'],
    price: 319.0, previous_price: 389.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'casa-decoracao', is_featured: true, is_deal: true, is_find: false, display_order: 7,
  },
  {
    name: 'Jogo de potes herméticos de vidro',
    slug: 'jogo-de-potes-hermeticos-de-vidro',
    description: 'Conjunto de potes de vidro com tampa de bambu e vedação de silicone, para deixar a despensa visível e organizada.',
    features: ['Vidro borossilicato', 'Tampa de bambu', 'Vedação de silicone'],
    price: 149.9, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'casa-decoracao', is_featured: false, is_deal: false, is_find: true, display_order: 8,
  },
  {
    name: 'Manta de algodão com textura trançada',
    slug: 'manta-de-algodao-com-textura-trancada',
    description: 'Manta de algodão com tramado aberto, do tipo que fica no braço do sofá o ano inteiro e dá volume ao ambiente.',
    features: ['100% algodão', '1,30 m × 1,70 m', 'Lavável à máquina'],
    price: 199.0, previous_price: 259.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'casa-decoracao', is_featured: false, is_deal: true, is_find: false, display_order: 9,
  },
  {
    name: 'Sérum facial com vitamina C',
    slug: 'serum-facial-com-vitamina-c',
    description: 'Sérum de uso matinal em frasco âmbar com conta-gotas, formulado para peles que ainda não usam ativos mais fortes.',
    features: ['Frasco âmbar com conta-gotas', 'Textura leve', 'Uso diário pela manhã'],
    price: 89.9, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'beleza', is_featured: false, is_deal: false, is_find: true, display_order: 10,
  },
  {
    name: 'Secador de cabelo com motor silencioso',
    slug: 'secador-de-cabelo-com-motor-silencioso',
    description: 'Secador leve, com controle separado de temperatura e velocidade e jato concentrador para finalização.',
    features: ['Motor de baixo ruído', 'Três temperaturas', 'Jato concentrador incluso'],
    price: 349.0, previous_price: 429.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'beleza', is_featured: true, is_deal: true, is_find: false, display_order: 11,
  },
  {
    name: 'Mochila urbana resistente à água',
    slug: 'mochila-urbana-resistente-a-agua',
    description: 'Mochila de linhas retas com compartimento acolchoado para notebook de 15" e bolso externo de acesso rápido.',
    features: ['Compartimento para notebook 15"', 'Tecido resistente à água', 'Alças acolchoadas'],
    price: 279.0, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'moda', is_featured: true, is_deal: false, is_find: false, display_order: 12,
  },
  {
    name: 'Óculos de sol com armação em acetato',
    slug: 'oculos-de-sol-com-armacao-em-acetato',
    description: 'Armação de acetato em formato clássico, com lentes polarizadas e proteção UV400.',
    features: ['Lentes polarizadas', 'Proteção UV400', 'Estojo rígido incluso'],
    price: 239.0, previous_price: 299.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'moda', is_featured: false, is_deal: true, is_find: false, display_order: 13,
  },
  {
    name: 'Controle sem fio para PC e console',
    slug: 'controle-sem-fio-para-pc-e-console',
    description: 'Controle com conexão sem fio e por cabo, gatilhos analógicos e empunhadura texturizada.',
    features: ['Conexão sem fio e por cabo', 'Gatilhos analógicos', 'Compatível com PC'],
    price: 319.0, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'games', is_featured: false, is_deal: false, is_find: false, display_order: 14,
  },
  {
    name: 'Headset gamer com microfone destacável',
    slug: 'headset-gamer-com-microfone-destacavel',
    description: 'Headset fechado com espuma de memória e microfone removível, para usar também fora do jogo.',
    features: ['Microfone destacável', 'Espumas de memória', 'Cabo com controle de volume'],
    price: 269.9, previous_price: 349.9, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'games', is_featured: true, is_deal: true, is_find: false, display_order: 15,
  },
  {
    name: 'Kit de halteres ajustáveis',
    slug: 'kit-de-halteres-ajustaveis',
    description: 'Par de halteres com discos removíveis, que substitui várias cargas fixas em espaço reduzido.',
    features: ['Discos removíveis', 'Barra com pegada emborrachada', 'Ocupa pouco espaço'],
    price: 459.0, previous_price: 579.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'esporte', is_featured: false, is_deal: true, is_find: false, display_order: 16,
  },
  {
    name: 'Garrafa térmica de aço inox 1 L',
    slug: 'garrafa-termica-de-aco-inox-1l',
    description: 'Garrafa de parede dupla que mantém a temperatura por horas, com tampa rosqueável e boca larga.',
    features: ['Parede dupla a vácuo', 'Boca larga', 'Aço inox 304'],
    price: 129.9, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'esporte', is_featured: false, is_deal: false, is_find: true, display_order: 17,
  },
  {
    name: 'Carteira slim com bloqueio RFID',
    slug: 'carteira-slim-com-bloqueio-rfid',
    description: 'Carteira fina em couro, com espaço para seis cartões e bloqueio de leitura por aproximação.',
    features: ['Couro legítimo', 'Bloqueio RFID', 'Seis compartimentos'],
    price: 119.0, previous_price: 159.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'acessorios', is_featured: false, is_deal: true, is_find: true, display_order: 18,
  },
  {
    name: 'Organizador de cabos para escrivaninha',
    slug: 'organizador-de-cabos-para-escrivaninha',
    description: 'Base de silicone com canaletas que prende os cabos na borda da mesa e evita que caiam atrás do móvel.',
    features: ['Silicone antiderrapante', 'Cinco canaletas', 'Fixação sem furos'],
    price: 49.9, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'acessorios', is_featured: false, is_deal: false, is_find: true, display_order: 19,
  },
  {
    name: 'Air fryer de 5 litros com painel digital',
    slug: 'air-fryer-5-litros-painel-digital',
    description: 'Fritadeira elétrica com cesto de 5 litros, programas pré-definidos e painel digital — tamanho que atende uma família pequena.',
    features: ['Cesto de 5 L', 'Painel digital', 'Programas pré-definidos'],
    price: 479.0, previous_price: 629.0, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'cozinha', is_featured: true, is_deal: true, is_find: false, display_order: 20,
  },
  {
    name: 'Jogo de facas em aço inox com cepo',
    slug: 'jogo-de-facas-em-aco-inox-com-cepo',
    description: 'Conjunto com as lâminas de uso diário e cepo de madeira para manter o fio protegido.',
    features: ['Seis peças', 'Cepo de madeira', 'Lâminas em aço inox'],
    price: 289.0, previous_price: null, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'cozinha', is_featured: false, is_deal: false, is_find: false, display_order: 21,
  },
  {
    name: 'Cafeteira italiana de alumínio 6 xícaras',
    slug: 'cafeteira-italiana-de-aluminio-6-xicaras',
    description: 'Moka clássica para fogão, que extrai café encorpado sem filtro de papel nem eletricidade.',
    features: ['6 xícaras', 'Alumínio fundido', 'Cabo que não esquenta'],
    price: 139.9, previous_price: 179.9, image_url: null, gallery: [], affiliate_url: '',
    categorySlug: 'cozinha', is_featured: false, is_deal: true, is_find: true, display_order: 22,
  },
];

export const demoProducts: Product[] = seeds.map((seed, index) => {
  const category = demoCategories.find((c) => c.slug === seed.categorySlug)!;
  const { categorySlug, ...rest } = seed;
  void categorySlug;
  return {
    ...rest,
    id: `demo-${index + 1}`,
    category_id: category.id,
    category: { id: category.id, name: category.name, slug: category.slug },
    is_active: true,
    views: 0,
    created_at: new Date(Date.UTC(2025, 0, 1 + index)).toISOString(),
  };
});

export const demoBanners: Banner[] = [
  {
    id: 'banner-1',
    title: 'Descobertas que valem a pena.',
    subtitle:
      'Uma seleção enxuta de produtos úteis, revisada à mão. Você conhece o produto aqui e finaliza a compra na loja parceira.',
    image_url: null,
    link_url: '/categorias/ofertas',
    cta_label: 'Ver a seleção',
    display_order: 1,
    is_active: true,
  },
];

export const demoArticles: Article[] = [
  {
    id: 'art-1',
    title: 'Como escolher uma luminária para o quarto',
    slug: 'como-escolher-uma-luminaria-para-o-quarto',
    excerpt: 'Temperatura de cor, altura e tipo de cúpula mudam mais o ambiente do que o preço da peça.',
    cover_image_url: null,
    published_at: '2025-03-04T12:00:00.000Z',
    is_published: true,
    reading_minutes: 4,
    content: `A luminária do quarto tem uma função diferente da luz do teto: ela precisa iluminar o suficiente para ler e, ao mesmo tempo, sinalizar ao corpo que o dia está acabando. Por isso, a primeira decisão não é estética, é a temperatura de cor.

## Temperatura de cor

Lâmpadas entre 2.700 K e 3.000 K produzem uma luz amarelada, próxima da luz do fim de tarde. Acima de 4.000 K a luz fica branca e desperta — ótima para a cozinha, ruim para a cabeceira. Se a embalagem não trouxer o valor em kelvin, procure por "luz quente".

## Altura e posição

Em uma mesa de cabeceira, a base da cúpula deve ficar mais ou menos na altura do ombro de quem está sentado na cama. Mais alta, a lâmpada aparece e ofusca; mais baixa, a luz se concentra num círculo pequeno sobre o móvel.

## Tipo de cúpula

Cúpulas de tecido, linho ou papel espalham a luz e suavizam as sombras. Cúpulas metálicas fechadas concentram o facho para baixo: funcionam para leitura, mas deixam o resto do quarto escuro. Uma combinação comum é cúpula de tecido na cabeceira e arandela metálica para leitura.

## O que checar antes de comprar

- O soquete é E27 (comum) ou E14 (menor)? Isso define quais lâmpadas você vai encontrar.
- O cabo tem interruptor próprio? Em cabeceira, faz diferença.
- A base tem peso suficiente para não tombar com um esbarrão?

Resolvidos esses três pontos, o resto é gosto.`,
  },
  {
    id: 'art-2',
    title: 'Acessórios úteis para o seu computador',
    slug: 'acessorios-uteis-para-o-seu-computador',
    excerpt: 'Cinco itens de baixo custo que resolvem problemas reais de quem passa o dia na mesa.',
    cover_image_url: null,
    published_at: '2025-04-18T12:00:00.000Z',
    is_published: true,
    reading_minutes: 5,
    content: `Nem todo upgrade de mesa exige trocar o computador. Alguns acessórios baratos resolvem incômodos que a gente acaba normalizando.

## 1. Suporte de monitor

Trabalhar com a tela abaixo da linha dos olhos cobra o preço no pescoço. Um braço articulado ou um suporte simples resolve e ainda libera a superfície embaixo da tela.

## 2. Hub USB-C

Notebooks finos trouxeram duas ou três portas. Um hub com HDMI, leitor de cartão e USB-A evita o rodízio de cabos.

## 3. Organizador de cabos

Canaletas de silicone presas na borda da mesa mantêm os cabos ao alcance da mão em vez de caírem atrás do móvel toda vez que você desconecta.

## 4. Apoio para os pés

Se os pés não alcançam o chão com conforto, a postura se desfaz em meia hora. É o acessório mais barato da lista e um dos mais sentidos.

## 5. Iluminação de apoio

Uma luminária lateral reduz o contraste entre a tela clara e a parede escura, e isso costuma diminuir o cansaço visual no fim do dia.`,
  },
  {
    id: 'art-3',
    title: 'Achadinhos para a cozinha que realmente são usados',
    slug: 'achadinhos-para-a-cozinha-que-realmente-sao-usados',
    excerpt: 'A diferença entre o utensílio que fica na gaveta e o que vai para a bancada.',
    cover_image_url: null,
    published_at: '2025-05-22T12:00:00.000Z',
    is_published: true,
    reading_minutes: 4,
    content: `Toda cozinha tem uma gaveta com utensílios comprados por impulso. O critério que separa o que fica na bancada do que some na gaveta costuma ser simples: o item precisa resolver uma tarefa que você já faz várias vezes por semana.

## Potes herméticos iguais

O ganho não está no pote, está na padronização: recipientes do mesmo formato empilham, cabem na mesma prateleira e mostram o conteúdo. Vidro com tampa de bambu ou plástico, o importante é a vedação.

## Uma faca boa em vez de seis medianas

Um chef de 20 cm bem afiado cobre quase tudo. Um cepo protege o fio e evita o atrito com outros talheres na gaveta.

## Balança digital

Se você assa qualquer coisa, a balança corrige a maior fonte de erro das receitas: medir farinha em xícaras.

## Tábua grande

Tábua pequena obriga a cortar em duas etapas e espalha resto de comida pela bancada. Uma peça maior muda o ritmo do preparo.

## O que costuma ficar na gaveta

Aparelhos de função única — descascador elétrico, fatiador específico, utensílio para um único tipo de fruta — só valem a pena quando aquela tarefa se repete de verdade na sua rotina.`,
  },
];
