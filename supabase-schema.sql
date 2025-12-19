-- Script SQL pour créer les tables Supabase dans le bon ordre
-- Exécutez ce script dans l'interface SQL de Supabase

-- 1. Catégories (pas de dépendances)
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Produits (dépend de categories)
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category_id UUID REFERENCES categories(id),
  stock_quantity INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  rating DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Utilisateurs (pas de dépendances)
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  region TEXT,
  postal_code TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Commandes (dépend de users)
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  customer_address TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_region TEXT,
  customer_postal_code TEXT,
  total_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  payment_method TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Articles de commande (dépend de orders et products)
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  product_name TEXT NOT NULL,
  product_image_url TEXT
);

-- 6. Articles de blog (pas de dépendances)
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  author TEXT DEFAULT 'Admin',
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Témoignages (pas de dépendances)
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT,
  content TEXT NOT NULL,
  image_url TEXT,
  rating INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Newsletter (pas de dépendances)
CREATE TABLE newsletter_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insérer des données d'exemple

-- Catégories
INSERT INTO categories (name, description) VALUES
('Fruits', 'Fruits frais de Vakinankaratra'),
('Légumes', 'Légumes frais et bios'),
('Autres', 'Autres produits alimentaires');

-- Produits d'exemple
INSERT INTO products (name, description, price, image_url, category_id, stock_quantity, rating) VALUES
('Banane', 'Bananes fraîches de Vakinankaratra', 2000.00, '/product-1.jpg', (SELECT id FROM categories WHERE name = 'Fruits'), 100, 4.5),
('Tomate', 'Tomates bio et juteuses', 1500.00, '/product-2.jpg', (SELECT id FROM categories WHERE name = 'Légumes'), 80, 4.2),
('Orange', 'Oranges sucrées et vitaminées', 1800.00, '/product-3.jpg', (SELECT id FROM categories WHERE name = 'Fruits'), 120, 4.7);

-- Témoignages
INSERT INTO testimonials (name, position, content, image_url, rating) VALUES
('Rova', 'Chargée de clientèle', 'A cause des horaires de travail décalées, je ne peux pas toujours faire des courses de produits pour ma famille mais depuis que je fais mes achats sur VaknaKônekta, je peux commander où je veux et quand je le souhaite', '/avis2.jpg', 5),
('Tojo', 'Coach sportif', 'Ce qui me plaît sur Vaknakônekta, ce sont les variétés de produits frais et riches en nutriment qui me convient pour les exercices physiques que je fais. De plus, les produits sont à bon prix et les partages sur le site est intéressant.', '/avis5.jpg', 5),
('Hery', 'Électricien', 'Je suis satisfait du service, la livraison est rapide. En tant que diabétique, les accompagnements sur les régimes et recettes m''aident beaucoup. La prise en charge est impeccable.', '/avis4.jpg', 5);

-- Articles de blog
INSERT INTO blog_posts (title, content, excerpt, image_url, author) VALUES
('Salade César aux Carottes et Pommes de Terre', 'Qui n''aime pas une bonne salade pour se remettre en forme ou pour compléter son plat en entrée? Découvrez notre recette de salade césar réalisée avec nos légumes sains et frais.', 'Découvrez notre recette de salade césar réalisée avec nos légumes sains et frais.', '/recette1.jpg', 'Admin'),
('Smoothie veggie', 'Envie de fraîcheur après une dure journée ? Besoin de boissons détox pour ton bien être et pour un corps parfait ? Quoi de mieux qu''une smoothie pour se remettre en selle. Nous avons concocté pour vous une recette de smoothie faite à partir de nos produits populaire : "smoothie veggie".', 'Envie de fraîcheur après une dure journée ? Besoin de boissons détox...', '/category-3.jpg', 'Admin');