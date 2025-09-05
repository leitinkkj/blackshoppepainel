
"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

type ServiceCardProps = {
    icon: React.ElementType;
    title: string;
    description: string;
    href: string;
};

export function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
    return (
        <div className="relative group h-full">
             <div className={cn(
                "absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-cyan-400 opacity-20 blur-lg transition-all duration-500",
                "group-hover:opacity-40 group-hover:duration-200"
              )} />
            <div className="relative glassmorphism rounded-xl border border-white/10 p-8 h-full flex flex-col items-center text-center transition-all duration-300 group-hover:border-white/20">
                <div className="mb-4 rounded-full p-4 bg-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
                    <Icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-white mb-2 neon-orange-text-subtle">{title}</h3>
                <p className="text-muted-foreground mb-6 flex-grow">{description}</p>
                <Link href={href} passHref className="w-full mt-auto">
                    <Button 
                        className="w-full font-bold uppercase tracking-wider transition-all duration-300 bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow active:scale-95"
                    >
                        Acessar Agora
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
