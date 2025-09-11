
import {
  Twitter,
  Instagram,
  Disc,
  Bell,
  Minus,
  Square,
  X,
  Zap,
  Star,
} from 'lucide-react';

export function TopBar() {
  return (
    <div className="h-12 flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
        <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
        <Disc className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 h-7 px-2.5 rounded-full bg-secondary">
          <Zap className="w-4 h-4 text-bk-success" />
          <span className="text-sm font-semibold text-muted-foreground">
            1,245 online
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground hover:text-primary cursor-pointer transition-colors font-semibold">
          <Star className="w-5 h-5 text-pink-500" />
          <span>Premium Profile</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Bell className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-bk-alert text-white text-xs flex items-center justify-center font-bold">
            6
          </div>
        </div>
        <div className="w-px h-6 bg-border mx-2" />
        <Minus className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
        <Square className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
        <X className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
      </div>
    </div>
  );
}
