// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBwxFZWAutR6dpc_3m57QFCE-GdxAoDCVo",
  authDomain: "emily-social.firebaseapp.com",
  projectId: "emily-social",
  storageBucket: "emily-social.firebasestorage.app",
  messagingSenderId: "759062983988",
  appId: "1:759062983988:web:049c8df5f51cf83a212161",
  measurementId: "G-5BC8E5W8ZQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
