import Image from "next/image";
import Link from "next/link";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Salade César aux Carottes et Pommes de Terre",
      excerpt: "Qui n'aime pas une bonne salade pour se remettre en forme ou pour compléter son plat en entrée? Découvrez notre recette de salade césar réalisée avec nos légumes sains et frais.",
      image: "/recette1.jpg",
      date: "Avril 14, 2023",
      author: "Admin",
      comments: 3
    },
    {
      id: 2,
      title: "Smoothie veggie",
      excerpt: "Envie de fraîcheur après une dure journée ? Besoin de boissons détox pour ton bien être et pour un corps parfait ? Quoi de mieux qu'une smoothie pour se remettre en selle.",
      image: "/category-3.jpg",
      date: "Juillet 29, 2023",
      author: "Admin",
      comments: 3
    },
    {
      id: 3,
      title: "Ravitoto : une incontournable de la cuisine traditionnelle malgache",
      excerpt: "Partez à l'aventure culinaire à Madagascar avec le ravitoto au coco pour une explosion de saveur.",
      image: "/bannerblog0.jpg",
      date: "Juillet 20, 2023",
      author: "Admin",
      comments: 3
    },
    {
      id: 4,
      title: "Les mots du diététicien",
      excerpt: "Suivez les avis de notre expert en nutrition sur les avantages de la consommation des fruits et légumes.",
      image: "/image_5.jpg",
      date: "Juillet 19, 2023",
      author: "Admin",
      comments: 3
    },
    {
      id: 5,
      title: "Dans les étalages d'Antsenankely",
      excerpt: "Faites un voyage culinaire au cœur d'Antsirabe avec les produits de VaknaKônekta.",
      image: "/image-banner.jpg",
      date: "Juin 10, 2023",
      author: "Admin",
      comments: 3
    },
    {
      id: 6,
      title: "Foire de l'Élevage et de la Production Agricole 2023",
      excerpt: "Revivez la participation de VaknaKônekta à la FEPA 2023.",
      image: "/card4.jpg",
      date: "Juillet 09, 2023",
      author: "Admin",
      comments: 3
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-50 to-orange-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-4xl font-bold mb-4">Alimentation équilibrée</h1>
              <p className="text-lg text-gray-600 mb-6">Recettes & Conseils nutritionnels</p>
              <Link
                href="#posts"
                className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Voir plus
              </Link>
            </div>
            <div className="text-center">
              <Image
                src="/image_5.jpg"
                alt="Alimentation équilibrée"
                width={400}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section id="posts" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {blogPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={300}
                        height={200}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <span className="mr-4">📅 {post.date}</span>
                        <span className="mr-4">👤 {post.author}</span>
                        <span>💬 {post.comments}</span>
                      </div>
                      <h2 className="text-xl font-bold mb-3 hover:text-orange-500">
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                      </h2>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <Link
                        href={`/blog/${post.id}`}
                        className="inline-block bg-orange-500 text-white px-4 py-2 rounded font-semibold hover:bg-orange-600 transition-colors"
                      >
                        Lire plus
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Search */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="absolute right-2 top-2 text-gray-500 hover:text-orange-500">
                    🔍
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Catégories</h3>
                <ul className="space-y-2">
                  <li><Link href="#" className="text-gray-600 hover:text-orange-500">Légumes <span className="text-orange-500">(12)</span></Link></li>
                  <li><Link href="#" className="text-gray-600 hover:text-orange-500">Fruits <span className="text-orange-500">(22)</span></Link></li>
                  <li><Link href="#" className="text-gray-600 hover:text-orange-500">Boissons <span className="text-orange-500">(37)</span></Link></li>
                </ul>
              </div>

              {/* Recent Posts */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Publiés récemment</h3>
                <div className="space-y-4">
                  <div className="flex space-x-3">
                    <Image
                      src="/category-3.jpg"
                      alt="Smoothie veggie"
                      width={60}
                      height={60}
                      className="rounded"
                    />
                    <div>
                      <h4 className="font-medium hover:text-orange-500">
                        <Link href="/blog/2">Smoothie veggie</Link>
                      </h4>
                      <p className="text-sm text-gray-500">Juillet 29, 2023</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Image
                      src="/image_5.jpg"
                      alt="Alimentation saine"
                      width={60}
                      height={60}
                      className="rounded"
                    />
                    <div>
                      <h4 className="font-medium hover:text-orange-500">
                        <Link href="/blog/4">Des fruits et légumes pour une alimentation saine</Link>
                      </h4>
                      <p className="text-sm text-gray-500">04 Juillet 2023</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Image
                      src="/card4.jpg"
                      alt="Salon agroalimentaire"
                      width={60}
                      height={60}
                      className="rounded"
                    />
                    <div>
                      <h4 className="font-medium hover:text-orange-500">
                        <Link href="/blog/6">Vaknakônekta au salon de l'agroalimentaire</Link>
                      </h4>
                      <p className="text-sm text-gray-500">14 Juillet 2023</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Voir aussi</h3>
                <div className="flex flex-wrap gap-2">
                  {["fruits", "tomates", "mandarines", "tamarins", "carrotes", "oignons", "fraises", "choux"].map((tag) => (
                    <Link
                      key={tag}
                      href="#"
                      className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-orange-500 hover:text-white transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}