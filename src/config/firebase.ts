// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // Changed from firebaseGetAuth
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzCcuRLRBBRzYxiENYc2110hlFMSYzbuw",
  authDomain: "gymapp-5bdf3.firebaseapp.com",
  projectId: "gymapp-5bdf3",
  storageBucket: "gymapp-5bdf3.firebasestorage.app",
  messagingSenderId: "1045944417456",
  appId: "1:1045944417456:web:e098355dd01c5584678f75",
  measurementId: "G-58E97EHVJL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (optional, for web only)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Initialize Auth and Firestore
const auth = getAuth(app); // Use the imported getAuth function
const db = getFirestore(app);

// Debug: Log Firebase initialization
console.log('🔥 Firebase initialized successfully');
console.log('📱 App name:', app.name);
console.log('🔐 Auth initialized:', !!auth);
console.log('🗄️ Firestore initialized:', !!db);
console.log('📊 Analytics initialized:', !!analytics);

export { auth, db, analytics };
export default app;