
'use client';
import { Rocket, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { ChatBubble } from './ChatBubble';

// Mock data, to be replaced by Firestore
const mockMessages = [
  { uid: '1', name: 'Mascote', avatarURL: 'https://i.imgur.com/InDTaCa.png', text: 'Bem-vindo ao Chat Global! Diga oi para a comunidade.', role: 'mascote' },
  { uid: '2', name: 'Carlos', avatarURL: 'https://picsum.photos/seed/user1/40/40', text: 'Opa, e aí pessoal! Alguém tem dica de fornecedor de eletrônicos?', role: 'user' },
  { uid: '3', name: 'Juliana', avatarURL: 'https://picsum.photos/seed/user2/40/40', text: 'Eu conheço um ótimo na Sta. Ifigênia, vou te mandar no privado!', role: 'user' },
    { uid: '4', name: 'Fernando', avatarURL: 'https://picsum.photos/seed/user3/40/40', text: 'Show de bola!', role: 'user' },
];


export function ChatPanel() {
  return (
    <div className="relative w-full h-[360px] rounded-xl flex flex-col animate-fade-in-up chat-panel-premium" style={{animationDelay: '150ms'}}>
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h2 className="font-orbitron font-bold text-white chat-header-glitch" data-text="Chat Global">Chat Global</h2>
        <div className="flex items-center gap-1.5 h-6 px-2 rounded-full bg-secondary">
          <Zap className="w-3 h-3 text-bk-success" />
          <span className="text-xs font-semibold text-muted-foreground">
            1,245
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {mockMessages.map(msg => (
              <ChatBubble key={msg.uid} {...msg} />
          ))}
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-white/10 mt-auto">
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
