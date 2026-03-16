'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Star, ShoppingCart, Heart, Share2, Truck, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useProduct } from '@/hooks/useProducts';
import { StoreProductService } from '@/lib/store-products';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const { product, loading } = useProduct(params.id);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-600">Carregando produto...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const relatedProducts = StoreProductService.getAllProducts()
    .filter((p: any) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Link href="/produtos" className="inline-flex items-center text-dark-600 hover:text-primary-600 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Produtos
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative h-[600px] bg-white rounded-lg overflow-hidden shadow-lg">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            
            {/* Product Info */}
            <div>
              <div className="mb-4">
                <p className="text-lg text-gray-500 mb-2">{product.brand}</p>
                <h1 className="text-4xl font-serif font-bold text-dark-900 mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-center mb-4">
                  <div className="flex text-primary-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">(4.8 avaliações)</span>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-3xl font-bold text-primary-600 mb-2">
                  R$ {product.price.toFixed(2)}
                </p>
                <p className="text-gray-600">
                  {product.stock > 0 ? (
                    <span className="text-green-600">Em estoque - {product.stock} unidades disponíveis</span>
                  ) : (
                    <span className="text-red-600">Fora de estoque</span>
                  )}
                </p>
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3 text-dark-900">Descrição</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
              
              {product.notes && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-3 text-dark-900">Notas Olfativas</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.map((note, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3 text-dark-900">Detalhes</h3>
                <div className="grid grid-cols-2 gap-4 text-gray-600">
                  <div>
                    <span className="font-medium">Tamanho:</span> {product.size}
                  </div>
                  <div>
                    <span className="font-medium">Categoria:</span> {product.category}
                  </div>
                  <div>
                    <span className="font-medium">Marca:</span> {product.brand}
                  </div>
                  <div>
                    <span className="font-medium">Código:</span> {product.id}
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Tenho interesse no perfume ${product.name} da marca ${product.brand}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary flex items-center justify-center"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Comprar via WhatsApp
                </a>
                <Link href="/contato" className="btn-outline">
                  Dúvidas?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-center mb-12 text-dark-900">
              Produtos Relacionados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct: any) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
