
export const centros = [
    { 
        name: "25 de Março", 
        type: 'shopping' as const, 
        activePromos: 125, 
        tooltip: "Varejo popular, grande variedade." 
    },
    { 
        name: "Brás", 
        type: 'atacado' as const, 
        activePromos: 340, 
        tooltip: "Foco em moda e atacado." 
    },
    { 
        name: "Feira da Madrugada", 
        type: 'atacado' as const, 
        activePromos: 210, 
        tooltip: "Preços baixos na madrugada." 
    },
    { 
        name: "Santa Ifigênia", 
        type: 'shopping' as const, 
        activePromos: 88, 
        tooltip: "Centro de eletrônicos e tecnologia." 
    },
    { 
        name: "Paraguai", 
        type: 'internacional' as const, 
        activePromos: 500, 
        tooltip: "Importados e eletrônicos." 
    },
    { 
        name: "China", 
        type: 'internacional' as const, 
        activePromos: 999, 
        tooltip: "Fabricantes e fornecedores globais." 
    },
];

export const notifications = [
    { id: 1, user: "João", avatar: "https://picsum.photos/seed/n1/40", product: "iPhone 14", details: "R$ 3.500!", type: "normal" as const },
    { id: 2, user: "Ana", avatar: "https://picsum.photos/seed/n2/40", product: "Perfume Dior", details: "R$ 420!", type: "highlight" as const },
    { id: 3, user: "Pedro", avatar: "https://picsum.photos/seed/n3/40", product: "Adidas 70% OFF", details: "Queima de estoque!", type: "normal" as const },
    { id: 4, user: "Carla", avatar: "https://picsum.photos/seed/n4/40", product: "Macbook Pro M2", details: "R$ 7.800", type: "normal" as const },
    { id: 5, user: "Lucas", avatar: "https://picsum.photos/seed/n5/40", product: "Smartwatch V9", details: "50% OFF", type: "highlight" as const },
    { id: 6, user: "Maria", avatar: "https://picsum.photos/seed/n6/40", product: "Kit de Maquiagem", details: "R$ 99,90", type: "normal" as const },
    { id: 7, user: "Rafael", avatar: "https://picsum.photos/seed/n7/40", product: "Vape Z-POD", details: "Compre 2 Leve 3", type: "normal" as const },
];
