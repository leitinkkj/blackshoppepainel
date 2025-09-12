
import Image from "next/image";

type AulaNetflixCardProps = {
  title: string;
  thumbnailUrl: string;
};

export function AulaNetflixCard({ title, thumbnailUrl }: AulaNetflixCardProps) {
  return (
    <div className="group relative w-full overflow-hidden rounded-md cursor-pointer transition-all duration-300">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border-2 border-transparent group-hover:border-primary group-hover:scale-105 group-hover:shadow-glow transition-all duration-300">
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
      <h3 className="mt-2 text-sm font-semibold text-white truncate transition-colors group-hover:text-primary">{title}</h3>
    </div>
  );
}
