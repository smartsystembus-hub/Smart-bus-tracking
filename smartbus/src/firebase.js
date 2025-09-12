// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCP31Wd0dz4J-tcHaNFwH1DTZ3S-4acgB0",
  authDomain: "smart-bus-system-520eb.firebaseapp.com",
  projectId: "smart-bus-system-520eb",
  storageBucket: "smart-bus-system-520eb.firebasestorage.app",
  messagingSenderId: "105213844696",
  appId: "1:105213844696:web:9f5242438b29f9f6a48bad"
};
export const app = initializeApp(firebaseConfig);
export let _Auth = getAuth(app);
export let _DB = getFirestore(app);