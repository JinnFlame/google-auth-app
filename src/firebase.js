// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCZpIPto37M5dqdIFiLrKcvMzMAd_udBEM",
  authDomain: "redux-firebase-468e0.firebaseapp.com",
  projectId: "redux-firebase-468e0",
  storageBucket: "redux-firebase-468e0.firebasestorage.app",
  messagingSenderId: "243021330",
  appId: "1:243021330:web:c714b3dbd89dd1257acacb",
  measurementId: "G-0LM8YPWP4Z"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
