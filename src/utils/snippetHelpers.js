export const SNIPPET_TAGS = ["C++", "Python", "SQL", "JavaScript", "Bash", "General"];

// Matches user@ac.bd and institutional subdomains like student@iiuc.ac.bd
export function isInstitutionalEmail(email) {
  return (
    typeof email === "string" &&
    /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.)*ac\.bd$/i.test(email.trim())
  );
}

// Extracts "[SQL] Join Cheat Sheet" -> { tag: "SQL", cleanTitle: "Join Cheat Sheet" }
export function parseSnippetTitle(rawTitle = "") {
  const match = rawTitle.match(/^\[([^\]]+)\]\s*(.*)$/);
  if (match) {
    return { tag: match[1], cleanTitle: match[2] || "Untitled Snippet" };
  }
  return { tag: "General", cleanTitle: rawTitle || "Untitled Snippet" };
}

export function formatSnippetTitle(tag, cleanTitle) {
  const cleaned = cleanTitle.trim();
  return tag && tag !== "General" ? `[${tag}] ${cleaned}` : cleaned;
}