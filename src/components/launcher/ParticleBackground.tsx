
'use client';
import React, { useEffect, useState } from 'react';

const SHAPE_COUNT = 50; 

type Shape = {
  id: number;
  style: React.CSSProperties;
  className: string;
};

const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const colors = ['bg-primary', 'bg-black'];

  for (let i = 0; i < SHAPE_COUNT; i++) {
    const size = Math.random() * 20 + 5; 
    const duration = Math.random() * 40 + 30; 
    const delay = Math.random() * -duration;
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;
    const opacity = Math.random() * 0.1 + 0.05; 
    
    const shapeType = Math.random();
    let shapeClass = 'absolute';
    let style: React.CSSProperties = {
        top,
        left,
        opacity,
        animation: `particle-orbit ${duration}s linear ${delay}s infinite`,
    };

    if (shapeType < 0.4) { // Círculo
      const colorClass = colors[Math.floor(Math.random() * colors.length)];
      shapeClass += ` ${colorClass} rounded-full`;
      style.width = `${size}px`;
      style.height = `${size}px`;
    } else if (shapeType < 0.8) { // Quadrado
      const colorClass = colors[Math.floor(Math.random() * colors.length)];
      shapeClass += ` ${colorClass}`;
      style.width = `${size}px`;
      style.height = `${size}px`;
    } else { // Triângulo
      shapeClass += ' bg-transparent';
      style.width = '0';
      style.height = '0';
      style.borderLeft = `${size / 2}px solid transparent`;
      style.borderRight = `${size / 2}px solid transparent`;
      const isOrange = Math.random() > 0.5;
      style.borderBottom = `${size}px solid ${isOrange ? 'hsl(var(--primary))' : 'hsl(var(--bk-panel))'}`;
    }

    shapes.push({
      id: i,
      className: shapeClass,
      style: style,
    });
  }
  return shapes;
};

export const ParticleBackground = () => {
    const [shapes, setShapes] = useState<Shape[]>([]);

    useEffect(() => {
        // Generate shapes only on the client, after hydration.
        setShapes(generateShapes());
    }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none">
       <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(var(--background)) 30%, hsl(var(--primary) / 0.1) 100%)',
          opacity: 0.5
        }}
       />
      <style>{`
        @keyframes particle-orbit {
          0% { transform: translate(0, 0); }
          50% { transform: translate(5vw, -10vh); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
      {shapes.map((shape) => (
        <div key={shape.id} className={shape.className} style={shape.style} />
      ))}
    </div>
  );
};
