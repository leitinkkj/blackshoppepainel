
// src/lib/firebase/client-app.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Inicializa o Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const firestore = getFirestore(app);
const functions = getFunctions(app);

// Você pode opcionalmente conectar aos emuladores do Firebase
if (process.env.NEXT_PUBLIC_USE_EMULATORS === 'true') {
  const { connectAuthEmulator } = require('firebase/auth');
  const { connectFirestoreEmulator } = require('firebase/firestore');
  const { connectFunctionsEmulator } = require('firebase/functions');
  
  // Assegura que a conexão não será feita múltiplas vezes
  if (!(auth as any)._emulator) {
    connectAuthEmulator(auth, 'http://localhost:9099');
  }
  if (!(firestore as any)._emulator) {
     connectFirestoreEmulator(firestore, 'localhost', 8080);
  }
  if (!(functions as any)._emulator) {
    connectFunctionsEmulator(functions, 'localhost', 5001);
  }
}

export { app, auth, firestore, functions };
