// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, Timestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { statusUser, userRole } from "../utils/constants";
import { apiFirebase } from "../config/config.jsx";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: apiFirebase,
  authDomain: "monkey-blogging-f6166.firebaseapp.com",
  projectId: "monkey-blogging-f6166",
  storageBucket: "monkey-blogging-f6166.firebasestorage.app",
  messagingSenderId: "431108942548",
  appId: "1:431108942548:web:b9f57e6b9ef9839116e941",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const authSchemes = {
  fullname: "",
  email: "",
  password: "",
  createdAt: Timestamp.fromDate(new Date()),
  avatar: "",
  image_name: "",
  status: statusUser.ACTIVE,
  role: userRole.USER,
};

// init database, authentication, storage
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, authSchemes, storage };
