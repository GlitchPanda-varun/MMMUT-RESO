// firebase.js
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"; // Import the getStorage function

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDalt9zfJUGvUwGjWNZY_BnShGE8WaR6mg",
  authDomain: "mmmut-reso.firebaseapp.com",
  projectId: "mmmut-reso",
  storageBucket: "mmmut-reso.appspot.com",
  messagingSenderId: "819176745357",
  appId: "1:819176745357:web:e24ffd1f16f3c374ddb5c4",
  measurementId: "G-VQGK7YTCXV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Storage
const storage = getStorage(app); // Get the storage instance

export { storage }; // Export the storage instance
