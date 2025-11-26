
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function NotFound() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="relative mb-8 w-48 h-48">
        <Image
          src={placeholderImages.mascot.thoughtful}
          alt="Mascote Pensativo"
          width={200}
          height={200}
          className="animate-pulse"
        />
      </div>
      <h1 className="text-4xl font-bold text-primary neon-glow">404 - Página Não Encontrada</h1>
      <p className="mt-4 text-muted-foreground">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link href="/" className="mt-8">
        <Button>Voltar para o Início</Button>
      </Link>
    </div>
  );
}
