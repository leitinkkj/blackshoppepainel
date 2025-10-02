
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bot, Lightbulb, Send } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

const QuickTipCard = ({ tip, icon: Icon }: { tip: string, icon: React.ElementType }) => (
    <div className="glassmorphism p-4 rounded-lg flex items-center gap-4 border border-white/10 hover:border-primary/50 transition-colors">
        <Icon className="w-8 h-8 text-primary" />
        <p className="text-foreground text-sm">{tip}</p>
    </div>
)

export default function AssistenteVirtualPage() {
  return (
      <div className="min-h-screen bg-transparent text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 w-full">
            <div className="relative w-full max-w-4xl flex flex-col items-center text-center">
                 <div className="absolute -top-20 -right-10 animate-fade-in-up">
                    <Image 
                        src={placeholderImages.mascot.thoughtful}
                        alt="Mascote Black Shoppe Pensativo" 
                        width={180}
                        height={180}
                        className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]"
                    />
                 </div>

                <h1 className="text-4xl md:text-5xl font-bold neon-orange-text mb-2">Assistente Virtual de Negócios</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mb-8">
                    Seu coach de IA para ajudar a resolver qualquer problema em sua empresa. Comece com uma pergunta ou escolha uma dica rápida.
                </p>

                <div className="w-full glassmorphism p-6 md:p-8 rounded-2xl border border-white/20 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        <QuickTipCard tip="Como posso melhorar meu fluxo de caixa?" icon={Lightbulb} />
                        <QuickTipCard tip="Me dê ideias para uma campanha de marketing." icon={Lightbulb} />
                        <QuickTipCard tip="Qual a melhor forma de negociar com fornecedores?" icon={Lightbulb} />
                        <QuickTipCard tip="Crie um roteiro de prospecção de clientes." icon={Lightbulb} />
                    </div>
                    
                    <div className="relative flex items-center">
                        <Bot className="absolute left-4 w-6 h-6 text-muted-foreground" />
                        <Input 
                            placeholder="Digite sua pergunta para o assistente..."
                            className="w-full rounded-full pl-12 pr-24 py-6 text-lg border-2 border-primary/50 bg-input focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                        />
                        <Button size="icon" className="absolute right-3 rounded-full w-12 h-12 bg-primary hover:bg-primary/90 neon-orange-box-shadow">
                            <Send className="w-6 h-6" />
                        </Button>
                    </div>
                </div>
            </div>
        </main>
      </div>
  );
}
