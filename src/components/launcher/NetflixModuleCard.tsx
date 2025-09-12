import Image from "next/image";

type NetflixModuleCardProps = {
  title: string;
  thumbnailUrl: string;
};

export function NetflixModuleCard({ title, thumbnailUrl }: NetflixModuleCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border-2 border-transparent group-hover:border-primary group-hover:scale-105 group-hover:shadow-glow transition-all duration-300">
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
      <h3 className="mt-2 text-sm font-semibold text-gray-300 group-hover:text-white transition-colors truncate">{title}</h3>
    </div>
  );
}
