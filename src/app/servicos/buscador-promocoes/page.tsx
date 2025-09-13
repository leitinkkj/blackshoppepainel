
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
    <div className="h-screen w-screen bg-[#0d0d0d] text-white font-sans flex flex-col overflow-auto md:overflow-hidden">
      <CosmicBackground />
      <div className="relative z-10 flex flex-col flex-grow min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col lg:flex-row gap-4 p-4 overflow-y-auto lg:overflow-hidden">
          <div className="lg:w-[280px] lg:flex-shrink-0">
            <LeftSidebar />
          </div>
          <div className="flex-grow flex">
            <CentralDisplay />
          </div>
          <div className="lg:w-[320px] lg:flex-shrink-0">
            <RightSidebar />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
