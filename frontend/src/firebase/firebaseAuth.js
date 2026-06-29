import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth } from "./auth";
import { db } from "./firestore";

export async function registerUser({ name, email, password }) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = credential.user;

  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    name,
    email,
    role: "voter",
    approved: false,
    walletAddress: "",
    createdAt: serverTimestamp(),
  });

  return user;
}

export async function loginUser(email, password) {
  const credential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  const firebaseUser = credential.user;

  const snapshot = await getDoc(doc(db, "users", firebaseUser.uid));

  if (!snapshot.exists()) {
    throw new Error("User profile not found.");
  }

  return {
    firebaseUser,
    profile: snapshot.data(),
  };
}

export async function logoutUser() {
  await signOut(auth);
}

export async function forgotPassword(email) {
  await sendPasswordResetEmail(auth, email);
}