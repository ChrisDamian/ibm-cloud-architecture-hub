import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs text-cyan-300 border border-slate-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const MarkdownRenderer: React.FC<{ content: string; highlight?: string }> = ({
  content,
  highlight,
}) => {
  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3);
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre
          key={`code-${i}`}
          className="my-3 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-slate-200"
        >
          {lang && (
            <div className="mb-1.5 text-[10px] uppercase tracking-wider text-slate-500">
              {lang}
            </div>
          )}
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      i++;
      continue;
    }

    // Table
    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---")) {
      const tableRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const row = lines[i]
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
        tableRows.push(row);
        i++;
      }
      const headers = tableRows[0] || [];
      const bodyRows = tableRows.slice(2);
      elements.push(
        <div key={`tbl-${i}`} className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-900/90 text-cyan-300 border-b border-slate-800">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="px-3.5 py-2.5 font-semibold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {bodyRows.map((row, rIdx) => {
                const rowMatches =
                  highlight &&
                  row.some((c) => c.toLowerCase().includes(highlight.toLowerCase()));
                return (
                  <tr
                    key={rIdx}
                    className={
                      rowMatches
                        ? "bg-cyan-500/10 text-slate-100"
                        : "hover:bg-slate-900/50 text-slate-300"
                    }
                  >
                    {headers.map((_, cIdx) => (
                      <td key={cIdx} className="px-3.5 py-2 align-top">
                        {renderInline(row[cIdx] || "")}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Bullet list
    if (line.trim().startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Headings
    if (line.startsWith("#### ")) {
      elements.push(
        <h4 key={`h4-${i}`} className="mt-4 mb-1.5 text-sm font-semibold text-cyan-200">
          {renderInline(line.slice(5))}
        </h4>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-base font-semibold text-white">
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="mt-6 mb-2.5 border-b border-slate-800 pb-1.5 text-lg font-bold text-cyan-300"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="mt-2 mb-3 text-xl font-extrabold text-white">
          {renderInline(line.slice(2))}
        </h1>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-3 rounded-r-lg border-l-4 border-cyan-500/70 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-300"
        >
          {renderInline(line.slice(2))}
        </blockquote>
      );
    } else if (line.trim().length > 0) {
      elements.push(
        <p key={`p-${i}`} className="my-2 text-sm leading-relaxed text-slate-300">
          {renderInline(line)}
        </p>
      );
    }
    i++;
  }

  return <div className="space-y-0.5">{elements}</div>;
};
