import {
  createUserWithEmailAndPassword,
  getIdToken,
  onIdTokenChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth } from "@/lib/firebaseAuth";
import { firebaseConfigError } from "@/lib/firebaseApp";

function requireAuth() {
  if (!auth) {
    throw new Error(firebaseConfigError);
  }
  return auth;
}

export function subscribeToAuth(onUser, onError) {
  return onIdTokenChanged(requireAuth(), onUser, onError);
}

export async function signIn(email, password) {
  const result = await signInWithEmailAndPassword(
    requireAuth(),
    email.trim(),
    password
  );
  return result.user;
}

export async function register(email, password) {
  const result = await createUserWithEmailAndPassword(
    requireAuth(),
    email.trim(),
    password
  );
  return result.user;
}

export async function sendVerificationEmail(targetUser = auth?.currentUser) {
  if (!targetUser) {
    throw new Error("Sign in before requesting a verification email.");
  }

  await sendEmailVerification(targetUser, {
    url: `${window.location.origin}/verify-email`,
  });
}

export async function refreshUser() {
  const currentUser = requireAuth().currentUser;
  if (!currentUser) {
    throw new Error("Your session has ended. Sign in again to continue.");
  }

  await reload(currentUser);
  await getIdToken(currentUser, true);
  return currentUser;
}

export async function sendPasswordReset(email) {
  await sendPasswordResetEmail(requireAuth(), email.trim(), {
    url: `${window.location.origin}/login`,
  });
}

export function signOut() {
  return firebaseSignOut(requireAuth());
}
