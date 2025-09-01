"use client";

import { BlackShoppeLogo } from "./BlackShoppeLogo";

export function Hero() {
  return (
    <div className="relative w-full h-[480px] md:h-[560px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://i.imgur.com/jzdvhJ2.png)',
          backgroundPosition: 'center 20%', 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-end h-full p-8">
        <BlackShoppeLogo className="mb-8" />
      </div>
    </div>
  );
}
