import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Terminal } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { useAuth } from "@/context/useAuth";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";
import { getFirebaseErrorMessage } from "@/utils/firebaseErrors";

export default function LoginPage({ theme, onToggleTheme, authError }) {
  const {
    signIn,
    signInWithGoogle,
    sendPasswordReset,
    firebaseConfigured,
  } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!isInstitutionalEmail(email)) {
      setError("Enter an institutional email address ending in @ac.bd.");
      return;
    }
    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const signedInUser = await signIn(email, password);
      navigate(signedInUser.emailVerified ? "/dashboard" : "/verify-email", {
        replace: true,
      });
    } catch (authFailure) {
      setError(getFirebaseErrorMessage(authFailure));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setNotice("");
    setIsGoogleSubmitting(true);
    try {
      await signInWithGoogle();
      navigate("/dashboard", { replace: true });
    } catch (authFailure) {
      setError(getFirebaseErrorMessage(authFailure));
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    setError("");
    setNotice("");
    if (!isInstitutionalEmail(email)) {
      setError("Enter your institutional email above, then request a reset link.");
      return;
    }

    setIsResettingPassword(true);
    try {
      await sendPasswordReset(email);
      setNotice("If an account exists for this address, a password reset email is on its way.");
    } catch (authFailure) {
      setError(getFirebaseErrorMessage(authFailure));
    } finally {
      setIsResettingPassword(false);
    }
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
              Verify your institutional email once, then keep your study snippets close.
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
              Use your verified institutional email to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {!firebaseConfigured && (
                <Alert variant="destructive">
                  <AlertDescription>{authError}</AlertDescription>
                </Alert>
              )}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {notice && (
                <Alert>
                  <AlertDescription>{notice}</AlertDescription>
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
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="login-password" className="text-sm font-medium">
                    Password
                  </label>
                  <Button
                    type="button"
                    variant="link"
                    className="h-auto p-0 text-xs"
                    onClick={handlePasswordReset}
                    disabled={!firebaseConfigured || isResettingPassword}
                  >
                    {isResettingPassword ? "Sending reset link..." : "Forgot password?"}
                  </Button>
                </div>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-10 w-full"
                disabled={!firebaseConfigured || isSubmitting || isGoogleSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Continue to workspace"}
                {!isSubmitting && <ArrowRight className="ml-1 size-4" />}
              </Button>
            </form>
            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">OR</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full"
              onClick={handleGoogleSignIn}
              disabled={!firebaseConfigured || isSubmitting || isGoogleSubmitting || isResettingPassword}
            >
              {isGoogleSubmitting ? "Connecting to Google..." : "Continue with Google (.ac.bd only)"}
            </Button>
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
