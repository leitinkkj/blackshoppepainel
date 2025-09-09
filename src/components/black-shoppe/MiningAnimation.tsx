
'use client';

import Image from "next/image";
import { cn } from "@/lib/utils";
import React from 'react';

export const MiningAnimation = () => {
    const [step, setStep] = React.useState(0);

    React.useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 100),   // Show mascot mining almost immediately
            setTimeout(() => setStep(2), 2500), // Transition to treasure chest
            setTimeout(() => setStep(3), 3500)  // Open treasure chest
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="w-full flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative w-80 h-80">
                {/* Step 1: Mascot Mining */}
                <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-700",
                    step < 2 ? "opacity-100 scale-100" : "opacity-0 scale-90"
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
                
                {/* Step 2 & 3: Chest appears and opens */}
                <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-700",
                    step >= 2 ? "opacity-100 scale-100" : "opacity-0 scale-90"
                )}>
                    <div className={cn(
                        "absolute inset-0 bg-radial-gradient transition-opacity duration-1000",
                        step === 3 ? "opacity-50" : "opacity-0"
                    )} style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
                    
                    {/* Chest Image (always present in this step, opacity changes) */}
                     <Image 
                        src="https://i.imgur.com/7pDeT2j.png" // Using the closed chest image as base
                        alt="Baú de tesouro"
                        width={250}
                        height={250}
                        className={cn("transition-all duration-500", step === 3 ? "scale-110 opacity-80" : "scale-100 opacity-100")}
                    />
                    
                     <p className={cn(
                        "text-2xl font-headline font-bold text-white soft-glow mt-4 transition-opacity duration-500",
                        step === 3 ? "opacity-100" : "opacity-0"
                     )}>
                        Tesouro encontrado!
                    </p>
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
