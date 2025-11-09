// src/plugins/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 👇 Reemplaza los valores con los de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA67_v-n7Tm87VB-7sovstim9wIbNrZn_I",
  authDomain: "angelyv-9e04a.firebaseapp.com",
  projectId: "angelyv-9e04a",
  storageBucket: "angelyv-9e04a.firebasestorage.app",
  messagingSenderId: "527887404053",
  appId: "1:527887404053:web:b063f9527f779b43add21c"
};
// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// 👇 Crea una instancia de Firestore a partir de la app
const db = getFirestore(app);

// Exporta db correctamente
export { db };
