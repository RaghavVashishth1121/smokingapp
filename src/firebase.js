import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Check for missing config to prevent crashes
export const isConfigMissing = !firebaseConfig.apiKey || firebaseConfig.apiKey === 'your_api_key' || firebaseConfig.apiKey === '';

if (isConfigMissing) {
  console.warn("⚠️ [THE SYSTEM] Firebase API Key is missing. Check your .env file or the developer's instructions.");
}

// Initialize Firebase (Safe Init)
const app = isConfigMissing ? {} : initializeApp(firebaseConfig);
export const auth = isConfigMissing ? null : getAuth(app);
export const googleProvider = new GoogleAuthProvider();
