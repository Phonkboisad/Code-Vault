import { useState } from "react";
import { Copy, Check, Eye, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { parseSnippetTitle } from "@/utils/snippetHelpers";

export default function NoteItem({ note, onInspect, onEdit, onDelete }) {
  const [copied, setCopied] = useState(false);
  const { tag, cleanTitle } = parseSnippetTitle(note.title);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(note.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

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
        <pre className="max-h-36 overflow-auto rounded-lg bg-muted/80 p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
          {note.content}
        </pre>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
        <Button variant="ghost" size="default" className="h-9 px-3" onClick={handleCopy}>
          {copied ? <Check className="mr-1.5 size-3.5 text-green-600" /> : <Copy className="mr-1.5 size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>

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