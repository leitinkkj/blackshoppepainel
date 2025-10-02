

import placeholderImages from '@/app/lib/placeholder-images.json';

export type Centro = {
    id: string;
    name: string; 
    type: 'shopping' | 'atacado' | 'internacional';
    activePromos: number;
    tooltip: string; 
};

export const centros: Centro[] = [
    { 
        id: "25-de-marco",
        name: "25 de Março", 
        type: 'shopping', 
        activePromos: 125, 
        tooltip: "Varejo popular, grande variedade." 
    },
    { 
        id: "bras",
        name: "Brás", 
        type: 'atacado', 
        activePromos: 340, 
        tooltip: "Foco em moda e atacado." 
    },
    { 
        id: "feirinha-madrugada",
        name: "Feira da Madrugada", 
        type: 'atacado', 
        activePromos: 210, 
        tooltip: "Preços baixos na madrugada." 
    },
    { 
        id: "santa-ifigenia",
        name: "Santa Ifigênia", 
        type: 'shopping', 
        activePromos: 88, 
        tooltip: "Centro de eletrônicos e tecnologia." 
    },
    { 
        id: "paraguai",
        name: "Paraguai", 
        type: 'internacional', 
        activePromos: 500, 
        tooltip: "Importados e eletrônicos." 
    },
    { 
        id: "china",
        name: "China", 
        type: 'internacional', 
        activePromos: 999, 
        tooltip: "Fabricantes e fornecedores globais." 
    },
];

export type Notification = {
    id: number;
    user: string;
    avatar: string;
    product: string;
    details: string;
    type: "normal" | "highlight";
    center: Centro['id'];
};


export const notifications: Notification[] = [
    { id: 1, user: "João", avatar: placeholderImages.minerador.notification_1, product: "iPhone 14", details: "R$ 3.500!", type: "normal", center: "santa-ifigenia" },
    { id: 2, user: "Ana", avatar: placeholderImages.minerador.notification_2, product: "Perfume Dior", details: "R$ 420!", type: "highlight", center: "paraguai" },
    { id: 3, user: "Pedro", avatar: placeholderImages.minerador.notification_3, product: "Adidas 70% OFF", details: "Queima de estoque!", type: "normal", center: "bras" },
    { id: 4, user: "Carla", avatar: placeholderImages.minerador.notification_4, product: "Macbook Pro M2", details: "R$ 7.800", type: "normal", center: "paraguai" },
    { id: 5, user: "Lucas", avatar: placeholderImages.minerador.notification_5, product: "Smartwatch V9", details: "50% OFF", type: "highlight", center: "25-de-marco" },
    { id: 6, user: "Maria", avatar: placeholderImages.minerador.notification_6, product: "Kit de Maquiagem", details: "R$ 99,90", type: "normal", center: "25-de-marco" },
    { id: 7, user: "Rafael", avatar: placeholderImages.minerador.notification_7, product: "Vape Z-POD", details: "Compre 2 Leve 3", type: "normal", center: "china" },
    { id: 8, user: "Fernanda", avatar: placeholderImages.minerador.notification_8, product: "Lote de Camisetas", details: "R$ 10/un", type: "normal", center: "bras" },
    { id: 9, user: "Rodrigo", avatar: placeholderImages.minerador.notification_9, product: "Placa de Vídeo RTX", details: "Abaixo do custo", type: "highlight", center: "santa-ifigenia" },
    { id: 10, user: "Beatriz", avatar: placeholderImages.minerador.notification_10, product: "Bolsas de Couro", details: "Coleção nova", type: "normal", center: "feirinha-madrugada" },
];
