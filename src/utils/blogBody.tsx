import type { ReactNode } from "react";

/** Lightweight markdown-ish renderer for admin blog body (paragraphs, ## headings, lists, links). */
export function renderBlogBody(body: string): ReactNode[] {
  const blocks = body.replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={index} className="text-xl font-black text-stone-900 mt-8 mb-3">
          {inline(trimmed.slice(3))}
        </h2>
      );
    }

    if (/^[-*] /.test(trimmed) || trimmed.includes("\n- ") || trimmed.includes("\n* ")) {
      const items = trimmed.split("\n").filter((line) => /^[-*] /.test(line.trim()));
      return (
        <ul key={index} className="list-disc pl-5 space-y-2 text-stone-500 mb-4">
          {items.map((line, i) => (
            <li key={i}>{inline(line.replace(/^[-*] /, ""))}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="text-stone-500 leading-relaxed mb-4">
        {inline(trimmed)}
      </p>
    );
  });
}

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2];
    const external = /^https?:\/\//i.test(href);
    parts.push(
      <a
        key={key++}
        href={href}
        className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2"
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      >
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
