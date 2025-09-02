import {
  Shirt,
  Gem,
  Laptop,
  SprayCan,
  Watch,
  Wind,
  Dumbbell,
  Dog,
  Baby,
  Package,
  Armchair,
  Footprints,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Niche = {
  name: string;
  slug: string;
  iconName: keyof typeof iconMap;
  description: string;
  imageUrl?: string;
  isHot?: boolean;
  isPromo?: boolean;
};

export type Supplier = {
  id: number;
  name: string;
  nicheSlug: string;
  logoUrl: string;
  rating: number;
  description: string;
  likes: number;
  followers: number;
  productCount: number;
};

export type Product = {
  id: number;
  supplierId: number;
  name: string;
  category: Niche['name'];
  price: number;
  imageUrl: string;
  imageHint: string;
  isPromo: boolean;
  rating: number;
};

export const iconMap = {
  Shirt,
  Gem,
  Laptop,
  SprayCan,
  Watch,
  Wind,
  Dumbbell,
  Dog,
  Baby,
  Package,
  Armchair,
  Footprints,
};


export const niches: Omit<Niche, 'icon'>[] = [
    { name: "Moda", slug: "moda", iconName: 'Shirt', description: "As últimas tendências do mundo fashion.", isHot: true },
    { name: "Beleza", slug: "beleza", iconName: 'Gem', description: "Cosméticos e produtos para realçar sua beleza." },
    { name: "Eletrônicos", slug: "eletronicos", iconName: 'Laptop', description: "Tecnologia de ponta para o seu dia a dia.", imageUrl: "https://imgur.com/RHdJc03.png", isPromo: true },
    { name: "Perfumes", slug: "perfumes", iconName: 'SprayCan', description: "Fragrâncias que marcam momentos.", imageUrl: "https://i.imgur.com/jBFibw9.png" },
    { name: "Acessórios", slug: "acessorios", iconName: 'Watch', description: "Complete seu estilo com acessórios únicos.", imageUrl: "https://imgur.com/SMsAwUt.png" },
    { name: "Pods e Cigarros Eletronicos", slug: "pods-cigarros-eletronicos", iconName: 'Wind', description: "A maior variedade de pods e vapes do mercado.", imageUrl: "https://imgur.com/o7QeyxQ.png", isHot: true },
    { name: "Esportes", slug: "esportes", iconName: 'Dumbbell', description: "Equipamentos para sua rotina de treinos." },
    { name: "Pet", slug: "pet", iconName: 'Dog', description: "Tudo para o seu melhor amigo." },
    { name: "Infantil", slug: "infantil", iconName: 'Baby', description: "O melhor para o mundo dos pequenos." },
    { name: "Atacado & Logística", slug: "atacado-logistica", iconName: 'Package', description: "Soluções para o seu negócio crescer." },
    { name: "Moda Masculina", slug: "moda-masculina", iconName: 'Armchair', description: "Estilo e elegância para o homem moderno.", imageUrl: "https://imgur.com/wtM7bBr.png" },
    { name: "Tênis", slug: "tenis", iconName: 'Footprints', description: "Os melhores tênis para todos os estilos e ocasiões.", imageUrl: "https://imgur.com/9pyL3xl.png" },
    { name: "Relógios", slug: "relogios", iconName: 'Watch', description: "Precisão e estilo no seu pulso.", imageUrl: "https://imgur.com/5p3Gicy.png" },
];

export const suppliers: Supplier[] = [
  { id: 1, name: "VaporZone Inc.", nicheSlug: "pods-cigarros-eletronicos", logoUrl: "https://picsum.photos/seed/vzlogo/200/200", rating: 5, description: "Líder em vapes e acessórios premium de última geração.", likes: 12500, followers: 32400, productCount: 89 },
  { id: 2, name: "Futura Fashion", nicheSlug: "moda", logoUrl: "https://picsum.photos/seed/fflogo/200/200", rating: 4.8, description: "Roupas com design inovador e tecidos tecnológicos.", likes: 8900, followers: 15600, productCount: 250 },
  { id: 3, name: "TechGadgets BR", nicheSlug: "eletronicos", logoUrl: "https://picsum.photos/seed/tglogo/200/200", rating: 4.9, description: "Os gadgets mais desejados do momento, direto para você.", likes: 22300, followers: 45800, productCount: 120 },
  { id: 4, name: "Aroma & Cia", nicheSlug: "perfumes", logoUrl: "https://picsum.photos/seed/aclogo/200/200", rating: 4.7, description: "Importadora das melhores e mais exclusivas fragrâncias.", likes: 5400, followers: 9800, productCount: 300 },
  { id: 5, name: "GymFlex", nicheSlug: "esportes", logoUrl: "https://picsum.photos/seed/gylogo/200/200", rating: 4.6, description: "Equipamentos e acessórios para alta performance esportiva.", likes: 7800, followers: 12300, productCount: 75 },
  { id: 6, name: "Cyber Pet", nicheSlug: "pet", logoUrl: "https://picsum.photos/seed/cplogo/200/200", rating: 4.8, description: "Inovações e tecnologia para o bem-estar do seu pet.", likes: 4300, followers: 8100, productCount: 60 },
  { id: 7, name: "Glow & Co.", nicheSlug: "beleza", logoUrl: "https://picsum.photos/seed/glowlogo/200/200", rating: 4.9, description: "Soluções de beleza com fórmulas inovadoras e futuristas.", likes: 9800, followers: 21500, productCount: 150 },
  { id: 8, name: "Chrono Wearables", nicheSlug: "acessorios", logoUrl: "https://picsum.photos/seed/chronologo/200/200", rating: 4.7, description: "Acessórios inteligentes que unem estilo e tecnologia.", likes: 6200, followers: 11000, productCount: 45 },
  { id: 9, name: "Kidz Future", nicheSlug: "infantil", logoUrl: "https://picsum.photos/seed/kidzlogo/200/200", rating: 4.8, description: "Brinquedos e roupas inteligentes para a nova geração.", likes: 3500, followers: 7200, productCount: 95 },
  { id: 10, name: "AlphaLogistics", nicheSlug: "atacado-logistica", logoUrl: "https://picsum.photos/seed/alphalogo/200/200", rating: 5.0, description: "Soluções logísticas e de atacado para o e-commerce do futuro.", likes: 15000, followers: 41000, productCount: 500 },
  { id: 11, name: "Man Style", nicheSlug: "moda-masculina", logoUrl: "https://picsum.photos/seed/manstylelogo/200/200", rating: 4.8, description: "A vanguarda da moda masculina.", likes: 9500, followers: 18000, productCount: 180 },
  { id: 12, name: "Kickz Society", nicheSlug: "tenis", logoUrl: "https://picsum.photos/seed/kickzlogo/200/200", rating: 4.9, description: "Os lançamentos mais exclusivos de tênis.", likes: 14000, followers: 25000, productCount: 120 },
  { id: 13, name: "Time Keepers", nicheSlug: "relogios", logoUrl: "https://picsum.photos/seed/timelogo/200/200", rating: 5.0, description: "Relógios de luxo e colecionáveis.", likes: 18000, followers: 35000, productCount: 80 },

];

export const products: Product[] = [
  { id: 1, supplierId: 1, name: 'Vape NeonX', category: 'Pods e Cigarros Eletronicos', price: 499.99, imageUrl: 'https://picsum.photos/seed/vape/400/300', imageHint: 'futuristic vape', isPromo: true, rating: 5 },
  { id: 2, supplierId: 2, name: 'Chrono-Tee', category: 'Moda', price: 89.9, imageUrl: 'https://picsum.photos/seed/tee/400/300', imageHint: 'graphic t-shirt', isPromo: false, rating: 4 },
  { id: 3, supplierId: 3, name: 'Neuro-Link VR', category: 'Eletrônicos', price: 1250.0, imageUrl: 'https://picsum.photos/seed/vr/400/300', imageHint: 'vr headset', isPromo: false, rating: 5 },
  { id: 4, supplierId: 5, name: 'Kinetic Dumbbells', category: 'Esportes', price: 349.5, imageUrl: 'https://picsum.photos/seed/dumbbells/400/300', imageHint: 'adjustable dumbbells', isPromo: false, rating: 4 },
  { id: 5, supplierId: 1, name: 'Pod Descartável Astro', category: 'Pods e Cigarros Eletronicos', price: 220.0, imageUrl: 'https://picsum.photos/seed/pod/400/300', imageHint: 'disposable pod', isPromo: false, rating: 5 },
  { id: 6, supplierId: 2, name: 'Gravity-Defy Sneakers', category: 'Moda', price: 450.0, imageUrl: 'https://picsum.photos/seed/sneakers/400/300', imageHint: 'futuristic sneakers', isPromo: true, rating: 5 },
  { id: 7, supplierId: 3, name: 'Quantum Laptop X', category: 'Eletrônicos', price: 2999.99, imageUrl: 'https://picsum.photos/seed/laptop/400/300', imageHint: 'sleek laptop', isPromo: false, rating: 5 },
  { id: 8, supplierId: 5, name: 'Smart Rope Pro', category: 'Esportes', price: 75.0, imageUrl: 'https://picsum.photos/seed/rope/400/300', imageHint: 'jump rope', isPromo: false, rating: 4 },
  { id: 9, supplierId: 1, name: 'Juice Galáctico - Sabor Cosmos', category: 'Pods e Cigarros Eletronicos', price: 129.99, imageUrl: 'https://picsum.photos/seed/juice/400/300', imageHint: 'vape juice', isPromo: false, rating: 4 },
  { id: 10, supplierId: 2, name: 'AR Visor Sunglasses', category: 'Acessórios', price: 680.0, imageUrl: 'https://picsum.photos/seed/sunglasses/400/300', imageHint: 'futuristic sunglasses', isPromo: false, rating: 5 },
  { id: 11, supplierId: 3, name: 'Personal Drone Assistant', category: 'Eletrônicos', price: 1800.0, imageUrl: 'https://picsum.photos/seed/drone/400/300', imageHint: 'personal drone', isPromo: true, rating: 5 },
  { id: 12, supplierId: 5, name: 'Hoverboard X1', category: 'Esportes', price: 899.0, imageUrl: 'https://picsum.photos/seed/hoverboard/400/300', imageHint: 'hoverboard', isPromo: false, rating: 4 },
  { id: 13, supplierId: 1, name: 'E-Cigarrum V2', category: 'Pods e Cigarros Eletronicos', price: 350.0, imageUrl: 'https://picsum.photos/seed/ecig/400/300', imageHint: 'e-cigarette', isPromo: false, rating: 4 },
  { id: 14, supplierId: 1, name: 'Kit Essências Nebulosa', category: 'Pods e Cigarros Eletronicos', price: 180.0, imageUrl: 'https://picsum.photos/seed/essences/400/300', imageHint: 'vape essences', isPromo: true, rating: 5 },
  { id: 15, supplierId: 7, name: 'Sérum Anti-idade', category: 'Beleza', price: 180.0, imageUrl: 'https://picsum.photos/seed/serum/400/300', imageHint: 'skincare product', isPromo: false, rating: 5 },
  { id: 16, supplierId: 7, name: 'Máscara Facial LED', category: 'Beleza', price: 350.0, imageUrl: 'https://picsum.photos/seed/ledmask/400/300', imageHint: 'led face mask', isPromo: true, rating: 5 },
  { id: 17, supplierId: 8, name: 'Smartwatch V8', category: 'Acessórios', price: 799.0, imageUrl: 'https://picsum.photos/seed/smartwatch/400/300', imageHint: 'smartwatch', isPromo: false, rating: 4 },
  { id: 18, supplierId: 8, name: 'Cyber Ring', category: 'Acessórios', price: 450.0, imageUrl: 'https://picsum.photos/seed/cyberring/400/300', imageHint: 'smart ring', isPromo: false, rating: 5 },
  { id: 19, supplierId: 9, name: 'Robô Educacional', category: 'Infantil', price: 299.0, imageUrl: 'https://picsum.photos/seed/robot/400/300', imageHint: 'educational robot', isPromo: true, rating: 5 },
  { id: 20, supplierId: 10, name: 'Caixa Misteriosa', category: 'Atacado & Logística', price: 500.0, imageUrl: 'https://picsum.photos/seed/mysterybox/400/300', imageHint: 'mystery box', isPromo: false, rating: 5 },
  { id: 21, supplierId: 11, name: 'Jaqueta Techwear', category: 'Moda Masculina', price: 750.0, imageUrl: 'https://picsum.photos/seed/techjacket/400/300', imageHint: 'techwear jacket', isPromo: false, rating: 5 },
  { id: 22, supplierId: 12, name: 'Sneaker "Ghost"', category: 'Tênis', price: 1200.0, imageUrl: 'https://picsum.photos/seed/ghostsneaker/400/300', imageHint: 'white sneakers', isPromo: true, rating: 5 },
  { id: 23, supplierId: 13, name: 'Relógio "Quantum"', category: 'Relógios', price: 3500.0, imageUrl: 'https://picsum.photos/seed/quantumwatch/400/300', imageHint: 'luxury watch', isPromo: false, rating: 5 },
];
