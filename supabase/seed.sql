-- ===========================================================================
-- VITRANO — categorias iniciais
-- Execute depois de schema.sql. Nao cadastra produtos: os produtos reais
-- devem ser criados no painel, cada um com o seu proprio link de afiliado.
-- ===========================================================================

insert into public.categories (name, slug, description, icon, display_order, is_active) values
  ('Eletrônicos',      'eletronicos',    'Áudio, imagem e aparelhos do dia a dia.',            'Headphones', 1,  true),
  ('Informática',      'informatica',    'Periféricos e equipamentos para a mesa de trabalho.','Laptop',     2,  true),
  ('Casa e Decoração', 'casa-decoracao', 'Objetos que mudam a atmosfera de um ambiente.',      'Lamp',       3,  true),
  ('Beleza',           'beleza',         'Cuidado diário, sem excessos.',                      'Sparkles',   4,  true),
  ('Moda',             'moda',           'Peças e acessórios de uso constante.',               'Shirt',      5,  true),
  ('Games',            'games',          'Setup, controles e acessórios de jogo.',             'Gamepad2',   6,  true),
  ('Esporte',          'esporte',        'Treino em casa, corrida e vida ao ar livre.',        'Dumbbell',   7,  true),
  ('Acessórios',       'acessorios',     'Pequenos itens que resolvem o dia.',                 'Watch',      8,  true),
  ('Cozinha',          'cozinha',        'Utensílios e eletroportáteis bem resolvidos.',       'CookingPot', 9,  true),
  ('Ofertas',          'ofertas',        'Seleção com preço anterior comprovado.',             'Tag',        10, true)
on conflict (slug) do nothing;
