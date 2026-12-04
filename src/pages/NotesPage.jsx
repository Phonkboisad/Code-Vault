import { useState } from "react";
import { Plus, Search } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import NoteItem from "@/components/notes/NoteItem";
import NoteForm from "@/components/notes/NoteForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SNIPPET_TAGS, parseSnippetTitle } from "@/utils/snippetHelpers";

export default function NotesPage({ notes, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [inspectNote, setInspectNote] = useState(null);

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
    setIsFormOpen(true);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const handleSave = (payload) => {
    if (editingNote) {
      onEdit(editingNote.id, payload);
    } else {
      onAdd(payload);
    }
    setIsFormOpen(false);
    setEditingNote(null);
  };

  return (
    <div>
      <PageHeader
        title="My Notes & Snippets"
        description="Search, filter, copy, and manage your CSE lab templates."
        action={
          <Button onClick={openCreate}>
            <Plus className="mr-1.5 h-4 w-4" />
            New Snippet
          </Button>
        }
      />

      {/* Search + Tag Filter Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search snippets or code..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["All", ...SNIPPET_TAGS].map((tag) => (
            <Badge
              key={tag}
              variant={selectedTag === tag ? "default" : "outline"}
              className="cursor-pointer font-mono"
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center text-sm text-muted-foreground">
          No snippets match your current filter. Click <strong>New Snippet</strong> to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onInspect={setInspectNote}
              onEdit={openEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingNote ? "Edit Snippet" : "New Lab Snippet"}</DialogTitle>
          </DialogHeader>
          <NoteForm
            initialNote={editingNote}
            onSubmit={handleSave}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Full Inspect Modal */}
      <Dialog open={Boolean(inspectNote)} onOpenChange={() => setInspectNote(null)}>
        <DialogContent className="sm:max-w-2xl">
          {inspectNote && (
            <>
              <DialogHeader>
                <DialogTitle>{parseSnippetTitle(inspectNote.title).cleanTitle}</DialogTitle>
              </DialogHeader>
              <pre className="max-h-[60vh] overflow-auto rounded-md bg-muted p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                {inspectNote.content}
              </pre>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}