import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDYbGnD9iqIW74d4tJCe2FwoOq38h6kTOU",
  authDomain: "rawajstore-10078.firebaseapp.com",
  projectId: "rawajstore-10078",
  storageBucket: "rawajstore-10078.firebasestorage.app",
  messagingSenderId: "654456116769",
  appId: "1:654456116769:web:a763416e4d83fd2d8a7560"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);