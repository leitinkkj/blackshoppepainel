
import { BlackShoppeLogo } from "@/components/black-shoppe/BlackShoppeLogo";
import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="flex items-center gap-4 text-2xl font-headline">
         <Loader2 className="w-8 h-8 animate-spin text-primary" />
         <span className="text-white">Carregando...</span>
      </div>
    </div>
  );
}
