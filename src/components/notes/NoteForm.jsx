import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { SNIPPET_TAGS, parseSnippetTitle, formatSnippetTitle } from "@/utils/snippetHelpers";

export default function NoteForm({ initialNote, onSubmit, onCancel, isSaving }) {
  const parsed = initialNote ? parseSnippetTitle(initialNote.title) : { tag: "C++", cleanTitle: "" };

  const [tag, setTag] = useState(parsed.tag);
  const [cleanTitle, setCleanTitle] = useState(parsed.cleanTitle);
  const [content, setContent] = useState(initialNote?.content || "");
  const [error, setError] = useState("");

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
          <label htmlFor="snippet-tag" className="mb-1.5 block text-sm font-medium">
            Language / tag
          </label>
          <select
            id="snippet-tag"
            disabled={isSaving}
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="flex h-10 w-full rounded-lg border border-input bg-card px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {SNIPPET_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="snippet-title" className="mb-1.5 block text-sm font-medium">
            Snippet title
          </label>
          <Input
            id="snippet-title"
            disabled={isSaving}
            placeholder="e.g., Dijkstra Shortest Path Template"
            className="h-10"
            value={cleanTitle}
            onChange={(e) => setCleanTitle(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="snippet-content" className="mb-1.5 block text-sm font-medium">
          Code / lab notes
        </label>
        <Textarea
          id="snippet-content"
          disabled={isSaving}
          rows={10}
          className="min-h-48 resize-y bg-card font-mono text-xs leading-relaxed"
          placeholder="Paste code, SQL query, terminal commands, or lab explanation..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:justify-end">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" className="col-start-2" disabled={isSaving}>
          {isSaving ? "Saving..." : initialNote ? "Save Changes" : "Save Snippet"}
        </Button>
      </div>
    </form>
  );
}