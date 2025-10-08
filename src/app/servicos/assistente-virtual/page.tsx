
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bot, Lightbulb, Send, User } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

const QuickTipCard = ({ tip, icon: Icon, onTipClick }: { tip: string, icon: React.ElementType, onTipClick: (tip: string) => void }) => (
    <button onClick={() => onTipClick(tip)} className="glassmorphism p-4 rounded-lg flex items-center gap-4 border border-white/10 hover:border-primary/50 transition-colors text-left w-full">
        <Icon className="w-8 h-8 text-primary flex-shrink-0" />
        <p className="text-foreground text-sm">{tip}</p>
    </button>
);

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

export default function AssistenteVirtualPage() {
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [inputValue, setInputValue] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const scrollAreaRef = React.useRef<HTMLDivElement>(null);
    
    const scrollToBottom = () => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
        if (e) e.preventDefault();
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch('https://blackshoopeteste.app.n8n.cloud/webhook-test/chatpeguntas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ question: inputValue }),
            });

            if (!response.ok) {
                throw new Error('A resposta da rede não foi boa.');
            }

            const data = await response.json();
            
            let assistantResponse = 'Não recebi uma resposta válida.';
            if (typeof data === 'object' && data !== null) {
                // Tenta extrair a mensagem de propriedades comuns.
                // Se a propriedade existir, usa ela, senão tenta a próxima.
                assistantResponse = data.message || data.answer || data.text || JSON.stringify(data, null, 2);
            } else if (typeof data === 'string') {
                // Se a resposta já for uma string, usa diretamente.
                assistantResponse = data;
            }

            const assistantMessage: Message = { role: 'assistant', content: assistantResponse };
            setMessages(prev => [...prev, assistantMessage]);

        } catch (error) {
            console.error('Erro ao buscar resposta do webhook:', error);
            const errorMessage: Message = { role: 'assistant', content: 'Desculpe, não consegui obter uma resposta. Tente novamente mais tarde.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleTipClick = (tip: string) => {
        if (isLoading) return;
        setInputValue(tip);
        // Foca no input após clicar na dica
        document.getElementById('chat-input')?.focus();
    }

  return (
      <div className="min-h-screen bg-transparent text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col items-center p-4 md:p-8 w-full">
            <div className="relative w-full max-w-4xl flex flex-col items-center text-center flex-1">
                
                {messages.length === 0 && !isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="relative animate-fade-in-up mb-4">
                            <Image 
                                src={placeholderImages.mascot.thoughtful}
                                alt="Mascote Black Shoppe Pensativo" 
                                width={180}
                                height={180}
                                className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]"
                            />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold neon-orange-text mb-2">Assistente Virtual</h1>
                        <p className="text-muted-foreground mt-2 max-w-2xl mb-8">
                            Seu coach de IA para ajudar a resolver qualquer problema. Comece com uma pergunta ou escolha uma dica rápida.
                        </p>
                        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                            <QuickTipCard tip="Como posso melhorar meu fluxo de caixa?" icon={Lightbulb} onTipClick={handleTipClick} />
                            <QuickTipCard tip="Me dê ideias para uma campanha de marketing." icon={Lightbulb} onTipClick={handleTipClick}/>
                            <QuickTipCard tip="Qual a melhor forma de negociar com fornecedores?" icon={Lightbulb} onTipClick={handleTipClick}/>
                            <QuickTipCard tip="Crie um roteiro de prospecção de clientes." icon={Lightbulb} onTipClick={handleTipClick}/>
                        </div>
                    </div>
                ) : (
                    <ScrollArea className="w-full flex-1 mb-4" viewportRef={scrollAreaRef}>
                        <div className="p-4 space-y-6">
                            {messages.map((msg, index) => (
                                <div key={index} className={cn('flex items-start gap-4', msg.role === 'user' && 'justify-end')}>
                                    {msg.role === 'assistant' && (
                                        <Avatar className="w-10 h-10 border-2 border-primary">
                                            <AvatarImage src={placeholderImages.mascot.mage} />
                                            <AvatarFallback>IA</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        'max-w-lg rounded-xl p-4 text-left',
                                        msg.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted'
                                    )}>
                                        <p className="whitespace-pre-wrap">{msg.content}</p>
                                    </div>
                                     {msg.role === 'user' && (
                                        <Avatar className="w-10 h-10">
                                            <AvatarFallback><User /></AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-start gap-4">
                                     <Avatar className="w-10 h-10 border-2 border-primary">
                                        <AvatarImage src={placeholderImages.mascot.mage} />
                                        <AvatarFallback>IA</AvatarFallback>
                                    </Avatar>
                                     <div className="bg-muted rounded-xl p-4 space-y-2">
                                        <Skeleton className="h-4 w-[250px]" />
                                        <Skeleton className="h-4 w-[200px]" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                )}

                <div className="w-full glassmorphism p-6 md:p-8 rounded-2xl border border-white/20 shadow-xl mt-auto">
                    <form onSubmit={handleSubmit} className="relative flex items-center">
                        <Bot className="absolute left-4 w-6 h-6 text-muted-foreground" />
                        <Input 
                            id="chat-input"
                            placeholder="Digite sua pergunta para o assistente..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            disabled={isLoading}
                            className="w-full rounded-full pl-12 pr-24 py-6 text-lg border-2 border-primary/50 bg-input focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                        />
                        <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} className="absolute right-3 rounded-full w-12 h-12 bg-primary hover:bg-primary/90 neon-orange-box-shadow">
                            {isLoading ? <div className="w-6 h-6 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" /> : <Send className="w-6 h-6" />}
                        </Button>
                    </form>
                </div>
            </div>
        </main>
      </div>
  );
}
