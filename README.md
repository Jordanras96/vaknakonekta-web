# VaknaKônekta - Next.js E-commerce

Une plateforme e-commerce moderne pour les fruits et légumes frais de Vakinankaratra, Madagascar.

## Technologies utilisées

- **Next.js 16** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **Shadcn/ui** - Composants UI modernes
- **Supabase** - Base de données et authentification

## Fonctionnalités

- 🏠 Page d'accueil avec services et témoignages
- 🛒 Boutique en ligne avec catégories de produits
- 📄 Pages de produits individuelles
- 🛒 Panier d'achat
- 💳 Processus de paiement
- 📝 Blog avec recettes et conseils nutritionnels
- 📞 Page de contact
- ℹ️ Page "À propos"

## Installation et configuration

### 1. Prérequis

- Node.js 18+
- npm ou yarn

### 2. Installation des dépendances

```bash
npm install
```

### 3. Configuration de Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Copiez l'URL et la clé API depuis les paramètres du projet
3. Créez un fichier `.env.local` à la racine du projet :

```env
NEXT_PUBLIC_SUPABASE_URL=votre_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_supabase_anon_key
```

### 4. Schéma de base de données

1. Allez dans votre projet Supabase : [https://notzprynqxvzhrzaafok.supabase.co](https://notzprynqxvzhrzaafok.supabase.co)
2. Cliquez sur "SQL Editor" dans le menu de gauche
3. Copiez et collez le contenu du fichier `supabase-schema.sql` qui se trouve à la racine du projet
4. Cliquez sur "Run" pour exécuter le script

Le script créera automatiquement toutes les tables avec des données d'exemple.

### 5. Démarrage du serveur de développement

```bash
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

### 6. Build pour la production

```bash
npm run build
npm start
```

## Déploiement sur Vercel

1. Poussez le code vers GitHub
2. Connectez votre dépôt à Vercel
3. Ajoutez les variables d'environnement dans les paramètres Vercel
4. Déployez !

## Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── shop/              # Pages boutique
│   ├── product/[id]/      # Pages produits individuels
│   ├── cart/              # Panier
│   ├── checkout/          # Paiement
│   ├── about/             # À propos
│   ├── blog/              # Blog
│   └── contact/           # Contact
├── components/            # Composants réutilisables
│   └── Layout.tsx         # Layout avec navigation
├── lib/                   # Utilitaires
│   ├── supabase.ts        # Client Supabase
│   ├── types.ts           # Types TypeScript
│   └── utils.ts           # Fonctions utilitaires
└── app/
    └── globals.css        # Styles globaux
```

## Authentification Supabase

L'authentification est déjà configurée. Consultez `src/lib/auth-example.ts` pour des exemples d'utilisation :

- Inscription avec email/mot de passe
- Connexion avec email/mot de passe
- Connexion avec lien magique (magic link)
- Connexion avec numéro de téléphone (SMS OTP)
- Connexion OAuth (Google, GitHub, etc.)
- Déconnexion

## Utilisation des données Supabase

Des fonctions utilitaires sont disponibles dans `src/lib/supabase-data.ts` pour :

- Récupérer les produits
- Récupérer les catégories
- Récupérer les articles de blog
- Récupérer les témoignages
- S'abonner à la newsletter

## Fonctionnalités à implémenter

- [ ] Gestion du panier (Context API ou Zustand)
- [ ] Intégration complète avec Supabase (remplacer les données statiques)
- [ ] Système de paiement (Stripe, PayPal, etc.)
- [ ] Upload d'images
- [ ] Dashboard administrateur
- [ ] Notifications par email
- [ ] Système de notation et commentaires

## Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

## Licence

Tous droits réservés - VaknaKônekta TEAM
