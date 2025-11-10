// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7OIiX1fG4_VnzSfpMpDQ71ILrcHETWGA",
  authDomain: "proyek-input-nilai.firebaseapp.com",
  projectId: "proyek-input-nilai",
  storageBucket: "proyek-input-nilai.firebasestorage.app",
  messagingSenderId: "22267052561",
  appId: "1:22267052561:web:9ba9c204f387b6d6c767b0"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
