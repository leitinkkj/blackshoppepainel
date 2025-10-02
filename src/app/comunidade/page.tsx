
import { CommunityHeader } from '@/components/comunidade/CommunityHeader';
import { CommunitySidebar } from '@/components/comunidade/CommunitySidebar';
import { HotNewCard } from '@/components/comunidade/HotNewCard';
import { TrendingCard } from '@/components/comunidade/TrendingCard';
import { hotNewItems, trendingItems, bestItems } from '@/lib/comunidade-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function CommunityPage() {
  return (
    <div className="flex h-screen w-full bg-transparent text-white font-sans overflow-hidden">
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <CommunityHeader />

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 scrollbar-hide">
            <div className="space-y-10">
              {/* Hot & New Section */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold uppercase tracking-wider">Hot & New</h2>
                  <a href="#" className="text-sm font-bold text-primary hover:underline">SEE MORE ›</a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotNewItems.map((item) => (
                      <HotNewCard key={item.title} {...item} />
                  ))}
                </div>
              </section>

              {/* Trending Section */}
              <section>
                  <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold uppercase tracking-wider">Trending</h2>
                      <a href="#" className="text-sm font-bold text-primary hover:underline">SEE MORE ›</a>
                  </div>
                  <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                      <CarouselContent className="-ml-4">
                          {trendingItems.map((item) => (
                              <CarouselItem key={item.title} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                                  <TrendingCard {...item} />
                              </CarouselItem>
                          ))}
                      </CarouselContent>
                      <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden lg:flex" />
                      <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden lg:flex" />
                  </Carousel>
              </section>

              {/* Best Communities Section */}
              <section>
                  <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold uppercase tracking-wider">Best Communities</h2>
                      <a href="#" className="text-sm font-bold text-primary hover:underline">SEE MORE ›</a>
                  </div>
                  <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                      <CarouselContent className="-ml-4">
                          {bestItems.map((item) => (
                              <CarouselItem key={item.title} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                                  <TrendingCard {...item} />
                              </CarouselItem>
                          ))}
                      </CarouselContent>
                      <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden lg:flex" />
                      <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden lg:flex" />
                  </Carousel>
              </section>
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <div className="hidden md:block">
            <CommunitySidebar />
        </div>
      </div>
    </div>
  );
}
