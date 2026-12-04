const loadFirestoreService = () => import("@/services/firestoreClient");

export function subscribeToSnippets(uid, onNotes, onError) {
  return loadFirestoreService().then(({ subscribeToSnippets: subscribe }) =>
    subscribe(uid, onNotes, onError)
  );
}

export async function addSnippet(uid, snippet) {
  const { addSnippet: add } = await loadFirestoreService();
  return add(uid, snippet);
}

export async function updateSnippet(uid, id, snippet) {
  const { updateSnippet: update } = await loadFirestoreService();
  return update(uid, id, snippet);
}

export async function deleteSnippet(uid, id) {
  const { deleteSnippet: remove } = await loadFirestoreService();
  return remove(uid, id);
}
