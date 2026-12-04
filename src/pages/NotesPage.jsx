import { useState } from "react";
import { Plus, Search } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import NoteItem from "@/components/notes/NoteItem";
import NoteForm from "@/components/notes/NoteForm";
import CodeBlock from "@/components/notes/CodeBlock";
import CopyCodeButton from "@/components/notes/CopyCodeButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SNIPPET_TAGS, parseSnippetTitle } from "@/utils/snippetHelpers";

export default function NotesPage({ notes, loading, error, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [inspectNote, setInspectNote] = useState(null);
  const [formSession, setFormSession] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const filteredNotes = notes.filter((note) => {
    const { tag, cleanTitle } = parseSnippetTitle(note.title);
    const matchesTag = selectedTag === "All" || tag === selectedTag;
    const matchesSearch =
      cleanTitle.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const openCreate = () => {
    setEditingNote(null);
    setFormSession((session) => session + 1);
    setIsFormOpen(true);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setFormSession((session) => session + 1);
    setIsFormOpen(true);
  };

  const handleSave = async (payload) => {
    setActionError("");
    setIsSaving(true);
    try {
      const write = editingNote
        ? onEdit(editingNote.id, payload)
        : onAdd(payload);
      setIsFormOpen(false);
      setEditingNote(null);
      await write;
    } catch (saveError) {
      console.error("Could not save snippet.", saveError);
      setActionError("Your snippet could not be saved. Check your connection and try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setActionError("");
    try {
      await onDelete(id);
    } catch (deleteError) {
      console.error("Could not delete snippet.", deleteError);
      setActionError("Your snippet could not be deleted. Check your connection and try again.");
    }
  };

  return (
    <div>
      <PageHeader
        title="My Notes & Snippets"
        description="Search, organize, and reuse your CSE lab notes and code."
        action={
          <Button className="h-10 w-full sm:w-auto" onClick={openCreate}>
            <Plus className="size-4" />
            New snippet
          </Button>
        }
      />

      {(error || actionError) && (
        <Alert variant="destructive" className="mb-5">
          <AlertDescription>{actionError || error}</AlertDescription>
        </Alert>
      )}

      <div className="mb-6 flex flex-col gap-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search snippets or code"
            placeholder="Search snippets or code..."
            className="h-10 pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div
          role="group"
          aria-label="Filter snippets by language"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
        >
          {["All", ...SNIPPET_TAGS].map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={selectedTag === tag}
              className={`min-h-9 shrink-0 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                selectedTag === tag
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div role="status" className="rounded-2xl border bg-card px-5 py-10 text-center">
          <p className="text-sm text-muted-foreground">Loading your snippets...</p>
        </div>
      ) : error ? null : filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card/60 px-5 py-12 text-center">
          <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Search className="size-5" />
          </div>
          <p className="mt-4 font-medium">No snippets found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try another search or add a new snippet to your vault.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onInspect={setInspectNote}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingNote ? "Edit Snippet" : "New Lab Snippet"}</DialogTitle>
          </DialogHeader>
          <NoteForm
            key={formSession}
            initialNote={editingNote}
            onSubmit={handleSave}
            onCancel={() => setIsFormOpen(false)}
            isSaving={isSaving}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(inspectNote)} onOpenChange={() => setInspectNote(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl">
          {inspectNote && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle className="break-words">
                  {parseSnippetTitle(inspectNote.title).cleanTitle}
                </DialogTitle>
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {parseSnippetTitle(inspectNote.title).tag}
                  </Badge>
                  <CopyCodeButton
                    key={inspectNote.id}
                    code={inspectNote.content}
                    label="Copy code"
                  />
                </div>
              </DialogHeader>
              <CodeBlock
                code={inspectNote.content}
                language={parseSnippetTitle(inspectNote.title).tag}
                className="max-h-[60vh] p-4"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}