
"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
// import { onAuthStateChanged, User, signOut as firebaseSignOut } from 'firebase/auth';
// import { auth } from '@/lib/firebase/client-app';
// import { deleteCookie, setCookie } from 'cookies-next';

// Tipo 'User' simplificado para evitar dependência do Firebase
type User = object;

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // A autenticação está desativada, então o usuário é sempre nulo e o carregamento é sempre falso.
  const user: User | null = null;
  const loading = false;
  const router = useRouter();


  const signOut = async () => {
    // A função de logout não fará nada, mas é mantida para não quebrar chamadas.
    console.log("Autenticação desativada. Logout não é necessário.");
    // router.push('/'); // Redireciona para a home
  };

  const value = { user, loading, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextType => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
