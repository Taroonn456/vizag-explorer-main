import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCdIX2fSfrRHTSxRMwVigtanN1Ha7OEFxM",
  authDomain: "smart-tourism-63bc0.firebaseapp.com",
  projectId: "smart-tourism-63bc0",
  storageBucket: "smart-tourism-63bc0.appspot.com", // Fixed typo: `.app` → `.appspot.com`
  messagingSenderId: "794964077532",
  appId: "1:794964077532:web:f3d5731646f855edb37d19",
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);


export { auth, provider, db };
  