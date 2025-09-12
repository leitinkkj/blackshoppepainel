
'use client';
import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const SHAPE_COUNT = 20;

type Shape = {
  id: number;
  type: 'circle' | 'square' | 'triangle';
  style: React.CSSProperties;
  className: string;
};

const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const types: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];

  for (let i = 0; i < SHAPE_COUNT; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const size = Math.random() * 60 + 10; // 10px to 70px
    const duration = Math.random() * 20 + 15; // 15s to 35s
    const delay = Math.random() * -duration; // Start at a random point in the animation
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;
    const opacity = Math.random() * 0.15 + 0.05; // 0.05 to 0.2

    let classNames = 'absolute bg-primary';
    let additionalStyles: React.CSSProperties = {};

    if (type === 'circle') {
      classNames += ' rounded-full';
    } else if (type === 'triangle') {
      classNames = 'absolute'; // Triangles don't use bg-primary
      additionalStyles = {
        width: 0,
        height: 0,
        borderLeft: `${size / 2}px solid transparent`,
        borderRight: `${size / 2}px solid transparent`,
        borderBottom: `${size}px solid hsl(var(--primary))`,
        background: 'transparent',
      };
    }

    shapes.push({
      id: i,
      type,
      className: classNames,
      style: {
        width: `${size}px`,
        height: `${size}px`,
        top,
        left,
        opacity,
        animation: `particle-orbit ${duration}s linear ${delay}s infinite`,
        ...additionalStyles,
      },
    });
  }
  return shapes;
};

export const ParticleBackground = () => {
    const [shapes, setShapes] = useState<Shape[]>([]);

    useEffect(() => {
        // Generate shapes only on the client-side to avoid hydration mismatch
        setShapes(generateShapes());
    }, []);


  return (
    <div className="absolute inset-0 bg-black z-0 overflow-hidden">
      <style>{`
        @keyframes particle-orbit {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          20% {
            transform: translate(-10vw, 15vh) rotate(72deg);
          }
          40% {
            transform: translate(5vw, -20vh) rotate(144deg);
          }
          60% {
            transform: translate(15vw, 10vh) rotate(216deg);
          }
          80% {
            transform: translate(-5vw, -10vh) rotate(288deg);
          }
          100% {
            transform: translate(0, 0) rotate(360deg);
          }
        }
      `}</style>
      {shapes.map((shape) => (
        <div key={shape.id} className={shape.className} style={shape.style} />
      ))}
    </div>
  );
};
