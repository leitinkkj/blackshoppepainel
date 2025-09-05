
"use client";

import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  
  // Não renderiza o botão na página inicial
  if (pathname === '/') {
    return null;
  }

  const handleBackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    router.back();
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleBackClick}>
      <ArrowLeft className="h-6 w-6" />
      <span className="sr-only">Voltar</span>
    </Button>
  );
}
