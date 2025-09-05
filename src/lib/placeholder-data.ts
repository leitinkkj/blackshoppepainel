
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
  Car,
  Component,
  Gamepad2,
  Home,
  ToyBrick,
  Sparkles,
  Ticket,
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

export type Course = {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail: string;
    instructor: {
        name: string;
        avatar: string;
    };
    modules: {
        title: string;
        lessons: {
            title: string;
            duration: string;
            videoUrl: string;
        }[];
    }[];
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
  Car,
  Component,
  Gamepad2,
  Home,
  ToyBrick,
  Sparkles,
  Ticket,
};


export const niches: Niche[] = [
    { name: "Moda", slug: "moda", iconName: 'Shirt', description: "As últimas tendências do mundo fashion.", isHot: true },
    { name: "Street Wear", slug: "street-wear", iconName: 'Shirt', description: "O estilo urbano que domina as ruas.", isHot: true, imageUrl: "https://i.imgur.com/K6TKg6o.png" },
    { name: "Beleza", slug: "beleza", iconName: 'Gem', description: "Cosméticos e produtos para realçar sua beleza." },
    { name: "Perfumes", slug: "perfumes", iconName: 'SprayCan', description: "Fragrâncias que marcam momentos.", imageUrl: "https://i.imgur.com/zaRiMjv.png" },
    { name: "Esporte Fino", slug: "esporte-fino", iconName: 'Shirt', description: "Roupas elegantes para ocasiões especiais.", imageUrl: "https://i.imgur.com/whCFBbu.png" },
    { name: "Acessórios", slug: "acessorios", iconName: 'Watch', description: "Complete seu estilo com acessórios únicos.", imageUrl: "https://i.imgur.com/coOsyuI.png" },
    { name: "Eletrônicos", slug: "eletronicos", iconName: 'Laptop', description: "Tecnologia de ponta para o seu dia a dia.", imageUrl: "https://i.imgur.com/bpLhL0u.png", isPromo: true },
    { name: "Calçados", slug: "calcados", iconName: 'Footprints', description: "Os melhores calçados para todos os estilos e ocasiões.", imageUrl: "https://i.imgur.com/xSbJSx8.png" },
    { name: "Relógios", slug: "relogios", iconName: 'Watch', description: "Precisão e estilo no seu pulso.", imageUrl: "https://i.imgur.com/jhF05sw.png" },
    { name: "Automotivo", slug: "automotivo", iconName: 'Car', description: "Peças e acessórios para seu veículo." },
    { name: "Games", slug: "games", iconName: 'Gamepad2', description: "Consoles, jogos e acessórios para gamers." },
    { name: "Casa e Decoração", slug: "casa-decoracao", iconName: 'Home', description: "Tudo para deixar sua casa mais bonita e aconchegante." },
    { name: "Brinquedos", slug: "brinquedos", iconName: 'ToyBrick', description: "Diversão para todas as idades.", imageUrl: "https://i.imgur.com/K0WLTIM.png" },
    { name: "Fitness & Lazer", slug: "fitness-lazer", iconName: 'Ticket', description: "Equipamentos e acessórios para uma vida ativa e divertida." },
    { name: "Diversos", slug: "diversos", iconName: 'Sparkles', description: "Encontre produtos únicos e surpreendentes de todas as áreas." },
    { name: "Pods e Cigarros Eletronicos", slug: "pods-cigarros-eletronicos", iconName: 'Wind', description: "A maior variedade de pods e vapes do mercado.", imageUrl: "https://i.imgur.com/qQ7jKyA.png", isHot: true },
];

export const suppliers: Supplier[] = [
  { id: 1, name: "VaporZone Inc.", nicheSlug: "pods-cigarros-eletronicos", logoUrl: "https://picsum.photos/seed/vzlogo/200/200", rating: 5, description: "Líder em vapes e acessórios premium de última geração.", likes: 12500, followers: 32400, productCount: 89 },
  { id: 2, name: "Futura Fashion", nicheSlug: "moda", logoUrl: "https://picsum.photos/seed/fflogo/200/200", rating: 4.8, description: "Roupas com design inovador e tecidos tecnológicos.", likes: 8900, followers: 15600, productCount: 250 },
  { id: 3, name: "TechGadgets BR", nicheSlug: "eletronicos", logoUrl: "https://picsum.photos/seed/tglogo/200/200", rating: 4.9, description: "Os gadgets mais desejados do momento, direto para você.", likes: 22300, followers: 45800, productCount: 120 },
  { id: 4, name: "Aroma & Cia", nicheSlug: "perfumes", logoUrl: "https://picsum.photos/seed/aclogo/200/200", rating: 4.7, description: "Importadora das melhores e mais exclusivas fragrâncias.", likes: 5400, followers: 9800, productCount: 300 },
  { id: 7, name: "Glow & Co.", nicheSlug: "beleza", logoUrl: "https://picsum.photos/seed/glowlogo/200/200", rating: 4.9, description: "Soluções de beleza com fórmulas inovadoras e futuristas.", likes: 9800, followers: 21500, productCount: 150 },
  { id: 8, name: "Chrono Wearables", nicheSlug: "acessorios", logoUrl: "https://picsum.photos/seed/chronologo/200/200", rating: 4.7, description: "Acessórios inteligentes que unem estilo e tecnologia.", likes: 6200, followers: 11000, productCount: 45 },
  { id: 12, name: "Kickz Society", nicheSlug: "calcados", logoUrl: "https://picsum.photos/seed/kickzlogo/200/200", rating: 4.9, description: "Os lançamentos mais exclusivos de calçados.", likes: 14000, followers: 25000, productCount: 120 },
  { id: 13, name: "Time Keepers", nicheSlug: "relogios", logoUrl: "https://picsum.photos/seed/timelogo/200/200", rating: 5.0, description: "Relógios de luxo e colecionáveis.", likes: 18000, followers: 35000, productCount: 80 },
  { id: 14, name: "Elegance Hub", nicheSlug: "esporte-fino", logoUrl: "https://picsum.photos/seed/elegancelogo/200/200", rating: 4.8, description: "Peças de esporte fino para um visual impecável.", likes: 7500, followers: 12000, productCount: 90 },

];

