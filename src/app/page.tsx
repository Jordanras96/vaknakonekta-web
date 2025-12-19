import Image from "next/image";
import Link from "next/link";
import { getTestimonials } from "@/lib/supabase-data";
import type { Testimonial } from "@/lib/types";

export default async function Home() {
  // Charger les témoignages depuis Supabase
  const testimonials = await getTestimonials();
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-50 to-orange-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-lg mb-4">Ralliez qualité, facilité et économie pour vos courses.</p>
              <Link
                href="/shop"
                className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                ACHETER MAINTENANT
              </Link>
            </div>
            <div className="text-center">
              <Image
                src="/image-banner.jpg"
                alt="Fruits et légumes frais"
                width={600}
                height={453}
                className="mx-auto"
              />
            </div>
          </div>
          <div className="text-center mt-12">
            <blockquote className="text-xl italic text-gray-600">
              « Ny mora sy tsara kalitao, na aiza na aiza misy anao »
            </blockquote>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">numéro #1</h3>
              <p className="text-gray-600">
                Première plateforme qui vend des produits frais de Vakinankaratra
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Facile et rapide</h3>
              <p className="text-gray-600">
                Possibilité d'effectuer ses courses de manière économiques et rapides
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Promesse Fraicheur</h3>
              <p className="text-gray-600">
                "Promesse fraicheur" et chaîne d'approvisionnement raccourci
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥗</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Diète guidé</h3>
              <p className="text-gray-600">
                Services d'accompagnement par des diététistes, spécialistes en nutritions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Selling Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-orange-600 font-semibold mb-2">NOS PRODUITS LES PLUS VENDUS</p>
            <h2 className="text-3xl font-bold mb-4">À la source mais toujours frais</h2>
          </div>
          {/* Products will be loaded from Supabase */}
          <div className="text-center">
            <p className="text-gray-600">Chargement des produits...</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-orange-600 font-semibold mb-2">Témoignages</p>
            <h2 className="text-3xl font-bold mb-4">Nos clients satisfaits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Parce que votre satisfaction est notre plaisir, découvrez les témoignages de nos clients venant de tous les coins de Madagascar sur les services et les produits de VaknaKônekta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image_url || "/avis1.jpg"}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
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
