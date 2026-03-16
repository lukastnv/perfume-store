import { Product } from '@/types/product';

// Chave unificada para produtos
const PRODUCTS_STORAGE_KEY = 'perfumeProducts';

// Produtos padrão
const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Chanel N°5',
    brand: 'Chanel',
    price: 580.00,
    description: 'Um ícone atemporal da perfumaria, com notas de jasmim, rosa e sândalo.',
    image: 'https://images.unsplash.com/photo-1523295194098-05371bb65ca7?w=400&q=80&auto=format&fit=crop',
    stock: 15,
    category: 'Floral',
    notes: ['Jasmim', 'Rosa', 'Sândalo', 'Vetiver'],
    size: '100ml'
  },
  {
    id: '2',
    name: 'Sauvage',
    brand: 'Dior',
    price: 420.00,
    description: 'Frescor radical e notes de bergamota, pimenta e âmbar.',
    image: 'https://images.unsplash.com/photo-1594035946455-32c0acda8a6a?w=400&q=80&auto=format&fit=crop',
    stock: 20,
    category: 'Woody',
    notes: ['Bergamota', 'Pimenta', 'Ambroxan', 'Cedro'],
    size: '100ml'
  },
  {
    id: '3',
    name: 'La Vie Est Belle',
    brand: 'Lancôme',
    price: 380.00,
    description: 'Felicidade em uma fragrância com notas de iris, jasmim e baunilha.',
    image: 'https://images.unsplash.com/photo-1541643600914-78308e69a972?w=400&q=80&auto=format&fit=crop',
    stock: 12,
    category: 'Floral',
    notes: ['Iris', 'Jasmim', 'Baunilha', 'Pralina'],
    size: '75ml'
  },
  {
    id: '4',
    name: 'Black Opium',
    brand: 'Yves Saint Laurent',
    price: 450.00,
    description: 'Vício adocicado com notas de café, baunilha e flores brancas.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033ee?w=400&q=80&auto=format&fit=crop',
    stock: 18,
    category: 'Oriental',
    notes: ['Café', 'Baunilha', 'Jasmim', 'Laranja Amarga'],
    size: '90ml'
  },
  {
    id: '5',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    price: 520.00,
    description: 'Elegância masculina com notas cítricas e madeiras nobres.',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80&auto=format&fit=crop',
    stock: 25,
    category: 'Woody',
    notes: ['Lima', 'Grapefruit', 'Cedro', 'Sândalo'],
    size: '100ml'
  },
  {
    id: '6',
    name: 'Good Girl',
    brand: 'Carolina Herrera',
    price: 390.00,
    description: 'Dualidade feminina com notas de tuberosa, jasmim e cacau.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80&auto=format&fit=crop',
    stock: 10,
    category: 'Oriental',
    notes: ['Tuberosa', 'Jasmim', 'Cacau', 'Baunilha'],
    size: '80ml'
  }
];

export class ProductSync {
  // Salvar produtos no localStorage
  static saveProducts(products: Product[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
      // Disparar evento para notificar mudanças
      window.dispatchEvent(new Event('productsUpdated'));
    }
  }

  // Carregar produtos do localStorage com fallback
  static loadProducts(): Product[] {
    if (typeof window === 'undefined') return defaultProducts;
    
    try {
      const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (!stored) {
        // Primeira vez: salvar produtos padrão
        this.saveProducts(defaultProducts);
        return defaultProducts;
      }
      
      const parsed = JSON.parse(stored);
      // Se estiver vazio, usar padrão
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultProducts;
    } catch {
      return defaultProducts;
    }
  }

  // Adicionar produto
  static addProduct(product: Omit<Product, 'id'>): Product {
    const products = this.loadProducts();
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    };
    
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  }

  // Atualizar produto
  static updateProduct(id: string, updates: Partial<Product>): Product | null {
    const products = this.loadProducts();
    const index = products.findIndex(p => p.id === id);
    
    if (index === -1) return null;
    
    products[index] = { ...products[index], ...updates };
    this.saveProducts(products);
    return products[index];
  }

  // Excluir produto
  static deleteProduct(id: string): boolean {
    const products = this.loadProducts();
    const index = products.findIndex(p => p.id === id);
    
    if (index === -1) return false;
    
    products.splice(index, 1);
    this.saveProducts(products);
    return true;
  }

  // Obter produto por ID
  static getProductById(id: string): Product | undefined {
    const products = this.loadProducts();
    return products.find(p => p.id === id);
  }

  // Obter todos os produtos
  static getAllProducts(): Product[] {
    return this.loadProducts();
  }

  // Resetar para produtos padrão
  static resetToDefault(): void {
    this.saveProducts(defaultProducts);
  }

  // Limpar todos os produtos
  static clearAll(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    }
  }
}
