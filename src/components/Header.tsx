import Link from 'next/link';
import { ShoppingCart, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-serif text-xl font-bold text-dark-900">Perfume Store</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-dark-700 hover:text-primary-600 transition-colors">
              Início
            </Link>
            <Link href="/produtos" className="text-dark-700 hover:text-primary-600 transition-colors">
              Produtos
            </Link>
            <Link href="/sobre" className="text-dark-700 hover:text-primary-600 transition-colors">
              Sobre
            </Link>
            <Link href="/contato" className="text-dark-700 hover:text-primary-600 transition-colors">
              Contato
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-dark-600 hover:text-primary-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-dark-600 hover:text-primary-600 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
