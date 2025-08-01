// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyD64YrFqZTjFfJkE_kbVhMuZcVPUJfn38o",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "test-ausschreib.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "test-ausschreib",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "test-ausschreib.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "534559548348",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:534559548348:web:5f88680365985d4a8681b9",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-HDBEHSBN9B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
