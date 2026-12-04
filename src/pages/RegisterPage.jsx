import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Code2, Terminal } from "lucide-react";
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

export default function RegisterPage({ theme, onToggleTheme, authError }) {
  const {
    register,
    signInWithGoogle,
    sendVerificationEmail,
    firebaseConfigured,
  } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!isInstitutionalEmail(email)) {
      setError("Enter an institutional email address ending in @ac.bd.");
      return;
    }
    if (password.length < 6) {
      setError("Choose a password with at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const newUser = await register(email, password);
      let verificationIssue = "";
      try {
        await sendVerificationEmail(newUser);
      } catch (verificationError) {
        console.error("The account was created, but verification email failed.", verificationError);
        verificationIssue =
          "Your account was created, but we couldn't send the verification email. Use the resend button below.";
      }

      navigate("/verify-email", {
        replace: true,
        state: { verificationIssue },
      });
    } catch (authFailure) {
      setError(getFirebaseErrorMessage(authFailure));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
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
            {[
              "Save reusable lab snippets",
              "Organize by language or topic",
              "Search and copy when you need them",
            ].map((item) => (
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
              Verify your institutional email before opening your workspace.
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
                  onChange={(event) => setEmail(event.target.value)}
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
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="confirm-password" className="text-sm font-medium">
                  Confirm password
                </label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-10 w-full"
                disabled={!firebaseConfigured || isSubmitting || isGoogleSubmitting}
              >
                {isSubmitting ? "Creating account..." : "Create account"}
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
              disabled={!firebaseConfigured || isSubmitting || isGoogleSubmitting}
            >
              {isGoogleSubmitting ? "Connecting to Google..." : "Continue with Google (.ac.bd only)"}
            </Button>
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
