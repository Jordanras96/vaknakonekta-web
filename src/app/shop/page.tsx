import Image from "next/image";
import Link from "next/link";

export default function Shop() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-50 to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">NOS PRODUITS LES PLUS VENDUS</h1>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Category Filters */}
          <div className="text-center mb-12">
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold">
                Tous
              </button>
              <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                Nos fruits
              </button>
              <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                Nos Légumes
              </button>
              <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
                Autres
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Sample Product Cards - will be replaced with dynamic data */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Image
                    src={`/product-${i}.jpg`}
                    alt={`Produit ${i}`}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      // Fallback to a default image if product image doesn't exist
                      e.currentTarget.src = '/image-banner.jpg';
                    }}
                  />
                  <span className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-sm">
                    30%
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">
                    <Link href={`/product/${i}`} className="hover:text-orange-500">
                      Produit {i}
                    </Link>
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500 line-through">120.00 MGA</span>
                      <span className="text-orange-600 font-bold">80.00 MGA</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <button className="text-gray-600 hover:text-orange-500">
                      <span className="text-xl">👁️</span>
                    </button>
                    <button className="text-gray-600 hover:text-orange-500">
                      <span className="text-xl">🛒</span>
                    </button>
                    <button className="text-gray-600 hover:text-orange-500">
                      <span className="text-xl">❤️</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center">
            <div className="flex space-x-2">
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">&lt;</button>
              <button className="px-3 py-2 bg-orange-500 text-white rounded">1</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">2</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">3</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">4</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">5</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">&gt;</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Abonnez-vous à notre newsletter</h2>
            <p className="text-gray-600 mb-8">
              Recevez des mises à jour par e-mail sur nos dernières boutiques et offres spéciales
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}