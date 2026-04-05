import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDsLQ_R8aIwYEn44SOBl0zv5hsqjF1nP4Y",
  authDomain: "snap2give-9d20c.firebaseapp.com",
  projectId: "snap2give-9d20c",
  storageBucket: "snap2give-9d20c.firebasestorage.app",
  messagingSenderId: "828389596683",
  appId: "1:828389596683:web:3a1f5a329a958f2d1db10e",
  measurementId: "G-0GHBPWWYCH"
};

const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app);

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
