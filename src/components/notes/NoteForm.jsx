import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { SNIPPET_TAGS, parseSnippetTitle, formatSnippetTitle } from "@/utils/snippetHelpers";

export default function NoteForm({ initialNote, onSubmit, onCancel }) {
  const parsed = initialNote ? parseSnippetTitle(initialNote.title) : { tag: "C++", cleanTitle: "" };

  const [tag, setTag] = useState(parsed.tag);
  const [cleanTitle, setCleanTitle] = useState(parsed.cleanTitle);
  const [content, setContent] = useState(initialNote?.content || "");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialNote) {
      const p = parseSnippetTitle(initialNote.title);
      setTag(p.tag);
      setCleanTitle(p.cleanTitle);
      setContent(initialNote.content);
    }
  }, [initialNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cleanTitle.trim() || !content.trim()) {
      setError("Both a title and snippet/note content are required.");
      return;
    }
    setError("");
    onSubmit({
      title: formatSnippetTitle(tag, cleanTitle),
      content: content.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Language / Tag</label>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {SNIPPET_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Snippet Title</label>
          <Input
            placeholder="e.g., Dijkstra Shortest Path Template"
            value={cleanTitle}
            onChange={(e) => setCleanTitle(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Code / Lab Notes</label>
        <Textarea
          rows={8}
          className="font-mono text-xs leading-relaxed"
          placeholder="Paste code, SQL query, terminal commands, or lab explanation..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialNote ? "Save Changes" : "Save Snippet"}
        </Button>
      </div>
    </form>
  );
}