'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { StoreProductService } from '@/lib/store-products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Carregar produtos iniciais
    const loadProducts = () => {
      try {
        const allProducts = StoreProductService.getAllProducts();
        setProducts(allProducts);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();

    // Escutar mudanças no localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'perfumeProducts') {
        loadProducts();
      }
    };

    // Escutar eventos customizados (para mudanças na mesma aba)
    const handleCustomEvent = () => {
      loadProducts();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleCustomEvent);
    };
  }, []);

  return { products, loading };
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = () => {
      try {
        const foundProduct = StoreProductService.getProductById(id);
        setProduct(foundProduct);
      } catch (error) {
        console.error('Error loading product:', error);
        setProduct(undefined);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'perfumeProducts') {
        loadProduct();
      }
    };

    const handleCustomEvent = () => {
      loadProduct();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleCustomEvent);
    };
  }, [id]);

  return { product, loading };
}

export function useFeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = () => {
      try {
        const featured = StoreProductService.getFeaturedProducts();
        // Limitar a apenas 3 produtos
        setProducts(featured.slice(0, 3));
      } catch (error) {
        console.error('Error loading featured products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadFeatured();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'perfumeProducts') {
        loadFeatured();
      }
    };

    const handleCustomEvent = () => {
      loadFeatured();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleCustomEvent);
    };
  }, []);

  return { products, loading };
}
