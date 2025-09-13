
'use client';

import * as React from 'react';
import { Header } from '@/components/minerador/Header';
import { LeftSidebar } from '@/components/minerador/LeftSidebar';
import { RightSidebar } from '@/components/minerador/RightSidebar';
import { CentralDisplay } from '@/components/minerador/CentralDisplay';
import { CosmicBackground } from '@/components/minerador/CosmicBackground';

export default function BuscadorPromocoesPage() {
  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white font-sans flex flex-col overflow-x-hidden">
      <CosmicBackground />
      <div className="relative z-10 flex flex-col flex-grow w-full">
        <Header />
        <main className="flex-grow flex flex-col lg:flex-row gap-4 p-4 w-full">
          <div className="w-full lg:w-[280px] lg:flex-shrink-0">
            <LeftSidebar />
          </div>
          <div className="flex-grow flex w-full">
            <CentralDisplay />
          </div>
          <div className="w-full lg:w-[320px] lg:flex-shrink-0">
            <RightSidebar />
          </div>
        </main>
      </div>
    </div>
  );
}
