// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase } from "firebase/database"; // <-- if you're using Realtime DB

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-iJN4vJ3rGhgS49hoXSsu3YN36ALR-bY",
  authDomain: "ys-debrief-tracker-7418a.firebaseapp.com",
  databaseURL: "https://ys-debrief-tracker-7418a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ys-debrief-tracker-7418a",
  storageBucket: "ys-debrief-tracker-7418a.firebasestorage.app",
  messagingSenderId: "1015082901466",
  appId: "1:1015082901466:web:a079868e0a24e147372ae3",
  measurementId: "G-TDZZBHH065"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// export
export const db = getDatabase(app);     // if using Realtime DB
export default app;