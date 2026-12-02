
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAnKQpWXk97wOS7ex1h9cKQnUZa4uZpsok",
  authDomain: "aquastore-195c5.firebaseapp.com",
  projectId: "aquastore-195c5",
  storageBucket: "aquastore-195c5.firebasestorage.app",
  messagingSenderId: "43206719164",
  appId: "1:43206719164:web:e0b5a7ffc57953c193c2b9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
