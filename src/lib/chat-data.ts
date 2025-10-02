
import placeholderImages from '@/app/lib/placeholder-images.json';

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
  chatId: number;
  author: User;
  text: string;
  timestamp: string;
  role: 'user' | 'mascote';
};


export const allUsers: User[] = [
  { name: 'Ruan', avatarURL: placeholderImages.avatars.ruan },
  { name: 'Camila', avatarURL: placeholderImages.avatars.camila },
  { name: 'Fernando', avatarURL: placeholderImages.avatars.fernando },
  { name: 'Juliana', avatarURL: placeholderImages.avatars.juliana },
  { name: 'Lucas', avatarURL: 'https://picsum.photos/seed/lucas/40/40' },
  { name: 'Beatriz', avatarURL: placeholderImages.avatars.beatriz },
];

export const messagePool: string[] = [
  "Qual o melhor fornecedor de relógios?",
  "Alguém tem cupom pra loja X?",
  "Essa promoção ainda tá valendo?",
  "Chegou o smartwatch que comprei, qualidade top!",
  "To pensando em começar a vender perfume, alguma dica?",
  "Onde vcs tão achando os melhores preços de eletrônicos?",
];

const meUser: User = { name: 'Me', avatarURL: placeholderImages.avatars.me };
const iaUser: User = { name: 'IA Assistente', avatarURL: placeholderImages.mascot.mentor };
const ruanUser: User = { name: 'Ruan', avatarURL: placeholderImages.avatars.user1 };
const julianaUser: User = { name: 'Juliana', avatarURL: placeholderImages.avatars.juliana};
const carlosUser: User = { name: 'Carlos', avatarURL: placeholderImages.avatars.carlos};
const adminUser: User = { name: 'Admin', avatarURL: placeholderImages.mascot.mentor };


export const initialMessages: Message[] = [
  { uid: '1', chatId: 0, author: adminUser, text: 'Bem-vindos ao chat global da Black Shoppe!', role: 'mascote', timestamp: '14:20' },
  { uid: '2', chatId: 0, author: ruanUser, text: 'E aí pessoal, beleza?', role: 'user', timestamp: '14:21' },
  { uid: '3', chatId: 0, author: { name: 'Camila', avatarURL: placeholderImages.avatars.camila }, text: 'Opa, tudo certo!', role: 'user', timestamp: '14:22' },
];


export const chats: Chat[] = [
  {
    id: 1,
    name: 'IA Assistente',
    avatar: placeholderImages.mascot.mentor,
    lastMessage: 'Olá! Como posso ajudar a escalar seu negócio hoje?',
    timestamp: 'Agora',
    unread: 1,
    category: 'pinned',
  },
  {
    id: 2,
    name: '💎 Fornecedores Premium',
    avatar: placeholderImages.placeholders.group1,
    lastMessage: 'Novo fornecedor de relógios adicionado!',
    timestamp: '14:30',
    unread: 3,
    category: 'community',
  },
  {
    id: 3,
    name: '🛒 Achadinhos Brasil',
    avatar: placeholderImages.placeholders.group2,
    lastMessage: 'Promo de Fone BT por R$50, corre!',
    timestamp: '14:28',
    category: 'community',
  },
  {
    id: 4,
    name: '📦 Networking Atacadistas',
    avatar: placeholderImages.placeholders.group3,
    lastMessage: 'Alguém tem contato de transportadora?',
    timestamp: '13:55',
    category: 'community',
  },
    {
    id: 5,
    name: '🔥 Promoções Relâmpago',
    avatar: placeholderImages.placeholders.group4,
    lastMessage: 'Oferta de Smartwatch V9 acaba em 1h.',
    timestamp: '13:40',
    unread: 5,
    category: 'community',
  },
  {
    id: 6,
    name: 'Ruan',
    avatar: placeholderImages.avatars.user1,
    lastMessage: 'Fechado! Me manda o catálogo.',
    timestamp: '11:20',
    category: 'dm',
  },
  {
    id: 7,
    name: 'Camila',
    avatar: placeholderImages.avatars.user2,
    lastMessage: 'A qualidade daquele lote era boa?',
    timestamp: 'Ontem',
    category: 'dm',
  },
];

export const messages: Message[] = [
  // Chat 1: IA Assistente
  {
    uid: 'msg-1',
    chatId: 1,
    author: iaUser,
    text: 'Olá! Bem-vindo à Black Shoppe. Sou sua assistente de negócios. Em que posso ajudar?',
    timestamp: '14:20',
    role: 'mascote'
  },
  {
    uid: 'msg-2',
    chatId: 1,
    author: meUser,
    text: 'Oi! Queria dicas para aumentar minhas vendas.',
    timestamp: '14:21',
    role: 'user'
  },
  {
    uid: 'msg-3',
    chatId: 1,
    author: iaUser,
    text: 'Ótima pergunta! Para começar, podemos analisar seu nicho e criar uma campanha de tráfego pago. Você também já explorou a seção "Aulas Black"? Há conteúdos valiosos lá.',
    timestamp: '14:22',
    role: 'mascote'
  },

  // Chat 2: Fornecedores Premium
  {
    uid: 'msg-4',
    chatId: 2,
    author: adminUser,
    text: 'Novo fornecedor de relógios de luxo adicionado à lista VIP. Catálogo disponível na plataforma.',
    timestamp: '14:30',
    role: 'mascote'
  },
  {
    uid: 'msg-5',
    chatId: 2,
    author: carlosUser,
    text: 'Show! Qual a margem de lucro média?',
    timestamp: '14:31',
    role: 'user'
  },

  // Chat 3: Achadinhos Brasil
  {
    uid: 'msg-6',
    chatId: 3,
    author: julianaUser,
    text: 'Pessoal, achei um fone bluetooth com uma qualidade incrível por R$50 no atacado. Link na planilha de achados!',
    timestamp: '14:28',
    role: 'user'
  },
];
