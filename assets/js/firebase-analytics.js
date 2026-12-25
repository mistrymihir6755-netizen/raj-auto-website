
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAnalytics,
  isSupported,
  logEvent
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

// Raj Auto Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaT9rjFX9Mpl_8c5PFKaBitzoXLcLwRC0",
  authDomain: "raj-auto-website.firebaseapp.com",
  projectId: "raj-auto-website",
  storageBucket: "raj-auto-website.firebasestorage.app",
  messagingSenderId: "132087199291",
  appId: "1:132087199291:web:26aaf09ce2c944ab010e1e",
  measurementId: "G-Y65JKVMZE5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics where supported
isSupported().then((supported) => {
  if (supported) {
    const analytics = getAnalytics(app);

    // Make custom event tracking available to website pages
    window.rajAnalytics = {
      track: (eventName, parameters = {}) => {
        logEvent(analytics, eventName, parameters);
      }
    };

    console.log("Raj Auto Analytics initialized successfully!");
  }
}).catch((error) => {
  console.error("Analytics initialization failed:", error);
});
