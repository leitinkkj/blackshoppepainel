'use client';
import React, { useEffect, useState } from 'react';

export const ParticleBackground = () => {
  const [particles, setParticles] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      const numParticles = 20; 
      for (let i = 0; i < numParticles; i++) {
        const size = Math.random() * 3 + 1;
        const style: React.CSSProperties = {
          width: `${size}px`,
          height: `${size}px`,
          left: `${Math.random() * 100}%`,
          bottom: `${-20 + Math.random() * 20}%`, // Start below the viewport
          animationDuration: `${15 + Math.random() * 15}s`,
          animationDelay: `${Math.random() * 10}s`,
        };
        newParticles.push(<div key={i} className="particle" style={style} />);
      }
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div
            className="absolute inset-0 w-full h-full bg-contain bg-center bg-no-repeat opacity-40"
            style={{ backgroundImage: 'url(https://i.imgur.com/uGfNYm5.png)' }}
        />
        {particles}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-primary/5 rounded-full blur-[150px]" />
    </div>
  );
};