export const products: Product[] = [
  { id: 1, supplierId: 1, name: 'Vape NeonX', category: 'Pods e Cigarros Eletronicos', price: 499.99, imageUrl: 'https://picsum.photos/seed/vape/400/300', imageHint: 'futuristic vape', isPromo: true, rating: 5 },
  { id: 2, supplierId: 2, name: 'Chrono-Tee', category: 'Moda', price: 89.9, imageUrl: 'https://picsum.photos/seed/tee/400/300', imageHint: 'graphic t-shirt', isPromo: false, rating: 4 },
  { id: 3, supplierId: 3, name: 'Neuro-Link VR', category: 'Eletrônicos', price: 1250.0, imageUrl: 'https://picsum.photos/seed/vr/400/300', imageHint: 'vr headset', isPromo: false, rating: 5 },
  { id: 5, supplierId: 1, name: 'Pod Descartável Astro', category: 'Pods e Cigarros Eletronicos', price: 220.0, imageUrl: 'https://picsum.photos/seed/pod/400/300', imageHint: 'disposable pod', isPromo: false, rating: 5 },
  { id: 6, supplierId: 2, name: 'Gravity-Defy Sneakers', category: 'Moda', price: 450.0, imageUrl: 'https://picsum.photos/seed/sneakers/400/300', imageHint: 'futuristic sneakers', isPromo: true, rating: 5 },
  { id: 7, supplierId: 3, name: 'Quantum Laptop X', category: 'Eletrônicos', price: 2999.99, imageUrl: 'https://picsum.photos/seed/laptop/400/300', imageHint: 'sleek laptop', isPromo: false, rating: 5 },
  { id: 9, supplierId: 1, name: 'Juice Galáctico - Sabor Cosmos', category: 'Pods e Cigarros Eletronicos', price: 129.99, imageUrl: 'https://picsum.photos/seed/juice/400/300', imageHint: 'vape juice', isPromo: false, rating: 4 },
  { id: 10, supplierId: 2, name: 'AR Visor Sunglasses', category: 'Acessórios', price: 680.0, imageUrl: 'https://picsum.photos/seed/sunglasses/400/300', imageHint: 'futuristic sunglasses', isPromo: false, rating: 5 },
  { id: 11, supplierId: 3, name: 'Personal Drone Assistant', category: 'Eletrônicos', price: 1800.0, imageUrl: 'https://picsum.photos/seed/drone/400/300', imageHint: 'personal drone', isPromo: true, rating: 5 },
  { id: 13, supplierId: 1, name: 'E-Cigarrum V2', category: 'Pods e Cigarros Eletronicos', price: 350.0, imageUrl: 'https://picsum.photos/seed/ecig/400/300', imageHint: 'e-cigarette', isPromo: false, rating: 4 },
  { id: 14, supplierId: 1, name: 'Kit Essências Nebulosa', category: 'Pods e Cigarros Eletronicos', price: 180.0, imageUrl: 'https://picsum.photos/seed/essences/400/300', imageHint: 'vape essences', isPromo: true, rating: 5 },
  { id: 15, supplierId: 7, name: 'Sérum Anti-idade', category: 'Beleza', price: 180.0, imageUrl: 'https://picsum.photos/seed/serum/400/300', imageHint: 'skincare product', isPromo: false, rating: 5 },
  { id: 16, supplierId: 7, name: 'Máscara Facial LED', category: 'Beleza', price: 350.0, imageUrl: 'https://picsum.photos/seed/ledmask/400/300', imageHint: 'led face mask', isPromo: true, rating: 5 },
  { id: 17, supplierId: 8, name: 'Smartwatch V8', category: 'Acessórios', price: 799.0, imageUrl: 'https://picsum.photos/seed/smartwatch/400/300', imageHint: 'smartwatch', isPromo: false, rating: 4 },
  { id: 18, supplierId: 8, name: 'Cyber Ring', category: 'Acessórios', price: 450.0, imageUrl: 'https://picsum.photos/seed/cyberring/400/300', imageHint: 'smart ring', isPromo: false, rating: 5 },
  { id: 22, supplierId: 12, name: 'Sneaker "Ghost"', category: 'Calçados', price: 1200.0, imageUrl: 'https://picsum.photos/seed/ghostsneaker/400/300', imageHint: 'white sneakers', isPromo: true, rating: 5 },
  { id: 23, supplierId: 13, name: 'Relógio "Quantum"', category: 'Relógios', price: 3500.0, imageUrl: 'https://picsum.photos/seed/quantumwatch/400/300', imageHint: 'luxury watch', isPromo: false, rating: 5 },
  { id: 24, supplierId: 14, name: 'Blazer de Linho Tech', category: 'Esporte Fino', price: 899.90, imageUrl: 'https://picsum.photos/seed/blazer/400/300', imageHint: 'linen blazer', isPromo: false, rating: 5 },
];


