import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, MailCheck, Terminal } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { useAuth } from "@/context/useAuth";
import { getFirebaseErrorMessage } from "@/utils/firebaseErrors";

export default function VerifyEmailPage({ theme, onToggleTheme, authError }) {
  const { user, sendVerificationEmail, refreshUser, signOut } = useAuth();
  const location = useLocation();
  const [message, setMessage] = useState(
    () => location.state?.verificationIssue || ""
  );
  const [error, setError] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const navigate = useNavigate();

  const handleResend = async () => {
    setError("");
    setMessage("");
    setIsResending(true);
    try {
      await sendVerificationEmail(user);
      setMessage("A new verification email has been sent. Check your inbox and spam folder.");
    } catch (verificationError) {
      setError(getFirebaseErrorMessage(verificationError));
    } finally {
      setIsResending(false);
    }
  };

  const handleCheckVerification = async () => {
    setError("");
    setMessage("");
    setIsChecking(true);
    try {
      const refreshedUser = await refreshUser();
      if (refreshedUser.emailVerified) {
        navigate("/dashboard", { replace: true });
      } else {
        setMessage("Your email is not verified yet. Open the link in your inbox, then try again.");
      }
    } catch (refreshError) {
      setError(getFirebaseErrorMessage(refreshError));
    } finally {
      setIsChecking(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (signOutError) {
      setError(getFirebaseErrorMessage(signOutError));
    }
  };

  return (
    <div className="min-h-svh bg-background">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Terminal className="size-5" />
          </span>
          Campus Vault
        </Link>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-xl items-center px-4 py-8">
        <Card className="w-full border-border/80 shadow-xl shadow-primary/5">
          <CardHeader className="items-center text-center">
            <span className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-muted text-foreground">
              <MailCheck className="size-6" />
            </span>
            <CardTitle className="text-2xl">Verify your email</CardTitle>
            <CardDescription className="max-w-sm leading-6">
              We sent a verification link to{" "}
              <span className="font-medium text-foreground">{user.email}</span>.
              Verify the address before continuing to your workspace.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {authError && (
              <Alert variant="destructive">
                <AlertDescription>{authError}</AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {message && (
              <Alert>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}
            <Button className="h-10 w-full" onClick={handleCheckVerification} disabled={isChecking}>
              <CheckCircle2 className="mr-1 size-4" />
              {isChecking ? "Checking..." : "I've verified my email"}
            </Button>
            <Button
              variant="outline"
              className="h-10 w-full"
              onClick={handleResend}
              disabled={isResending}
            >
              {isResending ? "Sending email..." : "Resend verification email"}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={handleSignOut}
            >
              Sign out
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
