import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCznU8yNhsacGkCFFdC7TNTQg2bIvwKAns",
  authDomain: "royal-web-tools.firebaseapp.com",
  projectId: "royal-web-tools",
  storageBucket: "royal-web-tools.firebasestorage.app",
  messagingSenderId: "371805592978",
  appId: "1:371805592978:web:acb568a6a5d7e68995b54b"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
