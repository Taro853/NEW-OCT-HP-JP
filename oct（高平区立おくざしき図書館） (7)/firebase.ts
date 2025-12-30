
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDLeYuQEoAkACjAUtl7Yl2to7EPbNmCwi0",
  authDomain: "oct-hp.firebaseapp.com",
  projectId: "oct-hp",
  storageBucket: "oct-hp.firebasestorage.app",
  messagingSenderId: "311607769750",
  appId: "1:311607769750:web:10860ce0a04e2c061060b7",
  measurementId: "G-DEXS3BBN5W"
};

let app;
let db;
let analytics;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  
  // Analytics is optional and might fail in certain environments
  try {
    analytics = getAnalytics(app);
  } catch (e) {
    console.debug("Analytics not available");
  }
} catch (error) {
  console.error("Firebase initialization failed:", error);
}

export { db, app, analytics };
