// firebase.js
// Firebase Initialisierung (Frontend, öffentlich erlaubt)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAb83WxPAfgiLIjDNQ8DjYaT0dl13z9Atc",
  authDomain: "hellshefewolketsweiler.firebaseapp.com",
  projectId: "hellshefewolketsweiler",
  storageBucket: "hellshefewolketsweiler.firebasestorage.app",
  messagingSenderId: "498595508665",
  appId: "1:498595508665:web:cb5822566744aa33fac668"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
};
