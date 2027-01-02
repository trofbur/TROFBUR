// @ts-nocheck
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIno3Rm-vOCagPbBo9GA4dtnTgK9WPBwA",
  authDomain: "trofbur-data.firebaseapp.com",
  projectId: "trofbur-data",
  storageBucket: "trofbur-data.firebasestorage.app",
  messagingSenderId: "172764330557",
  appId: "1:172764330557:web:53b2d7c9ab057d7bd40854",
  measurementId: "G-1M98BTLYEY"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
