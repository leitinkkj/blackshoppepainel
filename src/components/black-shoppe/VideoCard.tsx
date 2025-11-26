
import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle } from 'lucide-react';

type VideoCardProps = {
  title: string;
  thumbnail: string;
  href: string;
};

export function VideoCard({ title, thumbnail, href }: VideoCardProps) {
  return (
    <Link href={href} className="group relative aspect-video w-full max-w-sm mx-auto sm:max-w-none sm:w-80 flex-shrink-0 overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <Image
        src={thumbnail}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-4">
        <h3 className="font-headline text-lg font-bold text-white soft-glow">{title}</h3>
      </div>
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <PlayCircle className="w-14 h-14 text-white/80 drop-shadow-lg" />
      </div>
    </Link>
  );
}
