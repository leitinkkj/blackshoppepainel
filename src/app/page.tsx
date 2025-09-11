
import { TopBar } from '@/components/launcher/TopBar';
import { HeroCard } from '@/components/launcher/HeroCard';
import { ChatPanel } from '@/components/launcher/ChatPanel';
import { FeaturedCarousel } from '@/components/launcher/FeaturedCarousel';

export default function LauncherPage() {
  return (
    <div className="w-full max-w-[1280px] mx-auto">
      <TopBar />
      <div className="grid grid-cols-12 gap-5 mt-4">
        <div className="col-span-12 lg:col-span-9">
          <HeroCard />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <ChatPanel />
        </div>
        <div className="col-span-12 mt-5">
           <FeaturedCarousel />
        </div>
      </div>
    </div>
  );
}
