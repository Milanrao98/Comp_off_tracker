// src/lib/firebase.js
// ─────────────────────────────────────────────────────────────────────────────
// HOW TO SET UP FIREBASE:
//
// 1. Go to https://console.firebase.google.com
// 2. Click "Add project" → name it (e.g. "compoff-tracker") → Create
// 3. Inside the project, click the </> (Web) icon to add a web app
// 4. Register the app, then copy the firebaseConfig object shown
// 5. Paste your values into the config below (replace the placeholders)
//
// 6. Enable Firestore:
//    Firebase console → Build → Firestore Database → Create database
//    → Start in TEST MODE → Choose a region → Done
//
// 7. Enable Authentication:
//    Firebase console → Build → Authentication → Get started
//    → Sign-in method tab → Email/Password → Enable → Save
//
// 8. (Optional) Set up Firestore Security Rules for production:
//    See README.md for recommended rules.
// ─────────────────────────────────────────────────────────────────────────────

import { initializeApp } from "firebase/app";
import { getFirestore }  from "firebase/firestore";
import { getAuth }       from "firebase/auth";

// 🔴 REPLACE with your own Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyCpPeY_6ARfG43akOyefHY9_nFkiO8QdnY",
  authDomain: "compoff-tracker.firebaseapp.com",
  projectId: "compoff-tracker",
  storageBucket: "compoff-tracker.firebasestorage.app",
  messagingSenderId: "829996664950",
  appId: "1:829996664950:web:5d8df55a6d90adb1c93757",
  measurementId: "G-9X19Q2LE6X"
};

const app = initializeApp(firebaseConfig);

export const db   = getFirestore(app);
export const auth = getAuth(app);
export default app;
