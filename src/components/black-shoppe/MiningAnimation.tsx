
'use client';

import Image from "next/image";
import { cn } from "@/lib/utils";
import React from 'react';

export const MiningAnimation = () => {
    const [step, setStep] = React.useState(0);

    React.useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 100),   // "Minerando" text appears
            setTimeout(() => setStep(2), 1500), // "Tesouro encontrado" text appears
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="w-full flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative w-80 h-80 flex items-center justify-center">
                <div className="relative flex flex-col items-center justify-center">
                     <div className={cn(
                        "absolute inset-0 bg-radial-gradient transition-opacity duration-1000",
                        step === 2 ? "opacity-50" : "opacity-0"
                    )} style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
                    <p className={cn(
                        "text-2xl font-headline font-bold text-white soft-glow transition-all duration-500",
                        step > 0 ? "opacity-100" : "opacity-0"
                     )}>
                        {step < 2 ? "Minerando a melhor promoção..." : "Tesouro encontrado!"}
                    </p>
                </div>
            </div>
        </div>
    );
};
