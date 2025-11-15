// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyBAtXP1VLilHNiCjh4zlwufcXy08NYTCwo",
  authDomain: "model-f8005.firebaseapp.com",
  projectId: "model-f8005",
  storageBucket: "model-f8005.firebasestorage.app",
  messagingSenderId: "235212675075",
  appId: "1:235212675075:web:96900ca679ad05b11d5636"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
