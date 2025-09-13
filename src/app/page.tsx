'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { TopBar } from '@/components/launcher/TopBar';
import { HeroCard } from '@/components/launcher/HeroCard';
import { ChatPanel } from '@/components/launcher/ChatPanel';
import { FeaturedCarousel } from '@/components/launcher/FeaturedCarousel';
import { Sidebar } from '@/components/launcher/Sidebar';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';
import { DynamicGains } from '@/components/launcher/DynamicGains';
import { WhatsappGroupsCard } from '@/components/launcher/WhatsappGroupsCard';
import { CharacterCarousel } from '@/components/launcher/CharacterCarousel';
import { FrenteirosTriggerCard } from '@/components/launcher/FrenteirosTriggerCard';
import { NetflixAulas } from '@/components/launcher/NetflixAulas';
import { Loader2 } from 'lucide-react';
import { GainsNotificationsPanel } from '@/components/launcher/GainsNotificationsPanel';

const FrenteirosGrid = React.lazy(() => 
  import('@/components/launcher/FrenteirosGrid').then(module => ({ default: module.FrenteirosGrid }))
);

const MemoizedHeroCard = React.memo(HeroCard);
const MemoizedFeaturedCarousel = React.memo(FeaturedCarousel);
const MemoizedWhatsappGroupsCard = React.memo(WhatsappGroupsCard);
const MemoizedCharacterCarousel = React.memo(CharacterCarousel);
const MemoizedNetflixAulas = React.memo(NetflixAulas);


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
    <div className="min-h-screen flex flex-col sm:flex-row overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col p-4 sm:p-5 overflow-hidden">
        <TopBar />
        <div className="overflow-auto scrollbar-hide">
          <div className="mt-4 flex flex-col">
            <div className="animate-fade-in-up mb-0">
              <DynamicGains />
            </div>
            
            <PanelGroup direction={isMobile ? 'vertical' : 'horizontal'} className="min-h-[360px] mb-5">
              <Panel defaultSize={75} minSize={30} className="overflow-hidden">
                <div className="animate-fade-in-up h-full" style={{ animationDelay: '100ms' }}>
                  <MemoizedHeroCard />
                </div>
              </Panel>
              <PanelResizeHandle className={isMobile ? 'h-4 w-full flex justify-center' : 'w-4 flex items-center justify-center bg-transparent group'}>
                <div className={isMobile ? 'h-1 w-10 mx-auto rounded-full bg-border group-hover:bg-primary transition-colors' : "w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
              </PanelResizeHandle>
              <Panel defaultSize={25} minSize={20} className="overflow-hidden">
                 <div className="animate-fade-in-up h-full" style={{ animationDelay: '200ms' }}>
                  <ChatPanel />
                </div>
              </Panel>
            </PanelGroup>

            <div className="animate-fade-in-up mb-5" style={{ animationDelay: '300ms' }}>
              <MemoizedFeaturedCarousel />
            </div>

            <PanelGroup direction={isMobile ? 'vertical' : 'horizontal'} className="min-h-[280px] mb-5">
              <Panel defaultSize={60} minSize={30} className="overflow-hidden">
                <div className="animate-fade-in-up h-full" style={{ animationDelay: '400ms' }}>
                  <MemoizedWhatsappGroupsCard />
                </div>
              </Panel>
               <PanelResizeHandle className={isMobile ? 'h-4 w-full flex justify-center' : 'w-4 flex items-center justify-center bg-transparent group'}>
                <div className={isMobile ? 'h-1 w-10 mx-auto rounded-full bg-border group-hover:bg-primary transition-colors' : "w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
              </PanelResizeHandle>
              <Panel defaultSize={40} minSize={25} className="overflow-hidden">
                  <div className="animate-fade-in-up h-full" style={{ animationDelay: '450ms' }}>
                    <GainsNotificationsPanel />
                  </div>
              </Panel>
            </PanelGroup>

            <div className="animate-fade-in-up mb-5" style={{ animationDelay: '500ms' }}>
              <MemoizedCharacterCarousel />
            </div>
            
             <div className="animate-fade-in-up mb-5" style={{ animationDelay: '600ms' }}>
              <FrenteirosTriggerCard 
                isOpen={showFrenteiros}
                onClick={() => setShowFrenteiros((prev) => !prev)} 
              />
              {showFrenteiros && (
                <Suspense fallback={
                  <div className="flex items-center justify-center h-48">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                }>
                  <div className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                    <FrenteirosGrid />
                  </div>
                </Suspense>
              )}
            </div>
            
            <div className="animate-fade-in-up mb-5" style={{ animationDelay: '700ms' }}>
              <MemoizedNetflixAulas />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
