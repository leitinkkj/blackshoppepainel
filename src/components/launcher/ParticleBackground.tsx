
'use client';
import React from 'react';
import Image from 'next/image';

export const ParticleBackground = () => {
  return (
    <>
      <Image
        src="https://i.imgur.com/nAoHsXV.jpeg"
        alt="Background"
        fill
        className="object-cover z-0"
        priority
      />
      <div className="absolute inset-0 bg-black/30 z-0" />
    </>
  );
};
