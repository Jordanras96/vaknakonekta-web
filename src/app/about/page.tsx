import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center py-32"
        style={{ backgroundImage: "url('/apropos.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <nav className="text-sm mb-4">
            <Link href="/" className="hover:text-orange-400">Accueil</Link>
            <span className="mx-2">/</span>
            <span>VaknaKônekta</span>
          </nav>
          <h1 className="text-4xl font-bold">A propos</h1>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Video/Image Section */}
            <div className="relative">
              <Image
                src="/image-banner.jpg"
                alt="VaknaKônekta"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
              <button className="absolute inset-0 flex items-center justify-center">
                <div className="bg-orange-500 text-white rounded-full p-4 hover:bg-orange-600 transition-colors">
                  <span className="text-2xl">▶️</span>
                </div>
              </button>
            </div>

            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Bienvenue sur la première plateforme de vente des produits frais de Vakinankaratra
              </h2>
              <p className="text-gray-700 mb-4">
                VaknaKônekta est une plateforme e-commerce de fruits et légumes de qualité en provenance de la région de Vakinankaratra pour faciliter vos achats. Nous vous offrons un large choix de produits frais et bio de la fourche à la fourchette comme indiqué dans notre promesse de « rallier <strong>qualité, facilité</strong> et <strong>économie</strong> pour vos courses ! »
              </p>
              <p className="text-gray-700 mb-4">
                Depuis 2023, notre équipe s'assure de vous fournir un service de qualité dés la prise de commande jusqu'à la livraison de vos articles en un seul clic.
              </p>
              <p className="text-gray-700 mb-6">
                Nous savons que vous vous préoccupez de votre être, c'est pour cela que Vaknakônekta collabore avec des diététistes et spécialistes en nutrition pour vous orienter dans votre alimentation. Découvrez les conseils sur les régimes à préconiser et les recettes adaptées à votre santé dans notre <Link href="/blog" className="text-orange-500 hover:underline">blog</Link> dédié aux recettes.
              </p>
              <Link
                href="/shop"
                className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Commander maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">25</div>
              <p className="text-gray-600">Clients satisfaits</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">1</div>
              <p className="text-gray-600">Branches à Madagascar</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">5</div>
              <p className="text-gray-600">Partenaires</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">0</div>
              <p className="text-gray-600">Prix et récompenses</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Livraison rapide</h3>
              <p className="text-gray-600">Livraison partout à Madagascar</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🥬</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Garantie fraîcheur</h3>
              <p className="text-gray-600">Produits frais et bios</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Qualité supérieure</h3>
              <p className="text-gray-600">Meilleurs produits de Vakinankaratra</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Assistance</h3>
              <p className="text-gray-600">Assistance 24/7 sur vos achats</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-orange-600 font-semibold mb-2">Témoignages</p>
            <h2 className="text-3xl font-bold mb-4">Nos clients satisfaits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Parce que votre satisfaction est notre plaisir, découvrez les témoignages de nos clients venant de tous les coins de Madagascar sur les services et les produits de VaknaKônekta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Same testimonials as home page */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Image
                  src="/avis2.jpg"
                  alt="Rova"
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Rova</h4>
                  <p className="text-gray-600 text-sm">Chargée de clientèle</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "A cause des horaires de travail décalées, je ne peux pas toujours faire des courses de produits pour ma famille mais depuis que je fais mes achats sur VaknaKônekta, je peux commander où je veux et quand je le souhaite"
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Image
                  src="/avis5.jpg"
                  alt="Tojo"
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Tojo</h4>
                  <p className="text-gray-600 text-sm">Coach sportif</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Ce qui me plaît sur Vaknakônekta, ce sont les variétés de produits frais et riches en nutriment qui me convient pour les exercices physiques que je fais. De plus, les produits sont à bon prix et les partages sur le site est intéressant."
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Image
                  src="/avis4.jpg"
                  alt="Hery"
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Hery</h4>
                  <p className="text-gray-600 text-sm">Électricien</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Je suis satisfait du service, la livraison est rapide. En tant que diabétique, les accompagnements sur les régimes et recettes m'aident beaucoup. La prise en charge est impeccable."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}