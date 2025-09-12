
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

type AulaCardProps = {
  title: string;
  description: string;
  thumbnailUrl: string;
};

export function AulaCard({ title, description, thumbnailUrl }: AulaCardProps) {
  return (
    <div className="relative group overflow-hidden rounded-xl bg-card border border-border shadow-lg transition-all duration-300 hover:shadow-glow hover:border-primary/50 hover:-translate-y-1">
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
      </div>
      <div className="p-4 space-y-2">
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
