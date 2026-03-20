import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// These should be in .env for production
const firebaseConfig = {
  apiKey: "AIzaSyDFZud8_wU4ydYl7az-0JRY0BtlZ3ZBLQ0",
  authDomain: "globle-shopping.firebaseapp.com",
  projectId: "globle-shopping",
  storageBucket: "globle-shopping.firebasestorage.app",
  messagingSenderId: "567241506739",
  appId: "1:567241506739:web:6fd77a06892493457095c6",
  measurementId: "G-D20Z88LG9S"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
