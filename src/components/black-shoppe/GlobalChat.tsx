
'use client';

import * as React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send } from 'lucide-react';
import { ChatBubble } from './ChatBubble';
import { ScrollArea } from '../ui/scroll-area';

const mockUsers = [
  { name: 'Carlos Silva', avatar: 'https://picsum.photos/seed/user1/40/40' },
  { name: 'Juliana Costa', avatar: 'https://picsum.photos/seed/user2/40/40' },
  { name: 'Bruno Rocha', avatar: 'https://picsum.photos/seed/user3/40/40' },
  { name: 'Mariana Lima', avatar: 'https://picsum.photos/seed/user4/40/40' },
  { name: 'Ricardo Alves', avatar: 'https://picsum.photos/seed/user5/40/40' },
  { name: 'Fernanda Dias', avatar: 'https://picsum.photos/seed/user6/40/40' },
  { name: 'Lucas Martins', avatar: 'https://picsum.photos/seed/user7/40/40' },
];

const mockMessages = [
  "Alguém sabe um bom fornecedor de eletrônicos na Santa Ifigênia?",
  "Eu conheço um! A TechGadgets BR tem os melhores preços.",
  "Opa, valeu pela dica! Vou conferir.",
  "Falando em dicas, alguém tem contato de fornecedor de perfumes importados?",
  "Tenho sim, a Aroma & Cia é a melhor. Mando o contato no privado.",
  "Show de bola, pessoal!",
  "Qual a melhor transportadora pra enviar pro Nordeste?",
  "To procurando uns sneakers da moda, alguma sugestão?",
  "A Kickz Society tem uns modelos exclusivos, vale a pena ver.",
  "Alguém já comprou na VaporZone? É confiável?",
  "Sim, super confiável! Chegou tudo certo pra mim.",
  "Esse grupo aqui é o melhor pra fazer networking!",
];

const initialChatMessages = [
  {
    avatar: 'https://picsum.photos/seed/user1/40/40',
    name: 'Carlos Silva',
    message: 'Alguém sabe um bom fornecedor de eletrônicos na Santa Ifigênia?',
  },
  {
    avatar: 'https://picsum.photos/seed/user2/40/40',
    name: 'Juliana Costa',
    message: 'Eu conheço um! A TechGadgets BR tem os melhores preços.',
  },
];

export function GlobalChat() {
    const [messages, setMessages] = React.useState(initialChatMessages);
    const viewportRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (viewportRef.current) {
            viewportRef.current.scrollTo({ top: viewportRef.current.scrollHeight, behavior: 'smooth' });
        }
    };
    
    React.useEffect(() => {
        const addRandomMessage = () => {
            const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
            const randomMessage = mockMessages[Math.floor(Math.random() * mockMessages.length)];
            
            setMessages(prevMessages => [
                ...prevMessages,
                {
                    ...randomUser,
                    message: randomMessage
                }
            ]);
        };

        const intervalId = setInterval(addRandomMessage, Math.random() * (180000 - 120000) + 120000); // Entre 2 e 3 minutos

        return () => clearInterval(intervalId);
    }, []);

    React.useEffect(() => {
        // A short delay ensures the DOM has updated before we try to scroll
        const timer = setTimeout(() => {
            scrollToBottom();
        }, 100);
        return () => clearTimeout(timer);
    }, [messages]);


  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MessageCircle className="h-5 w-5" />
          <span className="sr-only">Abrir Chat Global</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-md p-0 flex flex-col glassmorphism"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <SheetHeader className="p-4 border-b border-white/10">
          <SheetTitle className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" />
            <span className="font-headline text-xl text-white">Chat Global</span>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 p-4" viewportRef={viewportRef}>
            <div className="space-y-6">
                {messages.map((msg, index) => (
                    <ChatBubble key={index} {...msg} />
                ))}
            </div>
        </ScrollArea>
        <div className="p-4 border-t border-white/10 bg-background/50">
            <div className="relative flex items-center">
                <Input 
                    placeholder="Digite sua mensagem..."
                    className="pr-14"
                />
                <Button size="icon" className="absolute right-2 rounded-full w-9 h-9">
                    <Send className="w-4 h-4"/>
                </Button>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
