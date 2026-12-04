import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CopyCodeButton({ code, label = "Copy" }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    []
  );

  const handleCopy = async () => {
    window.clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch (error) {
      console.error("Could not copy snippet to clipboard.", error);
      setStatus("failed");
    }

    timer.current = window.setTimeout(() => setStatus("idle"), 1800);
  };

  const buttonLabel =
    status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : label;

  return (
    <Button
      type="button"
      variant="ghost"
      size="default"
      className="h-9 px-3"
      onClick={handleCopy}
      aria-label={status === "copied" ? "Code copied to clipboard" : label}
      title={status === "failed" ? "Clipboard access failed" : buttonLabel}
    >
      {status === "copied" ? (
        <Check className="mr-1.5 size-4 text-green-600" />
      ) : status === "failed" ? (
        <AlertCircle className="mr-1.5 size-4 text-destructive" />
      ) : (
        <Copy className="mr-1.5 size-4" />
      )}
      <span aria-live="polite">{buttonLabel}</span>
    </Button>
  );
}
