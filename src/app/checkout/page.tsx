import Link from "next/link";

export default function Checkout() {
  const total = 320.00; // Example total

  return (
    <div>
      {/* Breadcrumbs */}
      <section className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <Link href="/" className="text-gray-600 hover:text-orange-500">Accueil</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">Paiement</span>
          </nav>
          <h1 className="text-3xl font-bold mt-4">Paiement</h1>
        </div>
      </section>

      {/* Checkout Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Billing Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold mb-6">Facturation</h3>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ville
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                      <option>Antananarivo</option>
                      <option>Antsiranana</option>
                      <option>Fianarantsoa</option>
                      <option>Mahajanga</option>
                      <option>Toamasina</option>
                      <option>Toliary</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adresse
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Logement/Numéro de rue/Fokontany"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Batiment, cité, étage,etc: (facultatif)"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Région
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Code postal
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Adresse email
                      </label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder=""
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center">
                      <input type="radio" name="account" className="mr-2" />
                      Créer un compte
                    </label>
                    <label className="flex items-center mt-2">
                      <input type="radio" name="account" className="mr-2" />
                      Ajouter une autre adresse
                    </label>
                  </div>
                </form>
              </div>
            </div>

            {/* Order Summary & Payment */}
            <div className="space-y-6">
              {/* Order Total */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Totalité</h3>
                <div className="text-right">
                  <p className="text-2xl font-bold text-orange-600">
                    {total.toFixed(2)} MGA
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Méthode de paiement</h3>

                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="radio" name="payment" className="mr-3" />
                    Transaction bancaire
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="payment" className="mr-3" />
                    Mobile Money
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="payment" className="mr-3" />
                    Paiement à la livraison
                  </label>
                </div>

                <div className="mt-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-sm">
                      J'ai lu et j'accepte les termes et conditions générales sur le paiement.
                    </span>
                  </label>
                </div>

                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors mt-6">
                  Valider la commande
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}