
import placeholderImages from '@/app/lib/placeholder-images.json';

export const hotNewItems = [
    {
        title: "Fornecedores VIP",
        description: "Acesso a contatos de alta demanda",
        imageUrl: placeholderImages.community.hot_new_1,
        tag: "Networking"
    },
    {
        title: "Radar de Produtos",
        description: "Encontre tendências e oportunidades",
        imageUrl: placeholderImages.community.hot_new_2,
        tag: "Exclusivo"
    },
    {
        title: "Promoções Relâmpago",
        description: "Ofertas exclusivas para membros",
        imageUrl: placeholderImages.community.hot_new_3,
        tag: "Promoções"
    }
];

export const trendingItems = [
    { title: "Achadinhos Brasil", imageUrl: placeholderImages.community.trending_1, icon: 'group' as const },
    { title: "VaporZone Inc.", imageUrl: placeholderImages.community.trending_2, icon: 'supplier' as const },
    { title: "TechGadgets BR", imageUrl: placeholderImages.community.trending_3, icon: 'supplier' as const },
    { title: "Dropshipping Mastermind", imageUrl: placeholderImages.community.trending_4, icon: 'chat' as const },
    { title: "Importados & CIA", imageUrl: placeholderImages.community.trending_5, icon: 'group' as const },
    { title: "E-commerce do Zero", imageUrl: placeholderImages.community.trending_6, icon: 'chat' as const },
];

export const bestItems = [
    { title: "Clube do Perfume", imageUrl: placeholderImages.community.best_1, icon: 'group' as const },
    { title: "Moda Atacado", imageUrl: placeholderImages.community.best_2, icon: 'supplier' as const },
    { title: "Futura Fashion", imageUrl: placeholderImages.community.best_3, icon: 'supplier' as const },
    { title: "Tráfego Pago Experts", imageUrl: placeholderImages.community.best_4, icon: 'chat' as const },
    { title: "Só Eletrônicos", imageUrl: placeholderImages.community.best_5, icon: 'group' as const },
    { title: "Relógios de Luxo", imageUrl: placeholderImages.community.best_6, icon: 'chat' as const },
];


export const fornecedores = [
    { name: "VaporZone Inc.", avatar: placeholderImages.community.contact_sup_1, status: 'online' as const, info: "Online" },
    { name: "Futura Fashion", avatar: placeholderImages.community.contact_sup_2, status: 'online' as const, info: "Online" },
    { name: "TechGadgets BR", avatar: placeholderImages.community.contact_sup_3, status: 'offline' as const, info: "Offline" },
];

export const networking = [
    { name: "Ruan", avatar: placeholderImages.community.contact_net_1, status: 'online' as const, info: "Jogando papo fora" },
    { name: "Camila", avatar: placeholderImages.community.contact_net_2, status: 'offline' as const, info: "Última vez online: 2h atrás" },
    { name: "Fernando", avatar: placeholderImages.community.contact_net_3, status: 'online' as const, info: "Minerando promoções" },
    { name: "Bia", avatar: placeholderImages.community.contact_net_4, status: 'offline' as const, info: "Última vez online: ontem" },
];

export const comunidades = [
     { name: "Achadinhos Brasil", avatar: placeholderImages.community.contact_com_1, status: 'online' as const, info: "1.2k membros ativos" },
     { name: "Dropshipping", avatar: placeholderImages.community.contact_com_2, status: 'online' as const, info: "890 membros ativos" },
];
