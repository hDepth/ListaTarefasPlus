import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBurYtFr_UTrib-xNrDT7GWHwl9sHQuZno",
  authDomain: "listatarefasplus-fb87f.firebaseapp.com",
  projectId: "listatarefasplus-fb87f",
  storageBucket: "listatarefasplus-fb87f.firebasestorage.app",
  messagingSenderId: "566205182844",
  appId: "1:566205182844:web:649b2034c3825af5ec6af9",
  measurementId: "G-SCS9CD918C"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const firestore = firebase.firestore();

export { firebase, auth, firestore };
