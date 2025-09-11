
import { Bell, Zap, Instagram } from 'lucide-react';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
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


export function TopBar() {
  return (
    <div className="h-12 flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        {/* O botão de serviços foi removido daqui */}
      </div>

      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 h-7 px-2.5 rounded-full bg-secondary">
            <Zap className="w-4 h-4 text-bk-success" />
            <span className="text-sm font-semibold text-muted-foreground">
              1,245 online
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <WhatsAppIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Suporte</span>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Instagram className="w-5 h-5" />
        </a>
        <div className="relative">
          <Bell className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-bk-alert text-white text-xs flex items-center justify-center font-bold">
            6
          </div>
        </div>
      </div>
    </div>
  );
}
