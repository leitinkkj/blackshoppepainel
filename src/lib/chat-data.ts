
export type Chat = {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread?: number;
  category: 'pinned' | 'community' | 'dm';
};

export type User = {
  name: string;
  avatarURL: string;
};

export type Message = {
  uid: string;
  name: string;
  avatarURL: string;
  text: string;
  role: 'user' | 'mascote';
  chatId?: number;
  sender?: 'me' | string;
  timestamp?: string;
  id?: number;
};

export const allUsers: User[] = [
  { name: 'Ruan', avatarURL: 'https://picsum.photos/seed/ruan/40/40' },
  { name: 'Camila', avatarURL: 'https://picsum.photos/seed/camila/40/40' },
  { name: 'Fernando', avatarURL: 'https://picsum.photos/seed/fernando/40/40' },
  { name: 'Juliana', avatarURL: 'https://picsum.photos/seed/juliana/40/40' },
  { name: 'Lucas', avatarURL: 'https://picsum.photos/seed/lucas/40/40' },
  { name: 'Beatriz', avatarURL: 'https://picsum.photos/seed/beatriz/40/40' },
];

export const messagePool: string[] = [
  "Qual o melhor fornecedor de relógios?",
  "Alguém tem cupom pra loja X?",
  "Essa promoção ainda tá valendo?",
  "Chegou o smartwatch que comprei, qualidade top!",
  "To pensando em começar a vender perfume, alguma dica?",
  "Onde vcs tão achando os melhores preços de eletrônicos?",
];

export const initialMessages: Message[] = [
  { uid: '1', name: 'Admin', avatarURL: 'https://i.imgur.com/InDTaCa.png', text: 'Bem-vindos ao chat global da Black Shoppe!', role: 'mascote' },
  { uid: '2', name: 'Ruan', avatarURL: 'https://picsum.photos/seed/ruan/40/40', text: 'E aí pessoal, beleza?', role: 'user' },
  { uid: '3', name: 'Camila', avatarURL: 'https://picsum.photos/seed/camila/40/40', text: 'Opa, tudo certo!', role: 'user' },
];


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
    uid: 'msg-1',
    name: 'IA Assistente',
    avatarURL: '',
    role: 'mascote'
  },
  {
    id: 2,
    chatId: 1,
    sender: 'me',
    text: 'Oi! Queria dicas para aumentar minhas vendas.',
    timestamp: '14:21',
    uid: 'msg-2',
    name: 'Me',
    avatarURL: '',
    role: 'user'
  },
  {
    id: 3,
    chatId: 1,
    sender: 'IA Assistente',
    text: 'Ótima pergunta! Para começar, podemos analisar seu nicho e criar uma campanha de tráfego pago. Você também já explorou a seção "Aulas Black"? Há conteúdos valiosos lá.',
    timestamp: '14:22',
    uid: 'msg-3',
    name: 'IA Assistente',
    avatarURL: '',
    role: 'mascote'
  },

  // Chat 2: Fornecedores Premium
  {
    id: 4,
    chatId: 2,
    sender: 'Admin',
    text: 'Novo fornecedor de relógios de luxo adicionado à lista VIP. Catálogo disponível na plataforma.',
    timestamp: '14:30',
    uid: 'msg-4',
    name: 'Admin',
    avatarURL: '',
    role: 'mascote'
  },
  {
    id: 5,
    chatId: 2,
    sender: 'Carlos',
    text: 'Show! Qual a margem de lucro média?',
    timestamp: '14:31',
    uid: 'msg-5',
    name: 'Carlos',
    avatarURL: '',
    role: 'user'
  },

  // Chat 3: Achadinhos Brasil
  {
    id: 6,
    chatId: 3,
    sender: 'Juliana',
    text: 'Pessoal, achei um fone bluetooth com uma qualidade incrível por R$50 no atacado. Link na planilha de achados!',
    timestamp: '14:28',
    uid: 'msg-6',
    name: 'Juliana',
    avatarURL: '',
    role: 'user'
  },
];
