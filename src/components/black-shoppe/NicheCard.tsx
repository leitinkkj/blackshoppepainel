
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
        "group relative aspect-video overflow-visible rounded-lg transition-all duration-300 ease-in-out w-96 flex-shrink-0 cursor-pointer",
        "hover:scale-105 hover:-translate-y-1"
      )}>
        <Image
          src={niche.imageUrl}
          alt={niche.name}
          fill
          sizes="384px"
          className="object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_15px_hsl(var(--primary)/0.7)]"
        />
      </div>
    </Link>
  );
}
