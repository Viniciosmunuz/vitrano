# Vitrano — vitrine digital

> Descobertas que valem a pena.

Vitrine digital com **aparência e navegação de loja virtual**: produtos organizados por
categoria, fotos, preços, descrições e botão **COMPRAR**. A Vitrano **não tem checkout,
carrinho, pagamentos nem gestão de pedidos** — ao clicar em COMPRAR, o visitante é
redirecionado para o link de afiliado daquele produto e a compra é concluída na loja
parceira.

---

## 1. Tecnologias

| Camada        | Escolha                                        |
| ------------- | ---------------------------------------------- |
| Framework     | Next.js 15 (App Router) + React 19             |
| Linguagem     | TypeScript (strict)                            |
| Estilo        | Tailwind CSS 3 + design tokens da marca        |
| Ícones        | lucide-react                                   |
| Banco / Auth  | Supabase (PostgreSQL + Auth + Storage)         |
| Publicidade   | Google AdSense (componente `AdSlot`)           |
| Hospedagem    | **Netlify** (`netlify.toml` + plugin oficial)  |

## 2. Estrutura do projeto

```
src/
├─ app/
│  ├─ layout.tsx                 layout raiz, fontes, JSON-LD, AdSense
│  ├─ page.tsx                   página inicial
│  ├─ produtos/                  vitrine completa (filtro + ordenação)
│  ├─ categorias/[slug]/         página de cada categoria
│  ├─ produto/[slug]/            página individual do produto
│  ├─ achadinhos/                seleção de achadinhos
│  ├─ buscar/                    busca de produtos
│  ├─ conteudos/                 lista e página de artigos
│  ├─ ir/[slug]/route.ts         redirecionamento para o link de afiliado
│  ├─ sobre | contato | termos-de-uso
│  ├─ politica-de-privacidade | politica-de-cookies | aviso-de-afiliados
│  ├─ admin/
│  │  ├─ login/                  autenticação (Supabase Auth)
│  │  ├─ (painel)/               dashboard, produtos, categorias, conteúdos, banners
│  │  └─ actions.ts              server actions (CRUD, validações)
│  ├─ sitemap.ts · robots.ts · not-found.tsx · error.tsx · loading.tsx
├─ components/   brand · layout · product · category · content · ads · admin · ui
├─ lib/
│  ├─ data/repository.ts         acesso a dados (Supabase ou demonstração)
│  ├─ data/demo.ts               catálogo de demonstração
│  ├─ supabase/                  clientes (browser, server, service role)
│  ├─ types.ts · utils.ts · validation.ts · env.ts · site.ts
└─ middleware.ts                 renova sessão e protege /admin

scripts/check-supabase.mjs       diagnóstico da configuração do Supabase
supabase/schema.sql              tabelas, RLS, trigger e função de cliques
supabase/seed.sql                categorias iniciais
public/brand/                    logotipo oficial (completo e versao compacta)
public/ads.txt                   arquivo do AdSense (ajustar o publisher ID)
netlify.toml                     build e plugin do Next.js
```

## 3. Rodar localmente

```bash
npm install
cp .env.example .env.local     # opcional no começo
npm run dev                    # http://localhost:3000
```

Sem as variáveis do Supabase o site abre em **modo demonstração**: usa o catálogo de
exemplo (identificado na interface), o painel fica somente leitura e os botões COMPRAR
ficam desativados, porque produtos de demonstração não têm link de afiliado real.

Outros comandos: `npm run build`, `npm start`, `npm run typecheck`, `npm run lint`,
`npm run check:supabase` (diagnóstico da conexão com o banco).

## 4. Configurar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. **SQL Editor → New query** → cole o conteúdo de `supabase/schema.sql` → **Run**.
   Isso cria `products`, `categories`, `banners`, `articles`, `admin_users`, as
   políticas de RLS, o trigger de `updated_at`, a função `increment_product_views`
   e o bucket público `produtos` para imagens.
3. Rode também `supabase/seed.sql` para criar as 10 categorias iniciais.
4. **Authentication → Users → Add user**: crie o seu usuário administrador
   (e-mail + senha, com "Auto Confirm User" marcado). Esse é o login de `/admin`.
   Opcional: insira a mesma linha em `admin_users` para registro interno.
5. **Project Settings → API**: copie `Project URL`, `anon public` e `service_role`
   para o `.env.local`.
6. Confira tudo de uma vez:

   ```bash
   npm run check:supabase
   ```

   O script lê o `.env.local`, fala com o seu projeto e diz item a item o que já
   está pronto: variáveis, as quatro tabelas, se a RLS bloqueia escrita anônima,
   se a função `increment_product_views` existe e se o Auth responde. Ele não
   grava nada e não imprime chaves.

Regras de segurança já aplicadas: leitura pública só do que está ativo/publicado,
escrita apenas para usuários autenticados, `service_role` usada somente no servidor.

## 5. Variáveis de ambiente

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | sim (produção) | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | sim (produção) | Chave pública do Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | recomendada | Contador de cliques em `/ir/[slug]`. **Nunca** expor no frontend |
| `NEXT_PUBLIC_SITE_URL` | sim | URL final do site (canonical, sitemap, Open Graph) |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | depois da aprovação | `ca-pub-...` |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | depois da aprovação | `true` liga os anúncios |
| `NEXT_PUBLIC_ADSENSE_SLOT_*` | opcional | `data-ad-slot` de cada posição |
| `NEXT_PUBLIC_CONTACT_EMAIL` | opcional | E-mail exibido em `/contato` |

Modelo completo em `.env.example`.

## 6. Publicar na Netlify

