/**
 * Minimal, safe-ish renderer for the blog content format:
 * paragraphs separated by blank lines, "## " headings, "- " list items,
 * and **bold** inline spans. No raw HTML is rendered.
 */
export function renderBlogContent(content: string) {
  const blocks = content.split(/\n{2,}/);

  return blocks.map((block, bi) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return <h2 key={bi}>{inline(trimmed.slice(3))}</h2>;
    }

    if (trimmed.split("\n").every((l) => l.trim().startsWith("- "))) {
      const items = trimmed
        .split("\n")
        .map((l) => l.trim().slice(2).trim())
        .filter(Boolean);
      return (
        <ul key={bi}>
          {items.map((item, ii) => (
            <li key={ii}>{inline(item)}</li>
          ))}
        </ul>
      );
    }

    return <p key={bi}>{inline(trimmed)}</p>;
  });
}

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-bold text-wine">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}