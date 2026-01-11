// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBeor8V2DG65llVVNN4NJOuAY9xNIeY1u0",
  authDomain: "dine-time-yt-22c0b.firebaseapp.com",
  projectId: "dine-time-yt-22c0b",
  storageBucket: "dine-time-yt-22c0b.firebasestorage.app",
  messagingSenderId: "409501801583",
  appId: "1:409501801583:web:6588ce55ff4662a23b419a",
  measurementId: "G-6EQS6DGKHY",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
