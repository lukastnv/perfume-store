export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  image: string;
  stock: number;
  category?: string;
  notes?: string[];
  size?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
