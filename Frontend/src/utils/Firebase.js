import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "edemy-lms-44176.firebaseapp.com",
  projectId: "edemy-lms-44176",
  storageBucket: "edemy-lms-44176.firebasestorage.app",
  messagingSenderId: "999987761096",
  appId: "1:999987761096:web:a1627dd086e52017c53afd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
