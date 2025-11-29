// Firebase configuration - YOU MUST REPLACE THIS WITH YOUR OWN FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyBPmQmmjTS5bc-233iXhjU3DWtlEv4HxrU",
    authDomain: "prison-grind-simulator.firebaseapp.com",
    projectId: "prison-grind-simulator",
    storageBucket: "prison-grind-simulator.firebasestorage.app",
    messagingSenderId: "392733972306",
    appId: "1:392733972306:web:7e90d10aa1436102d48c8b"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();