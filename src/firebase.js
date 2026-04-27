import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBIJuJIok35ibek0LVvIL6Qwh5C4YIh9-c", 
  authDomain: "apptreino-7e1ef.firebaseapp.com",
  databaseURL: "https://apptreino-7e1ef-default-rtdb.firebaseio.com",
  projectId: "apptreino-7e1ef",
  storageBucket: "apptreino-7e1ef.appspot.com",
  messagingSenderId: "782046524317",
  appId: "1:782046524317:web:757049753c15539f377508"
};
  
// Ela verifica se o app já existe, antes de tentar criar um novo
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Agora exportamos as conexões prontas
export const database = getDatabase(app);
export const auth = getAuth(app);