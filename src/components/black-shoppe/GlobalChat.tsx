
'use client';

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

const chatMessages = [
  {
    avatar: 'https://picsum.photos/seed/user1/40/40',
    name: 'Carlos Silva',
    message: 'Alguém sabe um bom fornecedor de eletrônicos na Santa Ifigênia?',
  },
  {
    avatar: 'https://picsum.photos/seed/user2/40/40',
    name: 'Juliana Costa',
    message: 'Eu conheço um! A TechGadgets BR tem os melhores preços.',
    isOwnMessage: true,
  },
  {
    avatar: 'https://picsum.photos/seed/user3/40/40',
    name: 'Bruno Rocha',
    message: 'Opa, valeu pela dica! Vou conferir.',
  },
  {
    avatar: 'https://picsum.photos/seed/user4/40/40',
    name: 'Mariana Lima',
    message: 'Falando em dicas, alguém tem contato de fornecedor de perfumes importados?',
  },
  {
    avatar: 'https://picsum.photos/seed/user5/40/40',
    name: 'Ricardo Alves',
    message: 'Tenho sim, a Aroma & Cia é a melhor. Mando o contato no privado.',
  },
  {
    avatar: 'https://picsum.photos/seed/user1/40/40',
    name: 'Carlos Silva',
    message: 'Show de bola, pessoal!',
  },
];


export function GlobalChat() {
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
      >
        <SheetHeader className="p-4 border-b border-white/10">
          <SheetTitle className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" />
            <span className="font-headline text-xl text-white">Chat Global</span>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
                {chatMessages.map((msg, index) => (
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
