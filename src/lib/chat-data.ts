
export type Chat = {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread?: number;
  category: 'pinned' | 'community' | 'dm';
};

export type Message = {
  id: number;
  chatId: number;
  sender: 'me' | string; // 'me' for the user
  text: string;
  timestamp: string;
};

export const chats: Chat[] = [
  {
    id: 1,
    name: 'IA Assistente',
    avatar: 'https://i.imgur.com/InDTaCa.png',
    lastMessage: 'Olá! Como posso ajudar a escalar seu negócio hoje?',
    timestamp: 'Agora',
    unread: 1,
    category: 'pinned',
  },
  {
    id: 2,
    name: '💎 Fornecedores Premium',
    avatar: 'https://picsum.photos/seed/group1/200/200',
    lastMessage: 'Novo fornecedor de relógios adicionado!',
    timestamp: '14:30',
    unread: 3,
    category: 'community',
  },
  {
    id: 3,
    name: '🛒 Achadinhos Brasil',
    avatar: 'https://picsum.photos/seed/group2/200/200',
    lastMessage: 'Promo de Fone BT por R$50, corre!',
    timestamp: '14:28',
    category: 'community',
  },
  {
    id: 4,
    name: '📦 Networking Atacadistas',
    avatar: 'https://picsum.photos/seed/group3/200/200',
    lastMessage: 'Alguém tem contato de transportadora?',
    timestamp: '13:55',
    category: 'community',
  },
    {
    id: 5,
    name: '🔥 Promoções Relâmpago',
    avatar: 'https://picsum.photos/seed/group4/200/200',
    lastMessage: 'Oferta de Smartwatch V9 acaba em 1h.',
    timestamp: '13:40',
    unread: 5,
    category: 'community',
  },
  {
    id: 6,
    name: 'Ruan',
    avatar: 'https://picsum.photos/seed/user1/200/200',
    lastMessage: 'Fechado! Me manda o catálogo.',
    timestamp: '11:20',
    category: 'dm',
  },
  {
    id: 7,
    name: 'Camila',
    avatar: 'https://picsum.photos/seed/user2/200/200',
    lastMessage: 'A qualidade daquele lote era boa?',
    timestamp: 'Ontem',
    category: 'dm',
  },
];

export const messages: Message[] = [
  // Chat 1: IA Assistente
  {
    id: 1,
    chatId: 1,
    sender: 'IA Assistente',
    text: 'Olá! Bem-vindo à Black Shoppe. Sou sua assistente de negócios. Em que posso ajudar?',
    timestamp: '14:20',
  },
  {
    id: 2,
    chatId: 1,
    sender: 'me',
    text: 'Oi! Queria dicas para aumentar minhas vendas.',
    timestamp: '14:21',
  },
  {
    id: 3,
    chatId: 1,
    sender: 'IA Assistente',
    text: 'Ótima pergunta! Para começar, podemos analisar seu nicho e criar uma campanha de tráfego pago. Você também já explorou a seção "Aulas Black"? Há conteúdos valiosos lá.',
    timestamp: '14:22',
  },

  // Chat 2: Fornecedores Premium
  {
    id: 4,
    chatId: 2,
    sender: 'Admin',
    text: 'Novo fornecedor de relógios de luxo adicionado à lista VIP. Catálogo disponível na plataforma.',
    timestamp: '14:30',
  },
  {
    id: 5,
    chatId: 2,
    sender: 'Carlos',
    text: 'Show! Qual a margem de lucro média?',
    timestamp: '14:31',
  },

  // Chat 3: Achadinhos Brasil
  {
    id: 6,
    chatId: 3,
    sender: 'Juliana',
    text: 'Pessoal, achei um fone bluetooth com uma qualidade incrível por R$50 no atacado. Link na planilha de achados!',
    timestamp: '14:28',
  },
];
