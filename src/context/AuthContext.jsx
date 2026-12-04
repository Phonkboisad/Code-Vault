import { useEffect, useState } from "react";
import {
  firebaseConfigError,
  firebaseConfigured,
} from "@/lib/firebaseApp";
import { AuthContext } from "@/context/auth-context";
import { getFirebaseErrorMessage } from "@/utils/firebaseErrors";

const loadAuthClient = () => import("@/services/authClient");

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [, setUserRevision] = useState(0);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [authError, setAuthError] = useState(firebaseConfigError);

  useEffect(() => {
    if (!firebaseConfigured) {
      return undefined;
    }

    let active = true;
    let unsubscribe;

    loadAuthClient()
      .then(({ subscribeToAuth }) => {
        if (!active) return;
        unsubscribe = subscribeToAuth(
          (nextUser) => {
            if (!active) return;
            setUser(nextUser);
            setAuthError("");
            setLoading(false);
          },
          (error) => {
            if (!active) return;
            console.error("Firebase authentication state could not be loaded.", error);
            setAuthError(getFirebaseErrorMessage(error));
            setLoading(false);
          }
        );
      })
      .catch((error) => {
        if (!active) return;
        console.error("Firebase authentication could not be initialized.", error);
        setAuthError(getFirebaseErrorMessage(error));
        setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const signIn = async (email, password) => {
    return (await loadAuthClient()).signIn(email, password);
  };

  const register = async (email, password) => {
    return (await loadAuthClient()).register(email, password);
  };

  const signInWithGoogle = async () => {
    return (await loadAuthClient()).signInWithGoogle();
  };

  const sendVerificationEmail = async () => {
    return (await loadAuthClient()).sendVerificationEmail();
  };

  const refreshUser = async () => {
    const currentUser = await (await loadAuthClient()).refreshUser();
    setUser(currentUser);
    setUserRevision((revision) => revision + 1);
    return currentUser;
  };

  const sendPasswordReset = async (email) => {
    return (await loadAuthClient()).sendPasswordReset(email);
  };

  const signOut = async () => {
    return (await loadAuthClient()).signOut();
  };

  const value = {
    user,
    loading,
    authError,
    firebaseConfigured,
    signIn,
    register,
    signInWithGoogle,
    sendVerificationEmail,
    refreshUser,
    sendPasswordReset,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

