import {
  collection,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

export const candidateService = {
  async getCandidates() {
    const snapshot = await getDocs(collection(db, "candidate"));

    const candidates = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return {
      data: candidates,
    };
  },

  async getCandidateById(id) {
    const snapshot = await getDoc(doc(db, "candidate", id));

    if (!snapshot.exists()) {
      throw new Error("Candidate not found");
    }

    return {
      data: {
        id: snapshot.id,
        ...snapshot.data(),
      },
    };
  },

  async addCandidate() {
    throw new Error("Adding candidates is disabled.");
  },

  async updateCandidate() {
    throw new Error("Updating candidates is disabled.");
  },

  async deleteCandidate() {
    throw new Error("Deleting candidates is disabled.");
  },
};