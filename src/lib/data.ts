import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Chanel N°5',
    brand: 'Chanel',
    price: 580.00,
    description: 'Um ícone atemporal da perfumaria, com notas de jasmim, rosa e sândalo.',
    image: 'https://images.unsplash.com/photo-1523295194098-05371bb65ca7?w=400&q=80',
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
    image: 'https://images.unsplash.com/photo-1594035946455-32c0acda8a6a?w=400&q=80',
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
    image: 'https://images.unsplash.com/photo-1541643600914-78308e69a972?w=400&q=80',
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
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033ee?w=400&q=80',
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
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80',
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
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    stock: 10,
    category: 'Oriental',
    notes: ['Tuberosa', 'Jasmim', 'Cacau', 'Baunilha'],
    size: '80ml'
  }
];

export const featuredProducts = products.slice(0, 3);
