
'use client';
import React, { useEffect, useState } from 'react';

const PARTICLE_COUNT = 50;

type Particle = {
  id: number;
  style: React.CSSProperties;
};

const generateParticles = (): Particle[] => {
  return Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
    const size = Math.random() * 2 + 1;
    const duration = Math.random() * 20 + 15; // 15s to 35s
    const delay = Math.random() * -duration;
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;

    const style: React.CSSProperties = {
      width: `${size}px`,
      height: `${size}px`,
      top,
      left,
      '--particle-vx': (Math.random() - 0.5) * 0.5,
      '--particle-scale': Math.random() * 0.5 + 0.75,
      animation: `particle-move ${duration}s linear ${delay}s infinite`,
    };

    return { id: i, style };
  });
};

export const CosmicBackground = () => {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        setParticles(generateParticles());
    }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#0d0d0d]">
      {/* Nebulosas */}
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-radial-gradient from-primary/10 to-transparent blur-3xl" />
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-radial-gradient from-[hsl(var(--bk-purple))]/20 to-transparent blur-3xl" />
      <div className="absolute top-1/3 -right-1/4 w-1/3 h-1/3 bg-radial-gradient from-[hsl(var(--bk-blue))]/10 to-transparent blur-3xl" />
      
      {/* Partículas de Estrelas */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white/70"
          style={p.style}
        />
      ))}
    </div>
  );
};
