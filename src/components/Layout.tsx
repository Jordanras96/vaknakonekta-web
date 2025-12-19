import Link from 'next/link'
import Image from 'next/image'
import { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="VaknaKônekta"
                width={75}
                height={75}
                className="h-20 w-auto"
              />
            </Link>

            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-orange-400 transition-colors">
                Accueil
              </Link>
              <Link href="/shop" className="hover:text-orange-400 transition-colors">
                Nos produits
              </Link>
              <Link href="/about" className="hover:text-orange-400 transition-colors">
                A Propos
              </Link>
              <Link href="/blog" className="hover:text-orange-400 transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-orange-400 transition-colors">
                Contacts
              </Link>
            </div>

            <Link href="/cart" className="flex items-center hover:text-orange-400 transition-colors">
              <span className="text-2xl mr-2">🛒</span>
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-sm">
                0
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Social */}
            <div>
              <Image
                src="/logo.png"
                alt="VaknaKônekta"
                width={250}
                height={305}
                className="mb-4"
              />
              <div className="flex space-x-4">
                <a href="#" className="text-2xl hover:text-orange-400">🐦</a>
                <a href="#" className="text-2xl hover:text-orange-400">📘</a>
                <a href="#" className="text-2xl hover:text-orange-400">📷</a>
              </div>
            </div>

            {/* Pages */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Pages</h3>
              <ul className="space-y-2">
                <li><Link href="/shop" className="hover:text-orange-400">Nos produits</Link></li>
                <li><Link href="/blog" className="hover:text-orange-400">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-orange-400">Contacts</Link></li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Aide</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-orange-400">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-orange-400">Conditions d'utilisation</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Des questions?</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-orange-400 mr-2">📍</span>
                  <span>Ambohimena Antsirabe</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-2">📞</span>
                  <a href="tel:+261340638509" className="hover:text-orange-400">+261 34 06 385 09</a>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-2">✉️</span>
                  <a href="mailto:info@vaknako.com" className="hover:text-orange-400">info@vaknako.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p>
              Copyright © {new Date().getFullYear()} Tous droits réservés | Made with ❤️ by VaknaKônekta TEAM
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}