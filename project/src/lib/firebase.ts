
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCENwzYo9PRnkSQMXwCytvp6mDFph0EPuI",
  authDomain: "studio-8176330692-55211.firebaseapp.com",
  projectId: "studio-8176330692-55211",
  storageBucket: "studio-8176330692-55211.firebasestorage.app",
  messagingSenderId: "661060668668",
  appId: "1:661060668668:web:c8c9820e95c5cc3a26db79"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
