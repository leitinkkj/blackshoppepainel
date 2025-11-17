

'use client';
import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { NicheHeader } from '@/components/black-shoppe/NicheHeader';
import { niches } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import { AccessoriesPageLayout } from '@/components/black-shoppe/AccessoriesPageLayout';

export default function NichePage({ params }: { params: { slug: string } }) {
  const resolvedParams = React.use(params as any) || params;
  const { slug } = resolvedParams;
  const niche = niches.find((n) => n.slug === slug);

  if (!niche) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto">
         <NicheHeader niche={niche} />
         <AccessoriesPageLayout />
      </main>
    </div>
  );
}