export const courses: Course[] = [
    {
      id: "course-1",
      title: "Copywriting para Vendas",
      slug: "copywriting-para-vendas",
      description: "Aprenda técnicas de escrita persuasiva para anúncios, páginas de vendas e redes sociais que realmente convertem e vendem.",
      thumbnail: "https://i.imgur.com/aew085y.png",
      instructor: {
        name: "Juliana Costa",
        avatar: "https://picsum.photos/seed/frenteiro2/200/200"
      },
      modules: [
        {
          title: "Módulo 1: Fundamentos do Copywriting",
          lessons: [
            { title: "O que é Copywriting e por que é crucial?", duration: "08:15", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1" },
            { title: "Gatilhos Mentais: A Psicologia da Venda", duration: "12:30", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_2" },
            { title: "Conhecendo seu Público-Alvo (Avatar)", duration: "11:55", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_3" },
          ]
        },
        {
          title: "Módulo 2: Escrevendo para Converter",
          lessons: [
            { title: "Títulos que Capturam a Atenção", duration: "10:05", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4" },
            { title: "A Estrutura de uma Copy Matadora", duration: "15:40", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_5" },
          ]
        }
      ]
    },
    {
      id: "course-2",
      title: "Tráfego Pago Inteligente",
      slug: "trafego-pago-inteligente",
      description: "Domine as estratégias de anúncios pagos no Facebook, Instagram e TikTok. Aprenda sobre segmentação, otimização de ROI e crie campanhas de sucesso.",
      thumbnail: "https://i.imgur.com/c9hbeGF.png",
      instructor: {
        name: "Carlos Silva",
        avatar: "https://picsum.photos/seed/frenteiro1/200/200"
      },
      modules: [
        {
          title: "Módulo 1: Introdução ao Tráfego Pago",
          lessons: [
            { title: "O Ecossistema de Anúncios", duration: "09:20", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_6" },
            { title: "Definindo Orçamento e Objetivos", duration: "14:00", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_7" },
          ]
        },
      ]
    },
     {
      id: "course-3",
      title: "Branding e Identidade Visual",
      slug: "branding-e-identidade-visual",
      description: "Aprenda a construir uma marca forte, desde a criação do logotipo e paleta de cores até o posicionamento no mercado.",
      thumbnail: "https://i.imgur.com/IZx9rqa.png",
      instructor: {
        name: "Mariana Lima",
        avatar: "https://picsum.photos/seed/frenteiro4/200/200"
      },
      modules: [
        {
          title: "Módulo 1: Essência da Marca",
          lessons: [
            { title: "O que é Branding?", duration: "07:50", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_8" },
            { title: "Definindo Missão, Visão e Valores", duration: "11:30", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_9" },
          ]
        }
      ]
    },
     {
      id: "course-4",
      title: "Destravando o Instagram",
      slug: "destravando-o-instagram",
      description: "Descubra estratégias para crescer organicamente, engajar sua audiência e transformar seguidores em clientes no Instagram.",
      thumbnail: "https://i.imgur.com/rVZC7BT.png",
      instructor: {
        name: "Bruno Rocha",
        avatar: "https://picsum.photos/seed/frenteiro5/200/200"
      },
      modules: [
        {
            title: "Módulo 1: Fundamentos do Instagram",
            lessons: [
                { title: "Entendendo o Algoritmo", duration: "10:25", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_10" },
                { title: "Perfil Otimizado para Vendas", duration: "13:10", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_11" },
            ]
        }
      ]
    },
    {
      id: "course-5",
      title: "Criativos que Convertem",
      slug: "criativos-que-convertem",
      description: "Uma aula prática que ensina a criar imagens e vídeos para anúncios que geram vendas. Domine design, cores e copy visual.",
      thumbnail: "https://i.imgur.com/iyl0dKB.png",
      instructor: {
        name: "Juliana Costa",
        avatar: "https://picsum.photos/seed/frenteiro2/200/200"
      },
      modules: [
        {
            title: "Módulo 1: A Arte do Criativo",
            lessons: [
                { title: "Psicologia das Cores e Imagens", duration: "12:00", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_12" },
                { title: "Ferramentas Essenciais (Canva, etc)", duration: "15:30", videoUrl: "https://www.youtube.com/embed/VIDEO_ID_13" },
            ]
        }
      ]
    }
];
