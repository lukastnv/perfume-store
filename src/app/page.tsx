'use client';

import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, Award } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useFeaturedProducts } from '@/hooks/useProducts';

export default function Home() {
  const { products: featuredProducts, loading } = useFeaturedProducts();

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-dark-900 to-dark-800 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Elegância em Cada
              <span className="text-primary-500"> Fragrância</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Descubra os perfumes mais exclusivos das marcas mais renomadas do mundo. 
              Uma experiência sensorial única.
            </p>
            <div className="flex space-x-4">
              <Link href="/produtos" className="btn-primary bg-primary-600 hover:bg-primary-700 flex items-center whitespace-nowrap">
                Ver Coleção
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/sobre" className="btn-outline border-white text-white hover:bg-white hover:text-dark-900 px-6">
                Conheça Mais
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4 text-dark-900">
              Perfumes em Destaque
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nossa seleção especial das fragrâncias mais desejadas do momento
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/produtos" className="btn-outline flex items-center whitespace-nowrap">
              Ver Todos os Produtos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark-900">Qualidade Premium</h3>
              <p className="text-gray-600">
                Produtos 100% originais das melhores marcas do mundo
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark-900">Entrega Rápida</h3>
              <p className="text-gray-600">
                Envio em até 24h para todo o Brasil
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark-900">Atendimento Exclusivo</h3>
              <p className="text-gray-600">
                Suporte personalizado para escolher sua fragrância ideal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">
            Encontre Sua Fragrância Ideal
          </h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Nossos especialistas estão prontos para ajudar você a encontrar o perfume perfeito
          </p>
          <a
            href="https://wa.me/5511999999999?text=Olá! Gostaria de ajuda para escolher um perfume."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-primary-600 hover:bg-primary-700"
          >
            Falar com Especialista
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
