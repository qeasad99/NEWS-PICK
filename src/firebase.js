// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAp1k6EHAnQrOXHJBNzCjH2Ll8EA_TBzAE",
    authDomain: "newsboard-28f0a.firebaseapp.com",
    projectId: "newsboard-28f0a",
    storageBucket: "newsboard-28f0a.firebasestorage.app",
    messagingSenderId: "67180788097",
    appId: "1:67180788097:web:49a7dc287d90edaf025080"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
export const db = getFirestore(app);