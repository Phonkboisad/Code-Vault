import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebaseFirestore";

function userSnippets(uid) {
  if (!db) {
    throw new Error("Firestore is not configured. Check your Firebase environment values.");
  }
  if (!uid) {
    throw new Error("A signed-in user is required to access snippets.");
  }

  return collection(db, "users", uid, "snippets");
}

export function subscribeToSnippets(uid, onNotes, onError) {
  const snippetsQuery = query(userSnippets(uid), orderBy("updatedAt", "desc"));

  return onSnapshot(
    snippetsQuery,
    { includeMetadataChanges: true },
    (snapshot) => {
      const notes = [];
      for (const snapshotDocument of snapshot.docs) {
        const data = snapshotDocument.data({ serverTimestamps: "estimate" });
        if (
          typeof data.title !== "string" ||
          typeof data.content !== "string" ||
          typeof data.createdAt?.toDate !== "function" ||
          typeof data.updatedAt?.toDate !== "function"
        ) {
          onError(new Error(`Snippet ${snapshotDocument.id} has invalid data.`));
          return;
        }

        notes.push({
          id: snapshotDocument.id,
          title: data.title,
          content: data.content,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          isPending: snapshotDocument.metadata.hasPendingWrites,
        });
      }

      onNotes(notes);
    },
    onError
  );
}

export function addSnippet(uid, { title, content }) {
  return addDoc(userSnippets(uid), {
    title,
    content,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function updateSnippet(uid, id, { title, content }) {
  return updateDoc(doc(userSnippets(uid), id), {
    title,
    content,
    updatedAt: serverTimestamp(),
  });
}

export function deleteSnippet(uid, id) {
  return deleteDoc(doc(userSnippets(uid), id));
}
