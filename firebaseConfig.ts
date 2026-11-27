// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAJJJC15zLhVNw881TQINMl_AnTsxJy_Mw",
  authDomain: "guyo-mobile-profpaco.firebaseapp.com",
  projectId: "guyo-mobile-profpaco",
  storageBucket: "guyo-mobile-profpaco.firebasestorage.app",
  messagingSenderId: "982647776274",
  appId: "1:982647776274:web:9ef7f314ffa3db3babe4cb",
  measurementId: "G-QWLY8PDKDX"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

//Initialize app
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

//Initialize Auth with AsyncStorage Persistence for React Native / Expo
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

//Initialize Cloud Firestore Database
const db: Firestore = getFirestore(app);

//console.log(db);

export { app, auth, db };