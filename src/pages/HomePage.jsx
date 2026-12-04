import { Link } from "react-router-dom";
import { Terminal, ShieldCheck, Code2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Terminal className="h-5 w-5" />
            <span>Campus Vault</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <span className="rounded-full border px-3 py-1 text-xs font-mono text-muted-foreground mb-4">
          IIUC CSE • Institutional Workspace (@ac.bd)
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
          Your personal vault for lab commands, algorithms & class notes.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A lightweight campus workspace where verified students store, tag, inspect, and copy CSE lab snippets securely in the cloud.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link to="/register">Create Institutional Account</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/login">Sign In to Workspace</Link>
          </Button>
        </div>

        <div className="mt-14 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 text-left">
          <Card>
            <CardHeader className="pb-2">
              <ShieldCheck className="h-5 w-5 mb-2" />
              <CardTitle className="text-base">Verified @ac.bd Access</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Private workspace restricted to verified institutional email addresses.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Code2 className="h-5 w-5 mb-2" />
              <CardTitle className="text-base">Language-Tagged Notes</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Organize C++, SQL, Python, Bash, and JS lab templates without clutter.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <Copy className="h-5 w-5 mb-2" />
              <CardTitle className="text-base">One-Click Lab Copy</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Inspect snippets in a clean modal and copy directly into your IDE or terminal.
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}