
import { BlackShoppeLogo } from "@/components/black-shoppe/BlackShoppeLogo";

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="relative w-48 h-48">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <BlackShoppeLogo className="w-auto h-12 text-primary animate-pulse" style={{ animationDelay: '200ms' }} />
        </div>
      </div>
      <span className="mt-6 text-lg text-white font-semibold tracking-widest animate-pulse" style={{ animationDelay: '400ms' }}>
          CARREGANDO...
      </span>
    </div>
  );
}
