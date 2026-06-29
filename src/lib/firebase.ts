import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBBGFwVPDLodCGYrxqwhBlHBXUiwGkZ5lo",
  authDomain: "atlantean-sequencer-4w532.firebaseapp.com",
  projectId: "atlantean-sequencer-4w532",
  storageBucket: "atlantean-sequencer-4w532.firebasestorage.app",
  messagingSenderId: "352345303993",
  appId: "1:352345303993:web:ce3f79ffda7d45cd652468"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore targeting the custom databaseId from config
const db = getFirestore(app, "ai-studio-uptdpuskesmaspon-25bb3234-6464-4bf2-afa2-cb2db8b8597f");

export { db };
