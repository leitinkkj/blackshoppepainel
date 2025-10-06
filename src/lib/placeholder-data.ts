
import placeholderImages from '@/app/lib/placeholder-images.json';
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
  id: number | string;
  supplierId: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  isPromo: boolean;
  rating: number;
  redirectUrl?: string;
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
    { name: "Street Wear", slug: "street-wear", iconName: 'Shirt', description: "O estilo urbano que domina as ruas.", isHot: true, imageUrl: placeholderImages.community.hot_new_1 },
    { name: "Perfumes", slug: "perfumes", iconName: 'SprayCan', description: "Fragrâncias que marcam momentos.", imageUrl: placeholderImages.community.hot_new_2 },
    { name: "Pods e Vapes", slug: "pods-cigarros-eletronicos", iconName: 'Wind', description: "A maior variedade de pods e vapes do mercado.", imageUrl: "https://i.imgur.com/qQ7jKyA.png", isHot: true },
    { name: "Acessórios", slug: "acessorios", iconName: 'Watch', description: "Complete seu estilo com acessórios únicos.", imageUrl: "https://i.imgur.com/coOsyuI.png" },
    { name: "Moda", slug: "moda", iconName: 'Shirt', description: "As últimas tendências do mundo fashion.", isHot: true },
    { name: "Beleza", slug: "beleza", iconName: 'Gem', description: "Cosméticos e produtos para realçar sua beleza." },
    { name: "Eletrônicos", slug: "eletronicos", iconName: 'Laptop', description: "Tecnologia de ponta para o seu dia a dia.", imageUrl: placeholderImages.backgrounds.ofertaEspecial, isPromo: true },
    { name: "Calçados", slug: "calcados", iconName: 'Footprints', description: "Os melhores calçados para todos os estilos e ocasiões.", imageUrl: "https://i.imgur.com/xSbJSx8.png" },
    { name: "Relógios", slug: "relogios", iconName: 'Watch', description: "Precisão e estilo no seu pulso.", imageUrl: placeholderImages.courses.vip_3 },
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
  { id: 5, name: "SSCONFECÇÔES", nicheSlug: "street-wear", logoUrl: "https://picsum.photos/seed/ssconf/200/200", rating: 5, status: 'online', description: "Moda street wear de alta qualidade no atacado.", likes: 15000, followers: 40000, productCount: 200 },
  { id: 7, name: "Glow & Co.", nicheSlug: "beleza", logoUrl: "https://picsum.photos/seed/glowlogo/200/200", rating: 5, status: 'online', description: "Soluções de beleza com fórmulas inovadoras e futuristas.", likes: 9800, followers: 21500, productCount: 150 },
  { id: 8, name: "Chrono Wearables", nicheSlug: "acessorios", logoUrl: "https://picsum.photos/seed/chronologo/200/200", rating: 3, status: 'offline', description: "Acessórios inteligentes que unem estilo e tecnologia.", likes: 6200, followers: 11000, productCount: 45 },
  { id: 12, name: "Kickz Society", nicheSlug: "calcados", logoUrl: "https://picsum.photos/seed/kickzlogo/200/200", rating: 5, status: 'online', description: "Os lançamentos mais exclusivos de calçados.", likes: 14000, followers: 25000, productCount: 120 },
  { id: 13, name: "Time Keepers", nicheSlug: "relogios", logoUrl: "https://picsum.photos/seed/timelogo/200/200", rating: 5, status: 'online', description: "Relógios de luxo e colecionáveis.", likes: 18000, followers: 35000, productCount: 80 },
];

const ssRedirectUrl = "https://instabio.cc/Grupossconfeccoes";

