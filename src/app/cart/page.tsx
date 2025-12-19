import Image from "next/image";
import Link from "next/link";

export default function Cart() {
  // Sample cart items - in real app would come from state/context
  const cartItems = [
    {
      id: "1",
      name: "Produit 1",
      price: 120.00,
      quantity: 2,
      image: "/product-1.jpg",
      total: 240.00
    },
    {
      id: "2",
      name: "Produit 2",
      price: 80.00,
      quantity: 1,
      image: "/product-2.jpg",
      total: 80.00
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const shipping = 5000; // Example shipping cost
  const total = subtotal + shipping;

  return (
    <div>
      {/* Breadcrumbs */}
      <section className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <Link href="/" className="text-gray-600 hover:text-orange-500">Accueil</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">Panier</span>
          </nav>
          <h1 className="text-3xl font-bold mt-4">Mon panier</h1>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Article
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Prix (AR)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantité
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={60}
                              height={60}
                              className="rounded mr-4"
                              onError={(e) => {
                                e.currentTarget.src = '/image-banner.jpg';
                              }}
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {item.name}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.price.toFixed(2)} MGA
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <button className="px-2 py-1 border border-gray-300 rounded-l hover:bg-gray-50">
                              -
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              className="w-12 px-2 py-1 border-t border-b border-gray-300 text-center"
                              readOnly
                            />
                            <button className="px-2 py-1 border border-gray-300 rounded-r hover:bg-gray-50">
                              +
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item.total.toFixed(2)} MGA
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cart Summary */}
            <div className="space-y-6">
              {/* Discount Code */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Code remise</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Veuillez saisir votre code remise si vous en avez un
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors">
                    Appliquer
                  </button>
                </div>
              </div>

              {/* Shipping Estimation */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Estimation de livraison</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Entrez votre adresse pour avoir une estimation de frais de livraison
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Ville"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Région"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Code postal"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition-colors">
                    Obtenir une estimation
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Totalité</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sous-total:</span>
                    <span>{subtotal.toFixed(2)} MGA</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison:</span>
                    <span>{shipping.toFixed(2)} MGA</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span>{total.toFixed(2)} MGA</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="w-full block text-center bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors mt-4"
                >
                  Valider la commande
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}