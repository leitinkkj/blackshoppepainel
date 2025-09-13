
import { BackButton } from '../black-shoppe/BackButton';
import { BlackShoppeLogo } from '../black-shoppe/BlackShoppeLogo';
import { Button } from '../ui/button';
import { Search, User, Gem } from 'lucide-react';

const NavButton = ({ text, active }: { text: string; active?: boolean }) => (
  <Button
    variant="ghost"
    className={`font-bold uppercase text-sm tracking-wider h-auto py-2 px-4 rounded-none relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:transition-all after:duration-300 ${
      active
        ? 'text-primary after:bg-primary after:scale-x-100'
        : 'text-muted-foreground hover:text-white after:bg-primary after:scale-x-0 hover:after:scale-x-100'
    }`}
  >
    {text}
  </Button>
);

export function Header() {
  return (
    <header className="h-16 flex-shrink-0 bg-black/30 backdrop-blur-sm border-b border-white/10 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <BackButton />
        <BlackShoppeLogo className="w-auto h-8 text-primary" />
      </div>
      
      <nav className="hidden md:flex items-center gap-2">
        <NavButton text="Atacado" active />
        <NavButton text="Varejo" />
        <NavButton text="Centros Comerciais" />
        <NavButton text="Notificações" />
      </nav>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-48 h-8 bg-white/5 border border-white/10 rounded-md pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-2 text-sm">
            <Gem className="w-5 h-5 text-primary" />
            <span className="font-bold">1,250</span>
        </div>
        <User className="w-6 h-6 text-muted-foreground cursor-pointer hover:text-white" />
      </div>
    </header>
  );
}
