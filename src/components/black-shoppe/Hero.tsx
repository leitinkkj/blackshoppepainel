"use client";

import { BlackShoppeLogo } from "./BlackShoppeLogo";

export function Hero() {
  return (
    <div className="relative w-full h-[360px] sm:h-[480px] md:h-[560px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-center"
        style={{ 
          backgroundImage: 'url(https://i.imgur.com/jzdvhJ2.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-end h-full p-4 sm:p-8">
        <BlackShoppeLogo className="mb-8" />
      </div>
    </div>
  );
}
