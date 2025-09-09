
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase/client-app';
// As funções de backend simuladas foram removidas, pois a lógica agora é direta.

export function useAuthFlows(redirectUrl: string = '/marketplace') {
  const router = useRouter();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const login = async (email: string, password: string): Promise<string | null> => {
    setIsLoggingIn(true);
    try {
      // O login agora é direto com o Firebase Auth, sem resolver identificador.
      await signInWithEmailAndPassword(auth, email, password);
      
      router.push(redirectUrl);
      return null;
    } catch (error: any) {
      console.error("Erro no login:", error);
      if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential' || error.code === 'auth/invalid-email') {
          return "Credenciais inválidas. Verifique seu e-mail e senha.";
      }
      return "Ocorreu um erro inesperado. Tente novamente.";
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Funções de registro e verificação desabilitadas temporariamente para focar no login do admin
  const checkAllowlist = async (email: string): Promise<{ isAllowed: boolean, error: string | null }> => {
    setIsChecking(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simula verificação
    setIsChecking(false);
    return { isAllowed: false, error: "A criação de contas está temporariamente desativada." };
  };

  const register = async (email: string, username: string, password: string): Promise<string | null> => {
    setIsRegistering(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsRegistering(false);
    return "A criação de contas está temporariamente desativada.";
  };

  return {
    login,
    checkAllowlist,
    register,
    isLoggingIn,
    isChecking,
    isRegistering,
  };
}
