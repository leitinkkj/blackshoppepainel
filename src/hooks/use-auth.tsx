
"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/client-app';
import { deleteCookie, setCookie } from 'cookies-next';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
      
      if (user) {
        // Define o cookie quando o usuário está logado
        const token = await user.getIdToken();
        setCookie('firebaseIdToken', token, { path: '/' });
      } else {
        // Remove o cookie quando o usuário faz logout
        deleteCookie('firebaseIdToken', { path: '/' });
      }
    });

    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    await firebaseSignOut(auth);
    deleteCookie('firebaseIdToken', { path: '/' });
    // O middleware cuidará do redirecionamento
    router.push('/auth'); 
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
