import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { isInstitutionalEmail } from "@/utils/snippetHelpers";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isInstitutionalEmail(email)) {
      setFeedback({
        type: "error",
        message: "Only institutional emails ending in @ac.bd can register.",
      });
      return;
    }
    if (password.length < 6) {
      setFeedback({ type: "error", message: "Password must be at least 6 characters." });
      return;
    }
    // MP6: Call createUserWithEmailAndPassword + sendEmailVerification here
    setFeedback({
      type: "success",
      message: "Account created! Check your institutional inbox to verify your email before signing in.",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Institutional Registration</CardTitle>
          <CardDescription>Only @ac.bd email addresses are permitted.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {feedback.message && (
              <Alert variant={feedback.type === "error" ? "destructive" : "default"}>
                <AlertDescription>{feedback.message}</AlertDescription>
              </Alert>
            )}
            <Input
              type="email"
              placeholder="student@iiuc.ac.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Create password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">Register</Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already registered?{" "}
            <Link to="/login" className="underline text-foreground">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}