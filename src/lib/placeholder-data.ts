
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
  BookOpen,
  Bot,
  Pickaxe,
} from "lucide-react";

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
  BookOpen,
  Bot,
  Pickaxe,
};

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
  rating: number; // Used for reliability meter (1-5)
  status: 'online' | 'offline';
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

export const niches: Niche[] = [
    { name: "Street Wear", slug: "street-wear", iconName: 'Shirt', description: "O estilo urbano que domina as ruas.", isHot: true, imageUrl: "https://i.imgur.com/K6TKg6o.png" },
    { name: "Perfumes", slug: "perfumes", iconName: 'SprayCan', description: "Fragrâncias que marcam momentos.", imageUrl: "https://i.imgur.com/zaRiMjv.png" },
    { name: "Pods e Vapes", slug: "pods-cigarros-eletronicos", iconName: 'Wind', description: "A maior variedade de pods e vapes do mercado.", imageUrl: "https://i.imgur.com/qQ7jKyA.png", isHot: true },
    { name: "Acessórios", slug: "acessorios", iconName: 'Watch', description: "Complete seu estilo com acessórios únicos.", imageUrl: "https://i.imgur.com/coOsyuI.png" },
    { name: "Moda", slug: "moda", iconName: 'Shirt', description: "As últimas tendências do mundo fashion.", isHot: true },
    { name: "Beleza", slug: "beleza", iconName: 'Gem', description: "Cosméticos e produtos para realçar sua beleza." },
    { name: "Eletrônicos", slug: "eletronicos", iconName: 'Laptop', description: "Tecnologia de ponta para o seu dia a dia.", imageUrl: "https://i.imgur.com/bpLhL0u.png", isPromo: true },
    { name: "Calçados", slug: "calcados", iconName: 'Footprints', description: "Os melhores calçados para todos os estilos e ocasiões.", imageUrl: "https://i.imgur.com/xSbJSx8.png" },
    { name: "Relógios", slug: "relogios", iconName: 'Watch', description: "Precisão e estilo no seu pulso.", imageUrl: "https://i.imgur.com/jhF05sw.png" },
    { name: "Automotivo", slug: "automotivo", iconName: 'Car', description: "Peças e acessórios para seu veículo." },
    { name: "Games", slug: "games", iconName: 'Gamepad2', description: "Consoles, jogos e acessórios para gamers." },
    { name: "Casa e Decoração", slug: "casa-decoracao", iconName: 'Home', description: "Tudo para deixar sua casa mais bonita e aconchegante." },
    { name: "Brinquedos", slug: "brinquedos", iconName: 'ToyBrick', description: "Diversão para todas as idades.", imageUrl: "https://i.imgur.com/K0WLTIM.png" },
    { name: "Fitness & Lazer", slug: "fitness-lazer", iconName: 'Dumbbell', description: "Equipamentos e acessórios para uma vida ativa e divertida." },
    { name: "Diversos", slug: "diversos", iconName: 'Sparkles', description: "Encontre produtos únicos e surpreendentes de todas as áreas." },
];

