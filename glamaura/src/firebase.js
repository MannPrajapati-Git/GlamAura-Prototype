// src/firebase.js
// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBj_tLYdmCpiZOIBvjBESUeOeUOlTFmTZQ",
  authDomain: "glamaurareviews.firebaseapp.com",
  projectId: "glamaurareviews",
  storageBucket: "glamaurareviews.appspot.com", // corrected .app to .appspot.com
  messagingSenderId: "89581560088",
  appId: "1:89581560088:web:44ba68f2c922dbc4bb7e6d",
  
  // ✅ This line is necessary for Realtime Database
  databaseURL: "https://glamaurareviews-default-rtdb.asia-southeast1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
