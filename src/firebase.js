import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDFvnvybBSKX_v8M1K99J8uuSE4nAyfRYk",
  authDomain: "rewear-975c4.firebaseapp.com",
  databaseURL: "https://rewear-975c4-default-rtdb.firebaseio.com",
  projectId: "rewear-975c4",
  storageBucket: "rewear-975c4.firebasestorage.app",
  messagingSenderId: "172687375914",
  appId: "1:172687375914:web:887047ef5c7e9124f74d53"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
