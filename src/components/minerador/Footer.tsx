
import { Button } from "../ui/button";
import { Play, Pause, Square, AlertTriangle, Bot } from 'lucide-react';

const ControlButton = ({ icon: Icon, text }: { icon: React.ElementType, text: string }) => (
    <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
        <Icon className="w-5 h-5" />
        <span className="font-semibold">{text}</span>
    </Button>
)

export function Footer() {
  return (
    <footer className="h-16 flex-shrink-0 bg-black/30 backdrop-blur-sm border-t border-white/10 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
            <ControlButton icon={Bot} text="Minerar Automático" />
            <ControlButton icon={AlertTriangle} text="Alertar Automático" />
        </div>
        <div className="flex items-center gap-2">
            <Button size="icon" className="bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-lg">
                <Play className="w-5 h-5" />
            </Button>
             <Button size="icon" variant="ghost" className="text-muted-foreground hover:bg-white/10 hover:text-white rounded-lg">
                <Pause className="w-5 h-5" />
            </Button>
             <Button size="icon" variant="ghost" className="text-muted-foreground hover:bg-white/10 hover:text-white rounded-lg">
                <Square className="w-5 h-5" />
            </Button>
        </div>
        <div className="w-48"></div>
    </footer>
  );
}