export const products: Product[] = [
  // Eletronicos
  { id: "redmi-a5-64", supplierId: 3, name: 'Redmi A5 64/3', category: 'Celulares Xiaomi', price: 471.65, imageUrl: placeholderImages.products.redmi_a5, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-a5-128", supplierId: 3, name: 'Redmi A5 128/4', category: 'Celulares Xiaomi', price: 520.35, imageUrl: placeholderImages.products.redmi_a5, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-14c-128", supplierId: 3, name: 'Redmi 14C 128/4', category: 'Celulares Xiaomi', price: 612.31, imageUrl: placeholderImages.products.redmi_14c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-14c-128-6", supplierId: 3, name: 'Redmi 14C 128/6', category: 'Celulares Xiaomi', price: 623.13, imageUrl: placeholderImages.products.redmi_14c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-13x-256", supplierId: 3, name: 'Redmi 13x 256/8', category: 'Celulares Xiaomi', price: 707.28, imageUrl: placeholderImages.products.redmi_13x, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-15c-128", supplierId: 3, name: 'Redmi 15C 128/4', category: 'Celulares Xiaomi', price: 731.33, imageUrl: placeholderImages.products.redmi_15c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-15c-256-4", supplierId: 3, name: 'Redmi 15C 256/4', category: 'Celulares Xiaomi', price: 754.97, imageUrl: placeholderImages.products.redmi_15c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-15c-256-8", supplierId: 3, name: 'Redmi 15C 256/8', category: 'Celulares Xiaomi', price: 812.48, imageUrl: placeholderImages.products.redmi_15c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-15-128", supplierId: 3, name: 'Redmi 15 128/6', category: 'Celulares Xiaomi', price: 812.48, imageUrl: placeholderImages.products.redmi_15c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "redmi-15-256", supplierId: 3, name: 'Redmi 15 256/8', category: 'Celulares Xiaomi', price: 885.22, imageUrl: placeholderImages.products.redmi_15c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-13-pro-256", supplierId: 3, name: 'Note 13 Pro 256/8 5G', category: 'Celulares Xiaomi', price: 1177.36, imageUrl: placeholderImages.products.note_13_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-128", supplierId: 3, name: 'Note 14 128/6', category: 'Celulares Xiaomi', price: 812.48, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-256", supplierId: 3, name: 'Note 14 256/8', category: 'Celulares Xiaomi', price: 920.68, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14s-256", supplierId: 3, name: 'Note 14S 256/8', category: 'Celulares Xiaomi', price: 1071.16, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14s-512", supplierId: 3, name: 'Note 14S 512/12', category: 'Celulares Xiaomi', price: 1288.56, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-256-5g", supplierId: 3, name: 'Note 14 256/8 5G', category: 'Celulares Xiaomi', price: 1171.74, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-256-4g", supplierId: 3, name: 'Note 14 Pro 256/8 4G', category: 'Celulares Xiaomi', price: 1166.12, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-512-4g", supplierId: 3, name: 'Note 14 Pro 512/12 4G', category: 'Celulares Xiaomi', price: 1431.42, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-256-5g", supplierId: 3, name: 'Note 14 Pro 256/8 5G', category: 'Celulares Xiaomi', price: 1421.18, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-512-5g", supplierId: 3, name: 'Note 14 Pro 512/12 5G', category: 'Celulares Xiaomi', price: 1670.07, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-plus-roxo", supplierId: 3, name: 'Note 14 Pro+ 512/12 5G Roxo', category: 'Celulares Xiaomi', price: 1942.17, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "note-14-pro-plus-preto", supplierId: 3, name: 'Note 14 Pro+ 512/12 5G Preto', category: 'Celulares Xiaomi', price: 1969.22, imageUrl: placeholderImages.products.note_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "xiaomi-14t-512", supplierId: 3, name: 'Xiaomi 14T 512/12', category: 'Celulares Xiaomi', price: 2396.2, imageUrl: placeholderImages.products.xiaomi_14t, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-c61-128", supplierId: 3, name: 'Poco C61 128/4', category: 'Celulares Xiaomi', price: 450, imageUrl: placeholderImages.products.poco_c61, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-c71-128", supplierId: 3, name: 'Poco C71 128/4', category: 'Celulares Xiaomi', price: 520.35, imageUrl: placeholderImages.products.poco_c71, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-c75-256", supplierId: 3, name: 'Poco C75 8/256', category: 'Celulares Xiaomi', price: 709.28, imageUrl: placeholderImages.products.poco_c75, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-c85-128", supplierId: 3, name: 'Poco C85 128/6', category: 'Celulares Xiaomi', price: 715.51, imageUrl: placeholderImages.products.poco_c85, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-c85-256", supplierId: 3, name: 'Poco C85 256/8', category: 'Celulares Xiaomi', price: 844.94, imageUrl: placeholderImages.products.poco_c85, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-512-verde", supplierId: 3, name: 'Poco X7 512/12 Verde', category: 'Celulares Xiaomi', price: 1460.68, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-512-silver", supplierId: 3, name: 'Poco X7 512/12 Silver/Preto', category: 'Celulares Xiaomi', price: 1471.5, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-256", supplierId: 3, name: 'Poco X7 256/8', category: 'Celulares Xiaomi', price: 1271.92, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-pro-256", supplierId: 3, name: 'Poco X7 Pro 256/8', category: 'Celulares Xiaomi', price: 1533.01, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-pro-512-yellow", supplierId: 3, name: 'Poco X7 Pro 512/12 Yellow', category: 'Celulares Xiaomi', price: 1816.74, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-pro-512-verde", supplierId: 3, name: 'Poco X7 Pro 512/12 Verde', category: 'Celulares Xiaomi', price: 1794.1, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-pro-512-preto", supplierId: 3, name: 'Poco X7 Pro 512/12 Preto', category: 'Celulares Xiaomi', price: 1794.1, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-x7-pro-512-nocarrier", supplierId: 3, name: 'Poco X7 Pro 512/12 sem carregador', category: 'Celulares Xiaomi', price: 1772.46, imageUrl: placeholderImages.products.poco_x7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-m6-128", supplierId: 3, name: 'Poco M6 128/4', category: 'Celulares Xiaomi', price: 616.21, imageUrl: placeholderImages.products.poco_m6, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-m6-256", supplierId: 3, name: 'Poco M6 256/8', category: 'Celulares Xiaomi', price: 721.51, imageUrl: placeholderImages.products.poco_m6, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-m7-pro-256-5g", supplierId: 3, name: 'Poco M7 Pro 256/8 5G', category: 'Celulares Xiaomi', price: 1031.88, imageUrl: placeholderImages.products.poco_m7_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-m7-pro-256-12-5g", supplierId: 3, name: 'Poco M7 Pro 256/12 5G', category: 'Celulares Xiaomi', price: 1119.85, imageUrl: placeholderImages.products.poco_m7_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-m7-pro-512", supplierId: 3, name: 'Poco M7 Pro 512/12', category: 'Celulares Xiaomi', price: 1223.43, imageUrl: placeholderImages.products.poco_m7_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-f7-256", supplierId: 3, name: 'Poco F7 256/12', category: 'Celulares Xiaomi', price: 1993.46, imageUrl: placeholderImages.products.poco_f7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-f7-512", supplierId: 3, name: 'Poco F7 512/12', category: 'Celulares Xiaomi', price: 2169.98, imageUrl: placeholderImages.products.poco_f7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-f7-pro-512", supplierId: 3, name: 'Poco F7 Pro 512/12', category: 'Celulares Xiaomi', price: 2633.84, imageUrl: placeholderImages.products.poco_f7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "poco-f7-ultra-512", supplierId: 3, name: 'Poco F7 Ultra 512/16', category: 'Celulares Xiaomi', price: 3443.15, imageUrl: placeholderImages.products.poco_f7, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "honor-5xb-plus-256", supplierId: 3, name: 'Honor 5XB Plus 256/4', category: 'Celulares Honor', price: 606.00, imageUrl: placeholderImages.products.honor_5xb_plus, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "honor-x7c-256", supplierId: 3, name: 'Honor X7C 256', category: 'Celulares Honor', price: 930.00, imageUrl: placeholderImages.products.honor_x7c, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "honor-magic-7-lite", supplierId: 3, name: 'Honor Magic 7 Lite 512/12', category: 'Celulares Honor', price: 1889.00, imageUrl: placeholderImages.products.honor_magic_7_lite, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "moto-e15-64", supplierId: 3, name: 'Moto E15 64', category: 'Celulares Motorola', price: 498.00, imageUrl: placeholderImages.products.moto_e15, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "moto-g15-power", supplierId: 3, name: 'Moto G15 Power 256/8', category: 'Celulares Motorola', price: 849.00, imageUrl: placeholderImages.products.moto_g15_power, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "robo-s20-plus", supplierId: 3, name: 'Robo S20+', category: 'Robôs Aspiradores', price: 1875.00, imageUrl: placeholderImages.products.robo_s20_plus, imageHint: 'robot vacuum', isPromo: false, rating: 4.5 },
  { id: "robo-x20-pro", supplierId: 3, name: 'Robo X20 Pro', category: 'Robôs Aspiradores', price: 2361.00, imageUrl: placeholderImages.products.robo_x20_pro, imageHint: 'robot vacuum', isPromo: false, rating: 4.5 },
  { id: "xiaomi-3-lite", supplierId: 3, name: 'Xiaomi 3 Lite', category: 'Robôs Aspiradores', price: 1848.00, imageUrl: placeholderImages.products.xiaomi_3_lite, imageHint: 'robot vacuum', isPromo: false, rating: 4.5 },
  { id: "xiaomi-4-lite", supplierId: 3, name: 'Xiaomi 4 Lite', category: 'Robôs Aspiradores', price: 1551.00, imageUrl: placeholderImages.products.xiaomi_4_lite, imageHint: 'robot vacuum', isPromo: false, rating: 4.5 },
  { id: "xiaomi-4", supplierId: 3, name: 'Xiaomi 4', category: 'Robôs Aspiradores', price: 1848.00, imageUrl: placeholderImages.products.xiaomi_4_lite, imageHint: 'robot vacuum', isPromo: false, rating: 4.5 },
  { id: "oppo-a40", supplierId: 3, name: 'OPPO A40 256/4', category: 'Celulares OPPO', price: 736.00, imageUrl: placeholderImages.products.oppo_a40, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "oppo-a60", supplierId: 3, name: 'OPPO A60 256', category: 'Celulares OPPO', price: 975.00, imageUrl: placeholderImages.products.oppo_a60, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "oppo-reno-13", supplierId: 3, name: 'OPPO Reno 13 512/12 5G', category: 'Celulares OPPO', price: 2604.00, imageUrl: placeholderImages.products.oppo_reno_13, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "boombox-3", supplierId: 3, name: 'Boombox 3', category: 'Caixas de Som', price: 1713.00, imageUrl: placeholderImages.products.boombox_3, imageHint: 'bluetooth speaker', isPromo: false, rating: 4.5 },
  { id: "party-box-120", supplierId: 3, name: 'Party Box 120', category: 'Caixas de Som', price: 1470.00, imageUrl: placeholderImages.products.party_box_120, imageHint: 'party speaker', isPromo: false, rating: 4.5 },
  { id: "party-box-encore", supplierId: 3, name: 'Party Box Encore', category: 'Caixas de Som', price: 1551.00, imageUrl: placeholderImages.products.party_box_encore, imageHint: 'party speaker', isPromo: false, rating: 4.5 },
  { id: "nintendo-switch-2", supplierId: 3, name: 'Nintendo Switch 2', category: 'Video Games', price: 3043.00, imageUrl: placeholderImages.products.nintendo_switch_2, imageHint: 'gaming console', isPromo: false, rating: 4.5 },
  { id: "ps5-fisico", supplierId: 3, name: 'PS5 Físico 1TB', category: 'Video Games', price: 2901.00, imageUrl: placeholderImages.products.ps5, imageHint: 'gaming console', isPromo: false, rating: 4.5 },
  { id: "apple-watch-se-40-silver", supplierId: 3, name: 'SE 40mm Silver/Blue', category: 'Apple Watches', price: 1173.00, imageUrl: placeholderImages.products.apple_watch_se_40, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-se-40-preto", supplierId: 3, name: 'SE 40mm Preto', category: 'Apple Watches', price: 1173.00, imageUrl: placeholderImages.products.apple_watch_se_40, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-se-40-starlight", supplierId: 3, name: 'SE 40mm Starlight', category: 'Apple Watches', price: 1200.00, imageUrl: placeholderImages.products.apple_watch_se_40, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-44-starlight", supplierId: 3, name: '44mm Starlight', category: 'Apple Watches', price: 1335.00, imageUrl: placeholderImages.products.apple_watch_44, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-44", supplierId: 3, name: '44mm', category: 'Apple Watches', price: 1335.00, imageUrl: placeholderImages.products.apple_watch_44, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-s10-42", supplierId: 3, name: 'Série 10 42mm Preto', category: 'Apple Watches', price: 1878.00, imageUrl: placeholderImages.products.apple_watch_s10, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-s10-46-rose", supplierId: 3, name: 'Série 10 46mm Rose Gold', category: 'Apple Watches', price: 2037.00, imageUrl: placeholderImages.products.apple_watch_s10, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-s10-46-preto", supplierId: 3, name: 'Série 10 46mm Preto', category: 'Apple Watches', price: 2064.00, imageUrl: placeholderImages.products.apple_watch_s10, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-s9-41-red", supplierId: 3, name: 'Série 9 41mm Red', category: 'Apple Watches', price: 1686.00, imageUrl: placeholderImages.products.apple_watch_s9, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-ultra-black-blue", supplierId: 3, name: 'Ultra Black Blue', category: 'Apple Watches', price: 3927.00, imageUrl: placeholderImages.products.apple_watch_ultra_black_blue, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "apple-watch-ultra-white", supplierId: 3, name: 'Ultra White', category: 'Apple Watches', price: 3975.00, imageUrl: placeholderImages.products.apple_watch_ultra_white, imageHint: 'smartwatch', isPromo: false, rating: 4.5 },
  { id: "galaxy-tab-a9", supplierId: 3, name: 'Galaxy Tab A9 128/8', category: 'Tablets Samsung', price: 822.00, imageUrl: placeholderImages.products.galaxy_tab_a9, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "poco-pad-256", supplierId: 3, name: 'Poco Pad 256', category: 'Tablets Xiaomi', price: 1470.00, imageUrl: placeholderImages.products.poco_pad, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "redmi-pad-7-256", supplierId: 3, name: 'Redmi Pad 7 256/8', category: 'Tablets Xiaomi', price: 1821.00, imageUrl: placeholderImages.products.redmi_pad_7, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "redmi-pad-7-256-12", supplierId: 3, name: 'Redmi Pad 7 256/12', category: 'Tablets Xiaomi', price: 2064.00, imageUrl: placeholderImages.products.redmi_pad_7, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "redmi-pad-2-128", supplierId: 3, name: 'Redmi Pad 2 128/4', category: 'Tablets Xiaomi', price: 852.00, imageUrl: placeholderImages.products.redmi_pad_2, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "redmi-pad-se-128", supplierId: 3, name: 'Redmi Pad SE 128/4', category: 'Tablets Xiaomi', price: 822.00, imageUrl: placeholderImages.products.redmi_pad_se, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "redmi-pad-se-256", supplierId: 3, name: 'Redmi Pad SE 256/8', category: 'Tablets Xiaomi', price: 930.00, imageUrl: placeholderImages.products.redmi_pad_se, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-11-128-rosa", supplierId: 3, name: 'iPad 11 128GB Rosa', category: 'iPads', price: 1956.00, imageUrl: placeholderImages.products.ipad_11, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-11-128-azul", supplierId: 3, name: 'iPad 11 128GB Azul', category: 'iPads', price: 1989.00, imageUrl: placeholderImages.products.ipad_11, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-11-128-silver", supplierId: 3, name: 'iPad 11 128GB Silver', category: 'iPads', price: 2054.00, imageUrl: placeholderImages.products.ipad_11, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-11-256-azul", supplierId: 3, name: 'iPad 11 256GB Azul', category: 'iPads', price: 2415.00, imageUrl: placeholderImages.products.ipad_11, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-mini-6-64", supplierId: 3, name: 'iPad Mini 6th Gen 64GB', category: 'iPads', price: 2118.00, imageUrl: placeholderImages.products.ipad_mini_6, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "ipad-pro-m4-256", supplierId: 3, name: 'iPad Pro M4 256GB Prata/Preto', category: 'iPads', price: 5034.00, imageUrl: placeholderImages.products.ipad_pro_m4, imageHint: 'tablet', isPromo: false, rating: 4.5 },
  { id: "iphone-13-128-preto", supplierId: 3, name: 'iPhone 13 128GB Preto', category: 'iPhones', price: 2604.00, imageUrl: placeholderImages.products.iphone_13, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-13-128-branco", supplierId: 3, name: 'iPhone 13 128GB Branco', category: 'iPhones', price: 2604.00, imageUrl: placeholderImages.products.iphone_13, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-14-128-preto-anatel", supplierId: 3, name: 'iPhone 14 128GB Preto Anatel', category: 'iPhones', price: 3063.00, imageUrl: placeholderImages.products.iphone_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-14-128-azul", supplierId: 3, name: 'iPhone 14 128GB Azul', category: 'iPhones', price: 3063.00, imageUrl: placeholderImages.products.iphone_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-14-128-ch-branco", supplierId: 3, name: 'iPhone 14 128GB CH Branco', category: 'iPhones', price: 3036.00, imageUrl: placeholderImages.products.iphone_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-14-pro-max-128", supplierId: 3, name: 'iPhone 14 Pro Max 128GB', category: 'iPhones', price: 4089.00, imageUrl: placeholderImages.products.iphone_14, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-15-128-verde", supplierId: 3, name: 'iPhone 15 128GB Verde', category: 'iPhones', price: 3373.00, imageUrl: placeholderImages.products.iphone_15, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-15-128-rosa", supplierId: 3, name: 'iPhone 15 128GB Rosa', category: 'iPhones', price: 3429.00, imageUrl: placeholderImages.products.iphone_15, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-15-128-preto", supplierId: 3, name: 'iPhone 15 128GB Preto', category: 'iPhones', price: 3414.00, imageUrl: placeholderImages.products.iphone_15, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-15-128-azul", supplierId: 3, name: 'iPhone 15 128GB Azul', category: 'iPhones', price: 3373.00, imageUrl: placeholderImages.products.iphone_15, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16e-256", supplierId: 3, name: 'iPhone 16E 256GB', category: 'iPhones', price: 3495.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-128-preto", supplierId: 3, name: 'iPhone 16 128GB Preto', category: 'iPhones', price: 3927.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-128-azul", supplierId: 3, name: 'iPhone 16 128GB Azul', category: 'iPhones', price: 3927.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-128-verde", supplierId: 3, name: 'iPhone 16 128GB Verde', category: 'iPhones', price: 3927.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-plus-128-preto", supplierId: 3, name: 'iPhone 16 Plus 128GB Preto', category: 'iPhones', price: 4818.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-plus-128-azul", supplierId: 3, name: 'iPhone 16 Plus 128GB Azul', category: 'iPhones', price: 4818.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-128-preto", supplierId: 3, name: 'iPhone 16 Pro 128GB Preto', category: 'iPhones', price: 5331.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-128-branco", supplierId: 3, name: 'iPhone 16 Pro 128GB Branco', category: 'iPhones', price: 5331.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-128-natural", supplierId: 3, name: 'iPhone 16 Pro 128GB Natural', category: 'iPhones', price: 5331.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-128-desert", supplierId: 3, name: 'iPhone 16 Pro 128GB Desert', category: 'iPhones', price: 3711.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-256-preto", supplierId: 3, name: 'iPhone 16 Pro 256GB Preto', category: 'iPhones', price: 6067.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-256-desert", supplierId: 3, name: 'iPhone 16 Pro 256GB Desert', category: 'iPhones', price: 6067.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-256-preto", supplierId: 3, name: 'iPhone 16 Pro Max 256GB Preto', category: 'iPhones', price: 6384.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-256-branco", supplierId: 3, name: 'iPhone 16 Pro Max 256GB Branco', category: 'iPhones', price: 6384.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-256-natural", supplierId: 3, name: 'iPhone 16 Pro Max 256GB Natural', category: 'iPhones', price: 6384.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-256-desert", supplierId: 3, name: 'iPhone 16 Pro Max 256GB Desert', category: 'iPhones', price: 6796.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-512-desert", supplierId: 3, name: 'iPhone 16 Pro Max 512GB Desert', category: 'iPhones', price: 7599.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-16-pro-max-1tb", supplierId: 3, name: 'iPhone 16 Pro Max 1TB', category: 'iPhones', price: 8092.00, imageUrl: placeholderImages.products.iphone_16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-17-air-256", supplierId: 3, name: 'iPhone 17 Air 256GB (Preto/Gold/ Azul)', category: 'iPhones', price: 7590.00, imageUrl: placeholderImages.products.iphone_17, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "iphone-17-pro-256-azul", supplierId: 3, name: 'iPhone 17 Pro 256GB Azul', category: 'iPhones', price: 8319.00, imageUrl: placeholderImages.products.iphone_17, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "samsung-a16-128", supplierId: 3, name: 'A16 128/6 5G', category: 'Celulares Samsung', price: 918.00, imageUrl: placeholderImages.products.samsung_a16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "samsung-a16-256", supplierId: 3, name: 'A16 256 5G', category: 'Celulares Samsung', price: 1079.00, imageUrl: placeholderImages.products.samsung_a16, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "samsung-a26-256", supplierId: 3, name: 'A26 256 5G', category: 'Celulares Samsung', price: 1273.00, imageUrl: placeholderImages.products.samsung_a26, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "samsung-a36-256", supplierId: 3, name: 'A36 256 5G', category: 'Celulares Samsung', price: 1426.00, imageUrl: placeholderImages.products.samsung_a36, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c63-128", supplierId: 3, name: 'Realme C63 128/6', category: 'Celulares Realme', price: 727.04, imageUrl: placeholderImages.products.realme_c63, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c63-256", supplierId: 3, name: 'Realme C63 256/8', category: 'Celulares Realme', price: 781.24, imageUrl: placeholderImages.products.realme_c63, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-note-60x-128", supplierId: 3, name: 'Realme Note 60x 128/4', category: 'Celulares Realme', price: 521.08, imageUrl: placeholderImages.products.realme_note_60, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-note-60-128", supplierId: 3, name: 'Realme Note 60 128/4', category: 'Celulares Realme', price: 553.60, imageUrl: placeholderImages.products.realme_note_60, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-note-60-256", supplierId: 3, name: 'Realme Note 60 256/4', category: 'Celulares Realme', price: 645.74, imageUrl: placeholderImages.products.realme_note_60, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c63-128-b", supplierId: 3, name: 'Realme C63 128/6', category: 'Celulares Realme', price: 727.04, imageUrl: placeholderImages.products.realme_c63_b, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c63-256-b", supplierId: 3, name: 'Realme C63 256/8', category: 'Celulares Realme', price: 781.24, imageUrl: placeholderImages.products.realme_c63_b, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-note-70-256", supplierId: 3, name: 'Realme Note 70 256/8', category: 'Celulares Realme', price: 792.08, imageUrl: placeholderImages.products.realme_note_70, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c75-128", supplierId: 3, name: 'Realme C75 128/8', category: 'Celulares Realme', price: 0, imageUrl: placeholderImages.products.realme_c75, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c75-256", supplierId: 3, name: 'Realme C75 256/8', category: 'Celulares Realme', price: 943.84, imageUrl: placeholderImages.products.realme_c75, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-14-256-ff", supplierId: 3, name: 'Realme 14 256/8 Free Fire', category: 'Celulares Realme', price: 1393.70, imageUrl: placeholderImages.products.realme_14_ff, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-14-256-12-ff", supplierId: 3, name: 'Realme 14 256/12 Free Fire', category: 'Celulares Realme', price: 1518.36, imageUrl: placeholderImages.products.realme_14_ff, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-note-14-pro-256", supplierId: 3, name: 'Realme Note 14 Pro 256/12', category: 'Celulares Realme', price: 1729.74, imageUrl: placeholderImages.products.realme_14_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-14-pro-plus-512", supplierId: 3, name: 'Realme 14 Pro+ 512/12', category: 'Celulares Realme', price: 2233.80, imageUrl: placeholderImages.products.realme_14_pro, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-p3-256", supplierId: 3, name: 'Realme P3 256/8 5G', category: 'Celulares Realme', price: 1323.24, imageUrl: placeholderImages.products.realme_p3, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-p3-256-12", supplierId: 3, name: 'Realme P3 256/12 5G', category: 'Celulares Realme', price: 1415.38, imageUrl: placeholderImages.products.realme_p3, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-p3-512", supplierId: 3, name: 'Realme P3 512/12 5G', category: 'Celulares Realme', price: 1540.04, imageUrl: placeholderImages.products.realme_p3, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-60x-64", supplierId: 3, name: 'Realme 60X 64/3', category: 'Celulares Realme', price: 466.88, imageUrl: placeholderImages.products.realme_60x, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c61-256", supplierId: 3, name: 'Realme C61 256/8', category: 'Celulares Realme', price: 737.88, imageUrl: placeholderImages.products.realme_c61, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c71-256", supplierId: 3, name: 'Realme C71 256/8', category: 'Celulares Realme', price: 830.02, imageUrl: placeholderImages.products.realme_c71, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c75x-128", supplierId: 3, name: 'Realme C75x 128/6', category: 'Celulares Realme', price: 754.14, imageUrl: placeholderImages.products.realme_c75x, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "realme-c75x-256", supplierId: 3, name: 'Realme C75x 256/8', category: 'Celulares Realme', price: 862.54, imageUrl: placeholderImages.products.realme_c75x, imageHint: 'smartphone', isPromo: false, rating: 4.5 },
  { id: "macbook-air-m2-256", supplierId: 3, name: 'MacBook Air M2 256GB', category: 'MacBooks', price: 6500.00, imageUrl: placeholderImages.products.macbook_air_m2, imageHint: 'laptop', isPromo: false, rating: 4.9 },
  { id: "macbook-pro-m3-512", supplierId: 3, name: 'MacBook Pro M3 512GB', category: 'MacBooks', price: 9800.00, imageUrl: placeholderImages.products.macbook_pro_m3, imageHint: 'laptop', isPromo: true, rating: 5.0 },
  { id: "electric-scooter-x1", supplierId: 3, name: 'Patinete Elétrico X1', category: 'Patinetes Elétricos', price: 1500.00, imageUrl: placeholderImages.products.scooter_x1, imageHint: 'electric scooter', isPromo: false, rating: 4.6 },
  { id: "electric-scooter-pro", supplierId: 3, name: 'Patinete Elétrico Pro', category: 'Patinetes Elétricos', price: 2800.00, imageUrl: placeholderImages.products.scooter_pro, imageHint: 'electric scooter', isPromo: true, rating: 4.8 },

  // Street Wear
  ...[
    { name: "BERMUDA CARGO 6 BOLSOS", price: 51.00, images: ["https://i.imgur.com/1H65sEb.jpeg", "https://i.imgur.com/ZWLEWnj.jpeg", "https://i.imgur.com/1onENMz.jpeg", "https://i.imgur.com/TyViTFb.jpeg", "https://i.imgur.com/fh9CGit.jpeg", "https://i.imgur.com/P04DViN.jpeg", "https://i.imgur.com/tm4LXfJ.jpeg", "https://i.imgur.com/DmmOCUL.jpeg", "https://i.imgur.com/mGkFJca.jpeg", "https://i.imgur.com/eVpyxIS.jpeg"] },
    { name: "CALÇA PREMIUM", price: 55.00, images: ["https://i.imgur.com/yFIC4YH.jpeg", "https://i.imgur.com/0VJICTj.jpeg", "https://i.imgur.com/oeZyrMj.jpeg", "https://i.imgur.com/VuFpwK0.jpeg", "https://i.imgur.com/vDiqrmX.jpeg", "https://i.imgur.com/eSEJsl5.jpeg", "https://i.imgur.com/R4JCqy9.jpeg", "https://i.imgur.com/YO6DLgX.jpeg", "https://i.imgur.com/zkhw2w7.jpeg"] },
    { name: "SHORT BRIM SARJA", price: 38.00, images: ["https://i.imgur.com/shMV71m.jpeg", "https://i.imgur.com/PXJq88v.jpeg", "https://i.imgur.com/JJCuHdH.jpeg", "https://i.imgur.com/iv8EjDj.jpeg", "https://i.imgur.com/WtFptt8.jpeg", "https://i.imgur.com/lqP15II.jpeg", "https://i.imgur.com/2wUVVCC.jpeg", "https://i.imgur.com/kqK4nE5.jpeg", "https://i.imgur.com/w4STeHk.jpeg", "https://i.imgur.com/xXd6u73.jpeg", "https://i.imgur.com/4DITjbE.jpeg", "https://i.imgur.com/tSpW8k2.jpeg", "https://i.imgur.com/AydO4p9.jpeg", "https://i.imgur.com/ISTsxxH.jpeg"] },
    { name: "SHORT DRY FIT", price: 17.00, images: ["https://i.imgur.com/LGd5dyy.jpeg", "https://i.imgur.com/3WSd1dT.jpeg", "https://i.imgur.com/NhhQ6Hh.jpeg", "https://i.imgur.com/KpXQnFp.jpeg", "https://i.imgur.com/Yzw2xFt.jpeg", "https://i.imgur.com/8SQKceJ.jpeg"] },
    { name: "BERMUDA JEANS", price: 38.00, images: ["https://i.imgur.com/BaaJpTd.jpeg", "https://i.imgur.com/elh18KE.jpeg", "https://i.imgur.com/KC7xgww.jpeg", "https://i.imgur.com/NevbHbe.jpeg", "https://i.imgur.com/1DY5T2O.jpeg", "https://i.imgur.com/ytT8ssm.jpeg", "https://i.imgur.com/KEd5wb2.jpeg", "https://i.imgur.com/vbu4SRJ.jpeg", "https://i.imgur.com/72fK7FV.jpeg", "https://i.imgur.com/oVWGjxd.jpeg", "https://i.imgur.com/GWR235t.jpeg", "https://i.imgur.com/0mBE9eW.jpeg", "https://i.imgur.com/1bBTfTM.jpeg", "https://i.imgur.com/nfOKeSy.jpeg", "https://i.imgur.com/qwRA7re.jpeg"] },
    { name: "CUECA ALGODÃO", price: 8.00, images: ["https://i.imgur.com/Syysk5x.jpeg", "https://i.imgur.com/LiN1753.jpeg", "https://i.imgur.com/Rw9DVSw.jpeg", "https://i.imgur.com/plz7jF5.jpeg", "https://i.imgur.com/rzFEYde.jpeg", "https://i.imgur.com/3qhKdPE.jpeg"] },
    { name: "CUECA MICROFIBRA", price: 35.00, images: ["https://i.imgur.com/SQFTrwI.jpeg", "https://i.imgur.com/62t00rM.jpeg", "https://i.imgur.com/RYhgLdL.jpeg", "https://i.imgur.com/WUgBHcX.jpeg", "https://i.imgur.com/IOHtsfC.jpeg", "https://i.imgur.com/VEp8y0e.jpeg", "https://i.imgur.com/qlfhn3B.jpeg", "https://i.imgur.com/kH2upUW.jpeg", "https://i.imgur.com/ehnyOHi.jpeg", "https://i.imgur.com/77xtQzJ.jpeg", "https://i.imgur.com/jPdfN20.jpeg", "https://i.imgur.com/wwZ4Uhv.jpeg", "https://i.imgur.com/pro7TKM.jpeg", "https://i.imgur.com/Ju6noM0.jpeg", "https://i.imgur.com/ny6v9c6.jpeg", "https://i.imgur.com/eupnJkU.jpeg", "https://i.imgur.com/nPuAVID.jpeg", "https://i.imgur.com/H7QQ34f.jpeg"] },
    { name: "CALÇA ESPORTE FINO COM ELASTANO", price: 50.00, images: ["https://i.imgur.com/WlLt04O.jpeg", "https://i.imgur.com/vqIyy30.jpeg", "https://i.imgur.com/wAtW1NS.jpeg", "https://i.imgur.com/pEPiJIP.jpeg", "https://i.imgur.com/qOwJDvH.jpeg", "https://i.imgur.com/yjYnBy8.jpeg", "https://i.imgur.com/NCkEAy3.jpeg", "https://i.imgur.com/CZwpQvr.jpeg", "https://i.imgur.com/4xl4X1E.jpeg", "https://i.imgur.com/GfTo0CG.jpeg", "https://i.imgur.com/HtsKCsH.jpeg", "https://i.imgur.com/VSIlLXH.jpeg", "https://i.imgur.com/agG8Wk2.jpeg", "https://i.imgur.com/NMkeNI7.jpeg", "https://i.imgur.com/kPNRKOa.jpeg"] },
    { name: "SHORTS CARGO", price: 36.00, images: ["https://i.imgur.com/AUflwd4.jpeg", "https://i.imgur.com/yEj3vIm.jpeg", "https://i.imgur.com/8nPBzH7.jpeg", "https://i.imgur.com/70krsZn.jpeg", "https://i.imgur.com/qPg8UIB.jpeg", "https://i.imgur.com/0JxE7UR.jpeg", "https://i.imgur.com/vfiRMyN.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `ss-calca-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Calças/Shorts/Cuecas', price: product.price, imageUrl: img, imageHint: 'clothing', isPromo: false, rating: 4.7, redirectUrl: ssRedirectUrl }))),

  ...[
    { name: "CAMISA POLO", price: 37.00, images: ["https://i.imgur.com/g85LZvr.jpeg", "https://i.imgur.com/B4Rb9yZ.jpeg", "https://i.imgur.com/JNOTVt2.jpeg", "https://i.imgur.com/SVvuzvk.jpeg", "https://i.imgur.com/6H29bKc.jpeg", "https://i.imgur.com/SjRy0om.jpeg", "https://i.imgur.com/0h9FOhS.jpeg", "https://i.imgur.com/ZKqLfLX.jpeg", "https://i.imgur.com/9ZBkb4o.jpeg", "https://i.imgur.com/vi2OahL.jpeg"] },
    { name: "CAMISA OVER LISA TECIDO MALHÃO", price: 33.00, images: ["https://i.imgur.com/6G5AGEO.jpeg", "https://i.imgur.com/kOgqztc.jpeg", "https://i.imgur.com/VW94xkV.jpeg", "https://i.imgur.com/FggMBqb.jpeg", "https://i.imgur.com/5iTNiMf.jpeg", "https://i.imgur.com/d5vNoI3.jpeg", "https://i.imgur.com/vCNkSKX.jpeg", "https://i.imgur.com/o6ZLWn0.jpeg", "https://i.imgur.com/SmS2aTM.jpeg"] },
    { name: "CAMISA PERUANA", price: 27.00, images: ["https://i.imgur.com/zAEqea7.jpeg", "https://i.imgur.com/XRfgJSD.jpeg", "https://i.imgur.com/1SDTK7r.jpeg", "https://i.imgur.com/ii2rNMg.jpeg", "https://i.imgur.com/CBjWe50.jpeg", "https://i.imgur.com/yrvOJUU.jpeg", "https://i.imgur.com/DRX3HgK.jpeg", "https://i.imgur.com/9hH1xrc.jpeg", "https://i.imgur.com/8QUgOoH.jpeg", "https://i.imgur.com/QPWyhHS.jpeg"] },
    { name: "CONJUNTO DRY FIT PREMIUM", price: 38.00, images: ["https://i.imgur.com/jxoe31O.jpeg", "https://i.imgur.com/NNwLRB5.jpeg", "https://i.imgur.com/yCmdtGF.jpeg", "https://i.imgur.com/fCbgLJp.jpeg", "https://i.imgur.com/caGpbve.jpeg", "https://i.imgur.com/IPwmSO3.jpeg"] },
    { name: "CAMISA UV(contra o sol)", price: 35.00, images: ["https://i.imgur.com/8UaSRQB.jpeg", "https://i.imgur.com/yJu2JN3.jpeg", "https://i.imgur.com/O0DbVRj.jpeg", "https://i.imgur.com/VqHaHY2.jpeg", "https://i.imgur.com/7TrBo80.jpeg", "https://i.imgur.com/5UZO9WX.jpeg", "https://i.imgur.com/Ik3bJh0.jpeg", "https://i.imgur.com/6ZdBb4V.jpeg", "https://i.imgur.com/aAbDD6i.jpeg", "https://i.imgur.com/v8tND9e.jpeg", "https://i.imgur.com/acNuyhb.jpeg", "https://i.imgur.com/24xBjcT.jpeg", "https://i.imgur.com/7zObgq1.jpeg", "https://i.imgur.com/zNeu6sq.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `ss-camisa-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Camisas', price: product.price, imageUrl: img, imageHint: 'clothing', isPromo: false, rating: 4.7, redirectUrl: ssRedirectUrl }))),

  ...[
    { name: "CONJUNTO INFANTIL BERMUDA MOLETOM + CAMISA 1° LINHA", price: 30.00, images: ["https://i.imgur.com/3Exai0q.jpeg", "https://i.imgur.com/39RAzt8.jpeg", "https://i.imgur.com/jFC2Q4n.jpeg", "https://i.imgur.com/SDpImCa.jpeg"] },
    { name: "CONJUNTO INFANTIL", price: 30.00, images: ["https://i.imgur.com/ZVwMcAY.jpeg", "https://i.imgur.com/tXYnTlO.jpeg", "https://i.imgur.com/L2jIumV.jpeg", "https://i.imgur.com/0L7nWJe.jpeg", "https://i.imgur.com/2wecErC.jpeg", "https://i.imgur.com/Svr8LPs.jpeg", "https://i.imgur.com/RkDkCZZ.jpeg", "https://i.imgur.com/iVCUOrz.jpeg", "https://i.imgur.com/cXP3IWN.jpeg", "https://i.imgur.com/nfwRH0u.jpeg", "https://i.imgur.com/cZmgS8M.jpeg", "https://i.imgur.com/OCtR8si.jpeg", "https://i.imgur.com/JovRmr7.jpeg", "https://i.imgur.com/psNLs4c.jpeg", "https://i.imgur.com/5scs2O0.jpeg", "https://i.imgur.com/zmyULXF.jpeg", "https://i.imgur.com/KD43iRN.jpeg", "https://i.imgur.com/KhCe13h.jpeg", "https://i.imgur.com/mvUi32x.jpeg", "https://i.imgur.com/YEkQa3B.jpeg"] },
    { name: "CONJUNTO INFANTIL FEMININO", price: 30.00, images: ["https://i.imgur.com/1f3S8y4.jpeg", "https://i.imgur.com/BPQxTGj.jpeg", "https://i.imgur.com/cULuEVi.jpeg", "https://i.imgur.com/Cz0cBYz.jpeg", "https://i.imgur.com/dhpWhrO.jpeg", "https://i.imgur.com/UpGxsxS.jpeg", "https://i.imgur.com/iLws4U7.jpeg", "https://i.imgur.com/fzxLKCZ.jpeg", "https://i.imgur.com/M06T8HA.jpeg", "https://i.imgur.com/JDJ3FAk.jpeg", "https://i.imgur.com/B8Af4SG.jpeg", "https://i.imgur.com/Hh9gNxt.jpeg", "https://i.imgur.com/xeHCgyK.jpeg", "https://i.imgur.com/i8DBh3v.jpeg", "https://i.imgur.com/rVg2Uda.jpeg", "https://i.imgur.com/d6ze3n2.jpeg", "https://i.imgur.com/2nwTBED.jpeg", "https://i.imgur.com/Cm9Ly3H.jpeg", "https://i.imgur.com/gvWuC4v.jpeg", "https://i.imgur.com/9RbStd3.jpeg", "https://i.imgur.com/t6dWXtc.jpeg", "https://i.imgur.com/9epcOe4.jpeg", "https://i.imgur.com/lNcQniX.jpeg", "https://i.imgur.com/rANNAHj.jpeg", "https://i.imgur.com/3mfLYeD.jpeg", "https://i.imgur.com/4PMHYa2.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `ss-infantil-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Moda Infantil', price: product.price, imageUrl: img, imageHint: 'kids clothing', isPromo: false, rating: 4.6, redirectUrl: ssRedirectUrl }))),

  ...[
    { name: "CONJUNTO TIME PADRÃO ORIGINAL LINHA PREMIUM TAILANDESA", price: 55.00, images: ["https://i.imgur.com/Vz2tvMm.jpeg", "https://i.imgur.com/1weoRU2.jpeg", "https://i.imgur.com/BBDd3h8.jpeg", "https://i.imgur.com/LwFZYyx.jpeg", "https://i.imgur.com/EC2lxMm.jpeg", "https://i.imgur.com/vrrCT1O.jpeg", "https://i.imgur.com/mF2WGlv.jpeg", "https://i.imgur.com/9sVvVUV.jpeg", "https://i.imgur.com/J4EA4PL.jpeg", "https://i.imgur.com/L6e0CnR.jpeg", "https://i.imgur.com/rJOtkNz.jpeg", "https://i.imgur.com/GzhY8DV.jpeg", "https://i.imgur.com/OECwUuh.jpeg", "https://i.imgur.com/t77Jc3T.jpeg", "https://i.imgur.com/CUBupol.jpeg", "https://i.imgur.com/Aq7S8N9.jpeg", "https://i.imgur.com/rL0y2bL.jpeg", "https://i.imgur.com/rhMvN7H.jpeg", "https://i.imgur.com/gC5Hgcr.jpeg", "https://i.imgur.com/DpZDXu4.jpeg", "https://i.imgur.com/oRTi199.jpeg"] },
    { name: "CAMISA TIME PADRÃO ORIGINAL LINHA PREMIUM NACIONAL TAILANDESA", price: 34.00, images: ["https://i.imgur.com/8pobsrm.jpeg", "https://i.imgur.com/8CHbSFn.jpeg", "https://i.imgur.com/t09BSAi.jpeg", "https://i.imgur.com/132EXBQ.jpeg"] },
    { name: "CAMISA DE TIME DRY FIT", price: 27.00, images: ["https://i.imgur.com/UkEmadO.jpeg", "https://i.imgur.com/lceCJ8a.jpeg", "https://i.imgur.com/yQS8Zkt.jpeg", "https://i.imgur.com/Gj2gk9x.jpeg", "https://i.imgur.com/LUskDm7.jpeg", "https://i.imgur.com/iMnYIiA.jpeg", "https://i.imgur.com/J4AmmwB.jpeg", "https://i.imgur.com/nmyFepj.jpeg", "https://i.imgur.com/1MINFpU.jpeg"] },
    { name: "CAMISAS DE TIME COM FRASE", price: 27.00, images: ["https://i.imgur.com/RN94jiI.jpeg", "https://i.imgur.com/nyQebkH.jpeg", "https://i.imgur.com/dXLsHpH.jpeg", "https://i.imgur.com/suTVG06.jpeg", "https://i.imgur.com/V33UR3P.jpeg", "https://i.imgur.com/O5MgwtU.jpeg", "https://i.imgur.com/YQsTRFf.jpeg", "https://i.imgur.com/80S0XOr.jpeg", "https://i.imgur.com/8LyJTYt.jpeg", "https://i.imgur.com/GGZwp5U.jpeg", "https://i.imgur.com/9WvNj56.jpeg", "https://i.imgur.com/L7pdfjD.jpeg", "https://i.imgur.com/vyrSXOw.jpeg", "https://i.imgur.com/6OrEZbX.jpeg", "https://i.imgur.com/qS6SZGY.jpeg", "https://i.imgur.com/pRh0sQm.jpeg", "https://i.imgur.com/GemJRwG.jpeg", "https://i.imgur.com/hdCmRC6.jpeg", "https://i.imgur.com/XsX1fH4.jpeg", "https://i.imgur.com/g2BhbSO.jpeg", "https://i.imgur.com/RL5s5i3.jpeg"] },
    { name: "CONJUNTO CASAL (4 peças)", price: 65.00, images: ["https://i.imgur.com/TLiFdTq.jpeg", "https://i.imgur.com/7mwjLrA.jpeg", "https://i.imgur.com/oYTSIDJ.jpeg", "https://i.imgur.com/yYNcVkD.jpeg", "https://i.imgur.com/o5E9k7E.jpeg", "https://i.imgur.com/c2G2QKh.jpeg", "https://i.imgur.com/VFR8D7w.jpeg", "https://i.imgur.com/U6IFxWw.jpeg", "https://i.imgur.com/XP5TABe.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `ss-time-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Camisas de Time', price: product.price, imageUrl: img, imageHint: 'soccer jersey', isPromo: false, rating: 4.8, redirectUrl: ssRedirectUrl }))),
  
  ...[
    { name: "CONJUNTO FEMININO •DRY FIT", price: 38.00, images: ["https://i.imgur.com/fXxvaLb.jpeg", "https://i.imgur.com/z8fNRhc.jpeg", "https://i.imgur.com/CTIaE6U.jpeg", "https://i.imgur.com/XHtlLpJ.jpeg", "https://i.imgur.com/LqI3V2e.jpeg", "https://i.imgur.com/6tmVZV9.jpeg", "https://i.imgur.com/RV4MR8J.jpeg", "https://i.imgur.com/wEZn6wp.jpeg", "https://i.imgur.com/9fZkdrV.jpeg", "https://i.imgur.com/pjFlW4L.jpeg", "https://i.imgur.com/ofxjbLZ.jpeg", "https://i.imgur.com/mlRZR0b.jpeg", "https://i.imgur.com/bpGlzr9.jpeg", "https://i.imgur.com/fCkxrQo.jpeg"] },
    { name: "FEMININO CONJUNTO MOLETINHO", price: 65.00, images: ["https://i.imgur.com/fVFG66V.jpeg", "https://i.imgur.com/7blfAr9.jpeg", "https://i.imgur.com/GqLqyFv.jpeg", "https://i.imgur.com/lgD0BV1.jpeg", "https://i.imgur.com/tbvsGU1.jpeg", "https://i.imgur.com/bXgxsQU.jpeg", "https://i.imgur.com/8WdNIIt.jpeg", "https://i.imgur.com/rrEypC2.jpeg", "https://i.imgur.com/mOS6dsv.jpeg", "https://i.imgur.com/OAvfvBu.jpeg"] },
    { name: "VESTIDO PLUS SIZE", price: 60.00, images: ["https://i.imgur.com/0Ka7A5f.jpeg", "https://i.imgur.com/quZbUfT.jpeg", "https://i.imgur.com/M3Ws0eN.jpeg", "https://i.imgur.com/3anYZov.jpeg", "https://i.imgur.com/Hp3otil.jpeg", "https://i.imgur.com/5jgr4tf.jpeg", "https://i.imgur.com/RRMUBJ7.jpeg", "https://i.imgur.com/nfYm2VN.jpeg"] },
    { name: "MACAQUINHO", price: 40.00, images: ["https://i.imgur.com/EB14Ua6.jpeg", "https://i.imgur.com/j4e3ahm.jpeg", "https://i.imgur.com/k2eMpHE.jpeg", "https://i.imgur.com/YybIpok.jpeg", "https://i.imgur.com/ChOHlva.jpeg", "https://i.imgur.com/57ZKtD8.jpeg", "https://i.imgur.com/pPCg0mF.jpeg"] },
    { name: "CONJUNTO MOLETINHO PADRÃO ORIGINAL", price: 65.00, images: ["https://i.imgur.com/AA5MTlt.jpeg", "https://i.imgur.com/T6wtHh2.jpeg", "https://i.imgur.com/3dQ3mIk.jpeg", "https://i.imgur.com/A4Mf1Ze.jpeg"] },
    { name: "CONJUNTO ACADEMIA SHORT OU CALÇA + TOP", price: 30.00, images: ["https://i.imgur.com/n50XIS7.jpeg", "https://i.imgur.com/OwbaJF7.jpeg", "https://i.imgur.com/aSw1k8B.jpeg", "https://i.imgur.com/s02gjk3.jpeg", "https://i.imgur.com/zoEkh8l.jpeg", "https://i.imgur.com/Vw1IZ7y.jpeg", "https://i.imgur.com/w6O4sdj.jpeg", "https://i.imgur.com/Bg3rRaj.jpeg", "https://i.imgur.com/1FLtUNB.jpeg", "https://i.imgur.com/7uXeq6O.jpeg"] },
    { name: "VESTIDO MIDI", price: 42.00, images: ["https://i.imgur.com/4V5yRM8.jpeg", "https://i.imgur.com/X5b3KH1.jpeg", "https://i.imgur.com/w0npz4I.jpeg", "https://i.imgur.com/Vne41AI.jpeg", "https://i.imgur.com/dpDi4f0.jpeg", "https://i.imgur.com/SjSOiOc.jpeg", "https://i.imgur.com/SYmnO4z.jpeg"] },
    { name: "SHORT JEANS", price: 30.00, images: ["https://i.imgur.com/xl4vbjc.jpeg", "https://i.imgur.com/KtA1T2X.jpeg", "https://i.imgur.com/ucSO3Di.jpeg", "https://i.imgur.com/yuaD6Hq.jpeg"] },
    { name: "CAMISAS DE TIME FEMININA", price: 28.00, images: ["https://i.imgur.com/wqnfzuw.jpeg", "https://i.imgur.com/PIZbta0.jpeg", "https://i.imgur.com/RmVfj0m.jpeg", "https://i.imgur.com/ItI5MW5.jpeg", "https://i.imgur.com/CrXOM5j.jpeg", "https://i.imgur.com/SuTK4Z6.jpeg", "https://i.imgur.com/5Ju7hPL.jpeg", "https://i.imgur.com/dgrQq1P.jpeg", "https://i.imgur.com/9cHVPWA.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `ss-fem-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Área Feminina', price: product.price, imageUrl: img, imageHint: 'womens clothing', isPromo: false, rating: 4.5, redirectUrl: ssRedirectUrl }))),
];


export const courses: Course[] = [
    {
      id: "course-1",
      title: "Copywriting para Vendas",
      slug: "copywriting-para-vendas",
      description: "Aprenda técnicas de escrita persuasiva para anúncios, páginas de vendas e redes sociais que realmente convertem e vendem.",
      thumbnail: placeholderImages.courses.copywriting,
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
      thumbnail: placeholderImages.courses.trafego,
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
      thumbnail: placeholderImages.courses.branding,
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
      thumbnail: placeholderImages.courses.instagram,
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
      thumbnail: placeholderImages.courses.criativos,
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
      src: 'https://i.imgur.com/jhF05sw.png', 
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
