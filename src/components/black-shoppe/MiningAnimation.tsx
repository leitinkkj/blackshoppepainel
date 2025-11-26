
'use client';

import { Pickaxe } from 'lucide-react';

export function MiningAnimation() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center animate-fade-in-up">
      <style jsx>{`
        @keyframes break-and-shake {
          0% { transform: translateY(0) rotate(0deg); }
          20% { transform: translateY(-20px) rotate(-25deg); }
          40% { transform: translateY(10px) rotate(15deg); }
          60% { transform: translateY(-10px) rotate(-10deg); }
          80% { transform: translateY(5px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-3px); }
            20%, 40%, 60%, 80% { transform: translateX(3px); }
        }
        .animate-break-and-shake {
          animation: break-and-shake 1.5s ease-out infinite;
        }
        .animate-shake {
            animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both infinite;
        }
      `}</style>
      <div className="relative">
        <div className="animate-break-and-shake">
          <Pickaxe className="w-24 h-24 text-primary drop-shadow-[0_0_15px_hsl(var(--primary)/0.8)]" />
        </div>
      </div>
      <div className="animate-shake">
        <h2 className="text-3xl font-headline font-bold text-white soft-glow">Minerando as melhores ofertas...</h2>
      </div>
      <p className="text-muted-foreground max-w-md">
        Nossa IA está garimpando os dados. Isso pode levar alguns segundos...
      </p>
    </div>
  );
}
