
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Award, ShieldCheck } from "lucide-react";

type FrenteiroCardProps = {
  frenteiro: {
    name: string;
    role: string;
    avatar: string;
  };
  isActive: boolean;
};

export function FrenteiroCard({ frenteiro, isActive }: FrenteiroCardProps) {
  return (
    <div
      className={cn(
        "group/card relative w-[280px] h-[480px] flex-shrink-0 cursor-pointer transition-all duration-500 ease-in-out",
        "transform-gpu", // Habilita a aceleração por hardware para transições mais suaves
        isActive ? "scale-100 opacity-100" : "scale-90 opacity-60 blur-sm"
      )}
      style={{ perspective: "1000px" }}
    >
      {/* Borda Neon Animada (Aparece no card ativo) */}
      <div
        className={cn(
          "absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-cyan-400 opacity-0 transition-opacity duration-500",
          isActive ? "opacity-75 animate-pulse" : ""
        )}
      />

      <div className="relative w-full h-full overflow-hidden rounded-xl bg-card/80 backdrop-blur-lg border border-white/10 p-6 flex flex-col justify-between text-center">
        {/* Avatar e Efeitos */}
        <div
          className="relative w-32 h-32 mx-auto mb-4 transition-transform duration-300 group-hover/card:scale-110"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-primary/50 transition-all duration-300 group-hover/card:border-primary group-hover/card:shadow-[0_0_20px_hsl(var(--primary)/0.7)]" />
          <Image
            src={frenteiro.avatar}
            alt={frenteiro.name}
            fill
            className="rounded-full object-cover group-hover/card:[transform:rotateY(10deg)_translateZ(10px)] transition-transform duration-500"
          />
           {/* Ícones que aparecem no hover */}
            <Award className="absolute -top-2 -left-2 w-8 h-8 text-yellow-400 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform group-hover/card:scale-110 -rotate-12" style={{filter: 'drop-shadow(0 0 5px #facc15)'}}/>
            <ShieldCheck className="absolute -top-2 -right-2 w-8 h-8 text-green-400 opacity-0 group-hover/card:opacity-100 transition-all duration-300 delay-100 transform group-hover/card:scale-110 rotate-12" style={{filter: 'drop-shadow(0 0 5px #4ade80)'}}/>
        </div>

        {/* Informações */}
        <div className="flex-grow flex flex-col justify-center">
          <h3 className="font-headline text-3xl font-bold text-white uppercase neon-orange-text-subtle mb-1">
            {frenteiro.name}
          </h3>
          <p className="text-sm text-muted-foreground px-2">
            {frenteiro.role}
          </p>
        </div>

        {/* Botão */}
        <Button
          className={cn(
            "w-full font-bold uppercase tracking-wider transition-all duration-300",
            "bg-primary/10 text-primary border border-primary/50",
            "hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow hover:scale-105",
            "active:scale-95",
            "group-hover/card:animate-[glitch_1.5s_linear_infinite]"
          )}
        >
          Ver Perfil
        </Button>
      </div>
    </div>
  );
}
