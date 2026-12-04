import { useMemo } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-python";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-bash";

const LANGUAGE_IDS = {
  "C++": "cpp",
  Python: "python",
  SQL: "sql",
  JavaScript: "javascript",
  Bash: "bash",
};

function renderToken(token, key) {
  if (typeof token === "string") {
    return token;
  }

  const aliases = Array.isArray(token.alias)
    ? token.alias
    : token.alias
      ? [token.alias]
      : [];
  const children = Array.isArray(token.content)
    ? token.content.map((child, index) => renderToken(child, `${key}-${index}`))
    : typeof token.content === "string"
      ? token.content
      : renderToken(token.content, `${key}-content`);

  return (
    <span key={key} className={["token", token.type, ...aliases].join(" ")}>
      {children}
    </span>
  );
}

export default function CodeBlock({ code, language = "General", className = "" }) {
  const languageId = LANGUAGE_IDS[language] || "plain";
  const grammar = Prism.languages[languageId];
  const tokens = useMemo(
    () => (grammar ? Prism.tokenize(code, grammar) : [code]),
    [code, grammar]
  );

  return (
    <pre
      className={`code-block overflow-auto rounded-lg bg-muted/80 p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words ${className}`}
    >
      <code className={`language-${languageId}`}>
        {tokens.map((token, index) => renderToken(token, index))}
      </code>
    </pre>
  );
}
