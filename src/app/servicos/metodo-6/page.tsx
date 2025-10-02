
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

const ModuleCard = ({ number, title, description, progress, isLocked, mascotPose }: { number: number, title: string, description: string, progress: number, isLocked: boolean, mascotPose?: string }) => (
    <div className="glassmorphism rounded-xl border border-white/10 w-full sm:w-80 flex-shrink-0 p-6 flex flex-col relative overflow-hidden transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
        {mascotPose && (
            <div className="absolute -top-8 -right-8 opacity-80 group-hover:opacity-100 transition-opacity">
                <Image 
                    src={mascotPose}
                    alt="Mascote Black Shoppe"
                    width={100}
                    height={100}
                />
            </div>
        )}
        <div className="flex items-center justify-between mb-4">
            <span className="font-headline text-primary text-xl">Módulo {number}</span>
            {isLocked && <Lock className="w-5 h-5 text-muted-foreground" />}
        </div>
        <h3 className="font-headline text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-6 flex-grow">{description}</p>
        <Progress value={isLocked ? 0 : progress} className="mb-6 h-2" />
        <Button className="w-full font-bold" disabled={isLocked}>
            {isLocked ? <Lock className="mr-2"/> : (progress === 100 ? <CheckCircle className="mr-2"/> : <PlayCircle className="mr-2" />)}
            {isLocked ? 'Em Breve' : (progress === 100 ? 'Revisar Aula' : 'Começar a Estudar')}
        </Button>
    </div>
)

export default function Metodo6Page() {
  return (
      <div className="min-h-screen bg-transparent text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col items-center justify-center text-center p-4 sm:p-8 overflow-y-auto">
            <div className="relative mb-6">
                <Image 
                    src={placeholderImages.mascot.mentor}
                    alt="Mascote Black Shoppe Mentor"
                    width={120}
                    height={120}
                    className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
                />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold neon-orange-text">O Método 6</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mb-12">
                Aulas da Black Shoppe com a estratégia que vai te transformar em fornecedor em 4 meses. Conteúdo em atualização, disponível em breve!
            </p>

            <div className="w-full flex justify-center">
                <div className="flex flex-col sm:flex-row gap-8 pb-4 overflow-x-auto sm:overflow-x-visible scrollbar-hide">
                    <ModuleCard number={1} title="Encontrando Fornecedores Lucrativos" description="Identifique fornecedores confiáveis e avalie margens de lucro usando buscadores e ferramentas online." progress={0} isLocked={true} mascotPose={placeholderImages.mascot.celebrating} />
                    <ModuleCard number={2} title="Automatizando Pesquisas com IAs" description="Use IAs para analisar tendências, criar alertas e rastrear preços, otimizando seu tempo." progress={0} isLocked={true} />
                    <ModuleCard number={3} title="Alavancando Estoque e Vendas" description="Precificação inteligente, planejamento de estoque baseado em dados e logística eficiente." progress={0} isLocked={true} />
                    <ModuleCard number={4} title="Estratégias Avançadas de Venda" description="Cadastre produtos em marketplaces, acelere vendas com tráfego pago e use as redes sociais a seu favor." progress={0} isLocked={true} mascotPose="https://i.imgur.com/ivbGYOh.png" />
                </div>
            </div>
        </main>
      </div>
  );
}
