import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Terminal, LayoutDashboard, Code2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AppLayout({ user, onSignOut }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onSignOut();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-6">
            <NavLink to="/dashboard" className="flex items-center gap-2 font-semibold tracking-tight">
              <Terminal className="h-5 w-5" />
              <span>Campus Vault</span>
            </NavLink>

            <nav className="flex items-center gap-1">
              <NavLink to="/dashboard" className={navLinkClass}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink to="/notes" className={navLinkClass}>
                <Code2 className="h-4 w-4" />
                My Notes
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-mono text-muted-foreground">
              {user?.email}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-1.5 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}