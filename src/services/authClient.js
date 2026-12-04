import {
  createUserWithEmailAndPassword,
  getIdToken,
  GoogleAuthProvider,
  onIdTokenChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth } from "@/lib/firebaseAuth";
import { firebaseConfigError } from "@/lib/firebaseApp";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";

function requireAuth() {
  if (!auth) {
    throw new Error(firebaseConfigError);
  }
  return auth;
}

export function subscribeToAuth(onUser, onError) {
  return onIdTokenChanged(
    requireAuth(),
    (user) => {
      if (user && !isInstitutionalEmail(user.email)) {
        firebaseSignOut(requireAuth()).catch(onError);
        return;
      }

      onUser(user);
    },
    onError
  );
}

export async function signIn(email, password) {
  if (!isInstitutionalEmail(email)) {
    throw Object.assign(new Error(), { code: "auth/institutional-email-required" });
  }

  const result = await signInWithEmailAndPassword(
    requireAuth(),
    email.trim().toLowerCase(),
    password
  );
  return result.user;
}

export async function register(email, password) {
  if (!isInstitutionalEmail(email)) {
    throw Object.assign(new Error(), { code: "auth/institutional-email-required" });
  }

  const result = await createUserWithEmailAndPassword(
    requireAuth(),
    email.trim().toLowerCase(),
    password
  );
  return result.user;
}

export async function signInWithGoogle() {
  const result = await signInWithPopup(
    requireAuth(),
    new GoogleAuthProvider()
  );
  const { user } = result;

  if (!isInstitutionalEmail(user.email)) {
    await firebaseSignOut(requireAuth());
    throw Object.assign(new Error(), { code: "auth/institutional-email-required" });
  }
  if (!user.emailVerified) {
    await firebaseSignOut(requireAuth());
    throw Object.assign(new Error(), { code: "auth/institutional-email-unverified" });
  }

  return user;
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
  await sendPasswordResetEmail(requireAuth(), email.trim().toLowerCase(), {
    url: `${window.location.origin}/login`,
  });
}

export function signOut() {
  return firebaseSignOut(requireAuth());
}
