import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import DashboardPage from "@/pages/DashboardPage";
import NotesPage from "@/pages/NotesPage";
import NotFoundPage from "@/pages/NotFoundPage";

const INITIAL_NOTES = [
  {
    id: "1",
    title: "[C++] Fast I/O & BFS Boilerplate",
    content: "ios::sync_with_stdio(false);\ncin.tie(nullptr);\n\nqueue<int> q;\nq.push(src);\nvisited[src] = true;",
    userId: "demo-uid-1",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "[SQL] Department Student Count",
    content: "SELECT dept_name, COUNT(*) AS total\nFROM students\nGROUP BY dept_name\nORDER BY total DESC;",
    userId: "demo-uid-1",
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  // MP5 mock state — in MP6, replace with Firebase AuthContext + Firestore listeners
  const [user, setUser] = useState({ uid: "demo-uid-1", email: "student@iiuc.ac.bd" });
  const [notes, setNotes] = useState(INITIAL_NOTES);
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

  const handleAddNote = ({ title, content }) => {
    const newNote = {
      id: crypto.randomUUID(),
      title,
      content,
      userId: user.uid,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleEditNote = (id, { title, content }) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, title, content } : note))
    );
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage theme={theme} onToggleTheme={handleToggleTheme} />}
        />
        <Route
          path="/login"
          element={
            <LoginPage
              onLogin={setUser}
              theme={theme}
              onToggleTheme={handleToggleTheme}
            />
          }
        />
        <Route
          path="/register"
          element={<RegisterPage theme={theme} onToggleTheme={handleToggleTheme} />}
        />

        {/* Protected Workspace Layout */}
        <Route
          element={
            user ? (
              <AppLayout
                user={user}
                onSignOut={() => setUser(null)}
                theme={theme}
                onToggleTheme={handleToggleTheme}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route path="/dashboard" element={<DashboardPage notes={notes} />} />
          <Route
            path="/notes"
            element={
              <NotesPage
                notes={notes}
                onAdd={handleAddNote}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
              />
            }
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}