1. Suba o projeto para um repositório Git (GitHub, GitLab…).
2. Netlify → **Add new site → Import an existing project** → selecione o repositório.
3. O `netlify.toml` já define build (`npm run build`), publish (`.next`), Node 20 e o
   plugin `@netlify/plugin-nextjs` — que mantém rotas dinâmicas, middleware e
   `/ir/[slug]` funcionando (inclusive ao recarregar qualquer página).
4. **Site configuration → Environment variables**: cadastre as variáveis da seção 5.
   Em `NEXT_PUBLIC_SITE_URL` use o endereço da Netlify, ex.: `https://vitrano.netlify.app`.
5. Deploy. Depois do primeiro deploy, renomeie o site em **Site configuration → Change
   site name** para definir o subdomínio `.netlify.app`.

Domínio próprio não foi configurado — quando você comprar um, basta adicioná-lo em
**Domain management** e atualizar `NEXT_PUBLIC_SITE_URL`.

## 7. Como funciona a compra

1. Cada produto cadastrado tem o seu próprio **link de afiliado**.
2. O botão **COMPRAR** aponta para `/ir/<slug-do-produto>`.
3. Essa rota busca o link do produto, valida a URL (só `http`/`https`), registra o
   clique (se a `service_role` estiver configurada) e devolve um **redirect 302**.
4. Redirecionamento HTTP comum: funciona igual em computador e celular. O link abre em
   nova aba com `rel="nofollow sponsored noopener"`.
5. Produto sem link cadastrado não redireciona para lugar nenhum: volta para a própria
   página do produto.

Transparência legal (exigida pelos programas de afiliados e pelo AdSense) fica no
rodapé de todas as páginas, em um aviso discreto nas páginas de produto e de listagem,
e na página completa `/aviso-de-afiliados`.

## 8. Google AdSense

- O componente `AdSlot` recebe `slotId` e formato e só renderiza um anúncio quando
  `NEXT_PUBLIC_ADSENSE_ENABLED=true` **e** há um `ca-pub-...` configurado.
- Enquanto isso: nada aparece em produção e um marcador discreto aparece em
  desenvolvimento. Nenhum anúncio falso é exibido.
- Posições já reservadas: home (duas), listagens, categorias, página de produto,
  lista de conteúdos e topo/rodapé dos artigos.
- Depois da aprovação, edite `public/ads.txt` com o seu publisher ID.

## 9. SEO já implementado

URLs amigáveis, `metadata` por página (title, description, canonical, Open Graph,
Twitter), `sitemap.xml` dinâmico, `robots.txt` (com `/admin`, `/ir/` e `/buscar`
fora do índice), dados estruturados JSON-LD (Organization, WebSite + SearchAction,
Product, Article), imagens com `alt`, textos semânticos e renderização no servidor.

## 10. O que ainda depende de você

| Item | O que fazer |
| --- | --- |
| Supabase | Criar projeto, rodar `schema.sql` + `seed.sql`, criar o usuário admin e preencher as variáveis |
| Produtos reais | Cadastrar em `/admin/produtos` com o link de afiliado de cada item |
| Conteúdos | Escrever guias em `/admin/conteudos` (ajudam no tráfego orgânico e na aprovação do AdSense) |
| Imagens | Usar URLs de um domínio liberado em `next.config.mjs` ou subir no bucket `produtos` |
| Google AdSense | Pedir aprovação, criar os blocos, preencher as variáveis e o `ads.txt` |
| Netlify | Conectar o repositório e cadastrar as variáveis de ambiente |
| E-mail de contato | Definir `NEXT_PUBLIC_CONTACT_EMAIL` |
| Revisão jurídica | Os textos legais são um ponto de partida; vale uma leitura de um advogado antes de escalar |

## 11. Preparado para evoluir

A arquitetura já isola os pontos onde as próximas funcionalidades entram, sem
reescrever o site:

| Melhoria futura | Onde encaixa |
| --- | --- |
| Assistente de IA para cadastrar produtos | `ProductForm` envia um `FormData` validado por `parseProduct`; um passo de pré-preenchimento só precisa devolver esses mesmos campos |
| Importação de informações de produtos | Mesma porta de entrada: uma server action que monte o `FormData` e reutilize `parseProduct` |
| Organização automática por categoria | `categories` já é tabela própria e `products.category_id` é relação; falta só a regra de classificação |
| Monitoramento de preços / itens indisponíveis | `products.price`, `previous_price` e `is_active` são os campos a atualizar; uma rotina agendada escreve neles |
| Sugestões de relacionados | `getRelatedProducts()` concentra a lógica atual (mesma categoria + preenchimento) |
| Relatórios de acesso | `products.views` já é alimentado pela rota `/ir/[slug]` a cada clique em COMPRAR |
| Analytics | Um único ponto de injeção no `layout.tsx`, ao lado do `AdSenseScript` |

Restrições que o projeto respeita e que devem continuar valendo: **nada de scraping**
do Mercado Livre, nenhuma API inventada, e qualquer integração de catálogo, preço ou
disponibilidade deve usar API oficial e respeitar as regras do programa de afiliados.
O cadastro manual funciona por completo desde já.

## 12. Decisões de honestidade do conteúdo

- Nenhuma avaliação, depoimento ou selo de cliente é inventado.
- O percentual de desconto só aparece quando existe um preço anterior cadastrado.
- O dashboard **não** mostra vendas ou comissões estimadas: esses números só existem no
  painel do programa de afiliados, e o painel aponta para lá.
- Produtos de demonstração estão marcados como tal e não têm link de compra.
