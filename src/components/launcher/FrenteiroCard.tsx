import Image from "next/image";

type FrenteiroCardProps = {
  name: string;
  id: string;
  avatarUrl: string;
  link: string;
};

export function FrenteiroCard({ name, id, avatarUrl, link }: FrenteiroCardProps) {
  return (
    <a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="relative w-28 h-28 group block"
    >
      {/* Diamond Shape */}
      <div
        className="
          absolute inset-0 bg-black/50 border-2 border-primary/50
          transition-all duration-300 group-hover:bg-primary/20 group-hover:border-primary group-hover:scale-110
        "
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      />
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-2 transition-all duration-300 group-hover:scale-110">
        <Image
          src={avatarUrl}
          alt={name}
          width={48}
          height={48}
          className="rounded-full border-2 border-transparent group-hover:border-primary/70 transition-colors"
        />
        <p className="text-xs font-bold text-white mt-1 truncate">{name}</p>
        <p className="text-xs font-mono text-green-400">{id}</p>
      </div>
    </a>
  );
}
