import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD6v2XFf0dO7cN7RWjhExI5Z4EDdgR9sIM",
  authDomain: "ai-software-engineer-ass-b6b3e.firebaseapp.com",
  projectId: "ai-software-engineer-ass-b6b3e",
  storageBucket: "ai-software-engineer-ass-b6b3e.firebasestorage.app",
  messagingSenderId: "769124534159",
  appId: "1:769124534159:web:43046f4cfb4fea9c9d6dfa",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export default app;