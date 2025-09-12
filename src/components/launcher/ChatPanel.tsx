
'use client';
import { Rocket, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { ChatBubble } from './ChatBubble';
import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

type Message = {
  uid: string;
  name: string;
  avatarURL: string;
  text: string;
  role: 'user' | 'mascote';
};

type User = {
  name: string;
  avatarURL: string;
};

const allUsers: User[] = [
    { name: 'Carlos', avatarURL: 'https://picsum.photos/seed/user1/40/40' },
    { name: 'Juliana', avatarURL: 'https://picsum.photos/seed/user2/40/40' },
    { name: 'Fernando', avatarURL: 'https://picsum.photos/seed/user3/40/40' },
    { name: 'Bia', avatarURL: 'https://picsum.photos/seed/user4/40/40' },
    { name: 'Leo', avatarURL: 'https://picsum.photos/seed/user5/40/40' },
    { name: 'Rafa', avatarURL: 'https://picsum.photos/seed/user6/40/40' },
    { name: 'Gabi', avatarURL: 'https://picsum.photos/seed/user7/40/40' },
];

const messagePool: string[] = [
    "Alguém tem um bom fornecedor de camisetas peruanas?",
    "Opa, fala com o Rafa, ele tem uns contatos ótimos.",
    "Show! Vou chamar ele no privado, valeu!",
    "Os pods da 'VaporZone' estão com preço bom essa semana, fica a dica!",
    "Alguém já testou a qualidade dos relógios da 'Time Keepers'?",
    "Eu peguei um lote semana passada, qualidade impecável, pode ir sem medo.",
    "A nova coleção da 'Futura Fashion' tá incrível!",
    "Estou procurando fornecedor de eletrônicos, alguma recomendação?",
    "A 'TechGadgets BR' é a melhor, sem dúvidas. Preço bom e entrega rápida.",
    "Essa notificação de ganhos na tela é muito massa, motiva demais!",
    "Como faço pra entrar na Sala VIP?",
    "Ainda não abriu, mas estou na expectativa!",
    "Dica: sempre peçam uma peça de teste antes de fechar um lote grande.",
    "Com certeza, já tive dor de cabeça por não fazer isso.",
    "Onde encontro os melhores preços de perfumes importados?",
    "A 'Aroma & Cia' tem um catálogo excelente.",
    "Alguém sabe se o 'Método 6' já está disponível?",
];


const initialMessages: Message[] = [
  { uid: '1', name: 'Mascote', avatarURL: 'https://i.imgur.com/InDTaCa.png', text: 'Bem-vindo ao Chat Global! Diga oi para a comunidade.', role: 'mascote' },
  { uid: '2', name: 'Carlos', avatarURL: 'https://picsum.photos/seed/user1/40/40', text: 'Opa, e aí pessoal! Buscando dicas de fornecedores.', role: 'user' },
];


export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [messageCounter, setMessageCounter] = useState(0);
  const [typingUser, setTypingUser] = useState<User | null>(null);
  const scrollAreaViewportRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const simulateChat = () => {
      // 1. Escolhe um usuário para digitar
      const user = allUsers[Math.floor(Math.random() * allUsers.length)];
      setTypingUser(user);

      // 2. Simula o tempo de digitação
      const typingDuration = Math.random() * 2000 + 1500; // entre 1.5s e 3.5s
      setTimeout(() => {
        // 3. Pára de digitar e envia a mensagem
        setTypingUser(null);
        
        const text = messagePool[messageCounter % messagePool.length];
        const newMessage: Message = {
          uid: `${'\'\'\''}${Date.now()}-${Math.random()}`,
          name: user.name,
          avatarURL: user.avatarURL,
          text: text,
          role: 'user',
        };

        setMessages(prevMessages => [...prevMessages, newMessage]);
        setMessageCounter(prevCounter => prevCounter + 1);

      }, typingDuration);
    };

    // Inicia o próximo ciclo de simulação
    const cycleDuration = Math.random() * 3000 + 4000; // entre 4s e 7s
    const interval = setInterval(simulateChat, cycleDuration);

    return () => clearInterval(interval);
  }, [messageCounter, messages.length]);

  useEffect(() => {
    if (scrollAreaViewportRef.current) {
      scrollAreaViewportRef.current.scrollTop = scrollAreaViewportRef.current.scrollHeight;
    }
  }, [messages, typingUser]);


  return (
    <div 
        className="relative w-full h-[360px] rounded-xl flex flex-col animate-fade-in-up border border-border" 
        style={{
            animationDelay: '150ms',
            backgroundImage: 'url(https://i.imgur.com/1uCrs2M.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/30 backdrop-blur-sm rounded-t-xl">
        <h2 className="font-orbitron font-bold text-white chat-header-glitch" data-text="Chat Global">Chat Global</h2>
        <div className="flex items-center gap-1.5 h-6 px-2 rounded-full bg-secondary">
          <Zap className="w-3 h-3 text-bk-success" />
          <span className="text-xs font-semibold text-muted-foreground">
            1,245
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4 bg-black/20 backdrop-blur-sm" viewportRef={scrollAreaViewportRef}>
        <div className="space-y-4">
          {messages.map(msg => (
              <ChatBubble key={msg.uid} {...msg} />
          ))}
          {typingUser && (
            <div className="flex items-center gap-2 p-2 animate-bubble-enter">
              <span className="text-xs text-muted-foreground font-medium">{typingUser.name} está digitando</span>
              <div className="flex gap-1 items-center">
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce"></span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-white/10 mt-auto bg-black/30 backdrop-blur-sm rounded-b-xl">
        <div className="relative">
          <Input
            placeholder="Escreva aqui..."
            className="h-10 rounded-md bg-input/80 border-border pr-10"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground hover:text-primary"
          >
            <Rocket className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
