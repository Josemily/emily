// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSk1rkQgxMtMTBClwzeUWu5H0av7q8U_A",
  authDomain: "josemily-bb34a.firebaseapp.com",
  projectId: "josemily-bb34a",
  storageBucket: "josemily-bb34a.firebasestorage.app",
  messagingSenderId: "1085810452000",
  appId: "1:1085810452000:web:1ab1e1c39949ae5edbbe45",
  measurementId: "G-KDKGEJNEBD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
