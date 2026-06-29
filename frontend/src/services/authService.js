import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth } from "../firebase/auth";
import { db } from "../firebase/firestore";

export const authService = {
  async login({ email, password }) {
    // Sign in with Firebase Authentication
    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const firebaseUser = credential.user;

    // Fetch user profile from Firestore
    const userRef = doc(db, "users", firebaseUser.uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      throw new Error("User profile not found.");
    }

    const profile = snapshot.data();

    // Get Firebase ID Token
    const token = await firebaseUser.getIdToken();

    const user = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      ...profile,
    };

    // Store session
    localStorage.setItem("blockvote_token", token);
    localStorage.setItem("blockvote_user", JSON.stringify(user));

    return {
      data: {
        token,
        user,
      },
    };
  },

  async register(payload) {
    // Create Firebase Authentication user
    const credential = await createUserWithEmailAndPassword(
      auth,
      payload.email,
      payload.password
    );

    const firebaseUser = credential.user;

    // Create Firestore user document
    const userData = {
      uid: firebaseUser.uid,
      name: payload.name,
      email: payload.email,
      wallet: payload.wallet || "",
      constituency: payload.constituency || "",
      role: "voter",
      approved: true,
      status: "active",
      createdAt: serverTimestamp(),
    };

    await setDoc(
      doc(db, "users", firebaseUser.uid),
      userData
    );

    return {
      data: userData,
    };
  },

  async logout() {
    await signOut(auth);

    localStorage.removeItem("blockvote_token");
    localStorage.removeItem("blockvote_user");

    return {
      data: {
        success: true,
      },
    };
  },

  async sendPasswordReset(email) {
    await sendPasswordResetEmail(auth, email);

    return {
      data: {
        sent: true,
      },
    };
  },

  async resetPassword() {
    return {
      data: {
        success: true,
      },
    };
  },

  async verifyOtp() {
    return {
      data: {
        verified: true,
      },
    };
  },

  getStoredSession() {
    const token = localStorage.getItem("blockvote_token");
    const user = localStorage.getItem("blockvote_user");

    if (!token || !user) return null;

    return {
      token,
      user: JSON.parse(user),
    };
  },
};