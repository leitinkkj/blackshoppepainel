import {
  Shirt,
  Gem,
  Laptop,
  SprayCan,
  Watch,
  Wind, // Changed from CookingPot
  Dumbbell,
  Dog,
  Baby,
  Package,
  Flame, // Added for "em alta" icon logic if needed elsewhere, though not directly used in the array
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Product = {
  id: number;
  name: string;
  category: 'Pods e Cigarros Eletronicos' | 'Moda' | 'Eletrônicos' | 'Esportes' | 'Beleza' | 'Perfumes' | 'Acessórios' | 'Pet' | 'Infantil' | 'Atacado & Logística';
  price: number;
  imageUrl: string;
  imageHint: string;
  isPromo: boolean;
  rating: number;
};

export type Niche = {
  name: string;
  icon: LucideIcon;
  isHot?: boolean;
  isPromo?: boolean;
};

export const niches: Niche[] = [
    { name: "Moda", icon: Shirt, isHot: true },
    { name: "Beleza", icon: Gem },
    { name: "Eletrônicos", icon: Laptop, isPromo: true },
    { name: "Perfumes", icon: SprayCan },
    { name: "Acessórios", icon: Watch },
    { name: "Pods e Cigarros Eletronicos", icon: Wind, isHot: true }, // Changed from Casa & Cozinha
    { name: "Esportes", icon: Dumbbell },
    { name: "Pet", icon: Dog },
    { name: "Infantil", icon: Baby },
    { name: "Atacado & Logística", icon: Package },
];


export const products: Product[] = [
  {
    id: 1,
    name: 'Vape NeonX',
    category: 'Pods e Cigarros Eletronicos',
    price: 499.99,
    imageUrl: 'https://picsum.photos/seed/vape/400/300',
    imageHint: 'futuristic vape',
    isPromo: true,
    rating: 5,
  },
  {
    id: 2,
    name: 'Chrono-Tee',
    category: 'Moda',
    price: 89.9,
    imageUrl: 'https://picsum.photos/seed/tee/400/300',
    imageHint: 'graphic t-shirt',
    isPromo: false,
    rating: 4,
  },
  {
    id: 3,
    name: 'Neuro-Link VR',
    category: 'Eletrônicos',
    price: 1250.0,
    imageUrl: 'https://picsum.photos/seed/vr/400/300',
    imageHint: 'vr headset',
    isPromo: false,
    rating: 5,
  },
  {
    id: 4,
    name: 'Kinetic Dumbbells',
    category: 'Esportes',
    price: 349.5,
    imageUrl: 'https://picsum.photos/seed/dumbbells/400/300',
    imageHint: 'adjustable dumbbells',
    isPromo: false,
    rating: 4,
  },
  {
    id: 5,
    name: 'Pod Descartável Astro',
    category: 'Pods e Cigarros Eletronicos',
    price: 220.0,
    imageUrl: 'https://picsum.photos/seed/pod/400/300',
    imageHint: 'disposable pod',
    isPromo: false,
    rating: 5,
  },
  {
    id: 6,
    name: 'Gravity-Defy Sneakers',
    category: 'Moda',
    price: 450.0,
    imageUrl: 'https://picsum.photos/seed/sneakers/400/300',
    imageHint: 'futuristic sneakers',
    isPromo: true,
    rating: 5,
  },
  {
    id: 7,
    name: 'Quantum Laptop X',
    category: 'Eletrônicos',
    price: 2999.99,
    imageUrl: 'https://picsum.photos/seed/laptop/400/300',
    imageHint: 'sleek laptop',
    isPromo: false,
    rating: 5,
  },
  {
    id: 8,
    name: 'Smart Rope Pro',
    category: 'Esportes',
    price: 75.0,
    imageUrl: 'https://picsum.photos/seed/rope/400/300',
    imageHint: 'jump rope',
    isPromo: false,
    rating: 4,
  },
  {
    id: 9,
    name: 'Juice Galáctico - Sabor Cosmos',
    category: 'Pods e Cigarros Eletronicos',
    price: 129.99,
    imageUrl: 'https://picsum.photos/seed/juice/400/300',
    imageHint: 'vape juice',
    isPromo: false,
    rating: 4,
  },
  {
    id: 10,
    name: 'AR Visor Sunglasses',
    category: 'Acessórios',
    price: 680.0,
    imageUrl: 'https://picsum.photos/seed/sunglasses/400/300',
    imageHint: 'futuristic sunglasses',
    isPromo: false,
    rating: 5,
  },
  {
    id: 11,
    name: 'Personal Drone Assistant',
    category: 'Eletrônicos',
    price: 1800.0,
    imageUrl: 'https://picsum.photos/seed/drone/400/300',
    imageHint: 'personal drone',
    isPromo: true,
    rating: 5,
  },
  {
    id: 12,
    name: 'Hoverboard X1',
    category: 'Esportes',
    price: 899.0,
    imageUrl: 'https://picsum.photos/seed/hoverboard/400/300',
    imageHint: 'hoverboard',
    isPromo: false,
    rating: 4,
  },
];
