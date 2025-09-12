'use client';

import * as React from 'react';
import { TopBar } from '@/components/launcher/TopBar';
import { HeroCard } from '@/components/launcher/HeroCard';
import { ChatPanel } from '@/components/launcher/ChatPanel';
import { FeaturedCarousel } from '@/components/launcher/FeaturedCarousel';
import { Sidebar } from '@/components/launcher/Sidebar';
import { ParticleBackground } from '@/components/launcher/ParticleBackground';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';
import { DynamicGains } from '@/components/launcher/DynamicGains';
import { WhatsappGroupsCard } from '@/components/launcher/WhatsappGroupsCard';
import { CharacterCarousel } from '@/components/launcher/CharacterCarousel';
import { FrenteirosGrid } from '@/components/launcher/FrenteirosGrid';
import { FrenteirosTriggerCard } from '@/components/launcher/FrenteirosTriggerCard';
import { cn } from '@/lib/utils';

export default function LauncherPage() {
  const [isMobile, setIsMobile] = React.useState(false);
  const [showFrenteiros, setShowFrenteiros] = React.useState(false);

  React.useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col sm:flex-row bg-background overflow-hidden">
      <ParticleBackground />
      <Sidebar />
      <main className="flex-1 flex flex-col p-4 sm:p-5 overflow-hidden">
        <TopBar />
        <div className="flex-1 flex flex-col gap-5 mt-4 overflow-auto scrollbar-hide">
          <div className="animate-fade-in-up">
            <DynamicGains />
          </div>
          <div className="flex-1 flex flex-col gap-5">
            {/* Primeira Linha de Painéis */}
            <PanelGroup direction={isMobile ? 'vertical' : 'horizontal'} className="min-h-[360px]">
              <Panel defaultSize={75} minSize={30} className="overflow-hidden">
                <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                  <HeroCard />
                </div>
              </Panel>
              <PanelResizeHandle className={isMobile ? 'h-4 w-full flex justify-center' : 'w-4 flex items-center justify-center bg-transparent group'}>
                <div className={isMobile ? 'h-1 w-10 mx-auto rounded-full bg-border group-hover:bg-primary transition-colors' : "w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
              </PanelResizeHandle>
              <Panel defaultSize={25} minSize={20} className="overflow-hidden">
                <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  <ChatPanel />
                </div>
              </Panel>
            </PanelGroup>

            <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <FeaturedCarousel />
            </div>

            {/* Segunda Linha de Painéis */}
            <div className="min-h-[360px] animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <WhatsappGroupsCard />
            </div>

            {/* Carrossel de Personagens */}
            <div className="animate-fade-in-up" style={{ animationDelay: '500ms' }}>
              <CharacterCarousel />
            </div>
            
            {/* Seção Frenteiros Interativa */}
            <div className="animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <FrenteirosTriggerCard onClick={() => setShowFrenteiros(!showFrenteiros)} isOpen={showFrenteiros} />
              {showFrenteiros && (
                 <div className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up" data-state={showFrenteiros ? 'open' : 'closed'}>
                    <FrenteirosGrid />
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
