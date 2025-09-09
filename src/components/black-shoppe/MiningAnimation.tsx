
'use client';

import Image from "next/image";
import { cn } from "@/lib/utils";
import React from 'react';

export const MiningAnimation = () => {
    const [step, setStep] = React.useState(0);

    React.useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 500),  // Show mascot mining
            setTimeout(() => setStep(2), 2500), // Show treasure chest
            setTimeout(() => setStep(3), 3500)  // Open treasure chest
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="w-full flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative w-80 h-80">
                {/* Step 1: Mascot is mining */}
                <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-500",
                    step >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-90"
                )}>
                    <Image 
                        src="https://i.imgur.com/lO3ZXD8.png"
                        alt="Mascote minerando"
                        width={200}
                        height={200}
                        className="animate-[wiggle_1s_ease-in-out_infinite]"
                    />
                    <p className="text-2xl font-headline font-bold text-white soft-glow mt-4 animate-pulse">
                        Minerando a melhor promoção...
                    </p>
                </div>
                
                {/* Step 2: Chest appears */}
                 <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-500",
                    step === 2 ? "opacity-100 scale-100" : "opacity-0 scale-90",
                    step > 2 ? "opacity-0" : "opacity-100"
                )}>
                     <Image 
                        src="https://i.imgur.com/7pDeT2j.png"
                        alt="Baú de tesouro fechado"
                        width={250}
                        height={250}
                    />
                    <p className="text-2xl font-headline font-bold text-white soft-glow mt-4">
                        Algo foi encontrado!
                    </p>
                </div>

                {/* Step 3: Chest opens */}
                <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-500",
                    step === 3 ? "opacity-100 scale-110" : "opacity-0 scale-90"
                )}>
                     <div className="absolute inset-0 bg-radial-gradient opacity-50" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
                     <Image 
                        src="https://i.imgur.com/6SPCgVK.png"
                        alt="Baú de tesouro aberto"
                        width={300}
                        height={300}
                        className="drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]"
                    />
                </div>
            </div>
            <style jsx>{`
                @keyframes wiggle {
                    0%, 100% { transform: rotate(-3deg); }
                    50% { transform: rotate(3deg); }
                }
            `}</style>
        </div>
    );
};
