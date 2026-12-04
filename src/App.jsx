import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/useAuth";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";
import DashboardPage from "@/pages/DashboardPage";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import NotesPage from "@/pages/NotesPage";
import RegisterPage from "@/pages/RegisterPage";
import VerifyEmailPage from "@/pages/VerifyEmailPage";
import {
  addSnippet,
  deleteSnippet,
  subscribeToSnippets,
  updateSnippet,
} from "@/services/snippetService";

function LoadingScreen() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4">
      <p role="status" className="text-sm text-muted-foreground">
        Loading your workspace...
      </p>
    </main>
  );
}

function RouteContent({ authState, theme, onToggleTheme }) {
  const { user, loading, authError, signOut } = authState;
  const hasInstitutionalUser = Boolean(user && isInstitutionalEmail(user.email));
  const [notes, setNotes] = useState([]);
  const [hasReceivedNotes, setHasReceivedNotes] = useState(false);
  const [notesError, setNotesError] = useState("");

  useEffect(() => {
    if (!user?.emailVerified || !hasInstitutionalUser) {
      return undefined;
    }

    let active = true;
    let unsubscribe;

    subscribeToSnippets(
      user.uid,
      (nextNotes) => {
        if (!active) return;
        setNotes(nextNotes);
        setNotesError("");
        setHasReceivedNotes(true);
      },
      (error) => {
        if (!active) return;
        console.error("Could not load snippets from Firestore.", error);
        setNotesError(
          "Your snippets could not be loaded. Check your connection and Firestore security rules."
        );
        setHasReceivedNotes(true);
      }
    )
      .then((stopSubscription) => {
        if (active) {
          unsubscribe = stopSubscription;
        } else {
          stopSubscription();
        }
      })
      .catch((error) => {
        if (!active) return;
        console.error("Could not initialize the Firestore subscription.", error);
        setNotesError(
          "Your snippets could not be loaded. Check your connection and Firestore configuration."
        );
        setHasReceivedNotes(true);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [user?.uid, user?.emailVerified, hasInstitutionalUser]);

  const requireVerifiedUser = () => {
    if (!user?.uid || !user.emailVerified || !isInstitutionalEmail(user.email)) {
      throw new Error("Verify your institutional email before changing snippets.");
    }
    return user.uid;
  };

  const handleAddNote = ({ title, content }) =>
    addSnippet(requireVerifiedUser(), { title, content });

  const handleEditNote = (id, { title, content }) =>
    updateSnippet(requireVerifiedUser(), id, { title, content });

  const handleDeleteNote = (id) =>
    deleteSnippet(requireVerifiedUser(), id);

  const notesLoading = Boolean(
    user?.emailVerified && hasInstitutionalUser && !hasReceivedNotes
  );

  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage theme={theme} onToggleTheme={onToggleTheme} />}
      />
      <Route
        path="/login"
        element={
          loading ? (
            <LoadingScreen />
          ) : hasInstitutionalUser ? (
            <Navigate
              to={user.emailVerified ? "/dashboard" : "/verify-email"}
              replace
            />
          ) : (
            <LoginPage
              theme={theme}
              onToggleTheme={onToggleTheme}
              authError={authError}
            />
          )
        }
      />
      <Route
        path="/register"
        element={
          loading ? (
            <LoadingScreen />
          ) : hasInstitutionalUser ? (
            <Navigate
              to={user.emailVerified ? "/dashboard" : "/verify-email"}
              replace
            />
          ) : (
            <RegisterPage
              theme={theme}
              onToggleTheme={onToggleTheme}
              authError={authError}
            />
          )
        }
      />
      <Route
        path="/verify-email"
        element={
          loading ? (
            <LoadingScreen />
          ) : !hasInstitutionalUser ? (
            <Navigate to="/login" replace />
          ) : user.emailVerified ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <VerifyEmailPage
              theme={theme}
              onToggleTheme={onToggleTheme}
              authError={authError}
            />
          )
        }
      />

      <Route
        element={
          loading ? (
            <LoadingScreen />
          ) : !hasInstitutionalUser ? (
            <Navigate to="/login" replace />
          ) : !user.emailVerified ? (
            <Navigate to="/verify-email" replace />
          ) : (
            <AppLayout
              user={user}
              onSignOut={signOut}
              theme={theme}
              onToggleTheme={onToggleTheme}
            />
          )
        }
      >
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              notes={notes}
              loading={notesLoading}
              error={notesError}
            />
          }
        />
        <Route
          path="/notes"
          element={
            <NotesPage
              notes={notes}
              loading={notesLoading}
              error={notesError}
              onAdd={handleAddNote}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function AppRoutes({ theme, onToggleTheme }) {
  const authState = useAuth();

  return (
    <RouteContent
      key={authState.user?.uid || "signed-out"}
      authState={authState}
      theme={theme}
      onToggleTheme={onToggleTheme}
    />
  );
}

export default function App() {
  const [theme, setTheme] = useState(
    () => (window.localStorage.getItem("campus-vault-theme") === "dark" ? "dark" : "light")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("campus-vault-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes theme={theme} onToggleTheme={handleToggleTheme} />
      </BrowserRouter>
    </AuthProvider>
  );
}
