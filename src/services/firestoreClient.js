import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebaseFirestore";

function notesCollection(uid) {
  if (!db) {
    throw new Error("Firestore is not configured. Check your Firebase environment values.");
  }
  if (!uid) {
    throw new Error("A signed-in user is required to access snippets.");
  }

  return collection(db, "notes");
}

export function subscribeToSnippets(uid, onNotes, onError) {
  const snippetsQuery = query(notesCollection(uid), where("userId", "==", uid));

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
          data.userId !== uid ||
          typeof data.createdAt?.toDate !== "function"
        ) {
          onError(new Error(`Snippet ${snapshotDocument.id} has invalid data.`));
          return;
        }

        notes.push({
          id: snapshotDocument.id,
          title: data.title,
          content: data.content,
          userId: data.userId,
          createdAt: data.createdAt.toDate(),
          isPending: snapshotDocument.metadata.hasPendingWrites,
        });
      }

      notes.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      onNotes(notes);
    },
    onError
  );
}

export function addSnippet(uid, { title, content }) {
  return addDoc(notesCollection(uid), {
    title,
    content,
    userId: uid,
    createdAt: serverTimestamp(),
  });
}

export function updateSnippet(uid, id, { title, content }) {
  return updateDoc(doc(notesCollection(uid), id), {
    title,
    content,
  });
}

export function deleteSnippet(uid, id) {
  return deleteDoc(doc(notesCollection(uid), id));
}
