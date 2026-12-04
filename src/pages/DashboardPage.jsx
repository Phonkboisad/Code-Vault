import { Link } from "react-router-dom";
import { Code2, Layers, Clock, ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SummaryCard from "@/components/dashboard/SummaryCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { parseSnippetTitle } from "@/utils/snippetHelpers";

export default function DashboardPage({ notes, loading, error }) {
  const uniqueTags = new Set(notes.map((n) => parseSnippetTitle(n.title).tag));
  const latestNote = notes[0];

  return (
    <div>
      <PageHeader
        title={`Welcome back`}
        description="A quick look at the snippets in your study workspace."
        action={
          <Button nativeButton={false} className="h-10 w-full sm:w-auto" render={<Link to="/notes" />}>
            Open my notes
            <ArrowRight className="ml-1 size-4" />
          </Button>
        }
      />

      {error && (
        <Alert variant="destructive" className="mb-5">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Total Snippets"
          value={loading ? "—" : notes.length}
          helperText="Saved in your personal vault"
          icon={Code2}
        />
        <SummaryCard
          label="Languages / Topics"
          value={loading ? "—" : uniqueTags.size}
          helperText={[...uniqueTags].join(", ") || "None yet"}
          icon={Layers}
        />
        <SummaryCard
          label="Latest Activity"
          value={
            loading
              ? "—"
              : latestNote
                ? new Date(latestNote.createdAt).toLocaleDateString()
                : "—"
          }
          helperText={latestNote ? parseSnippetTitle(latestNote.title).cleanTitle : "No snippets yet"}
          icon={Clock}
        />
      </div>

      <Card className="border-border/80">
        <CardHeader className="px-5 pt-5 sm:px-6 sm:pt-6">
          <CardTitle className="text-base">Recent snippets</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p role="status" className="py-2 text-sm text-muted-foreground">
              Loading snippets...
            </p>
          ) : notes.length === 0 ? (
            <p className="py-2 text-sm leading-6 text-muted-foreground">
              No snippets yet. Open My Notes to save your first one.
            </p>
          ) : (
            <div className="divide-y">
              {notes.slice(0, 4).map((note) => {
                const { tag, cleanTitle } = parseSnippetTitle(note.title);
                return (
                  <div key={note.id} className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-2">
                      <Badge variant="secondary" className="shrink-0 font-mono text-xs">{tag}</Badge>
                      <span className="truncate text-sm font-medium">{cleanTitle}</span>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}