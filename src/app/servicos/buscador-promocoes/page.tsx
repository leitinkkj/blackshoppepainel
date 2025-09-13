
'use client';

import * as React from 'react';
import { Header } from '@/components/minerador/Header';
import { LeftSidebar } from '@/components/minerador/LeftSidebar';
import { RightSidebar } from '@/components/minerador/RightSidebar';
import { Footer } from '@/components/minerador/Footer';
import { CentralDisplay } from '@/components/minerador/CentralDisplay';
import { CosmicBackground } from '@/components/minerador/CosmicBackground';

export default function BuscadorPromocoesPage() {
  return (
    <div className="h-screen w-screen bg-[#0d0d0d] text-white font-sans flex flex-col overflow-hidden">
      <CosmicBackground />
      <div className="relative z-10 flex flex-col flex-grow">
        <Header />
        <main className="flex-grow grid grid-cols-[280px_1fr_320px] grid-rows-1 gap-4 p-4 overflow-hidden">
          <LeftSidebar />
          <CentralDisplay />
          <RightSidebar />
        </main>
        <Footer />
      </div>
    </div>
  );
}
