
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDVz5HBGWvYM2-qHPtaAT0lV8IpSlbWgUo",
  authDomain: "demorn-3d958.firebaseapp.com",
  projectId: "demorn-3d958",
  storageBucket: "demorn-3d958.appspot.com",
  messagingSenderId: "270136484667",
  appId: "1:270136484667:android:a9ba193953abc024d50d1e",

};


const app = initializeApp(firebaseConfig);

console.log("APP" , app)
export const auth = getAuth(app);

