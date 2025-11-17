
'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { TopBar } from '@/components/launcher/TopBar';
import { Sidebar } from '@/components/launcher/Sidebar';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';
import { Loader2, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { NavigationMenuMobile } from '@/components/launcher/NavigationMenuMobile';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';

// Lazy-loaded components
const HeroCard = React.lazy(() => import('@/components/launcher/HeroCard').then(module => ({ default: module.HeroCard })));
const FeaturedCarousel = React.lazy(() => import('@/components/launcher/FeaturedCarousel').then(module => ({ default: module.FeaturedCarousel })));
const WhatsappGroupsCard = React.lazy(() => import('@/components/launcher/WhatsappGroupsCard').then(module => ({ default: module.WhatsappGroupsCard })));
const CharacterCarousel = React.lazy(() => import('@/components/launcher/CharacterCarousel').then(module => ({ default: module.CharacterCarousel })));
const FrenteirosTriggerCard = React.lazy(() => import('@/components/launcher/FrenteirosTriggerCard').then(module => ({ default: module.FrenteirosTriggerCard })));
const NetflixAulas = React.lazy(() => import('@/components/launcher/NetflixAulas').then(module => ({ default: module.NetflixAulas })));
const GainsNotificationsPanel = React.lazy(() => import('@/components/launcher/GainsNotificationsPanel').then(module => ({ default: module.GainsNotificationsPanel })));
const FrenteirosGrid = React.lazy(() => import('@/components/launcher/FrenteirosGrid').then(module => ({ default: module.FrenteirosGrid })));

const SuspenseLoader = () => (
    <div className="flex items-center justify-center h-48 w-full">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
);


export default function LauncherPage() {
  const [isClient, setIsClient] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [showFrenteiros, setShowFrenteiros] = React.useState(false);
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);
  
  const { user } = useAuth();

  if (!isClient) {
    // Render a server-side placeholder or null to avoid hydration mismatch
    return null;
  }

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
           {!user && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
              <p className="text-sm text-primary">Você não está logado. <Link href="/login" className="font-bold underline">Faça login</Link> para interagir.</p>
            </div>
          )}
          <Suspense fallback={<SuspenseLoader />}>
            <div className="h-[280px]">
              <HeroCard />
            </div>
            <FeaturedCarousel />
            <WhatsappGroupsCard />
            <GainsNotificationsPanel />
            <CharacterCarousel />
            <div>
              <FrenteirosTriggerCard 
                isOpen={showFrenteiros}
                onClick={() => setShowFrenteiros((prev) => !prev)} 
              />
              {showFrenteiros && (
                <Suspense fallback={<SuspenseLoader />}>
                  <div className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                    <FrenteirosGrid />
                  </div>
                </Suspense>
              )}
            </div>
            <div className="mb-5">
              <NetflixAulas />
            </div>
          </Suspense>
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
             {!user && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                <p className="text-sm text-primary">Você não está logado. <Link href="/login" className="font-bold underline">Faça login</Link> para uma experiência completa.</p>
              </div>
            )}
            
            <Suspense fallback={<SuspenseLoader />}>
                <PanelGroup direction={'horizontal'} className="min-h-[360px]">
                <Panel defaultSize={75} minSize={30} className="overflow-hidden">
                    <div className="h-full">
                    <HeroCard />
                    </div>
                </Panel>
                <PanelResizeHandle className={'w-4 flex items-center justify-center bg-transparent group'}>
                    <div className={"w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors"} />
                </PanelResizeHandle>
                <Panel defaultSize={25} minSize={20} className="overflow-hidden">
                    <div className="h-full">
                    <GainsNotificationsPanel />
                    </div>
                </Panel>
                </PanelGroup>

                <div>
                <FeaturedCarousel />
                </div>

                <div>
                <WhatsappGroupsCard />
                </div>

                <div>
                <CharacterCarousel />
                </div>
                
                <div>
                <FrenteirosTriggerCard 
                    isOpen={showFrenteiros}
                    onClick={() => setShowFrenteiros((prev) => !prev)} 
                />
                {showFrenteiros && (
                    <Suspense fallback={<SuspenseLoader />}>
                    <div className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                        <FrenteirosGrid />
                    </div>
                    </Suspense>
                )}
                </div>
                
                <div className="mb-5">
                <NetflixAulas />
                </div>
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
