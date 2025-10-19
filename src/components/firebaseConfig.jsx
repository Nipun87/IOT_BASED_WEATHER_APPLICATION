import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCf3f6-Vot5Jj8PRyGixW0kDpkdh9OAtT8",
    authDomain: "the-weather-display.firebaseapp.com",
    databaseURL: "https://the-weather-display-default-rtdb.firebaseio.com/",
    projectId: "the-weather-display",
    storageBucket: "the-weather-display.firebasestorage.app",
    messagingSenderId: "1040455338337",
    appId: "1:1040455338337:web:6d1f041ff9028560d41d20",
    measurementId: "G-SHVJYTM9BY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
