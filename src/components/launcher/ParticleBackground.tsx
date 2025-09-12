'use client';
import React from 'react';

export const ParticleBackground = () => {
  return (
    <div 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 bg-no-repeat bg-center"
        style={{ 
          backgroundImage: 'url(https://i.imgur.com/uGfNYm5.png)',
          backgroundSize: '100% auto',
          backgroundRepeat: 'repeat-y',
        }}
    >
        {/* All overlays and particles are removed to make the background 100% clear */}
    </div>
  );
};
