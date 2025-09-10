// src/lib/firebase/client-app.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// A configuração do Firebase é mantida, mas a inicialização será desativada para evitar erros.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// ** INICIALIZAÇÃO DO FIREBASE DESATIVADA PARA EVITAR CRASH **
// A inicialização estava causando um erro 'auth/invalid-api-key'.
// Comentando estas linhas, a aplicação poderá ser renderizada sem travar.

// const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// 
// const auth = getAuth(app);
// const firestore = getFirestore(app);
// const functions = getFunctions(app);

// Exportações vazias para evitar que o resto do aplicativo quebre.
const app = {};
const auth = {};
const firestore = {};
const functions = {};


export { app, auth, firestore, functions };
