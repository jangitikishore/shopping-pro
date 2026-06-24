import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// ShopSphere Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAu1tqIVrLJxJbB0-s1LUQ9-C_63FPaFY",
  authDomain: "shoping-pro-751ba.firebaseapp.com",
  projectId: "shoping-pro-751ba",
  storageBucket: "shoping-pro-751ba.firebasestorage.app",
  messagingSenderId: "796798203892",
  appId: "1:796798203892:web:461b3e642919f3a56beba1",
  measurementId: "G-52J44NW8D0"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Safe Analytics init (for SPA browser env)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;
