
'use client';

import * as React from 'react';
import { TopBar } from '@/components/launcher/TopBar';
import { HeroCard } from '@/components/launcher/HeroCard';
import { ChatPanel } from '@/components/launcher/ChatPanel';
import { FeaturedCarousel } from '@/components/launcher/FeaturedCarousel';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';
import { ParticleBackground } from '@/components/launcher/ParticleBackground';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { NicheCarousel } from '@/components/launcher/NicheCarousel';

export default function LauncherPage() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <ParticleBackground />
      <AppHeader />
      <main className="flex-1 max-w-[1280px] w-full mx-auto flex flex-col p-4 sm:p-5">
        <TopBar />
        <div className="flex-1 flex flex-col gap-5 mt-4">
          <PanelGroup direction={isMobile ? 'vertical' : 'horizontal'} className="flex-1 overflow-hidden">
            <Panel defaultSize={isMobile ? 50 : 75} minSize={30}>
              <HeroCard />
            </Panel>
            <PanelResizeHandle className={isMobile ? 'h-4' : 'w-4 px-1.5 flex items-center justify-center bg-transparent rounded-full group'}>
              <div className={isMobile ? 'h-1 w-10 mx-auto rounded-full bg-border group-hover:bg-primary transition-colors duration-med' : "w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors duration-med"} />
            </PanelResizeHandle>
            <Panel defaultSize={isMobile ? 50 : 25} minSize={20}>
              <ChatPanel />
            </Panel>
          </PanelGroup>
          <div className="mt-5">
            <NicheCarousel />
          </div>
          <div className="mt-5">
            <FeaturedCarousel />
          </div>
        </div>
      </main>
    </div>
  );
}
