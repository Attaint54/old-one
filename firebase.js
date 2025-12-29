import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCv6YOQqwPhCVA7SFVeSLcMiRfff3Pv96c",
  authDomain: "atta-saylani-facebook.firebaseapp.com",
  projectId: "atta-saylani-facebook",
  storageBucket: "atta-saylani-facebook.firebasestorage.app",
  messagingSenderId: "736311271247",
  appId: "1:736311271247:web:e961838d59a90aee23ef3a",
  measurementId: "G-DDEJEJ35B3"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);