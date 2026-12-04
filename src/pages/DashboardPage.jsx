import { Link } from "react-router-dom";
import { Code2, Layers, Clock, ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SummaryCard from "@/components/dashboard/SummaryCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { parseSnippetTitle } from "@/utils/snippetHelpers";

export default function DashboardPage({ user, notes }) {
  const uniqueTags = new Set(notes.map((n) => parseSnippetTitle(n.title).tag));
  const latestNote = notes[0];

  return (
    <div>
      <PageHeader
        title={`Welcome back`}
        description={`Signed in as ${user?.email}`}
        action={
          <Button asChild>
            <Link to="/notes">
              Open My Notes <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
        <SummaryCard
          label="Total Snippets"
          value={notes.length}
          helperText="Saved in your personal vault"
          icon={Code2}
        />
        <SummaryCard
          label="Languages / Topics"
          value={uniqueTags.size}
          helperText={[...uniqueTags].join(", ") || "None yet"}
          icon={Layers}
        />
        <SummaryCard
          label="Latest Activity"
          value={latestNote ? new Date(latestNote.createdAt).toLocaleDateString() : "—"}
          helperText={latestNote ? parseSnippetTitle(latestNote.title).cleanTitle : "No snippets yet"}
          icon={Clock}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Snippets</CardTitle>
        </CardHeader>
        <CardContent>
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">No notes yet. Head to My Notes to add your first snippet.</p>
          ) : (
            <div className="divide-y">
              {notes.slice(0, 4).map((note) => {
                const { tag, cleanTitle } = parseSnippetTitle(note.title);
                return (
                  <div key={note.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="font-mono text-xs">{tag}</Badge>
                      <span className="text-sm font-medium">{cleanTitle}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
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