import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Code2, Terminal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function RegisterPage({ theme, onToggleTheme }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isInstitutionalEmail(email)) {
      setFeedback({
        type: "error",
        message: "Enter an institutional email address ending in @ac.bd.",
      });
      return;
    }
    if (password.length < 6) {
      setFeedback({ type: "error", message: "Your password must be at least 6 characters." });
      return;
    }
    setFeedback({
      type: "success",
      message: "This preview checks your details only. Account creation and email verification are coming with Firebase.",
    });
  };

  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" />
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
            Start building your study library
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Your next useful snippet starts here.
          </h1>
          <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
            Create a home for the code, queries, and notes you want to keep close.
          </p>
          <div className="mt-8 space-y-3">
            {["Save reusable lab snippets", "Organize by language or topic", "Search and copy when you need them"].map((item) => (
              <p key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-3" />
                </span>
                {item}
              </p>
            ))}
          </div>
        </section>

        <Card className="mx-auto w-full max-w-md border-border/80 shadow-xl shadow-primary/5">
          <CardHeader className="space-y-2 p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Get started
            </p>
            <CardTitle className="text-2xl">Create your account</CardTitle>
            <CardDescription>
              Use your institutional email to set up your workspace.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {feedback.message && (
                <Alert variant={feedback.type === "error" ? "destructive" : "default"}>
                  <AlertDescription>{feedback.message}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <label htmlFor="register-email" className="text-sm font-medium">
                  Institutional email
                </label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="you@iiuc.ac.bd"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Use an address ending in <span className="font-mono">@ac.bd</span>.
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="register-password" className="text-sm font-medium">
                  Create a password
                </label>
                <Input
                  id="register-password"
                  type="password"
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="h-10 w-full">
                Create account
                <ArrowRight className="ml-1 size-4" />
              </Button>
              <p className="text-center text-xs leading-5 text-muted-foreground">
                Preview only: Firebase account creation and verification are not connected yet.
              </p>
            </form>
            <p className="mt-6 border-t pt-5 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
