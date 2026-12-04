import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code2, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ThemeToggle from "@/components/layout/ThemeToggle";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Keep it together",
    description: "Save lab notes, useful commands, and the code you reach for again.",
  },
  {
    icon: Code2,
    title: "Find it quickly",
    description: "Group snippets by language and search their titles or contents.",
  },
  {
    icon: Copy,
    title: "Use it anywhere",
    description: "Preview a snippet and copy it straight into your editor.",
  },
];

export default function HomePage({ theme, onToggleTheme }) {
  return (
    <div className="min-h-svh overflow-hidden bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Terminal className="size-5" />
            </span>
            <span>Campus Vault</span>
          </Link>
          <nav aria-label="Account" className="flex items-center gap-2">
            <Button nativeButton={false} variant="ghost" className="hidden sm:inline-flex" render={<Link to="/login" />}>
              Sign in
            </Button>
            <Button nativeButton={false} className="hidden sm:inline-flex" render={<Link to="/register" />}>
              Get started
            </Button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="size-2 rounded-full bg-primary" />
              A personal GitHub Gist alternative
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              GitHub Gist,{" "}
              <span className="text-primary">but personal.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Think of it as your own little shelf for the snippets, class notes,
              and lab commands you keep reusing—organized by language and ready to
              copy.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button nativeButton={false} size="lg" className="h-11 w-full sm:w-auto" render={<Link to="/register" />}>
                Create your workspace
                <ArrowRight className="ml-1 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full sm:w-auto"
                nativeButton={false}
                render={<Link to="/login" />}
              >
                Sign in
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Sign in with your verified campus email to keep your snippets private and synced.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
            <Card className="relative overflow-hidden border-border/80 bg-card shadow-2xl shadow-primary/10">
              <div className="flex items-center justify-between border-b bg-muted/50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Code2 className="size-4" />
                  </span>
                  <span className="text-sm font-medium">bfs-template.cpp</span>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
                  C++
                </span>
              </div>
              <div className="overflow-x-auto p-4 sm:p-6">
                <pre className="min-w-max font-mono text-xs leading-7 text-muted-foreground sm:text-sm">
                  <code>
                    <span className="text-primary">queue</span>&lt;int&gt; q;
                    {"\n"}q.push(start);
                    {"\n"}visited[start] = <span className="text-primary">true</span>;
                    {"\n\n"}<span className="text-primary">while</span> (!q.empty()) {"{"}
                    {"\n"}  <span className="text-muted-foreground/70">// explore next node</span>
                    {"\n"}  <span className="text-primary">int</span> node = q.front();
                    {"\n"}  q.pop();
                    {"\n"}{"}"}
                  </code>
                </pre>
              </div>
              <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-3 text-xs text-muted-foreground sm:px-6">
                <span>Algorithms &amp; data structures</span>
                <span className="inline-flex items-center gap-1.5 text-primary">
                  <Copy className="size-3.5" />
                  Ready to copy
                </span>
              </div>
            </Card>
          </div>
        </section>

        <section className="border-t bg-card/60">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }, index) => (
              <Card
                key={title}
                className="flex-row items-start gap-4 border-transparent bg-transparent p-4 shadow-none sm:p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    <span className="mr-2 font-mono text-xs text-primary/70">
                      0{index + 1}
                    </span>
                    {title}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
