
import Image from "next/image";
import Link from "next/link";
import type { Niche } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

type NicheCardProps = {
  niche: Omit<Niche, 'iconName' | 'isHot' | 'isPromo' | 'description'>;
};

export function NicheCard({ niche }: NicheCardProps) {
  if (!niche.imageUrl) return null;

  return (
    <Link href={`/nicho/${niche.slug}`} passHref>
      <div className={cn(
        "group relative aspect-video overflow-hidden rounded-lg transition-all duration-300 ease-in-out w-64 flex-shrink-0 cursor-pointer",
        "hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30"
      )}>
        <Image
          src={niche.imageUrl}
          alt={niche.name}
          fill
          sizes="256px"
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="font-headline text-2xl font-bold text-white uppercase neon-orange-text">
            {niche.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}
