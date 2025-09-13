
'use client';

import * as React from 'react';
import { Header } from '@/components/minerador/Header';
import { LeftSidebar } from '@/components/minerador/LeftSidebar';
import { RightSidebar } from '@/components/minerador/RightSidebar';
import { CentralDisplay } from '@/components/minerador/CentralDisplay';
import { CosmicBackground } from '@/components/minerador/CosmicBackground';
import type { Centro } from '@/lib/minerador-data';

export default function BuscadorPromocoesPage() {
  const [selectedCenter, setSelectedCenter] = React.useState<Centro | null>(null);

  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white font-sans flex flex-col overflow-y-auto md:overflow-hidden">
      <CosmicBackground />
      <div className="relative z-10 flex flex-col flex-grow w-full h-full">
        <Header />
        <main className="flex-grow flex flex-col lg:flex-row gap-4 p-4 w-full min-h-0">
          <div className="w-full lg:w-[280px] lg:flex-shrink-0">
            <LeftSidebar 
              selectedCenter={selectedCenter}
              onSelectCenter={setSelectedCenter}
            />
          </div>
          <div className="flex-grow flex w-full min-h-[400px]">
            <CentralDisplay selectedCenter={selectedCenter} />
          </div>
          <div className="w-full lg:w-[320px] lg:flex-shrink-0">
            <RightSidebar selectedCenter={selectedCenter} />
          </div>
        </main>
      </div>
    </div>
  );
}
