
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
    { name: "Relógios", slug: "relogios", iconName: 'Watch', description: "Precisão e estilo no seu pulso.", imageUrl: 'https://i.imgur.com/uZzL70s.png' },
    { name: "Automotivo", slug: "automotivo", iconName: 'Car', description: "Peças e acessórios para seu veículo." },
    { name: "Games", slug: "games", iconName: 'Gamepad2', description: "Consoles, jogos e acessórios para gamers." },
    { name: "Casa e Decoração", slug: "casa-decoracao", iconName: 'Home', description: "Tudo para deixar sua casa mais bonita e aconchegante." },
    { name: "Fitness & Lazer", slug: "fitness-lazer", iconName: 'Dumbbell', description: "Equipamentos e acessórios para uma vida ativa e divertida." },
    { name: "Diversos", slug: "diversos", iconName: 'Sparkles', description: "Encontre produtos únicos e surpreendentes de todas as áreas." },
];

export const suppliers: Supplier[] = [
  { id: 1, name: "VaporZone Inc.", nicheSlug: "pods-cigarros-eletronicos", logoUrl: "https://picsum.photos/seed/vzlogo/200/200", rating: 5, status: 'online', description: "Líder em vapes e acessórios premium de última geração.", likes: 12500, followers: 32400, productCount: 89 },
  { id: 2, name: "Futura Fashion", nicheSlug: "moda", logoUrl: "https://picsum.photos/seed/fflogo/200/200", rating: 4, status: 'online', description: "Roupas com design inovador e tecidos tecnológicos.", likes: 8900, followers: 15600, productCount: 250 },
  { id: 3, name: "TechGadgets BR", nicheSlug: "eletronicos", logoUrl: "https://picsum.photos/seed/tglogo/200/200", rating: 5, status: 'offline', description: "Os gadgets mais desejados do momento, direto para você.", likes: 22300, followers: 45800, productCount: 120 },
  { id: 4, name: "Aroma & Cia", nicheSlug: "perfumes", logoUrl: "https://picsum.photos/seed/aclogo/200/200", rating: 4, status: 'online', description: "Importadora das melhores e mais exclusivas fragrâncias.", likes: 5400, followers: 9800, productCount: 300 },
  { id: 5, name: "SSCONFECÇÔES", nicheSlug: "street-wear", logoUrl: "https://picsum.photos/seed/ssconf/200/200", rating: 5, status: 'online', description: "Moda street wear de alta qualidade no atacado.", likes: 15000, followers: 40000, productCount: 200 },
  { id: 6, name: "Fornecedor Streetwear 2", nicheSlug: "street-wear", logoUrl: "https://picsum.photos/seed/sw2/200/200", rating: 5, status: 'online', description: "Blusas, moletons e mais moda urbana.", likes: 18000, followers: 45000, productCount: 300 },
  { id: 7, name: "Glow & Co.", nicheSlug: "beleza", logoUrl: "https://picsum.photos/seed/glowlogo/200/200", rating: 5, status: 'online', description: "Soluções de beleza com fórmulas inovadoras e futuristas.", likes: 9800, followers: 21500, productCount: 150 },
  { id: 8, name: "Chrono Wearables", nicheSlug: "acessorios", logoUrl: "https://picsum.photos/seed/chronologo/200/200", rating: 3, status: 'offline', description: "Acessórios inteligentes que unem estilo e tecnologia.", likes: 6200, followers: 11000, productCount: 45 },
  { id: 9, name: "Eletrônicos Master", nicheSlug: "eletronicos", logoUrl: "https://picsum.photos/seed/eletronicologo/200/200", rating: 5, status: 'online', description: "Variedade em eletrônicos com o melhor preço.", likes: 50000, followers: 100000, productCount: 500 },
  { id: 12, name: "Kickz Society", nicheSlug: "calcados", logoUrl: "https://picsum.photos/seed/kickzlogo/200/200", rating: 5, status: 'online', description: "Os lançamentos mais exclusivos de calçados.", likes: 14000, followers: 25000, productCount: 120 },
  { id: 13, name: "Time Keepers", nicheSlug: "relogios", logoUrl: "https://picsum.photos/seed/timelogo/200/200", rating: 5, status: 'online', description: "Relógios de luxo e colecionáveis.", likes: 18000, followers: 35000, productCount: 80 },
];

const ssRedirectUrl = "https://instabio.cc/Grupossconfeccoes";
const newSupplierRedirectUrl = "https://wa.me/message/3U4WVMIQOQXGK1";
const accessoriesRedirectUrl = "https://instabio.cc/Grupossconfeccoes";
const electronicsRedirectUrl = "https://api.whatsapp.com/send?phone=5567996058345";
const podsRedirectUrl = "https://api.whatsapp.com/send?phone=5511993654780";
const perfumesRedirectUrl = "https://api.whatsapp.com/send?phone=5511993654780";


