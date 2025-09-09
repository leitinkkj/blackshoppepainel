
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase/client-app';
import { 
    resolveLoginIdentifier as apiResolveLoginIdentifier,
    isEmailOnAllowlist as apiIsEmailOnAllowlist,
    registerNewUser as apiRegisterNewUser,
} from '@/lib/firebase/functions'; // Usando as funções mockadas

export function useAuthFlows(redirectUrl: string = '/marketplace') {
  const router = useRouter();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const login = async (identifier: string, password: string): Promise<string | null> => {
    setIsLoggingIn(true);
    try {
      // 1. Resolve o identificador (username ou email) para um email
      const result: any = await apiResolveLoginIdentifier(identifier);
      const email = result.email;

      if (!email) {
        return "Usuário ou e-mail não encontrado.";
      }
      
      // 2. Faz o login com o email e senha
      await signInWithEmailAndPassword(auth, email, password);
      
      router.push(redirectUrl);
      return null;
    } catch (error: any) {
      console.error("Erro no login:", error);
      if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
          return "Credenciais inválidas. Verifique seu e-mail/usuário e senha.";
      }
      return "Ocorreu um erro inesperado. Tente novamente.";
    } finally {
      setIsLoggingIn(false);
    }
  };

  const checkAllowlist = async (email: string): Promise<{ isAllowed: boolean, error: string | null }> => {
    setIsChecking(true);
    try {
      const result = await apiIsEmailOnAllowlist(email);
      return { isAllowed: result.isAllowed, error: null };
    } catch (error: any) {
        console.error("Erro ao verificar allowlist:", error);
        return { isAllowed: false, error: "Não foi possível verificar o e-mail. Tente novamente." };
    } finally {
      setIsChecking(false);
    }
  };

  const register = async (email: string, username: string, password: string): Promise<string | null> => {
    setIsRegistering(true);
    try {
        await apiRegisterNewUser(email, username, password);
        // Após o registro bem-sucedido, faz o login automaticamente
        await signInWithEmailAndPassword(auth, email, password);
        router.push(redirectUrl);
        return null;
    } catch (error: any) {
        console.error("Erro no registro:", error);
        if (error.message.includes("indisponível")) {
             return "Nome de usuário indisponível. Por favor, escolha outro.";
        }
        if (error.message.includes("autorizado")) {
             return "E-mail não autorizado para registro.";
        }
        return "Ocorreu um erro ao criar a conta. Tente novamente.";
    } finally {
      setIsRegistering(false);
    }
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

    