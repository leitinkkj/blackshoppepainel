
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

type AulaCardProps = {
  title: string;
  description: string;
  thumbnailUrl: string; // Manter a prop, mesmo que não seja usada diretamente na imagem, para consistência
};

export function AulaCard({ title, description, thumbnailUrl }: AulaCardProps) {
  return (
    <div className="relative group overflow-hidden rounded-xl bg-card border border-border shadow-lg transition-all duration-300 hover:shadow-glow hover:border-primary/50 hover:-translate-y-1 aspect-[16/9] w-full flex flex-col justify-end">
      {/* Imagem de fundo */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: "url('https://i.imgur.com/QhLMr8g.png')" }}
      />
      {/* Overlay escuro para legibilidade */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Conteúdo do card */}
      <div className="relative p-4 space-y-2 z-10">
        <h3 className="font-orbitron font-bold text-white text-lg truncate">{title}</h3>
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-sm">{description}</p>
          <Button
            size="icon"
            className="rounded-lg bg-primary/90 text-primary-foreground transition-all transform group-hover:scale-110 group-hover:shadow-glow"
          >
            <Play className="w-5 h-5 fill-current" />
          </Button>
        </div>
      </div>
    </div>
  );
}
