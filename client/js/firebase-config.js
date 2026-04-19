// ============================================================
//  FIREBASE CONFIG
//  Replace the values below with your own Firebase project
//  Go to: console.firebase.google.com → Project Settings → SDK
// ============================================================

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkXYe8_zZt25j9-Y3KBDqeW5J1VNbjCpo",
  authDomain: "mediqueue-1ff27.firebaseapp.com",
  projectId: "mediqueue-1ff27",
  storageBucket: "mediqueue-1ff27.firebasestorage.app",
  messagingSenderId: "327995599743",
  appId: "1:327995599743:web:91a7bef3150fde97ce484a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Add admin Gmail addresses here (only these can access /admin.html)
const ADMIN_EMAILS = [
  "admin@yourhospital.com",
  "maryamahmed2k26@gmail.com"        // ← Replace with your Gmail
];

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db   = firebase.firestore();

// Google Sign-In Provider
auth.signInWithPopup(googleProvider)
  .then(() => { 
    alert("Login Success ✅");
    window.location.href = "home.html"; 
  })
  .catch((err) => {
    alert("Error: " + err.message);
  });
  