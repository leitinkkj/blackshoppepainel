
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send, X, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChatBubble } from './ChatBubble';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

const placeholderMessages = [
    { id: 1, user: { name: 'Carlos Silva', avatar: 'https://picsum.photos/seed/frenteiro1/40/40' }, text: 'Alguém sabe um bom fornecedor de cases para celular?' },
    { id: 2, user: { name: 'Juliana Costa', avatar: 'https://picsum.photos/seed/frenteiro2/40/40' }, text: 'Sei de um ótimo no Paraguai, vou te mandar o contato no privado.' },
    { id: 3, user: { name: 'Ricardo Alves', avatar: 'https://picsum.photos/seed/frenteiro3/40/40' }, text: 'Pessoal, a nova linha de vapes da VaporZone tá com preço bom pra revenda.' },
    { id: 4, user: { name: 'Mariana Lima', avatar: 'https://picsum.photos/seed/frenteiro4/40/40' }, text: 'Qual a margem que vocês costumam trabalhar em cima de eletrônicos?' },
    { id: 5, user: { name: 'Você', avatar: 'https://picsum.photos/seed/user5/40/40' }, text: 'Estou procurando fornecedores de perfumes importados, alguma indicação?' },
    { id: 6, user: { name: 'Bruno Rocha', avatar: 'https://picsum.photos/seed/frenteiro5/40/40' }, text: 'Fala com a Aroma & Cia, eles são os melhores.' },
    { id: 7, user: { name: 'Camila', avatar: 'https://picsum.photos/seed/user1/40/40' }, text: 'Chegou coleção nova de Street Wear na Futura Fashion!' },
    { id: 8, user: { name: 'Fernando', avatar: 'https://picsum.photos/seed/user2/40/40' }, text: 'Alguém já testou os novos smartwatches V9?' },
];

export function GlobalChat() {
    const isMobile = useIsMobile();
    const [isOpen, setIsOpen] = React.useState(true); // Aberto por padrão no desktop
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);

    if (isMobile) {
        return (
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                    <Button className="fixed bottom-4 right-4 rounded-full h-16 w-16 shadow-lg neon-orange-box-shadow z-50">
                        <MessageSquare className="h-8 w-8" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-full p-0 flex flex-col glassmorphism border-t-2 border-primary/50">
                   <ChatContent onClose={() => setIsSheetOpen(false)}/>
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <aside className="hidden md:flex sticky top-0 h-screen">
             <div className={cn(
                "h-full flex flex-col bg-card/80 backdrop-blur-md border-l border-white/10 transition-all duration-300 ease-in-out relative",
                isOpen ? 'w-80 lg:w-96' : 'w-0'
            )}>
                 <Button 
                    variant="ghost"
                    size="icon" 
                    onClick={() => setIsOpen(!isOpen)} 
                    className="absolute top-1/2 -left-5 -translate-y-1/2 rounded-full h-10 w-10 border-2 border-border bg-card hover:bg-accent text-foreground z-20"
                >
                    {isOpen ? <ChevronRight /> : <ChevronLeft />}
                </Button>

                <div className={cn(
                    "flex flex-col h-full transition-opacity duration-200", 
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}>
                   <ChatContent onClose={() => setIsOpen(false)} />
                </div>
            </div>
        </aside>
    )
}


const ChatContent = ({ onClose }: { onClose: () => void }) => (
     <>
        <header className="p-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" />
                <h2 className="font-headline text-xl font-bold text-white">Chat Global</h2>
            </div>
             <Button variant="ghost" size="icon" onClick={onClose} className="md:hidden">
                <X className="w-5 h-5"/>
            </Button>
        </header>

        <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
                {placeholderMessages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
            </div>
        </ScrollArea>

        <footer className="p-4 border-t border-white/10 mt-auto flex-shrink-0 bg-background/50">
             <div className="relative flex items-center">
                <Input 
                    placeholder="Digite sua mensagem..."
                    className="w-full rounded-full pr-12"
                />
                <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full w-8 h-8 bg-primary hover:bg-primary/90">
                    <Send className="w-4 h-4" />
                </Button>
            </div>
        </footer>
    </>
)