export const products: Product[] = [
  // Perfumes
  ...[
      { name: "Perfume Miniatura 50ml", price: 13.00, images: ["https://i.imgur.com/YcaVSdi.jpeg", "https://i.imgur.com/YUcNpF0.jpeg", "https://i.imgur.com/gP6xcE8.jpeg", "https://i.imgur.com/dxsXfjF.jpeg", "https://i.imgur.com/LCbu1HK.jpeg", "https://i.imgur.com/9Ql3Eaf.jpeg", "https://i.imgur.com/ak2mBQO.jpeg", "https://i.imgur.com/Kv247XL.jpeg", "https://i.imgur.com/6prrsBF.jpeg", "https://i.imgur.com/26DA9qa.jpeg", "https://i.imgur.com/hd20Se5.jpeg", "https://i.imgur.com/FTALOA7.jpeg", "https://i.imgur.com/ZhG63Qo.jpeg", "https://i.imgur.com/hPsRSI7.jpeg", "https://i.imgur.com/1wn57RF.jpeg", "https://i.imgur.com/w5bVNWG.jpeg", "https://i.imgur.com/KSMBzlJ.jpeg", "https://i.imgur.com/ioMB4kE.jpeg", "https://i.imgur.com/5sjImL2.jpeg", "https://i.imgur.com/i9aBgBD.jpeg", "https://i.imgur.com/GB1xRtP.jpeg", "https://i.imgur.com/tUaHzjq.jpeg", "https://i.imgur.com/DjYr2BJ.jpeg", "https://i.imgur.com/AY6pc4R.jpeg", "https://i.imgur.com/2epCwdX.jpeg", "https://i.imgur.com/3YNIG97.jpeg", "https://i.imgur.com/nBRtLqI.jpeg", "https://i.imgur.com/ntgiU2s.jpeg", "https://i.imgur.com/OmOnohs.jpeg", "https://i.imgur.com/iqFZzOn.jpeg", "https://i.imgur.com/G3AVJVe.jpeg", "https://i.imgur.com/akWIqQR.jpeg", "https://i.imgur.com/Nmibf3F.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `perfume-50ml-${pIndex}-${iIndex}`, supplierId: 4, name: `${product.name} #${iIndex + 1}`, category: 'Perfumes Miniatura 50ml', price: product.price, imageUrl: img, imageHint: 'perfume bottle', isPromo: true, rating: 4.8, redirectUrl: perfumesRedirectUrl }))),

  ...[
      { name: "Perfume Árabe / Brand Collection", price: 60.00, images: ["https://i.imgur.com/BQ29vlF.jpeg", "https://i.imgur.com/SGfNAD3.jpeg", "https://i.imgur.com/gM41V0l.jpeg", "https://i.imgur.com/ZEbR6H9.jpeg", "https://i.imgur.com/TbII29S.jpeg", "https://i.imgur.com/zmbloeb.jpeg", "https://i.imgur.com/EvUCNmb.jpeg", "https://i.imgur.com/kkozyLF.jpeg", "https://i.imgur.com/1fxZHvf.jpeg", "https://i.imgur.com/O9n0jTk.jpeg", "https://i.imgur.com/YJmhJbU.jpeg", "https://i.imgur.com/t3sNN5m.jpeg", "https://i.imgur.com/uKZqlwH.jpeg", "https://i.imgur.com/NUt6Fso.jpeg", "https://i.imgur.com/93egNsS.jpeg", "https://i.imgur.com/nxCEQOz.jpeg", "https://i.imgur.com/nl5Jv4w.jpeg", "https://i.imgur.com/aNzY2AO.jpeg", "https://i.imgur.com/QvxMMRs.jpeg", "https://i.imgur.com/fyweOPK.jpeg", "https://i.imgur.com/Mk1cBqG.jpeg", "https://i.imgur.com/QkbHyP7.jpeg", "https://i.imgur.com/6npvPFx.jpeg", "https://i.imgur.com/XQOfuFL.jpeg", "https://i.imgur.com/cYTmqS1.jpeg", "https://i.imgur.com/pk9qMPp.jpeg", "https://i.imgur.com/7rCefCM.jpeg", "https://i.imgur.com/sjb6vBA.jpeg", "https://i.imgur.com/S4xMyfv.jpeg", "https://i.imgur.com/6vYQCQy.jpeg", "https://i.imgur.com/szgwoI7.jpeg", "https://i.imgur.com/IA5ytW8.jpeg", "https://i.imgur.com/m4HqfvA.jpeg", "https://i.imgur.com/njIpvlH.jpeg", "https://i.imgur.com/Eby238M.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `perfume-arabe-${pIndex}-${iIndex}`, supplierId: 4, name: `${product.name} #${iIndex + 1}`, category: 'Perfumes Árabes & Brand Collection', price: product.price, imageUrl: img, imageHint: 'perfume bottle luxury', isPromo: false, rating: 4.9, redirectUrl: perfumesRedirectUrl }))),

  // Acessórios
  ...[
    { name: "BONES PREMIUM", price: 30.00, images: ["https://i.imgur.com/cew6hXd.jpeg", "https://i.imgur.com/HViVPwW.jpeg", "https://i.imgur.com/EKBNOub.jpeg", "https://i.imgur.com/87ojpRc.jpeg", "https://i.imgur.com/wBIqqa8.jpeg", "https://i.imgur.com/vbuzG4X.jpeg", "https://i.imgur.com/WaMVPlF.jpeg", "https://i.imgur.com/ZsnHDTK.jpeg", "https://i.imgur.com/vANbHwe.jpeg", "https://i.imgur.com/uQiZ3Og.jpeg", "https://i.imgur.com/VeEKsno.jpeg", "https://i.imgur.com/9Rz5RF2.jpeg", "https://i.imgur.com/jBGTfhO.jpeg", "https://i.imgur.com/FCswxjb.jpeg", "https://i.imgur.com/22fdStR.jpeg", "https://i.imgur.com/kV6kzhn.jpeg", "https://i.imgur.com/ubLFktw.jpeg", "https://i.imgur.com/pZew36E.jpeg", "https://i.imgur.com/xvmMMTp.jpeg", "https://i.imgur.com/jqBYDUV.jpeg", "https://i.imgur.com/K4IpW09.jpeg", "https://i.imgur.com/7FyRRx5.jpeg", "https://i.imgur.com/2adSwcQ.jpeg", "https://i.imgur.com/S4hfPky.jpeg", "https://i.imgur.com/6tEzuQl.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `bone-premium-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${iIndex + 1}`, category: 'Bonés Premium', price: product.price, imageUrl: img, imageHint: 'cap', isPromo: false, rating: 4.8, redirectUrl: accessoriesRedirectUrl }))),

  ...[
    { name: "BUCKET TATICO PESCADOR", price: 33.00, images: ["https://i.imgur.com/KMKKkzf.jpeg", "https://i.imgur.com/QvLMYTw.jpeg", "https://i.imgur.com/Nh6Da0o.jpeg", "https://i.imgur.com/DohS0uc.jpeg", "https://i.imgur.com/lxcwMne.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `bucket-hat-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${iIndex + 1}`, category: 'Bucket Hats', price: product.price, imageUrl: img, imageHint: 'hat', isPromo: false, rating: 4.7, redirectUrl: accessoriesRedirectUrl }))),
  
  ...[
    { name: "RELÓGIO PRATA", price: 90.00, images: ["https://i.imgur.com/9974Dop.jpeg", "https://i.imgur.com/dCxZy6x.jpeg", "https://i.imgur.com/j7QcTMx.jpeg", "https://i.imgur.com/7CvFoN6.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `relogio-prata-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${iIndex + 1}`, category: 'Relógios Promocionais', price: product.price, imageUrl: img, imageHint: 'watch', isPromo: true, rating: 4.9, redirectUrl: accessoriesRedirectUrl }))),

  ...[
    { name: "RELÓGIOS LUXO", price: 75.00, images: ["https://i.imgur.com/c5peHKL.jpeg", "https://i.imgur.com/uogpPYm.jpeg", "https://i.imgur.com/JbF7fH1.jpeg", "https://i.imgur.com/KPq1w8B.jpeg", "https://i.imgur.com/t596vk1.jpeg", "https://i.imgur.com/VGllGR0.jpeg", "https://i.imgur.com/9MdmUms.jpeg", "https://i.imgur.com/ksbjEMZ.jpeg", "https://i.imgur.com/ytqIGtC.jpeg", "https://i.imgur.com/IPIiO1b.jpeg", "https://i.imgur.com/UpYEjY0.jpeg", "https://i.imgur.com/xJmt3QH.jpeg", "https://i.imgur.com/Ag7QGZ2.jpeg", "https://i.imgur.com/j6b3jhY.jpeg", "https://i.imgur.com/rUNwQjV.jpeg", "https://i.imgur.com/lXSTf1l.jpeg", "https://i.imgur.com/KDMjqBE.jpeg", "https://i.imgur.com/fno84lK.jpeg", "https://i.imgur.com/2xkWqfs.jpeg", "https://i.imgur.com/PcJomRd.jpeg", "https://i.imgur.com/RSY6v5e.jpeg", "https://i.imgur.com/JCOFvho.jpeg", "https://i.imgur.com/k5W3W2V.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `relogio-luxo-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${iIndex + 1}`, category: 'Relógios de Luxo', price: product.price, imageUrl: img, imageHint: 'watch luxury', isPromo: false, rating: 4.9, redirectUrl: accessoriesRedirectUrl }))),

  ...[
    { name: "RELÓGIO SWATCH FUNCIONAL", price: 150.00, images: ["https://i.imgur.com/lHEQpz4.jpeg", "https://i.imgur.com/8FNskJ8.jpeg", "https://i.imgur.com/N9OMO2E.jpeg", "https://i.imgur.com/f3oCkwi.jpeg", "https://i.imgur.com/ilvuhLt.jpeg", "https://i.imgur.com/445MF4x.jpeg", "https://i.imgur.com/Luw0Wpw.jpeg", "https://i.imgur.com/dPyzkiz.jpeg", "https://i.imgur.com/AU4KuGg.jpeg", "https://i.imgur.com/MfYF2Op.jpeg", "https://i.imgur.com/WXlj8hn.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `relogio-swatch-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} ${iIndex + 1}`, category: 'Relógios Funcionais', price: product.price, imageUrl: img, imageHint: 'watch functional', isPromo: false, rating: 5.0, redirectUrl: accessoriesRedirectUrl }))),

  ...[
    { name: 'ROLEX SOCIAL', price: 79.00, images: ["https://i.imgur.com/7SO10Bd.jpeg", "https://i.imgur.com/bfAmBx4.jpeg", "https://i.imgur.com/ZvhYKlp.jpeg", "https://i.imgur.com/ABQ1MIE.jpeg", "https://i.imgur.com/cgv7taG.jpeg", "https://i.imgur.com/BlJl5dO.jpeg", "https://i.imgur.com/eZu7hHa.jpeg", "https://i.imgur.com/t1Wz3Rn.jpeg", "https://i.imgur.com/j75pLSA.jpeg", "https://i.imgur.com/BZZdrNn.jpeg", "https://i.imgur.com/npTSLWD.jpeg", "https://i.imgur.com/ULbGVdv.jpeg", "https://i.imgur.com/LILLseS.jpeg", "https://i.imgur.com/CuL5Q0D.jpeg", "https://i.imgur.com/vWrv7eL.jpeg", "https://i.imgur.com/6j1UtpV.jpeg", "https://i.imgur.com/9Dq5Dt3.jpeg", "https://i.imgur.com/s5chHqi.jpeg", "https://i.imgur.com/vqffQ53.jpeg", "https://i.imgur.com/yxnoCWC.jpeg", "https://i.imgur.com/9pj6ZJ1.jpeg", "https://i.imgur.com/Ro1XD7g.jpeg", "https://i.imgur.com/JEeXl0A.jpeg"] },
    { name: 'POEDAGAR SOCIAL', price: 89.00, images: ["https://i.imgur.com/mCngs43.jpeg", "https://i.imgur.com/2ngTdeA.jpeg", "https://i.imgur.com/3omXAJP.jpeg", "https://i.imgur.com/PJuP3aT.jpeg", "https://i.imgur.com/z8cDhWi.jpeg", "https://i.imgur.com/qxnQcvc.jpeg"] },
    { name: 'VAVAVOOM', price: 74.00, images: ["https://i.imgur.com/YzyQSUX.jpeg", "https://i.imgur.com/tomnMyx.jpeg", "https://i.imgur.com/dE0ilMP.jpeg", "https://i.imgur.com/6jEYmsQ.jpeg", "https://i.imgur.com/WyrrZ92.jpeg"] },
    { name: 'SOCIAL', price: 20.00, images: ["https://i.imgur.com/Ge1n0xy.jpeg", "https://i.imgur.com/jY3BdUh.jpeg", "https://i.imgur.com/i5xbR1x.jpeg", "https://i.imgur.com/yzjGwve.jpeg"] },
    { name: 'Social Dourados', price: 23.99, images: ["https://i.imgur.com/n6dVAHI.jpeg", "https://i.imgur.com/ebd1Pap.jpeg", "https://i.imgur.com/n7lGeHj.jpeg", "https://i.imgur.com/sdY2jcP.jpeg", "https://i.imgur.com/uo0OIN5.jpeg", "https://i.imgur.com/ryimZ3B.jpeg"] },
    { name: 'sztme', price: 33.00, images: ["https://i.imgur.com/YkU1kYl.jpeg", "https://i.imgur.com/TzKGpTD.jpeg", "https://i.imgur.com/NGr5Z7h.jpeg", "https://i.imgur.com/S9iwAeP.jpeg", "https://i.imgur.com/RbPL586.jpeg"] },
    { name: 'Tecnet', price: 43.00, images: ["https://i.imgur.com/JtMjMw5.jpeg", "https://i.imgur.com/silkQsN.jpeg", "https://i.imgur.com/zP3K9A1.jpeg", "https://i.imgur.com/btO8iHQ.jpeg", "https://i.imgur.com/LvmapHG.jpeg"] },
    { name: 'PALLYJENE SOCIAL', price: 27.00, images: ["https://i.imgur.com/8pUl2xJ.jpeg", "https://i.imgur.com/ex2YyiF.jpeg", "https://i.imgur.com/F0ALRZX.jpeg", "https://i.imgur.com/e2eanuV.jpeg", "https://i.imgur.com/dIrVcFV.jpeg", "https://i.imgur.com/mjiCCIW.jpeg"] },
    { name: 'PALLYJANE', price: 24.00, images: ["https://i.imgur.com/ylRORgG.jpeg", "https://i.imgur.com/CVS4lgh.jpeg", "https://i.imgur.com/3IW9PAz.jpeg", "https://i.imgur.com/wfUai7u.jpeg", "https://i.imgur.com/AbNc8tv.jpeg"] },
    { name: 'GSHOCK SOCIAL', price: 55.00, images: ["https://i.imgur.com/4JDpHBx.jpeg", "https://i.imgur.com/fup89KP.jpeg", "https://i.imgur.com/Jv11POB.jpeg", "https://i.imgur.com/bzNkOj8.jpeg", "https://i.imgur.com/hAiOrz8.jpeg", "https://i.imgur.com/Oyscnwj.jpeg", "https://i.imgur.com/g4sgbo3.jpeg", "https://i.imgur.com/8zKWIjW.jpeg"] },
    { name: 'PALLYJANE SUBMARINER', price: 34.00, images: ["https://i.imgur.com/YxSKIdA.jpeg", "https://i.imgur.com/HU8XXBg.jpeg", "https://i.imgur.com/Y2cAV6n.jpeg", "https://i.imgur.com/Kp0zsBf.jpeg", "https://i.imgur.com/tWpZwuQ.jpeg", "https://i.imgur.com/LDwkpGr.jpeg", "https://i.imgur.com/IxnHyPW.jpeg", "https://i.imgur.com/Vq3axiB.jpeg", "https://i.imgur.com/wyq3nmd.jpeg", "https://i.imgur.com/TvDYzsl.jpeg"] },
    { name: 'OAKLEY SOCIAL', price: 64.00, images: ["https://i.imgur.com/DKOw12Y.jpeg", "https://i.imgur.com/vK61d4T.jpeg", "https://i.imgur.com/Hglqmk5.jpeg", "https://i.imgur.com/2nDBBpO.jpeg", "https://i.imgur.com/X6obvQF.jpeg"] },
    { name: 'ROLEX SUBMARINER', price: 29.00, images: ["https://i.imgur.com/NTYGHmW.jpeg", "https://i.imgur.com/eBwrYxt.jpeg", "https://i.imgur.com/yBlRbnb.jpeg", "https://i.imgur.com/xbVhVSg.jpeg", "https://i.imgur.com/CAmAVVH.jpeg", "https://i.imgur.com/fZ81tvs.jpeg"] },
    { name: 'POINTER SOCIAL', price: 55.00, images: ["https://i.imgur.com/ZckLypl.jpeg", "https://i.imgur.com/TJuzIHa.jpeg", "https://i.imgur.com/iohfL2S.jpeg", "https://i.imgur.com/JeMmNvh.jpeg", "https://i.imgur.com/Pn7Ucz8.jpeg", "https://i.imgur.com/MVhhxMn.jpeg", "https://i.imgur.com/zQeitk5.jpeg", "https://i.imgur.com/OSQY2gG.jpeg", "https://i.imgur.com/81JKf9M.jpeg", "https://i.imgur.com/pKYXDCU.jpeg", "https://i.imgur.com/r7fkNgJ.jpeg", "https://i.imgur.com/wehxivJ.jpeg", "https://i.imgur.com/at5shS1.jpeg", "https://i.imgur.com/DatPlOQ.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `relogio-social-${product.name.toLowerCase().replace(/ /g, '-')}-${pIndex}-${iIndex}`, supplierId: 5, name: `${product.name} #${iIndex + 1}`, category: 'Relógios Sociais', price: product.price, imageUrl: img, imageHint: 'social watch', isPromo: false, rating: 4.8, redirectUrl: accessoriesRedirectUrl }))),

  ...[
    { name: "BONÉ LACOSTE SPORT", price: 29.99, images: ["https://i.imgur.com/YpIW16d.jpeg", "https://i.imgur.com/X0G2Ba0.jpeg", "https://i.imgur.com/fHQwMmv.jpeg", "https://i.imgur.com/sw4uXlx.jpeg", "https://i.imgur.com/ALYCwhJ.jpeg", "https://i.imgur.com/WmDSSom.jpeg"]},
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `acessorio-bone-${pIndex}-${iIndex}`, supplierId: 8, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Bonés Premium', price: product.price, imageUrl: img, imageHint: 'cap', isPromo: true, rating: 4.9, redirectUrl: accessoriesRedirectUrl }))),

  // Street Wear
  ...[
    { name: "MOLETOM GOLA CARECA 3 CABOS", price: 39.99, images: ["https://i.imgur.com/Y0jjMDY.jpeg", "https://i.imgur.com/vumeEfm.jpeg", "https://i.imgur.com/nlll4nr.jpeg", "https://i.imgur.com/7i2ni78.jpeg", "https://i.imgur.com/sR8yZtO.jpeg", "https://i.imgur.com/PPJv5io.jpeg", "https://i.imgur.com/H8waNQL.jpeg", "https://i.imgur.com/Y1Gitp8.jpeg", "https://i.imgur.com/2258eZo.jpeg", "https://i.imgur.com/rKzgvO6.jpeg", "https://i.imgur.com/wN6r0cW.jpeg"] },
    { name: "MOLETOM CANGURU 3 CABOS", price: 45.99, images: ["https://i.imgur.com/qNZQlj6.jpeg", "https://i.imgur.com/ftzZzaH.jpeg", "https://i.imgur.com/RZKSNke.jpeg", "https://i.imgur.com/Hd2bzvs.jpeg", "https://i.imgur.com/5jlOq6p.jpeg", "https://i.imgur.com/0oDKwYr.jpeg", "https://i.imgur.com/ru6MYTc.jpeg", "https://i.imgur.com/txbKLeD.jpeg"] },
    { name: "SUÉTER AMERICANO", price: 49.99, images: ["https://i.imgur.com/62N9zmj.jpeg", "https://i.imgur.com/BX9tGEC.jpeg", "https://i.imgur.com/tosaVEu.jpeg", "https://i.imgur.com/ogb0Qpg.jpeg", "https://i.imgur.com/opYfHSS.jpeg", "https://i.imgur.com/PPKTXFh.jpeg", "https://i.imgur.com/La5wDKt.jpeg", "https://i.imgur.com/mqyZ0FY.jpeg", "https://i.imgur.com/0owchKM.jpeg", "https://i.imgur.com/vfgstuz.jpeg", "https://i.imgur.com/TIvimDN.jpeg", "https://i.imgur.com/g6Ve0Ir.jpeg", "https://i.imgur.com/cc38vxr.jpeg", "https://i.imgur.com/twqjmH5.jpeg", "https://i.imgur.com/97XZHtR.jpeg", "https://i.imgur.com/8OYrfEU.jpeg", "https://i.imgur.com/U53nv0s.jpeg", "https://i.imgur.com/m5uKNAV.jpeg", "https://i.imgur.com/jzIKWFx.jpeg", "https://i.imgur.com/SbpJNbP.jpeg", "https://i.imgur.com/CMg5dbs.jpeg", "https://i.imgur.com/BFExgGi.jpeg", "https://i.imgur.com/ftDUqFM.jpeg", "https://i.imgur.com/DvtfwIZ.jpeg", "https://i.imgur.com/USkgrhm.jpeg", "https://i.imgur.com/EDBj3vr.jpeg", "https://i.imgur.com/jeZ2ZbP.jpeg", "https://i.imgur.com/vLSvRPh.jpeg", "https://i.imgur.com/GSbqxLU.jpeg", "https://i.imgur.com/SDId2xN.jpeg", "https://i.imgur.com/R5rruzl.jpeg", "https://i.imgur.com/elbcavO.jpeg", "https://i.imgur.com/5XlVt17.jpeg", "https://i.imgur.com/hJByKsd.jpeg", "https://i.imgur.com/a9diQzM.jpeg", "https://i.imgur.com/FtHKR3D.jpeg", "https://i.imgur.com/ehXtIET.jpeg", "https://i.imgur.com/K6jHmh3.jpeg", "https://i.imgur.com/3D9QnJ5.jpeg", "https://i.imgur.com/N4SJczQ.jpeg", "https://i.imgur.com/NeoQdrs.jpeg"] },
    { name: "MOLETOM GOLA CARECA 2 CABOS", price: 34.99, images: ["https://i.imgur.com/dmcPVUX.jpeg", "https://i.imgur.com/y6MHzoR.jpeg", "https://i.imgur.com/UP05rzh.jpeg", "https://i.imgur.com/uZBXjE0.jpeg", "https://i.imgur.com/lGivx6N.jpeg", "https://i.imgur.com/HwCVyW7.jpeg", "https://i.imgur.com/PtZS6io.jpeg", "https://i.imgur.com/RpcojsI.jpeg", "https://i.imgur.com/aUT9Rng.jpeg", "https://i.imgur.com/5ps5kze.jpeg", "https://i.imgur.com/kcusyMr.jpeg", "https://i.imgur.com/M6ZF7zH.jpeg", "https://i.imgur.com/BZx1YDa.jpeg", "https://i.imgur.com/yO9ivrX.jpeg", "https://i.imgur.com/K4YC9Ia.jpeg", "https://i.imgur.com/IxQDwz3.jpeg", "https://i.imgur.com/P6pk4Xg.jpeg", "https://i.imgur.com/xK17xlJ.jpeg", "https://i.imgur.com/MY1czQ6.jpeg", "https://i.imgur.com/aXc7tfL.jpeg", "https://i.imgur.com/Mgneruz.jpeg", "https://i.imgur.com/fvzLPTO.jpeg", "https://i.imgur.com/4lPXi5B.jpeg", "https://i.imgur.com/1U98BzL.jpeg", "https://i.imgur.com/PglavmP.jpeg", "https://i.imgur.com/8FA2Jjq.jpeg", "https://i.imgur.com/09W9g3C.jpeg", "https://i.imgur.com/FcOmhrw.jpeg", "https://i.imgur.com/9ZHWHIq.jpeg"] },
    { name: "MOLETOM CANGURU 2 CABOS", price: 44.99, images: ["https://i.imgur.com/sLGx85P.jpeg", "https://i.imgur.com/AmHfnNg.jpeg", "https://i.imgur.com/0zNutQS.jpeg", "https://i.imgur.com/RcU7SHk.jpeg", "https://i.imgur.com/Qyt6iOt.jpeg", "https://i.imgur.com/AORXoDE.jpeg", "https://i.imgur.com/kFUbjlc.jpeg", "https://i.imgur.com/neIVVzC.jpeg", "https://i.imgur.com/zQv2QYD.jpeg", "https://i.imgur.com/88ZNpYa.jpeg", "https://i.imgur.com/cb3z1r6.jpeg", "https://i.imgur.com/89LNnrz.jpeg", "https://i.imgur.com/1epI3VE.jpeg", "https://i.imgur.com/Q2mUYtG.jpeg", "https://i.imgur.com/7UOCmZH.jpeg", "https://i.imgur.com/pgZOQxy.jpeg", "https://i.imgur.com/C8C1klk.jpeg", "https://i.imgur.com/9INcD0T.jpeg", "https://i.imgur.com/EGKxtSJ.jpeg", "https://i.imgur.com/foaDSPA.jpeg", "https://i.imgur.com/oSJcwvi.jpeg", "https://i.imgur.com/LXSuL3k.jpeg", "https://i.imgur.com/rNwfqC3.jpeg", "https://i.imgur.com/ZbElQfv.jpeg", "https://i.imgur.com/yPof18r.jpeg", "https://i.imgur.com/Bl8nsZw.jpeg", "https://i.imgur.com/ngwCru1.jpeg", "https://i.imgur.com/FihfSXv.jpeg", "https://i.imgur.com/MDQMZzc.jpeg", "https://i.imgur.com/YT3NpLF.jpeg", "https://i.imgur.com/VPuwmEC.jpeg", "https://i.imgur.com/nm340vX.jpeg", "https://i.imgur.com/boj4nok.jpeg", "https://i.imgur.com/4x6qlMq.jpeg", "https://i.imgur.com/tSrlW8P.jpeg", "https://i.imgur.com/QG2Jy2v.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `new-moletom-${pIndex}-${iIndex}`, supplierId: 6, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Blusas/Moletons', price: product.price, imageUrl: img, imageHint: 'clothing', isPromo: true, rating: 4.9, redirectUrl: newSupplierRedirectUrl }))),

  ...[
    { name: "OVERSIZED SUEDINE MARMORIZADA", price: 34.99, images: ["https://i.imgur.com/yLXeepr.jpeg", "https://i.imgur.com/5sMOjT7.jpeg", "https://i.imgur.com/O2SMZkM.jpeg", "https://i.imgur.com/mvFQjHK.jpeg", "https://i.imgur.com/2i3O8R4.jpeg", "https://i.imgur.com/5Q87wXT.jpeg", "https://i.imgur.com/1tDMSfx.jpeg", "https://i.imgur.com/se3CGdo.jpeg", "https://i.imgur.com/FjcfjHj.jpeg", "https://i.imgur.com/MX3f02g.jpeg"] },
    { name: "OVERSIZED STREETWEAR SUEDINE", price: 34.99, images: ["https://i.imgur.com/2S58DFe.jpeg", "https://i.imgur.com/2XM81DN.jpeg", "https://i.imgur.com/77z2ivL.jpeg", "https://i.imgur.com/iGqgciI.jpeg", "https://i.imgur.com/eVmBMPo.jpeg", "https://i.imgur.com/3TctqK1.jpeg", "https://i.imgur.com/Q9S2DUz.jpeg", "https://i.imgur.com/YgYsnEQ.jpeg", "https://i.imgur.com/nGW6qmr.jpeg", "https://i.imgur.com/j2KmRfb.jpeg", "https://i.imgur.com/qDZsUXz.jpeg", "https://i.imgur.com/E9yfTwM.jpeg", "https://i.imgur.com/OQ9FiEp.jpeg", "https://i.imgur.com/PSrFMbt.jpeg", "https://i.imgur.com/BfpaT6r.jpeg", "https://i.imgur.com/4R7yCm5.jpeg", "https://i.imgur.com/f3O6fkl.jpeg", "https://i.imgur.com/O8jGy5q.jpeg", "https://i.imgur.com/x9FLgZY.jpeg", "https://i.imgur.com/HM9jgsr.jpeg", "https://i.imgur.com/mk56gHl.jpeg", "https://i.imgur.com/i8R3s35.jpeg", "https://i.imgur.com/vkt5MoT.jpeg", "https://i.imgur.com/fBDNwvM.jpeg", "https://i.imgur.com/WwjTW4X.jpeg", "https://i.imgur.com/j7mH5kt.jpeg", "https://i.imgur.com/azQmOfi.jpeg", "https://i.imgur.com/hFwnrad.jpeg", "https://i.imgur.com/AtFj0NE.jpeg", "https://i.imgur.com/yQgidTf.jpeg", "https://i.imgur.com/zxjF7Ig.jpeg", "https://i.imgur.com/TDhY9cO.jpeg", "https://i.imgur.com/6SZSteY.jpeg", "https://i.imgur.com/uoaHqty.jpeg", "https://i.imgur.com/BREpNkp.jpeg", "https://i.imgur.com/S4ICnFt.jpeg", "https://i.imgur.com/dcEUIaZ.jpeg", "https://i.imgur.com/xyaKqMZ.jpeg", "https://i.imgur.com/e5jmPLn.jpeg", "https://i.imgur.com/7138I8d.jpeg", "https://i.imgur.com/zx48988.jpeg", "https://i.imgur.com/z65KaY2.jpeg", "https://i.imgur.com/sxfjYEg.jpeg", "https://i.imgur.com/cqtgXfd.jpeg", "https://i.imgur.com/CITdrNX.jpeg", "https://i.imgur.com/RvzmMJZ.jpeg"] },
    { name: "CAMISA NA CAIXA ORIGINAL", price: 37.99, images: ["https://i.imgur.com/bA7xPvS.jpeg", "https://i.imgur.com/nCjRKLH.jpeg", "https://i.imgur.com/wQRYHK3.jpeg", "https://i.imgur.com/Xi8SNsI.jpeg"] },
    { name: "OLD MONEY CROCHE CONJUNTO", price: 75.99, images: ["https://i.imgur.com/SSjs0lJ.jpeg", "https://i.imgur.com/8l3G31Y.jpeg", "https://i.imgur.com/REVl6qi.jpeg", "https://i.imgur.com/kdXYvcv.jpeg", "https://i.imgur.com/VXKGuUD.jpeg", "https://i.imgur.com/UNPkUAY.jpeg", "https://i.imgur.com/QRNCXNb.jpeg", "https://i.imgur.com/ejpgIjd.jpeg"] },
    { name: "PERUANA ELASTANO", price: 27.99, images: ["https://i.imgur.com/zhhAIPV.jpeg", "https://i.imgur.com/RXqpUTI.jpeg", "https://i.imgur.com/Rw4nX4T.jpeg", "https://i.imgur.com/1IICMkv.jpeg", "https://i.imgur.com/hfNp51y.jpeg", "https://i.imgur.com/bWitovU.jpeg", "https://i.imgur.com/NPbqOZ9.jpeg", "https://i.imgur.com/SCVcSQp.jpeg", "https://i.imgur.com/82CRQ8C.jpeg", "https://i.imgur.com/ca4W1Qn.jpeg", "https://i.imgur.com/YCWtM3l.jpeg", "https://i.imgur.com/qi59iK8.jpeg", "https://i.imgur.com/SfjE4VK.jpeg", "https://i.imgur.com/l0lJ00G.jpeg", "https://i.imgur.com/O6aQAzS.jpeg", "https://i.imgur.com/Qux1Zll.jpeg", "https://i.imgur.com/P9RJ3tX.jpeg", "https://i.imgur.com/2fJZaEe.jpeg", "https://i.imgur.com/RHhkBgH.jpeg"] },
    { name: "linha premiuim", price: 19.99, images: ["https://i.imgur.com/hrnNSSw.jpeg", "https://i.imgur.com/twUGTdL.jpeg", "https://i.imgur.com/wwglGpn.jpeg", "https://i.imgur.com/3emcxzS.jpeg", "https://i.imgur.com/Xh6ucns.jpeg", "https://i.imgur.com/nbRbMLt.jpeg", "https://i.imgur.com/YSADc8p.jpeg", "https://i.imgur.com/VOp8bG4.jpeg", "https://i.imgur.com/g5fUvpE.jpeg", "https://i.imgur.com/CUf2Nf5.jpeg", "https://i.imgur.com/KyVcQ9U.jpeg", "https://i.imgur.com/U2Xq34r.jpeg", "https://i.imgur.com/tFJGtzJ.jpeg", "https://i.imgur.com/DCH9X5h.jpeg", "https://i.imgur.com/xffbodS.jpeg", "https://i.imgur.com/qld2bep.jpeg", "https://i.imgur.com/0Q5Ucmu.jpeg", "https://i.imgur.com/4hOgfrn.jpeg", "https://i.imgur.com/mQDoZft.jpeg", "https://i.imgur.com/qi7FKQI.jpeg", "https://i.imgur.com/9MHDlbx.jpeg", "https://i.imgur.com/7gSRqP0.jpeg", "https://i.imgur.com/ytXoKOh.jpeg", "https://i.imgur.com/TldTdTy.jpeg", "https://i.imgur.com/Hs6beQu.jpeg", "https://i.imgur.com/wmJpWlJ.jpeg", "https://i.imgur.com/iElPeQE.jpeg", "https://i.imgur.com/iaHWDC6.jpeg", "https://i.imgur.com/XvlJX7M.jpeg", "https://i.imgur.com/k3XqGca.jpeg"] },
    { name: "CAMISA OVERSIZED STREETWEAR", price: 22.99, images: ["https://i.imgur.com/vNpKrxz.jpeg", "https://i.imgur.com/tG33bfM.jpeg", "https://i.imgur.com/mOe4kwO.jpeg", "https://i.imgur.com/HZWsGgY.jpeg", "https://i.imgur.com/4oSKFAb.jpeg", "https://i.imgur.com/zRtYYQj.jpeg", "https://i.imgur.com/aPgcnFg.jpeg", "https://i.imgur.com/4Q0nRCv.jpeg", "https://i.imgur.com/jlo008z.jpeg", "https://i.imgur.com/92ifHK9.jpeg", "https://i.imgur.com/Lzj0N5W.jpeg", "https://i.imgur.com/stFOgna.jpeg", "https://i.imgur.com/Z6atPDq.jpeg", "https://i.imgur.com/V3pCFM5.jpeg", "https://i.imgur.com/MY6OYYK.jpeg", "https://i.imgur.com/o2Nqbp9.jpeg", "https://i.imgur.com/BAi57v7.jpeg", "https://i.imgur.com/7fibjwo.jpeg", "https://i.imgur.com/0itwSGS.jpeg", "https://i.imgur.com/ZtoUwdt.jpeg", "https://i.imgur.com/1kBsayH.jpeg", "https://i.imgur.com/DILGf1f.jpeg", "https://i.imgur.com/8Efj1AK.jpeg", "https://i.imgur.com/4LWBml6.jpeg", "https://i.imgur.com/gJgaGUe.jpeg", "https://i.imgur.com/ThY4zis.jpeg", "https://i.imgur.com/dK1snXO.jpeg", "https://i.imgur.com/lmCmKQH.jpeg", "https://i.imgur.com/pKnb0mm.jpeg", "https://i.imgur.com/JG2aLo8.jpeg", "https://i.imgur.com/5iuDok3.jpeg", "https://i.imgur.com/suOrVwm.jpeg", "https://i.imgur.com/K4yqYfh.jpeg", "https://i.imgur.com/3HD02AW.jpeg", "https://i.imgur.com/RkhtHrv.jpeg", "https://i.imgur.com/1AYAV8O.jpeg", "https://i.imgur.com/uSm4IZx.jpeg", "https://i.imgur.com/sebhkl8.jpeg", "https://i.imgur.com/Z9pAc5l.jpeg"] },
    { name: "CAMISA DRYFIT", price: 18.99, images: ["https://i.imgur.com/AOVjVIf.jpeg", "https://i.imgur.com/B6LUJSK.jpeg", "https://i.imgur.com/hUvpteE.jpeg", "https://i.imgur.com/R5HbrqI.jpeg", "https://i.imgur.com/a1xtFvM.jpeg", "https://i.imgur.com/wEYO7o4.jpeg", "https://i.imgur.com/BB7ySMF.jpeg", "https://i.imgur.com/OAZ84WR.jpeg", "https://i.imgur.com/ibUucat.jpeg"] },
    { name: "REGATA MACHÃO OVERSIZED SUEDINE", price: 32.99, images: ["https://i.imgur.com/TX3Z5ai.jpeg", "https://i.imgur.com/JJJur77.jpeg", "https://i.imgur.com/QamstBq.jpeg", "https://i.imgur.com/iGgJvH4.jpeg", "https://i.imgur.com/l3XpOli.jpeg", "https://i.imgur.com/IZzruBQ.jpeg"] },
    { name: "CAMISA PERUANA COTTON PIMA", price: 26.99, images: ["https://i.imgur.com/DmEawHT.jpeg", "https://i.imgur.com/4rEZvdI.jpeg", "https://i.imgur.com/WP31uFK.jpeg", "https://i.imgur.com/tT9H9Yn.jpeg", "https://i.imgur.com/Gt74gcY.jpeg", "https://i.imgur.com/xZVZW0i.jpeg", "https://i.imgur.com/9nqQejr.jpeg", "https://i.imgur.com/hAhdSt6.jpeg", "https://i.imgur.com/nsXxJtl.jpeg", "https://i.imgur.com/pkYfUxS.jpeg", "https://i.imgur.com/zln1OYn.jpeg", "https://i.imgur.com/eTR6B1k.jpeg", "https://i.imgur.com/NoKLn2s.jpeg", "https://i.imgur.com/DSc99Ph.jpeg", "https://i.imgur.com/YMMAr9s.jpeg", "https://i.imgur.com/MQvsI8Q.jpeg", "https://i.imgur.com/D3atnYH.jpeg", "https://i.imgur.com/gI9SNw4.jpeg", "https://i.imgur.com/G11WrA2.jpeg", "https://i.imgur.com/wCRq8bi.jpeg", "https://i.imgur.com/VqOAyKa.jpeg", "https://i.imgur.com/NbLhxfB.jpeg", "https://i.imgur.com/5ajQmIn.jpeg", "https://i.imgur.com/KanYbEO.jpeg", "https://i.imgur.com/yzg9B2e.jpeg", "https://i.imgur.com/w4zD5A1.jpeg", "https://i.imgur.com/wIcY9l1.jpeg", "https://i.imgur.com/pNZmw9u.jpeg", "https://i.imgur.com/6cTPLiq.jpeg", "https://i.imgur.com/lz7rB8w.jpeg", "https://i.imgur.com/fnwS9zG.jpeg", "https://i.imgur.com/Soxp8Af.jpeg", "https://i.imgur.com/FV21NuL.jpeg", "https://i.imgur.com/FSeaC5t.jpeg", "https://i.imgur.com/y4D9ftV.jpeg", "https://i.imgur.com/QkdlPHS.jpeg", "https://i.imgur.com/F3DnW5l.jpeg", "https://i.imgur.com/GuEy9cQ.jpeg", "https://i.imgur.com/Xh6dYUH.jpeg", "https://i.imgur.com/uWqX1iT.jpeg", "https://i.imgur.com/kcIisXw.jpeg", "https://i.imgur.com/rR5dVNV.jpeg", "https://i.imgur.com/OfCayHq.jpeg", "https://i.imgur.com/607UlVB.jpeg", "https://i.imgur.com/B65PY6x.jpeg", "https://i.imgur.com/w7bENIt.jpeg", "https://i.imgur.com/skFn5HS.jpeg", "https://i.imgur.com/VGxb8NG.jpeg", "https://i.imgur.com/OojR3Wv.jpeg", "https://i.imgur.com/hLUBXe9.jpeg", "https://i.imgur.com/OHoiH4F.jpeg"] },
    { name: "CAMISA MALHA EGÍPCIA", price: 34.99, images: ["https://i.imgur.com/3v5ksXC.jpeg", "https://i.imgur.com/35c2hMM.jpeg", "https://i.imgur.com/yqVLN4B.jpeg", "https://i.imgur.com/L81tXtK.jpeg", "https://i.imgur.com/tqdt6wC.jpeg", "https://i.imgur.com/KQQr45J.jpeg", "https://i.imgur.com/WTA3Qzj.jpeg", "https://i.imgur.com/rAJBG17.jpeg", "https://i.imgur.com/lFKmItm.jpeg", "https://i.imgur.com/89mYJaE.jpeg", "https://i.imgur.com/LJbXZHF.jpeg", "https://i.imgur.com/FhKI1tN.jpeg", "https://i.imgur.com/xmwkt2k.jpeg", "https://i.imgur.com/lZYYobA.jpeg", "https://i.imgur.com/heDan3z.jpeg", "https://i.imgur.com/Hp35wvd.jpeg", "https://i.imgur.com/x9fiqG4.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `new-camisa-${pIndex}-${iIndex}`, supplierId: 6, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Camisas/Polos', price: product.price, imageUrl: img, imageHint: 'clothing', isPromo: true, rating: 4.8, redirectUrl: newSupplierRedirectUrl }))),

  ...[
    { name: "CALÇA JOGGER PREMIUM", price: 44.99, images: ["https://i.imgur.com/umxabqk.jpeg", "https://i.imgur.com/x3FbQvK.jpeg", "https://i.imgur.com/MP0Vbzm.jpeg", "https://i.imgur.com/GhlZie3.jpeg", "https://i.imgur.com/SuHLFMB.jpeg", "https://i.imgur.com/XQ02gJB.jpeg", "https://i.imgur.com/OQaS5UD.jpeg"] },
    { name: "CALÇA JEANS JOGADOR", price: 79.99, images: ["https://i.imgur.com/OmihxSQ.jpeg", "https://i.imgur.com/0A7aYgX.jpeg", "https://i.imgur.com/fXSgDmr.jpeg", "https://i.imgur.com/ZyKmcRC.jpeg", "https://i.imgur.com/5mAePmf.jpeg", "https://i.imgur.com/5mAmoSr.jpeg", "https://i.imgur.com/B5uE0kd.jpeg", "https://i.imgur.com/mTahPT7.jpeg"] },
    { name: "SHORT SARJA", price: 36.99, images: ["https://i.imgur.com/u1IaTB2.jpeg", "https://i.imgur.com/AUtmyN9.jpeg", "https://i.imgur.com/xd9RJED.jpeg", "https://i.imgur.com/W9TIUqB.jpeg", "https://i.imgur.com/NYwdPUp.jpeg", "https://i.imgur.com/R3VFJve.jpeg", "https://i.imgur.com/AI0qalP.jpeg", "https://i.imgur.com/JdWHhPe.jpeg", "https://i.imgur.com/gFlrMVg.jpeg", "https://i.imgur.com/CJcIVtE.jpeg", "https://i.imgur.com/CBHp9zV.jpeg", "https://i.imgur.com/Lnox6NJ.jpeg", "https://i.imgur.com/Y5n0Fgp.jpeg", "https://i.imgur.com/YQ0idrL.jpeg"] },
    { name: "SHORT CARGO PREMIUM", price: 32.99, images: ["https://i.imgur.com/exHewa5.jpeg", "https://i.imgur.com/nW5SYTC.jpeg", "https://i.imgur.com/Hzyiydd.jpeg", "https://i.imgur.com/M6CWMtV.jpeg", "https://i.imgur.com/dMZGKDC.jpeg", "https://i.imgur.com/2xKT4r8.jpeg", "https://i.imgur.com/0IZXnQo.jpeg", "https://i.imgur.com/Kq9kHnH.jpeg", "https://i.imgur.com/aNViHTD.jpeg", "https://i.imgur.com/wIGDelI.jpeg"] },
    { name: "BERMUDA JEANS PREMIUM", price: 33.99, images: ["https://i.imgur.com/4yGmcDa.jpeg", "https://i.imgur.com/DMCKRWi.jpeg", "https://i.imgur.com/boJbQqW.jpeg", "https://i.imgur.com/Fjy1GsL.jpeg", "https://i.imgur.com/rWB5TPo.jpeg", "https://i.imgur.com/HVplsUp.jpeg", "https://i.imgur.com/k0vzXjZ.jpeg", "https://i.imgur.com/n5CaSoV.jpeg", "https://i.imgur.com/mLhFGj5.jpeg"] },
    { name: "BERMUDA JEANS JOGADOR", price: 37.99, images: ["https://i.imgur.com/VLzxuNB.jpeg", "https://i.imgur.com/2lqQCEB.jpeg", "https://i.imgur.com/rPRxFzL.jpeg", "https://i.imgur.com/97oDjGR.jpeg", "https://i.imgur.com/q2mjOOU.jpeg", "https://i.imgur.com/kXGHQSl.jpeg", "https://i.imgur.com/DNZMdcO.jpeg", "https://i.imgur.com/b7uNPyA.jpeg", "https://i.imgur.com/6g2KbJN.jpeg", "https://i.imgur.com/cFepL8n.jpeg", "https://i.imgur.com/PSJys83.jpeg", "https://i.imgur.com/PawsSAB.jpeg", "https://i.imgur.com/vJ76wVI.jpeg", "https://i.imgur.com/7KimcvW.jpeg", "https://i.imgur.com/eUEWIWi.jpeg", "https://i.imgur.com/k0NaWY8.jpeg", "https://i.imgur.com/YWe6b1O.jpeg", "https://i.imgur.com/4NUR9i8.jpeg", "https://i.imgur.com/lZibLCY.jpeg", "https://i.imgur.com/FxgYbPb.jpeg", "https://i.imgur.com/ZZ6huzu.jpeg", "https://i.imgur.com/KAC1ids.jpeg", "https://i.imgur.com/szCYCKD.jpeg", "https://i.imgur.com/D39vkQ6.jpeg", "https://i.imgur.com/RDMJ5x2.jpeg"] },
    { name: "BERMUDA SARJA PREMIUM", price: 34.99, images: ["https://i.imgur.com/MXW23hd.jpeg", "https://i.imgur.com/wk6AkzX.jpeg", "https://i.imgur.com/zNGGY0s.jpeg", "https://i.imgur.com/YQ26j81.jpeg", "https://i.imgur.com/a5VpzHa.jpeg", "https://i.imgur.com/Bi526pi.jpeg", "https://i.imgur.com/Gdb1CZp.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `new-calca-${pIndex}-${iIndex}`, supplierId: 6, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Calças/Bermudas/Shorts', price: product.price, imageUrl: img, imageHint: 'clothing', isPromo: true, rating: 4.8, redirectUrl: newSupplierRedirectUrl }))),

  ...[
    { name: "KIT CUECA", price: 30.50, images: ["https://i.imgur.com/Xb3MGnT.jpeg", "https://i.imgur.com/jDFZFzV.jpeg", "https://i.imgur.com/iDXoi9f.jpeg", "https://i.imgur.com/ngJbxBX.jpeg", "https://i.imgur.com/jkHC1tZ.jpeg", "https://i.imgur.com/6zPn7Gp.jpeg", "https://i.imgur.com/Izg1xQs.jpeg", "https://i.imgur.com/TgPE8f8.jpeg", "https://i.imgur.com/6w4W4sd.jpeg", "https://i.imgur.com/depcPBV.jpeg", "https://i.imgur.com/FlYffjs.jpeg", "https://i.imgur.com/bFo7Pky.jpeg", "https://i.imgur.com/0aX9RCr.jpeg", "https://i.imgur.com/o4iB2L0.jpeg", "https://i.imgur.com/Jj8tP0j.jpeg", "https://i.imgur.com/rnQM8BB.jpeg", "https://i.imgur.com/IvIBXI6.jpeg", "https://i.imgur.com/l3TL3Vi.jpeg", "https://i.imgur.com/bYf1CkC.jpeg", "https://i.imgur.com/sYmCsbM.jpeg", "https://i.imgur.com/BoLbex3.jpeg", "https://i.imgur.com/LcSyzzx.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `new-cueca-${pIndex}-${iIndex}`, supplierId: 6, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Cuecas', price: product.price, imageUrl: img, imageHint: 'underwear', isPromo: false, rating: 4.6, redirectUrl: newSupplierRedirectUrl }))),

  ...[
    { name: "MEIAS CANO SOQUETE", price: 5.00, images: ["https://i.imgur.com/I5qQ5tG.jpeg", "https://i.imgur.com/sKeSbO3.jpeg", "https://i.imgur.com/UYEIJyt.jpeg", "https://i.imgur.com/4CkYu2o.jpeg", "https://i.imgur.com/h6LOfGX.jpeg", "https://i.imgur.com/Rf083Pb.jpeg", "https://i.imgur.com/mofQpAw.jpeg", "https://i.imgur.com/mKs8Qg0.jpeg", "https://i.imgur.com/0c6lx6s.jpeg", "https://i.imgur.com/CYOnuvS.jpeg", "https://i.imgur.com/0vReBE0.jpeg", "https://i.imgur.com/H3wwWJS.jpeg"] },
  ].flatMap((product, pIndex) => product.images.map((img, iIndex) => ({ id: `new-meia-${pIndex}-${iIndex}`, supplierId: 6, name: `${product.name} ${product.images.length > 1 ? iIndex + 1 : ''}`, category: 'Meias', price: product.price, imageUrl: img, imageHint: 'socks', isPromo: false, rating: 4.5, redirectUrl: newSupplierRedirectUrl }))),


  // Street Wear - SSCONFECÇÔES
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
  
  // Eletrônicos
  { id: 'redmi-a5-1', supplierId: 9, name: "Redmi A5 64/3", category: "Celulares Xiaomi", price: 471.65, imageUrl: "https://i.imgur.com/iUTCwUf.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-a5-2', supplierId: 9, name: "Redmi A5 128/4", category: "Celulares Xiaomi", price: 520.35, imageUrl: "https://i.imgur.com/iUTCwUf.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-14c-1', supplierId: 9, name: "Redmi 14C 128/4", category: "Celulares Xiaomi", price: 612.31, imageUrl: "https://i.imgur.com/Aai9ta0.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-14c-2', supplierId: 9, name: "Redmi 14C 128/6", category: "Celulares Xiaomi", price: 623.13, imageUrl: "https://i.imgur.com/Aai9ta0.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-13x-1', supplierId: 9, name: "Redmi 13x 256/8", category: "Celulares Xiaomi", price: 707.28, imageUrl: "https://i.imgur.com/ivpHEJ1.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-15c-1', supplierId: 9, name: "Redmi 15C 128/4", category: "Celulares Xiaomi", price: 731.33, imageUrl: "https://i.imgur.com/lO097Mn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-15c-2', supplierId: 9, name: "Redmi 15C 256/4", category: "Celulares Xiaomi", price: 754.97, imageUrl: "https://i.imgur.com/lO097Mn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-15c-3', supplierId: 9, name: "Redmi 15C 256/8", category: "Celulares Xiaomi", price: 812.48, imageUrl: "https://i.imgur.com/lO097Mn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-15-1', supplierId: 9, name: "Redmi 15 128/6", category: "Celulares Xiaomi", price: 812.48, imageUrl: "https://i.imgur.com/lO097Mn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-15-2', supplierId: 9, name: "Redmi 15 256/8", category: "Celulares Xiaomi", price: 885.22, imageUrl: "https://i.imgur.com/lO097Mn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'note-13-pro-1', supplierId: 9, name: "Note 13 Pro 256/8 5G", category: "Celulares Xiaomi", price: 1177.36, imageUrl: "https://i.imgur.com/JOJEDNe.jpeg", imageHint: 'smartphone', isPromo: true, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-1', supplierId: 9, name: "Note 14 128/6", category: "Celulares Xiaomi", price: 812.48, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-2', supplierId: 9, name: "Note 14 256/8", category: "Celulares Xiaomi", price: 920.68, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14s-1', supplierId: 9, name: "Note 14S 256/8", category: "Celulares Xiaomi", price: 1071.16, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14s-2', supplierId: 9, name: "Note 14S 512/12", category: "Celulares Xiaomi", price: 1288.56, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-5g-1', supplierId: 9, name: "Note 14 256/8 5G", category: "Celulares Xiaomi", price: 1171.74, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-4g-1', supplierId: 9, name: "Note 14 Pro 256/8 4G", category: "Celulares Xiaomi", price: 1166.12, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-4g-2', supplierId: 9, name: "Note 14 Pro 512/12 4G", category: "Celulares Xiaomi", price: 1431.42, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-5g-1', supplierId: 9, name: "Note 14 Pro 256/8 5G", category: "Celulares Xiaomi", price: 1421.18, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-5g-2', supplierId: 9, name: "Note 14 Pro 512/12 5G", category: "Celulares Xiaomi", price: 1670.07, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-plus-1', supplierId: 9, name: "Note 14 Pro+ 512/12 5G Roxo", category: "Celulares Xiaomi", price: 1942.17, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'note-14-pro-plus-2', supplierId: 9, name: "Note 14 Pro+ 512/12 5G Preto", category: "Celulares Xiaomi", price: 1969.22, imageUrl: "https://i.imgur.com/0fOinsc.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'xiaomi-14t-1', supplierId: 9, name: "Xiaomi 14T 512/12", category: "Celulares Xiaomi", price: 2396.20, imageUrl: "https://i.imgur.com/Oac394E.jpeg", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-c61-1', supplierId: 9, name: "Poco C61 128/4", category: "Celulares Xiaomi", price: 450.00, imageUrl: "https://i.imgur.com/QweKYlA.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.4, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-c71-1', supplierId: 9, name: "Poco C71 128/4", category: "Celulares Xiaomi", price: 520.35, imageUrl: "https://i.imgur.com/i8vKeFe.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-c75-1', supplierId: 9, name: "Poco C75 8/256", category: "Celulares Xiaomi", price: 709.28, imageUrl: "https://i.imgur.com/XYlE1On.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-c85-1', supplierId: 9, name: "Poco C85 128/6", category: "Celulares Xiaomi", price: 715.51, imageUrl: "https://i.imgur.com/7QbaqNy.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-c85-2', supplierId: 9, name: "Poco C85 256/8", category: "Celulares Xiaomi", price: 844.94, imageUrl: "https://i.imgur.com/7QbaqNy.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-1', supplierId: 9, name: "Poco X7 512/12 Verde", category: "Celulares Xiaomi", price: 1460.68, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-2', supplierId: 9, name: "Poco X7 512/12 Silver/Preto", category: "Celulares Xiaomi", price: 1471.50, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-3', supplierId: 9, name: "Poco X7 256/8", category: "Celulares Xiaomi", price: 1271.92, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-pro-1', supplierId: 9, name: "Poco X7 Pro 256/8", category: "Celulares Xiaomi", price: 1533.01, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-pro-2', supplierId: 9, name: "Poco X7 Pro 512/12 Yellow", category: "Celulares Xiaomi", price: 1816.74, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-pro-3', supplierId: 9, name: "Poco X7 Pro 512/12 Verde", category: "Celulares Xiaomi", price: 1794.10, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-pro-4', supplierId: 9, name: "Poco X7 Pro 512/12 Preto", category: "Celulares Xiaomi", price: 1794.10, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-x7-pro-5', supplierId: 9, name: "Poco X7 Pro 512/12 sem carregador", category: "Celulares Xiaomi", price: 1772.46, imageUrl: "https://i.imgur.com/Zg9kHw6.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-m6-1', supplierId: 9, name: "Poco M6 128/4", category: "Celulares Xiaomi", price: 616.21, imageUrl: "https://i.imgur.com/2y2GwmI.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-m6-2', supplierId: 9, name: "Poco M6 256/8", category: "Celulares Xiaomi", price: 721.51, imageUrl: "https://i.imgur.com/2y2GwmI.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-m7-pro-1', supplierId: 9, name: "Poco M7 Pro 256/8 5G", category: "Celulares Xiaomi", price: 1031.88, imageUrl: "https://i.imgur.com/R2x0LOi.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-m7-pro-2', supplierId: 9, name: "Poco M7 Pro 256/12 5G", category: "Celulares Xiaomi", price: 1119.85, imageUrl: "https://i.imgur.com/R2x0LOi.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-m7-pro-3', supplierId: 9, name: "Poco M7 Pro 512/12", category: "Celulares Xiaomi", price: 1223.43, imageUrl: "https://i.imgur.com/R2x0LOi.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-f7-1', supplierId: 9, name: "Poco F7 256/12", category: "Celulares Xiaomi", price: 1993.46, imageUrl: "https://i.imgur.com/sQ5BUmO.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-f7-2', supplierId: 9, name: "Poco F7 512/12", category: "Celulares Xiaomi", price: 2169.98, imageUrl: "https://i.imgur.com/sQ5BUmO.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-f7-pro-1', supplierId: 9, name: "Poco F7 Pro 512/12", category: "Celulares Xiaomi", price: 2633.84, imageUrl: "https://i.imgur.com/sQ5BUmO.jpeg", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'poco-f7-ultra-1', supplierId: 9, name: "Poco F7 Ultra 512/16", category: "Celulares Xiaomi", price: 3443.15, imageUrl: "https://i.imgur.com/sQ5BUmO.jpeg", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  // Celulares Honor
  { id: 'honor-5xb-plus-1', supplierId: 9, name: "Honor 5XB Plus 256/4", category: "Celulares Honor", price: 606.00, imageUrl: "https://i.imgur.com/AuiYySn.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'honor-x7c-1', supplierId: 9, name: "Honor X7C 256", category: "Celulares Honor", price: 930.00, imageUrl: "https://i.imgur.com/m7AMTav.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'honor-magic-7-lite-1', supplierId: 9, name: "Honor Magic 7 Lite 512/12", category: "Celulares Honor", price: 1889.00, imageUrl: "https://i.imgur.com/i5EpJIx.png", imageHint: 'smartphone', isPromo: true, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  // Celulares Motorola
  { id: 'moto-e15-1', supplierId: 9, name: "Moto E15 64", category: "Celulares Motorola", price: 498.00, imageUrl: "https://i.imgur.com/mWcu7A5.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.3, redirectUrl: electronicsRedirectUrl },
  { id: 'moto-g05-1', supplierId: 9, name: "Moto G05 128", category: "Celulares Motorola", price: 574.00, imageUrl: "https://i.imgur.com/XVU4MHW.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.4, redirectUrl: electronicsRedirectUrl },
  { id: 'moto-g15-power-1', supplierId: 9, name: "Moto G15 Power 256/8", category: "Celulares Motorola", price: 849.00, imageUrl: "https://i.imgur.com/HRsnfmX.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  // Robôs Aspiradores
  { id: 'robo-s20-plus-1', supplierId: 9, name: "Robo S20+", category: "Robôs Aspiradores", price: 1875.00, imageUrl: "https://i.imgur.com/PRJP0vu.jpeg", imageHint: 'robot vacuum', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'robo-x20-pro-1', supplierId: 9, name: "Robo X20 Pro", category: "Robôs Aspiradores", price: 2361.00, imageUrl: "https://i.imgur.com/PAyIUG3.jpeg", imageHint: 'robot vacuum', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'xiaomi-3-lite-1', supplierId: 9, name: "Xiaomi 3 Lite", category: "Robôs Aspiradores", price: 1848.00, imageUrl: "https://i.imgur.com/iz8vIAH.jpeg", imageHint: 'robot vacuum', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'xiaomi-4-lite-1', supplierId: 9, name: "Xiaomi 4 Lite", category: "Robôs Aspiradores", price: 1551.00, imageUrl: "https://i.imgur.com/kqHEXAa.jpeg", imageHint: 'robot vacuum', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'xiaomi-4-1', supplierId: 9, name: "Xiaomi 4", category: "Robôs Aspiradores", price: 1848.00, imageUrl: "https://i.imgur.com/kqHEXAa.jpeg", imageHint: 'robot vacuum', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  // Celulares OPPO
  { id: 'oppo-a40-1', supplierId: 9, name: "OPPO A40 256/4", category: "Celulares OPPO", price: 736.00, imageUrl: "https://i.imgur.com/IocWHir.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'oppo-a60-1', supplierId: 9, name: "OPPO A60 256", category: "Celulares OPPO", price: 975.00, imageUrl: "https://i.imgur.com/Oe7Eh73.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'oppo-reno-13-1', supplierId: 9, name: "OPPO Reno 13 512/12 5G", category: "Celulares OPPO", price: 2604.00, imageUrl: "https://i.imgur.com/AMnP1IC.jpeg", imageHint: 'smartphone', isPromo: true, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  // Caixas de Som
  { id: 'boombox-3-1', supplierId: 9, name: "Boombox 3", category: "Caixas de Som", price: 1713.00, imageUrl: "https://i.imgur.com/9GMDJyd.jpeg", imageHint: 'speaker', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'party-box-120-1', supplierId: 9, name: "Party Box 120", category: "Caixas de Som", price: 1470.00, imageUrl: "https://i.imgur.com/a28xzRZ.jpeg", imageHint: 'speaker', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'party-box-encore-1', supplierId: 9, name: "Party Box Encore", category: "Caixas de Som", price: 1551.00, imageUrl: "https://i.imgur.com/ChrKXny.jpeg", imageHint: 'speaker', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  // Video Games
  { id: 'nintendo-switch-2-1', supplierId: 9, name: "Nintendo Switch 2", category: "Video Games", price: 3043.00, imageUrl: "https://i.imgur.com/EkFYG9I.png", imageHint: 'console', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'ps5-1', supplierId: 9, name: "PS5 Físico 1TB", category: "Video Games", price: 2901.00, imageUrl: "https://i.imgur.com/bbKIE3X.jpeg", imageHint: 'console', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  // Apple Watches
  { id: 'apple-watch-se-40-1', supplierId: 9, name: "SE 40mm Silver/Blue", category: "Apple Watches", price: 1173.00, imageUrl: "https://i.imgur.com/7lgkcAi.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-se-40-2', supplierId: 9, name: "SE 40mm Preto", category: "Apple Watches", price: 1173.00, imageUrl: "https://i.imgur.com/7lgkcAi.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-se-40-3', supplierId: 9, name: "SE 40mm Starlight", category: "Apple Watches", price: 1200.00, imageUrl: "https://i.imgur.com/7lgkcAi.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-44-1', supplierId: 9, name: "44mm Starlight", category: "Apple Watches", price: 1335.00, imageUrl: "https://i.imgur.com/FBYhwEI.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-44-2', supplierId: 9, name: "44mm", category: "Apple Watches", price: 1335.00, imageUrl: "https://i.imgur.com/FBYhwEI.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-s10-1', supplierId: 9, name: "Série 10 42mm Preto", category: "Apple Watches", price: 1878.00, imageUrl: "https://i.imgur.com/DWzHET6.jpeg", imageHint: 'smartwatch', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-s10-2', supplierId: 9, name: "Série 10 46mm Rose Gold", category: "Apple Watches", price: 2037.00, imageUrl: "https://i.imgur.com/DWzHET6.jpeg", imageHint: 'smartwatch', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-s10-3', supplierId: 9, name: "Série 10 46mm Preto", category: "Apple Watches", price: 2064.00, imageUrl: "https://i.imgur.com/DWzHET6.jpeg", imageHint: 'smartwatch', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-s9-1', supplierId: 9, name: "Série 9 41mm Red", category: "Apple Watches", price: 1686.00, imageUrl: "https://i.imgur.com/iQM9FtH.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-ultra-1', supplierId: 9, name: "Ultra Black Blue", category: "Apple Watches", price: 3927.00, imageUrl: "https://i.imgur.com/165cRHa.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'apple-watch-ultra-2', supplierId: 9, name: "Ultra White", category: "Apple Watches", price: 3975.00, imageUrl: "https://i.imgur.com/OzxtPp2.jpeg", imageHint: 'smartwatch', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  // Tablets Samsung
  { id: 'samsung-tab-a9-1', supplierId: 9, name: "Galaxy Tab A9 128/8", category: "Tablets Samsung", price: 822.00, imageUrl: "https://i.imgur.com/y3ves3k.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  // Tablets Xiaomi
  { id: 'poco-pad-1', supplierId: 9, name: "Poco Pad 256", category: "Tablets Xiaomi", price: 1470.00, imageUrl: "https://i.imgur.com/fvq8TO5.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-pad-7-1', supplierId: 9, name: "Redmi Pad 7 256/8", category: "Tablets Xiaomi", price: 1821.00, imageUrl: "https://i.imgur.com/ogVgDyY.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-pad-7-2', supplierId: 9, name: "Redmi Pad 7 256/12", category: "Tablets Xiaomi", price: 2064.00, imageUrl: "https://i.imgur.com/ogVgDyY.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-pad-2-1', supplierId: 9, name: "Redmi Pad 2 128/4", category: "Tablets Xiaomi", price: 852.00, imageUrl: "https://i.imgur.com/ASxu7Rx.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-pad-se-1', supplierId: 9, name: "Redmi Pad SE 128/4", category: "Tablets Xiaomi", price: 822.00, imageUrl: "https://i.imgur.com/4C7sIlj.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'redmi-pad-se-2', supplierId: 9, name: "Redmi Pad SE 256/8", category: "Tablets Xiaomi", price: 930.00, imageUrl: "https://i.imgur.com/4C7sIlj.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  // iPads
  { id: 'ipad-11-1', supplierId: 9, name: "iPad 11 128GB Rosa", category: "iPads", price: 1956.00, imageUrl: "https://i.imgur.com/53rcPOU.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'ipad-11-2', supplierId: 9, name: "iPad 11 128GB Azul", category: "iPads", price: 1989.00, imageUrl: "https://i.imgur.com/53rcPOU.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'ipad-11-3', supplierId: 9, name: "iPad 11 128GB Silver", category: "iPads", price: 2054.00, imageUrl: "https://i.imgur.com/53rcPOU.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'ipad-11-4', supplierId: 9, name: "iPad 11 256GB Azul", category: "iPads", price: 2415.00, imageUrl: "https://i.imgur.com/53rcPOU.jpeg", imageHint: 'tablet', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'ipad-mini-6-1', supplierId: 9, name: "iPad Mini 6th Gen 64GB", category: "iPads", price: 2118.00, imageUrl: "https://i.imgur.com/Y8ak9vm.png", imageHint: 'tablet', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'ipad-pro-m4-1', supplierId: 9, name: "iPad Pro M4 256GB Prata/Preto", category: "iPads", price: 5034.00, imageUrl: "https://i.imgur.com/qVdWnhy.jpeg", imageHint: 'tablet', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  // iPhones
  { id: 'iphone-13-1', supplierId: 9, name: "iPhone 13 128GB Preto", category: "iPhones", price: 2604.00, imageUrl: "https://i.imgur.com/Le5fblY.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-13-2', supplierId: 9, name: "iPhone 13 128GB Branco", category: "iPhones", price: 2604.00, imageUrl: "https://i.imgur.com/Le5fblY.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-14-1', supplierId: 9, name: "iPhone 14 128GB Preto Anatel", category: "iPhones", price: 3063.00, imageUrl: "https://i.imgur.com/7GUKmxq.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-14-2', supplierId: 9, name: "iPhone 14 128GB Azul", category: "iPhones", price: 3063.00, imageUrl: "https://i.imgur.com/7GUKmxq.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-14-3', supplierId: 9, name: "iPhone 14 128GB CH Branco", category: "iPhones", price: 3036.00, imageUrl: "https://i.imgur.com/7GUKmxq.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-14-pro-max-1', supplierId: 9, name: "iPhone 14 Pro Max 128GB", category: "iPhones", price: 4089.00, imageUrl: "https://i.imgur.com/7GUKmxq.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-15-1', supplierId: 9, name: "iPhone 15 128GB Verde", category: "iPhones", price: 3373.00, imageUrl: "https://i.imgur.com/lZRXj7X.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-15-2', supplierId: 9, name: "iPhone 15 128GB Rosa", category: "iPhones", price: 3429.00, imageUrl: "https://i.imgur.com/lZRXj7X.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-15-3', supplierId: 9, name: "iPhone 15 128GB Preto", category: "iPhones", price: 3414.00, imageUrl: "https://i.imgur.com/lZRXj7X.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-15-4', supplierId: 9, name: "iPhone 15 128GB Azul", category: "iPhones", price: 3373.00, imageUrl: "https://i.imgur.com/lZRXj7X.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16e-1', supplierId: 9, name: "iPhone 16E 256GB", category: "iPhones", price: 3495.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-1', supplierId: 9, name: "iPhone 16 128GB Preto", category: "iPhones", price: 3927.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-2', supplierId: 9, name: "iPhone 16 128GB Azul", category: "iPhones", price: 3927.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-3', supplierId: 9, name: "iPhone 16 128GB Verde", category: "iPhones", price: 3927.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-plus-1', supplierId: 9, name: "iPhone 16 Plus 128GB Preto", category: "iPhones", price: 4818.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-plus-2', supplierId: 9, name: "iPhone 16 Plus 128GB Azul", category: "iPhones", price: 4818.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-1', supplierId: 9, name: "iPhone 16 Pro 128GB Preto", category: "iPhones", price: 5331.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-2', supplierId: 9, name: "iPhone 16 Pro 128GB Branco", category: "iPhones", price: 5331.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-3', supplierId: 9, name: "iPhone 16 Pro 128GB Natural", category: "iPhones", price: 5331.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-4', supplierId: 9, name: "iPhone 16 Pro 128GB Desert", category: "iPhones", price: 3711.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-5', supplierId: 9, name: "iPhone 16 Pro 256GB Preto", category: "iPhones", price: 6067.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-6', supplierId: 9, name: "iPhone 16 Pro 256GB Desert", category: "iPhones", price: 6067.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-1', supplierId: 9, name: "iPhone 16 Pro Max 256GB Preto", category: "iPhones", price: 6384.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-2', supplierId: 9, name: "iPhone 16 Pro Max 256GB Branco", category: "iPhones", price: 6384.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-3', supplierId: 9, name: "iPhone 16 Pro Max 256GB Natural", category: "iPhones", price: 6384.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-4', supplierId: 9, name: "iPhone 16 Pro Max 256GB Desert", category: "iPhones", price: 6796.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-5', supplierId: 9, name: "iPhone 16 Pro Max 512GB Desert", category: "iPhones", price: 7599.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-16-pro-max-6', supplierId: 9, name: "iPhone 16 Pro Max 1TB", category: "iPhones", price: 8092.00, imageUrl: "https://i.imgur.com/JxTDSnr.png", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-17-air-1', supplierId: 9, name: "iPhone 17 Air 256GB (Preto/Gold/ Azul)", category: "iPhones", price: 7590.00, imageUrl: "https://i.imgur.com/JsBvD3o.jpeg", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'iphone-17-pro-1', supplierId: 9, name: "iPhone 17 Pro 256GB Azul", category: "iPhones", price: 8319.00, imageUrl: "https://i.imgur.com/JsBvD3o.jpeg", imageHint: 'smartphone', isPromo: true, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  // Celulares Samsung
  { id: 'samsung-a16-1', supplierId: 9, name: "A16 128/6 5G", category: "Celulares Samsung", price: 918.00, imageUrl: "https://i.imgur.com/552VF0q.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'samsung-a16-2', supplierId: 9, name: "A16 256 5G", category: "Celulares Samsung", price: 1079.00, imageUrl: "https://i.imgur.com/552VF0q.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'samsung-a26-1', supplierId: 9, name: "A26 256 5G", category: "Celulares Samsung", price: 1273.00, imageUrl: "https://i.imgur.com/qBWT9nv.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'samsung-a36-1', supplierId: 9, name: "A36 256 5G", category: "Celulares Samsung", price: 1426.00, imageUrl: "https://i.imgur.com/SSCX0Y5.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  // Celulares Realme
  { id: 'realme-c63-1', supplierId: 9, name: "Realme C63 128/6", category: "Celulares Realme", price: 727.04, imageUrl: "https://i.imgur.com/QQRISIH.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c63-2', supplierId: 9, name: "Realme C63 256/8", category: "Celulares Realme", price: 781.24, imageUrl: "https://i.imgur.com/QQRISIH.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-note-60x-1', supplierId: 9, name: "Realme Note 60x 128/4", category: "Celulares Realme", price: 521.08, imageUrl: "https://i.imgur.com/QZDZVjt.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.4, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-note-60-1', supplierId: 9, name: "Realme Note 60 128/4", category: "Celulares Realme", price: 553.60, imageUrl: "https://i.imgur.com/QZDZVjt.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.4, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-note-60-2', supplierId: 9, name: "Realme Note 60 256/4", category: "Celulares Realme", price: 645.74, imageUrl: "https://i.imgur.com/QZDZVjt.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.4, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c63-3', supplierId: 9, name: "Realme C63 128/6", category: "Celulares Realme", price: 727.04, imageUrl: "https://i.imgur.com/w3gbbI1.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c63-4', supplierId: 9, name: "Realme C63 256/8", category: "Celulares Realme", price: 781.24, imageUrl: "https://i.imgur.com/w3gbbI1.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-note-70-1', supplierId: 9, name: "Realme Note 70 256/8", category: "Celulares Realme", price: 792.08, imageUrl: "https://i.imgur.com/IAn06GF.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c75-2', supplierId: 9, name: "Realme C75 256/8", category: "Celulares Realme", price: 943.84, imageUrl: "https://i.imgur.com/lRwZGhx.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-14-ff-1', supplierId: 9, name: "Realme 14 256/8 Free Fire", category: "Celulares Realme", price: 1393.70, imageUrl: "https://i.imgur.com/lHphpqq.jpeg", imageHint: 'smartphone', isPromo: true, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-14-ff-2', supplierId: 9, name: "Realme 14 256/12 Free Fire", category: "Celulares Realme", price: 1518.36, imageUrl: "https://i.imgur.com/lHphpqq.jpeg", imageHint: 'smartphone', isPromo: true, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-note-14-pro-1', supplierId: 9, name: "Realme Note 14 Pro 256/12", category: "Celulares Realme", price: 1729.74, imageUrl: "https://i.imgur.com/7T60jom.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.9, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-14-pro-plus-1', supplierId: 9, name: "Realme 14 Pro+ 512/12", category: "Celulares Realme", price: 2233.80, imageUrl: "https://i.imgur.com/7T60jom.jpeg", imageHint: 'smartphone', isPromo: false, rating: 5.0, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-p3-1', supplierId: 9, name: "Realme P3 256/8 5G", category: "Celulares Realme", price: 1323.24, imageUrl: "https://i.imgur.com/uwLSimf.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-p3-2', supplierId: 9, name: "Realme P3 256/12 5G", category: "Celulares Realme", price: 1415.38, imageUrl: "https://i.imgur.com/uwLSimf.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-p3-3', supplierId: 9, name: "Realme P3 512/12 5G", category: "Celulares Realme", price: 1540.04, imageUrl: "https://i.imgur.com/uwLSimf.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.8, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-60x-1', supplierId: 9, name: "Realme 60X 64/3", category: "Celulares Realme", price: 466.88, imageUrl: "https://i.imgur.com/cJP2Gz9.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.3, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c61-1', supplierId: 9, name: "Realme C61 128/4", category: "Celulares Realme", price: 618.64, imageUrl: "https://i.imgur.com/cXU4HFX.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c61-2', supplierId: 9, name: "Realme C61 256/8", category: "Celulares Realme", price: 737.88, imageUrl: "https://i.imgur.com/cXU4HFX.jpeg", imageHint: 'smartphone', isPromo: false, rating: 4.5, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c71-1', supplierId: 9, name: "Realme C71 256/8", category: "Celulares Realme", price: 830.02, imageUrl: "https://i.imgur.com/jBHXvdW.png", imageHint: 'smartphone', isPromo: false, rating: 4.6, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c75x-1', supplierId: 9, name: "Realme C75x 128/6", category: "Celulares Realme", price: 754.14, imageUrl: "https://i.imgur.com/fakCDtx.png", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },
  { id: 'realme-c75x-2', supplierId: 9, name: "Realme C75x 256/8", category: "Celulares Realme", price: 862.54, imageUrl: "https://i.imgur.com/fakCDtx.png", imageHint: 'smartphone', isPromo: false, rating: 4.7, redirectUrl: electronicsRedirectUrl },

   // Pods
  { id: 'p100-ignite-kit-1', supplierId: 1, name: 'P100 IGNITE 79 KIT', category: 'Pods Ignite', price: 79.00, imageUrl: 'https://i.imgur.com/RjbYXoV.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'ignite-sex-addict-1', supplierId: 1, name: 'IGNITE SEX ADDICT 28K', category: 'Pods Ignite', price: 55.00, imageUrl: 'https://i.imgur.com/W8WmN7N.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v150-pro-1', supplierId: 1, name: 'IGNITE v150 PRO', category: 'Pods Ignite', price: 60.00, imageUrl: 'https://i.imgur.com/zBoPDfx.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v120-pro-1', supplierId: 1, name: 'IGNITE V120 PRO', category: 'Pods Ignite', price: 62.00, imageUrl: 'https://i.imgur.com/3DA0PkN.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v80-1', supplierId: 1, name: 'IGNITE V80', category: 'Pods Ignite', price: 55.00, imageUrl: 'https://i.imgur.com/KByWvm2.jpeg', imageHint: 'vape', isPromo: false, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v250-1', supplierId: 1, name: 'IGNITE V250', category: 'Pods Ignite', price: 70.00, imageUrl: 'https://i.imgur.com/baYBNmr.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v50-pro-1', supplierId: 1, name: 'IGNITE V50 PRO', category: 'Pods Ignite', price: 44.00, imageUrl: 'https://i.imgur.com/XbD88fQ.jpeg', imageHint: 'vape', isPromo: true, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v300-1', supplierId: 1, name: 'IGNITE V300', category: 'Pods Ignite', price: 70.00, imageUrl: 'https://i.imgur.com/3DBBCSm.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v50-prata-1', supplierId: 1, name: 'IGNITE V50 PRATA', category: 'Pods Ignite', price: 40.00, imageUrl: 'https://i.imgur.com/f6ZwPPz.jpeg', imageHint: 'vape', isPromo: true, rating: 4.5, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v35-1', supplierId: 1, name: 'IGNiTE V35', category: 'Pods Ignite', price: 23.00, imageUrl: 'https://i.imgur.com/QYFmyW2.jpeg', imageHint: 'vape', isPromo: true, rating: 4.4, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v155-slim-1', supplierId: 1, name: 'IGNITE V155 SLIM', category: 'Pods Ignite', price: 65.00, imageUrl: 'https://i.imgur.com/8LdqoUF.png', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'ignite-v400-1', supplierId: 1, name: 'IGNITE V400', category: 'Pods Ignite', price: 82.50, imageUrl: 'https://i.imgur.com/SF4pjT8.png', imageHint: 'vape', isPromo: false, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'oxbar-10k-pro-1', supplierId: 1, name: 'OXBAR 10K PRO', category: 'Pods Oxbar', price: 39.90, imageUrl: 'https://i.imgur.com/RS7ycpj.jpeg', imageHint: 'vape', isPromo: true, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'oxbar-60k-1', supplierId: 1, name: 'OXBAR 60K', category: 'Pods Oxbar', price: 60.00, imageUrl: 'https://i.imgur.com/IpICl7Q.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'oxbar-9-5k-1', supplierId: 1, name: 'OXBAR 9.5K', category: 'Pods Oxbar', price: 38.00, imageUrl: 'https://i.imgur.com/yRjjzCi.jpeg', imageHint: 'vape', isPromo: false, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-te-30k-1', supplierId: 1, name: 'ELF BAR TE 30K', category: 'Pods Elf Bar', price: 63.00, imageUrl: 'https://i.imgur.com/hC6Mmdi.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'elf-gh-23k-1', supplierId: 1, name: 'ELF GH 23K', category: 'Pods Elf Bar', price: 62.00, imageUrl: 'https://i.imgur.com/zeA0fty.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-funk-lands-7k-1', supplierId: 1, name: 'Elf Bar Funk lands 7K', category: 'Pods Elf Bar', price: 20.00, imageUrl: 'https://i.imgur.com/dyXKfHb.jpeg', imageHint: 'vape', isPromo: true, rating: 4.3, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-bc-15k-1', supplierId: 1, name: 'ELF BAR BC 15k', category: 'Pods Elf Bar', price: 45.00, imageUrl: 'https://i.imgur.com/xgPnQE6.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-nic-king-40k-1', supplierId: 1, name: 'ELF BAR NIC KING 40K', category: 'Pods Elf Bar', price: 65.00, imageUrl: 'https://i.imgur.com/md4WREa.jpeg', imageHint: 'vape', isPromo: false, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-ice-kingo-40k-1', supplierId: 1, name: 'ELF BAR ICE KINGO 40K', category: 'Pods Elf Bar', price: 70.00, imageUrl: 'https://i.imgur.com/DoIkOML.jpeg', imageHint: 'vape', isPromo: false, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'elf-bar-te-5k-1', supplierId: 1, name: 'ELF BAR TE 5K', category: 'Pods Elf Bar', price: 25.00, imageUrl: 'https://i.imgur.com/9JAQSCC.jpeg', imageHint: 'vape', isPromo: true, rating: 4.5, redirectUrl: podsRedirectUrl },
  { id: 'kit-elf-bar-9k-ew-1', supplierId: 1, name: 'KIT ELF BAR 9K EW', category: 'Pods Elf Bar', price: 47.00, imageUrl: 'https://i.imgur.com/WoHHGrg.jpeg', imageHint: 'vape', isPromo: false, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'luffbar-40k-1', supplierId: 1, name: 'LUFFBAR 40K', category: 'Pods Luffbar', price: 55.00, imageUrl: 'https://i.imgur.com/IuKzJDU.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'juice-king-1', supplierId: 1, name: 'JUICE KING', category: 'Pods Juice King', price: 45.00, imageUrl: 'https://i.imgur.com/lpUB3TZ.jpeg', imageHint: 'vape', isPromo: false, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'lost-mary-mo-20k-1', supplierId: 1, name: 'LOST MARY MO 20K', category: 'Pods Lost Mary', price: 47.00, imageUrl: 'https://i.imgur.com/r5Ctx9R.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'lost-mary-os-5k-1', supplierId: 1, name: 'LOST MARY OS 5K', category: 'Pods Lost Mary', price: 30.00, imageUrl: 'https://i.imgur.com/yolIRE2.jpeg', imageHint: 'vape', isPromo: true, rating: 4.5, redirectUrl: podsRedirectUrl },
  { id: 'lost-mary-losgal-25k-1', supplierId: 1, name: 'LOST MARY LOSGAL 25K', category: 'Pods Lost Mary', price: 45.00, imageUrl: 'https://i.imgur.com/vJ6qGoP.jpeg', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'lost-mary-mixer-30k-1', supplierId: 1, name: 'LOST MARY MIXER 30K', category: 'Pods Lost Mary', price: 64.00, imageUrl: 'https://i.imgur.com/FkilKuO.png', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'rabbebeats-10k-1', supplierId: 1, name: 'Rabbebeats 10k', category: 'Pods Rabbebeats', price: 30.00, imageUrl: 'https://i.imgur.com/a7cFk1s.jpeg', imageHint: 'vape', isPromo: true, rating: 4.5, redirectUrl: podsRedirectUrl },
  { id: 'nikbar-10k-1', supplierId: 1, name: 'NIKBAR 10k', category: 'Pods Nikbar', price: 39.00, imageUrl: 'https://i.imgur.com/uHFEH2b.jpeg', imageHint: 'vape', isPromo: false, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'privbar-15k-1', supplierId: 1, name: 'PRIVBAR 15K', category: 'Pods Privbar', price: 35.00, imageUrl: 'https://i.imgur.com/zoKydO8.jpeg', imageHint: 'vape', isPromo: false, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'frosty-10k-1', supplierId: 1, name: 'FROSTY 10K', category: 'Pods Frosty', price: 35.00, imageUrl: 'https://i.imgur.com/hYo8Sji.jpeg', imageHint: 'vape', isPromo: false, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'tequila-vape-15k-1', supplierId: 1, name: 'TEQUILA VAPE 15K', category: 'Pods Tequila', price: 35.00, imageUrl: 'https://i.imgur.com/tXOhbQ1.jpeg', imageHint: 'vape', isPromo: true, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'fuka-10k-1', supplierId: 1, name: 'FUKA 10K', category: 'Pods Fuka', price: 28.00, imageUrl: 'https://i.imgur.com/W06rzk0.png', imageHint: 'vape', isPromo: true, rating: 4.5, redirectUrl: podsRedirectUrl },
  { id: 'fuka-15k-1', supplierId: 1, name: 'FUKA 15K', category: 'Pods Fuka', price: 33.00, imageUrl: 'https://i.imgur.com/2A0KSAo.jpeg', imageHint: 'vape', isPromo: true, rating: 4.6, redirectUrl: podsRedirectUrl },
  { id: 'airmez-40k-1', supplierId: 1, name: 'AIRMEZ 40K (POD + FONE BLUETHOO)', category: 'Pods Airmez', price: 0, imageUrl: 'https://i.imgur.com/9xN8V8y.png', imageHint: 'vape bluetooth', isPromo: true, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'lamborguini-12k-1', supplierId: 1, name: 'LAMBORGUINI 12K', category: 'Pods Lamborguini', price: 40.00, imageUrl: 'https://i.imgur.com/KvX1NnW.png', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'murken-18k-1', supplierId: 1, name: 'MURKEN 18K', category: 'Pods Murken', price: 40.00, imageUrl: 'https://i.imgur.com/AUBZsjW.png', imageHint: 'vape', isPromo: false, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'black-sheep-15k-slim-1', supplierId: 1, name: 'BLACK SHEEP 15K SLIM', category: 'Pods Black Sheep', price: 55.00, imageUrl: 'https://i.imgur.com/iWmu5oQ.png', imageHint: 'vape', isPromo: false, rating: 4.8, redirectUrl: podsRedirectUrl },
  { id: 'black-sheep-20k-30k-40k-1', supplierId: 1, name: 'BLACK SHEPP 20K/30K/40K', category: 'Pods Black Sheep', price: 82.00, imageUrl: 'https://i.imgur.com/OC1KQuG.png', imageHint: 'vape', isPromo: false, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'yooz-25k-pod-celular-1', supplierId: 1, name: 'YOOZ 25K POD + CELULAR UNICO!!', category: 'Pods Yooz', price: 50.00, imageUrl: 'https://i.imgur.com/sRSIWmb.jpeg', imageHint: 'vape phone', isPromo: true, rating: 5.0, redirectUrl: podsRedirectUrl },
  { id: 'lucky-wolf-25k-1', supplierId: 1, name: 'LUCKY WOLF 25K', category: 'Pods Lucky Wolf', price: 35.00, imageUrl: 'https://i.imgur.com/Y9iYAfe.jpeg', imageHint: 'vape', isPromo: true, rating: 4.7, redirectUrl: podsRedirectUrl },
  { id: 'waka-blast-36k-1', supplierId: 1, name: 'WAKA BLAST 36K', category: 'Pods Waka', price: 65.00, imageUrl: 'https://i.imgur.com/8ggtJ90.jpeg', imageHint: 'vape', isPromo: false, rating: 4.9, redirectUrl: podsRedirectUrl },
  { id: 'vape-storm-12k-1', supplierId: 1, name: 'VAPE STORM 12K', category: 'Pods Vape Storm', price: 35.00, imageUrl: 'https://i.imgur.com/vc5ISsC.jpeg', imageHint: 'vape', isPromo: false, rating: 4.6, redirectUrl: podsRedirectUrl },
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

    

    

    


