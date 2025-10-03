// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxGrE6gGrn9_KAffXn4xq5XuhOoTlS47o",
  authDomain: "fir-auth-8a720.firebaseapp.com",
  projectId: "fir-auth-8a720",
  storageBucket: "fir-auth-8a720.firebasestorage.app",
  messagingSenderId: "744379426999",
  appId: "1:744379426999:web:81f609c42599db7d308532",
  measurementId: "G-JZ847LPJ6L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);