import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Terminal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function LoginPage({ onLogin, theme, onToggleTheme }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isInstitutionalEmail(email)) {
      setError("Enter an institutional email address ending in @ac.bd.");
      return;
    }
    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }
    setError("");
    onLogin({ uid: "demo-uid-1", email: email.trim() });
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" />
      <header className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Terminal className="size-5" />
          </span>
          Campus Vault
        </Link>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:px-8">
        <section className="hidden max-w-xl lg:block">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <Code2 className="size-3.5 text-primary" />
            Your campus code workspace
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Pick up right where your ideas left off.
          </h1>
          <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
            Sign in to revisit your saved lab notes, code templates, and commands.
          </p>
          <div className="mt-8 rounded-2xl border bg-card/80 p-5 shadow-sm">
            <p className="text-sm font-medium">Made for the things you use often</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Keep your study snippets together and easy to find.
            </p>
          </div>
        </section>

        <Card className="mx-auto w-full max-w-md border-border/80 shadow-xl shadow-primary/5">
          <CardHeader className="space-y-2 p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Welcome back
            </p>
            <CardTitle className="text-2xl">Sign in to your workspace</CardTitle>
            <CardDescription>
              Use your institutional email to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <label htmlFor="login-email" className="text-sm font-medium">
                  Institutional email
                </label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@iiuc.ac.bd"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="login-password" className="text-sm font-medium">
                  Password
                </label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="h-10 w-full">
                Continue to workspace
                <ArrowRight className="ml-1 size-4" />
              </Button>
              <p className="text-center text-xs leading-5 text-muted-foreground">
                Preview only: authentication will be connected with Firebase in the next stage.
              </p>
            </form>
            <p className="mt-6 border-t pt-5 text-center text-sm text-muted-foreground">
              New to Campus Vault?{" "}
              <Link to="/register" className="font-medium text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
