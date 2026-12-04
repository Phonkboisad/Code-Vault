import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Terminal, LayoutDashboard, Code2, LogOut } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function AppLayout({ user, onSignOut, theme, onToggleTheme }) {
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await onSignOut();
      navigate("/login");
    } catch (error) {
      console.error("Could not sign out.", error);
      setLogoutError("Sign out failed. Please try again.");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-foreground shadow-sm"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:flex-nowrap sm:px-6">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap sm:gap-6">
            <NavLink to="/dashboard" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Terminal className="size-5" />
              </span>
              <span>Campus Vault</span>
            </NavLink>

            <nav aria-label="Main navigation" className="flex min-w-0 items-center gap-1 overflow-x-auto">
              <NavLink to="/dashboard" className={navLinkClass}>
                <LayoutDashboard className="size-4" />
                Dashboard
              </NavLink>
              <NavLink to="/notes" className={navLinkClass}>
                <Code2 className="size-4" />
                My Notes
              </NavLink>
            </nav>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden max-w-48 truncate text-xs text-muted-foreground md:inline">
              {user?.email}
            </span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <Button variant="outline" size="sm" className="h-9" onClick={handleLogout}>
              <LogOut className="size-4" />
              <span>Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {logoutError && (
          <Alert variant="destructive" className="mb-5">
            <AlertDescription>{logoutError}</AlertDescription>
          </Alert>
        )}
        <Outlet />
      </main>
    </div>
  );
}