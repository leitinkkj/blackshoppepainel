
'use client';
import React, { useEffect, useState } from 'react';

const SHAPE_COUNT = 40;

type Shape = {
  id: number;
  style: React.CSSProperties;
  className: string;
};

const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const colors = ['bg-primary', 'bg-black'];

  for (let i = 0; i < SHAPE_COUNT; i++) {
    const size = Math.random() * 50 + 10; // 10px to 60px
    const duration = Math.random() * 25 + 20; // 20s to 45s
    const delay = Math.random() * -duration;
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;
    const opacity = Math.random() * 0.2 + 0.1; // 0.1 to 0.3
    const colorClass = colors[Math.floor(Math.random() * colors.length)];
    
    // Randomize between circle and square
    const shapeClass = Math.random() > 0.5 ? 'rounded-full' : '';

    shapes.push({
      id: i,
      className: `absolute ${colorClass} ${shapeClass}`,
      style: {
        width: `${size}px`,
        height: `${size}px`,
        top,
        left,
        opacity,
        animation: `particle-orbit ${duration}s linear ${delay}s infinite`,
      },
    });
  }
  return shapes;
};

export const ParticleBackground = () => {
    const [shapes, setShapes] = useState<Shape[]>([]);

    useEffect(() => {
        setShapes(generateShapes());
    }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
       <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(var(--background)) 30%, hsl(var(--primary) / 0.3) 100%)',
          opacity: 0.5
        }}
       />
      <style>{`
        @keyframes particle-orbit {
          0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate(-15vw, 20vh) rotate(90deg) scale(0.8);
          }
          50% {
            transform: translate(10vw, -15vh) rotate(180deg) scale(1.2);
          }
          75% {
            transform: translate(5vw, 10vh) rotate(270deg) scale(0.9);
          }
          100% {
            transform: translate(0, 0) rotate(360deg) scale(1);
          }
        }
      `}</style>
      {shapes.map((shape) => (
        <div key={shape.id} className={shape.className} style={shape.style} />
      ))}
    </div>
  );
};
