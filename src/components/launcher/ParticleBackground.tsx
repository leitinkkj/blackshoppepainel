
'use client';
import React from 'react';

export const ParticleBackground = () => {
  return (
    <div 
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ 
          backgroundImage: 'url(https://i.imgur.com/b1za4dJ.png)',
          backgroundSize: '120% auto',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center',
        }}
    >
    </div>
  );
};
