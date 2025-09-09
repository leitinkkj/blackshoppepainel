
'use client';

import Image from "next/image";
import { cn } from "@/lib/utils";
import React from 'react';

export const MiningAnimation = () => {
    const [step, setStep] = React.useState(0);

    React.useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 100),   // Chest appears
            setTimeout(() => setStep(2), 1500), // Chest opens/glows
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="w-full flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative w-80 h-80">
                {/* Step 1 & 2: Chest appears and opens */}
                <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center transition-all duration-700",
                    step >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-90"
                )}>
                    <div className={cn(
                        "absolute inset-0 bg-radial-gradient transition-opacity duration-1000",
                        step === 2 ? "opacity-50" : "opacity-0"
                    )} style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
                    
                    {/* Chest Image */}
                     <Image 
                        src="https://i.imgur.com/7pDeT2j.png"
                        alt="Baú de tesouro"
                        width={250}
                        height={250}
                        className={cn("transition-all duration-500", step === 2 ? "scale-110" : "scale-100")}
                    />
                    
                     <p className={cn(
                        "text-2xl font-headline font-bold text-white soft-glow mt-4 transition-opacity duration-500",
                         step === 0 && "opacity-0",
                         step === 1 && "opacity-100 animate-pulse",
                         step === 2 && "opacity-100"
                     )}>
                        {step < 2 ? "Minerando a melhor promoção..." : "Tesouro encontrado!"}
                    </p>
                </div>
            </div>
        </div>
    );
};
