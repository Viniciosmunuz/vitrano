-- ===========================================================================
-- VITRANO — esquema do banco (Supabase / PostgreSQL)
-- Execute este arquivo em: Supabase > SQL Editor > New query > Run
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Categorias
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text not null unique,
  description   text,
  image_url     text,
  icon          text,
  display_order integer not null default 0,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Produtos
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  slug           text not null unique,
  description    text,
  features       text[] not null default '{}',
  price          numeric(10,2),
  previous_price numeric(10,2),
  image_url      text,
  gallery        text[] not null default '{}',
  affiliate_url  text not null,
  category_id    uuid references public.categories(id) on delete set null,
  is_active      boolean not null default true,
  is_featured    boolean not null default false,
  is_deal        boolean not null default false,
  is_find        boolean not null default false,
  views          integer not null default 0,
  display_order  integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint products_affiliate_url_not_empty check (length(trim(affiliate_url)) > 0),
  constraint products_price_positive check (price is null or price >= 0),
  constraint products_previous_price_greater
    check (previous_price is null or price is null or previous_price > price)
);

create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_active_idx   on public.products (is_active);
create index if not exists products_order_idx    on public.products (display_order);

-- ---------------------------------------------------------------------------
-- Banners da home
-- ---------------------------------------------------------------------------
create table if not exists public.banners (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  subtitle      text,
  image_url     text,
  link_url      text,
  cta_label     text,
  display_order integer not null default 0,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Artigos (conteudo editorial)
-- ---------------------------------------------------------------------------
create table if not exists public.articles (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  slug             text not null unique,
  excerpt          text,
  content          text not null default '',
  cover_image_url  text,
  published_at     timestamptz,
  is_published     boolean not null default false,
  reading_minutes  integer not null default 3,
  created_at       timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Administradores
-- A autenticacao usa auth.users (Supabase Auth). Esta tabela so registra
-- quais usuarios podem administrar o painel.
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  name       text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- updated_at automatico
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Contador de cliques do botao COMPRAR
-- Chamado pela rota /ir/[slug] com a service role key.
-- ---------------------------------------------------------------------------
create or replace function public.increment_product_views(product_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.products set views = views + 1 where id = product_id;
$$;

-- ===========================================================================
-- RLS — Row Level Security
-- Leitura publica apenas do que esta ativo/publicado.
-- Escrita somente para usuarios autenticados (o painel).
-- ===========================================================================

alter table public.categories  enable row level security;
alter table public.products    enable row level security;
alter table public.banners     enable row level security;
alter table public.articles    enable row level security;
alter table public.admin_users enable row level security;

-- Categorias ---------------------------------------------------------------
drop policy if exists "categorias: leitura publica" on public.categories;
create policy "categorias: leitura publica"
  on public.categories for select
  using (is_active = true);

drop policy if exists "categorias: leitura autenticada" on public.categories;
create policy "categorias: leitura autenticada"
  on public.categories for select to authenticated
  using (true);

drop policy if exists "categorias: escrita autenticada" on public.categories;
create policy "categorias: escrita autenticada"
  on public.categories for all to authenticated
  using (true) with check (true);

-- Produtos -----------------------------------------------------------------
drop policy if exists "produtos: leitura publica" on public.products;
create policy "produtos: leitura publica"
  on public.products for select
  using (is_active = true);

drop policy if exists "produtos: leitura autenticada" on public.products;
create policy "produtos: leitura autenticada"
  on public.products for select to authenticated
  using (true);

drop policy if exists "produtos: escrita autenticada" on public.products;
create policy "produtos: escrita autenticada"
  on public.products for all to authenticated
  using (true) with check (true);

-- Banners ------------------------------------------------------------------
drop policy if exists "banners: leitura publica" on public.banners;
create policy "banners: leitura publica"
  on public.banners for select
  using (is_active = true);

drop policy if exists "banners: leitura autenticada" on public.banners;
create policy "banners: leitura autenticada"
  on public.banners for select to authenticated
  using (true);

drop policy if exists "banners: escrita autenticada" on public.banners;
create policy "banners: escrita autenticada"
  on public.banners for all to authenticated
  using (true) with check (true);

-- Artigos ------------------------------------------------------------------
drop policy if exists "artigos: leitura publica" on public.articles;
create policy "artigos: leitura publica"
  on public.articles for select
  using (is_published = true);

drop policy if exists "artigos: leitura autenticada" on public.articles;
create policy "artigos: leitura autenticada"
  on public.articles for select to authenticated
  using (true);

drop policy if exists "artigos: escrita autenticada" on public.articles;
create policy "artigos: escrita autenticada"
  on public.articles for all to authenticated
  using (true) with check (true);

-- Admin users --------------------------------------------------------------
drop policy if exists "admins: leitura propria" on public.admin_users;
create policy "admins: leitura propria"
  on public.admin_users for select to authenticated
  using (auth.uid() = id);

-- ===========================================================================
-- Storage (opcional) — bucket publico para imagens de produto
-- ===========================================================================
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true)
on conflict (id) do nothing;

drop policy if exists "produtos: imagens publicas" on storage.objects;
create policy "produtos: imagens publicas"
  on storage.objects for select
  using (bucket_id = 'produtos');

drop policy if exists "produtos: upload autenticado" on storage.objects;
create policy "produtos: upload autenticado"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'produtos');

drop policy if exists "produtos: update autenticado" on storage.objects;
create policy "produtos: update autenticado"
  on storage.objects for update to authenticated
  using (bucket_id = 'produtos');

drop policy if exists "produtos: delete autenticado" on storage.objects;
create policy "produtos: delete autenticado"
  on storage.objects for delete to authenticated
  using (bucket_id = 'produtos');
