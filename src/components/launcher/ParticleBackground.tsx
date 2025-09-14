'use client';
import React, { useEffect, useState } from 'react';

const SHAPE_COUNT = 200; // Aumentado para 200 para um fundo "poluído"

type Shape = {
  id: number;
  style: React.CSSProperties;
  className: string;
};

const generateShapes = (): Shape[] => {
  const shapes: Shape[] = [];
  const colors = ['bg-primary', 'bg-black'];

  for (let i = 0; i < SHAPE_COUNT; i++) {
    const size = Math.random() * 40 + 10; // 10px to 50px
    const duration = Math.random() * 30 + 20; // 20s to 50s
    const delay = Math.random() * -duration;
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;
    const opacity = Math.random() * 0.2 + 0.1; // 0.1 to 0.3
    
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
      // Usando CSS variable para a cor da borda para funcionar com o gradiente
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
        // Gerar as formas apenas no cliente, após a hidratação.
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
