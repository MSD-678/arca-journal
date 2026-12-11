import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD82BP8LlRqTHU0D2r2auF2eEDD-U74MGE",
  authDomain: "arca-journal.firebaseapp.com",
  projectId: "arca-journal",
  storageBucket: "arca-journal.firebasestorage.app",
  messagingSenderId: "534514018178",
  appId: "1:534514018178:web:f390a9d3023f6bf91ed19b",
  measurementId: "G-FB680MN07B",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({ prompt: "select_account" });
