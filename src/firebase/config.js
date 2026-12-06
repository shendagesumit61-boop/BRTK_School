import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut as fbSignOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from "firebase/firestore";

export const getFirebaseConfig = () => {
  const savedConfig = localStorage.getItem('smart_school_firebase_cfg');
  if (savedConfig) {
    try {
      return JSON.parse(savedConfig);
    } catch (e) {
      console.warn("Invalid stored firebase config:", e);
    }
  }

  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDummyKeyForSmartSchoolERP",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "smart-school-erp.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "smart-school-erp",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "smart-school-erp.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1029384756",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1029384756:web:a1b2c3d4e5f67890"
  };
};

let app = null;
let auth = null;
let db = null;
let isFirebaseLive = false;

try {
  const config = getFirebaseConfig();
  if (config.apiKey && !config.apiKey.includes("DummyKey")) {
    app = !getApps().length ? initializeApp(config) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    isFirebaseLive = true;
    console.log("⚡ Live Firebase connected successfully.");
  }
} catch (error) {
  console.warn("Firebase initialization warning (Using local reactive persistence):", error.message);
  isFirebaseLive = false;
}

export { app, auth, db, isFirebaseLive };

