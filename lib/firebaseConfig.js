// app/lib/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSbfOCmDVL8CwKhFsOcNHu0i7EmpyiKr8",
  authDomain: "form-da8fc.firebaseapp.com",
  projectId: "form-da8fc",
  storageBucket: "form-da8fc.appspot.com",
  messagingSenderId: "574031792283",
  appId: "1:574031792283:web:bcfcf310904f6869675e3e",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
