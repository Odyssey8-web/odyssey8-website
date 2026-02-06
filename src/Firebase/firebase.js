// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_API_KEY,
  authDomain: "odyssey8-d82db.firebaseapp.com",
  projectId: "odyssey8-d82db",
  storageBucket: "odyssey8-d82db.appspot.com",
  messagingSenderId: "762871485307",
  appId: "1:762871485307:web:639fe1a35273d70283a3de",
  measurementId: "G-PZH5620VYN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


export { db};