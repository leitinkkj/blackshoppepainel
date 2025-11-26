
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Supplier } from '@/lib/placeholder-data';
import { niches } from '@/lib/placeholder-data';

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

const ReliabilityMeter = ({ level }: { level: number }) => (
    <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
            <div 
                key={i}
                className={cn(
                    "w-3 h-1.5 rounded-full transition-all",
                    i < level ? "bg-primary animate-pulse-fast" : "bg-muted/20"
                )}
                style={{ animationDelay: `${i * 100}ms` }}
            />
        ))}
    </div>
);

export function SupplierCard({ supplier }: { supplier: Supplier }) {
    const niche = niches.find(n => n.slug === supplier.nicheSlug);
    const categoryName = niche ? niche.name : 'Diversos';

    return (
        <div className="group relative w-full aspect-[4/5] rounded-xl glassmorphism border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-glow hover:border-primary/50">
            {/* Background Gradient Animation */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                 style={{ background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary)/0.15), transparent 70%)' }} />

            <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
                {/* Avatar */}
                <div className="relative mb-3">
                    <Image 
                        src={supplier.logoUrl}
                        alt={supplier.name}
                        width={80}
                        height={80}
                        className="rounded-full"
                    />
                    <div className={cn(
                        "absolute -inset-1 rounded-full border-2 animate-pulse",
                        supplier.status === 'online' ? 'border-green-400' : 'border-muted-foreground/50'
                    )} />
                </div>

                {/* Info */}
                <h3 className="font-headline text-lg font-bold text-white truncate w-full">{supplier.name}</h3>
                <p className="text-sm text-primary font-semibold mb-2">{categoryName}</p>
                <ReliabilityMeter level={supplier.rating} />

                {/* WhatsApp Button */}
                <div className="absolute bottom-4 left-4 right-4">
                     <Button className="w-full font-bold bg-green-500/90 text-white hover:bg-green-500 animate-glow-green shadow-[0_0_15px_#00ff8890]">
                        <WhatsappIcon className="mr-2 h-5 w-5" />
                        Ir para WhatsApp
                    </Button>
                </div>
            </div>
        </div>
    );
}
