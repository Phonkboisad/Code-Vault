import { Eye, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { parseSnippetTitle } from "@/utils/snippetHelpers";
import CodeBlock from "@/components/notes/CodeBlock";
import CopyCodeButton from "@/components/notes/CopyCodeButton";

export default function NoteItem({ note, onInspect, onEdit, onDelete }) {
  const { tag, cleanTitle } = parseSnippetTitle(note.title);

  return (
    <Card className="min-w-0 justify-between border-border/80 shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="min-w-0 break-words text-base leading-snug">{cleanTitle}</CardTitle>
          <Badge variant="secondary" className="shrink-0 font-mono text-xs">
            {tag}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {new Date(note.createdAt).toLocaleDateString()}
        </p>
      </CardHeader>

      <CardContent className="pb-3">
        <CodeBlock code={note.content} language={tag} className="max-h-36" />
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
        <CopyCodeButton code={note.content} />

        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="size-9" onClick={() => onInspect(note)} aria-label="Inspect snippet">
            <Eye className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="size-9" onClick={() => onEdit(note)} aria-label="Edit snippet">
            <Pencil className="size-4" />
          </Button>
          <Button variant="destructive" size="icon" className="size-9" onClick={() => onDelete(note.id)} aria-label="Delete snippet">
            <Trash2 className="size-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}