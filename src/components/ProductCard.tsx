import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <div className="relative h-64 bg-gray-50 flex items-center justify-center p-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.stock <= 5 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs">
            Últimas {product.stock} unidades
          </div>
        )}
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <p className="text-sm text-gray-500">{product.brand}</p>
          <h3 className="text-lg font-semibold text-dark-900">{product.name}</h3>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-primary-600">
            R$ {product.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">{product.size}</span>
        </div>
        
        <div className="flex space-x-2">
          <Link href={`/produto/${product.id}`} className="flex-1 btn-outline text-center">
            Ver Detalhes
          </Link>
          <a
            href={`https://wa.me/5511999999999?text=Olá! Tenho interesse no perfume ${product.name} da marca ${product.brand}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-primary text-center"
          >
            Comprar
          </a>
        </div>
      </div>
    </div>
  );
}
