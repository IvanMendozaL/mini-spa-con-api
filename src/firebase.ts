// src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB9ez9J8zh3SIOTgOq7l5_ukkxAnoqf5Ac",
  authDomain: "mi-todo-app-2ed72.firebaseapp.com",
  projectId: "mi-todo-app-2ed72",
  storageBucket: "mi-todo-app-2ed72.firebasestorage.app",
  messagingSenderId: "612027864693",
  appId: "1:612027864693:web:dc8ac039189c7860d40a3c"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta la base de datos de Firestore para usarla en tu app
export const db = getFirestore(app);