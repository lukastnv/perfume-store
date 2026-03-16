import { Product } from '@/types/product';
import { ProductSync } from '@/lib/product-sync';

export class StoreProductService {
  static getAllProducts(): Product[] {
    return ProductSync.getAllProducts();
  }

  static getFeaturedProducts(): Product[] {
    const products = ProductSync.getAllProducts();
    // Retorna os 4 primeiros produtos como em destaque
    return products.slice(0, 4);
  }

  static getProductById(id: string): Product | undefined {
    return ProductSync.getProductById(id);
  }

  static getProductsByCategory(category: string): Product[] {
    const products = ProductSync.getAllProducts();
    return products.filter(product => product.category === category);
  }

  static searchProducts(query: string): Product[] {
    const products = ProductSync.getAllProducts();
    const searchTerm = query.toLowerCase();
    
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
  }

  static getProductsInStock(): Product[] {
    const products = ProductSync.getAllProducts();
    return products.filter(product => product.stock > 0);
  }

  static getLowStockProducts(): Product[] {
    const products = ProductSync.getAllProducts();
    return products.filter(product => product.stock > 0 && product.stock <= 5);
  }

  static getOutOfStockProducts(): Product[] {
    const products = ProductSync.getAllProducts();
    return products.filter(product => product.stock === 0);
  }

  static getCategories(): string[] {
    const products = ProductSync.getAllProducts();
    const categories = products.map(product => product.category).filter(Boolean) as string[];
    return Array.from(new Set(categories));
  }

  static getBrands(): string[] {
    const products = ProductSync.getAllProducts();
    const brands = products.map(product => product.brand).filter(Boolean) as string[];
    return Array.from(new Set(brands));
  }

  static getTotalProductsCount(): number {
    return ProductSync.getAllProducts().length;
  }

  static getTotalValueInStock(): number {
    const products = ProductSync.getAllProducts();
    return products.reduce((total, product) => total + (product.price * product.stock), 0);
  }
}
