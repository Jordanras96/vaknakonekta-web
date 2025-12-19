import Image from "next/image";
import Link from "next/link";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  // In a real app, this would fetch from Supabase
  const product = {
    id: params.id,
    name: "Produit Exemple",
    price: 120.00,
    description: "Un excellent produit frais directement de Vakinankaratra. Ce produit est cultivé avec soin et respecte nos standards de qualité élevés.",
    image: "/product-1.jpg",
    rating: 5.0,
    reviews: 100,
    sold: 500,
    stock: 600,
    category: "Fruits"
  };

  return (
    <div>
      {/* Breadcrumbs */}
      <section className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <Link href="/" className="text-gray-600 hover:text-orange-500">Accueil</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/shop" className="text-gray-600 hover:text-orange-500">Produits</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="text-center">
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
                className="mx-auto rounded-lg shadow-lg"
                onError={(e) => {
                  e.currentTarget.src = '/image-banner.jpg';
                }}
              />
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">⭐</span>
                  ))}
                </div>
                <span className="text-gray-600 mr-4">{product.rating}</span>
                <span className="text-gray-600 mr-4">{product.reviews} avis</span>
                <span className="text-gray-600">{product.sold} vendus</span>
              </div>

              {/* Price */}
              <div className="text-2xl font-bold text-orange-600 mb-6">
                {product.price.toFixed(2)} MGA
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6">{product.description}</p>

              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Taille
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                  <option>Extra Large</option>
                </select>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantité
                </label>
                <div className="flex items-center">
                  <button className="px-3 py-2 border border-gray-300 rounded-l-lg hover:bg-gray-50">
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    defaultValue="1"
                    className="w-20 px-3 py-2 border-t border-b border-gray-300 text-center focus:outline-none"
                  />
                  <button className="px-3 py-2 border border-gray-300 rounded-r-lg hover:bg-gray-50">
                    +
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-1">{product.stock} kg disponibles</p>
              </div>

              {/* Add to Cart Button */}
              <Link
                href="/cart"
                className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Ajouter au panier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Produits similaires</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <Image
                  src={`/product-${i + 1}.jpg`}
                  alt={`Produit ${i + 1}`}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/image-banner.jpg';
                  }}
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">
                    <Link href={`/product/${i + 1}`} className="hover:text-orange-500">
                      Produit {i + 1}
                    </Link>
                  </h3>
                  <p className="text-orange-600 font-bold">120.00 MGA</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}