
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);


export function WhatsappGroupsCard() {
  return (
    <div className="relative aspect-[840/360] w-full h-full min-h-[360px] rounded-xl bg-card border border-border shadow-default overflow-hidden group animate-fade-in-up hero-card-container">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: 'url(https://i.imgur.com/K6TKg6o.png)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      <div className="absolute inset-0 hero-card-noise" />

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 md:p-8">
        <div className="mb-4 p-3 rounded-full bg-green-500/10 border-2 border-green-500/30">
            <WhatsAppIcon className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-white">
          <span className="hero-glitch-text" data-text="GRUPOS DA BLACK SHOPPE">GRUPOS DA BLACK SHOPPE</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-lg">
          Conecte-se com a elite do mercado, acesse fornecedores VIP e participe de discussões estratégicas em nossos grupos exclusivos do WhatsApp.
        </p>
        <Button
          size="lg"
          className="mt-6 w-fit font-bold text-lg py-6 px-8 rounded-lg bg-green-500 text-white transition-all transform hover:scale-105 hover:shadow-glow active:scale-95"
          style={{ boxShadow: '0 0 18px rgba(34, 197, 94, 0.4)'}}
        >
          Entrar nos Grupos
          <ArrowRight className="ml-2 h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
