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
    <Card className="flex flex-col justify-between">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug">{cleanTitle}</CardTitle>
          <Badge variant="secondary" className="shrink-0 font-mono text-xs">
            {tag}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {new Date(note.createdAt).toLocaleDateString()}
        </p>
      </CardHeader>

      <CardContent className="pb-3">
        <pre className="max-h-36 overflow-hidden rounded-md bg-muted p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
          {note.content}
        </pre>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t pt-3">
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? <Check className="mr-1.5 h-3.5 w-3.5 text-green-600" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>

        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={() => onInspect(note)} title="Inspect">
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => onEdit(note)} title="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="destructive" size="icon" onClick={() => onDelete(note.id)} title="Delete">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}