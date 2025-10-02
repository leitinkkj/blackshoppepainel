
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
import { WhatsappGroupsCard } from '@/components/launcher/WhatsappGroupsCard';
import { CharacterCarousel } from '@/components/launcher/CharacterCarousel';
import { FrenteirosTriggerCard } from '@/components/launcher/FrenteirosTriggerCard';
import { NetflixAulas } from '@/components/launcher/NetflixAulas';
import { Loader2, Menu } from 'lucide-react';
import { GainsNotificationsPanel } from '@/components/launcher/GainsNotificationsPanel';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { NavigationMenuMobile } from '@/components/launcher/NavigationMenuMobile';

const FrenteirosGrid = React.lazy(() => 
  import('@/components/launcher/FrenteirosGrid').then(module => ({ default: module.FrenteirosGrid }))
);

const MemoizedHeroCard = React.memo(HeroCard);
const MemoizedFeaturedCarousel = React.memo(FeaturedCarousel);
const MemoizedWhatsappGroupsCard = React.memo(WhatsappGroupsCard);
const MemoizedCharacterCarousel = React.memo(CharacterCarousel);
const MemoizedNetflixAulas = React.memo(NetflixAulas);
const MemoizedChatPanel = React.memo(ChatPanel);


export default function LauncherPage() {
  const [isMobile, setIsMobile] = React.useState(false);
  const [showFrenteiros, setShowFrenteiros] = React.useState(false);
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="h-screen w-screen flex flex-col overflow-hidden">
        <header className="flex-shrink-0 flex items-center justify-between p-2 bg-card/80 border-b border-border z-20">
          <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6 text-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[280px] bg-card/95 border-r border-border backdrop-blur-md">
              <SheetTitle className="sr-only">Navegação Principal</SheetTitle>
              <NavigationMenuMobile onLinkClick={() => setSidebarOpen(false)} />
            </SheetContent>
          </Sheet>
          <TopBar />
        </header>

        <main className="flex-1 overflow-y-auto scrollbar-hide p-2 space-y-5">
          <div className="h-[280px]">
            <MemoizedHeroCard />
          </div>
          <MemoizedFeaturedCarousel />
          <MemoizedWhatsappGroupsCard />
          <GainsNotificationsPanel />
          <MemoizedCharacterCarousel />
          <div>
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
          <div className="mb-5">
            <MemoizedNetflixAulas />
          </div>
           <div className="h-[360px]">
            <MemoizedChatPanel />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col sm:flex-row overflow-hidden">
      
      <Sidebar />
      <main className="flex-1 flex flex-col p-2 sm:p-5 overflow-hidden">
        <TopBar />
        <div className="overflow-auto scrollbar-hide flex-1">
          <div className="mt-4 flex flex-col gap-5">
            
            <PanelGroup direction={'horizontal'} className="min-h-[360px]">
              <Panel defaultSize={75} minSize={30} className="overflow-hidden">
                <div className="h-full">
                  <MemoizedHeroCard />
                </div>
              </Panel>
              <PanelResizeHandle className={'w-4 flex items-center justify-center bg-transparent group'}>
                <div className={"w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
              </PanelResizeHandle>
              <Panel defaultSize={25} minSize={20} className="overflow-hidden">
                 <div className="h-full">
                  <MemoizedChatPanel />
                </div>
              </Panel>
            </PanelGroup>

            <div>
              <MemoizedFeaturedCarousel />
            </div>

            <PanelGroup direction={'horizontal'} className="min-h-[360px]">
              <Panel defaultSize={60} minSize={30} className="overflow-hidden">
                <div className="h-full">
                  <MemoizedWhatsappGroupsCard />
                </div>
              </Panel>
               <PanelResizeHandle className={'w-4 flex items-center justify-center bg-transparent group'}>
                <div className={"w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
              </PanelResizeHandle>
              <Panel defaultSize={40} minSize={25} className="overflow-hidden">
                  <div className="h-full">
                    <GainsNotificationsPanel />
                  </div>
              </Panel>
            </PanelGroup>

            <div>
              <MemoizedCharacterCarousel />
            </div>
            
             <div>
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
            
            <div className="mb-5">
              <MemoizedNetflixAulas />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