export const suppliers: Supplier[] = [
  { id: 1, name: "VaporZone Inc.", nicheSlug: "pods-cigarros-eletronicos", logoUrl: "https://picsum.photos/seed/vzlogo/200/200", rating: 5, status: 'online', description: "Líder em vapes e acessórios premium de última geração.", likes: 12500, followers: 32400, productCount: 89 },
  { id: 2, name: "Futura Fashion", nicheSlug: "moda", logoUrl: "https://picsum.photos/seed/fflogo/200/200", rating: 4, status: 'online', description: "Roupas com design inovador e tecidos tecnológicos.", likes: 8900, followers: 15600, productCount: 250 },
  { id: 3, name: "TechGadgets BR", nicheSlug: "eletronicos", logoUrl: "https://picsum.photos/seed/tglogo/200/200", rating: 5, status: 'offline', description: "Os gadgets mais desejados do momento, direto para você.", likes: 22300, followers: 45800, productCount: 120 },
  { id: 4, name: "Aroma & Cia", nicheSlug: "perfumes", logoUrl: "https://picsum.photos/seed/aclogo/200/200", rating: 4, status: 'online', description: "Importadora das melhores e mais exclusivas fragrâncias.", likes: 5400, followers: 9800, productCount: 300 },
  { id: 7, name: "Glow & Co.", nicheSlug: "beleza", logoUrl: "https://picsum.photos/seed/glowlogo/200/200", rating: 5, status: 'online', description: "Soluções de beleza com fórmulas inovadoras e futuristas.", likes: 9800, followers: 21500, productCount: 150 },
  { id: 8, name: "Chrono Wearables", nicheSlug: "acessorios", logoUrl: "https://picsum.photos/seed/chronologo/200/200", rating: 3, status: 'offline', description: "Acessórios inteligentes que unem estilo e tecnologia.", likes: 6200, followers: 11000, productCount: 45 },
  { id: 12, name: "Kickz Society", nicheSlug: "calcados", logoUrl: "https://picsum.photos/seed/kickzlogo/200/200", rating: 5, status: 'online', description: "Os lançamentos mais exclusivos de calçados.", likes: 14000, followers: 25000, productCount: 120 },
  { id: 13, name: "Time Keepers", nicheSlug: "relogios", logoUrl: "https://picsum.photos/seed/timelogo/200/200", rating: 5, status: 'online', description: "Relógios de luxo e colecionáveis.", likes: 18000, followers: 35000, productCount: 80 },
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
  { id: 24, supplierId: 2, name: 'Blazer de Linho Tech', category: 'Esporte Fino', price: 899.90, imageUrl: 'https://picsum.photos/seed/blazer/400/300', imageHint: 'linen blazer', isPromo: false, rating: 5 },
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
          title: "Módulo 1: Aulas Essenciais",
          lessons: [
            { title: "Como falar do jeito certo e atingir o público correto", duration: "10:45", videoUrl: "" },
            { title: "Gatilhos Mentais", duration: "14:20", videoUrl: "" },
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
          title: "Módulo 1: Aula Essencial",
          lessons: [
            { title: "Como subir campanhas que realmente convertem", duration: "18:30", videoUrl: "" },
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
          title: "Módulo 1: Aula Essencial",
          lessons: [
            { title: "Como decidir as cores e logos da sua marca", duration: "15:10", videoUrl: "" },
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
            title: "Módulo 1: Aula Essencial",
            lessons: [
                { title: "Como estruturar o perfil do jeito certo", duration: "16:45", videoUrl: "" },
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
            title: "Módulo 1: Aula Essencial",
            lessons: [
                { title: "Usando IA para fazer os melhores criativos possíveis", duration: "20:00", videoUrl: "" },
            ]
        }
      ]
    }
];

export const showcaseSlides = [
    {
      src: 'https://i.imgur.com/3wN61si.png',
      alt: 'Marketplace Black Shoppe',
      title: 'MARKETPLACE BLACK SHOPPE',
      description: 'O maior ecossistema de atacado e varejo do Brasil. Tenha acesso às promoções dos maiores centros comerciais na palma da sua mão.',
      textPosition: 'left' as const,
    },
    {
      src: 'https://i.imgur.com/PG0WjOy.png',
      alt: 'Novo Pod e Fone',
      title: 'NOVO POD + FONE',
      description: 'Um sucesso de vendas com preço de revenda altamente lucrativo. Aproveite esta onda na BLACK SHOPPE!',
      textPosition: 'right' as const,
    },
    {
      src: 'https://i.imgur.com/QRNCXNb.jpeg',
      alt: 'Conjunto Crochê Old Money',
      title: 'CONJUNTO CROCHÊ OLD MONEY',
      description: 'Traga a tendência de moda que virou febre para sua loja e surpreenda seus clientes.',
      textPosition: 'center' as const,
    },
    {
      src: 'https://i.imgur.com/jhF05sw.png', // Placeholder para o vídeo
      alt: 'Relógios de Luxo',
      title: 'RELÓGIOS DE LUXO IMPORTADOS',
      description: 'Peças exclusivas com valores incríveis chegaram neste update. Confira a área de relógios!',
      textPosition: 'left' as const,
    },
    {
      src: 'https://i.imgur.com/AvWFt4J.png',
      alt: 'Tênis BMW + Puma',
      title: 'NOVO TÊNIS BMW + PUMA',
      description: 'Parcerias de tempo limitado chegaram no Update 2.0. Explore agora os fornecedores de calçados.',
      textPosition: 'right' as const,
    },
    {
      src: 'https://i.imgur.com/132EXBQ.jpeg',
      alt: 'Promoção Camisas de Time Tailandesas',
      title: 'MEGA PROMO: CAMISAS TAILANDESAS',
      description: 'Qualidade máxima a R$35 no atacado. Revenda por mais de R$100 e domine a concorrência.',
      textPosition: 'center' as const,
    },
    {
      src: 'https://i.imgur.com/OmOnohs.jpeg',
      alt: 'Promoção Perfumes Miniatura',
      title: 'PROMO: PERFUMES MINIATURA',
      description: 'Originais das marcas mais famosas por apenas R$13 no atacado. Sucesso garantido na Black Shoppe!',
      textPosition: 'left' as const,
    },
  ];
  
// Removido para limpeza, já que os tipos de chat foram movidos para chat-data.ts
// export type { User, Message };

    