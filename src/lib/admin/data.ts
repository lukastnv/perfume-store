import { Product } from '@/types/product';
import { ProductSync } from '@/lib/product-sync';

export class AdminProductService {
  static getAllProducts(): Product[] {
    return ProductSync.getAllProducts();
  }

  static getProductById(id: string): Product | undefined {
    return ProductSync.getProductById(id);
  }

  static createProduct(productData: Omit<Product, 'id'>): Product {
    return ProductSync.addProduct(productData);
  }

  static updateProduct(id: string, productData: Partial<Product>): Product | null {
    return ProductSync.updateProduct(id, productData);
  }

  static deleteProduct(id: string): boolean {
    return ProductSync.deleteProduct(id);
  }

  static updateStock(id: string, stock: number): boolean {
    return ProductSync.updateProduct(id, { stock }) !== null;
  }

  static resetToDefault(): void {
    ProductSync.resetToDefault();
  }

  static exportData(): string {
    const products = ProductSync.getAllProducts();
    return JSON.stringify(products, null, 2);
  }

  static importData(jsonData: string): boolean {
    try {
      const products = JSON.parse(jsonData) as Product[];
      if (Array.isArray(products)) {
        ProductSync.saveProducts(products);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
}
