import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="border border-[#E2E8F0] bg-[#F8FAFC] px-1 py-0.5 font-mono text-[12px] text-[#111111]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#111111]">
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
          className="my-3 overflow-x-auto border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#111111]"
        >
          {lang && (
            <div className="mb-1.5 border-b border-[#E2E8F0] pb-1 text-[10px] uppercase tracking-widest text-[#64748B]">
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
        <div key={`tbl-${i}`} className="my-4 overflow-x-auto border border-[#E2E8F0]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-[#111111] bg-[#F8FAFC] text-[#111111]">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="border-r border-[#E2E8F0] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider last:border-r-0"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {bodyRows.map((row, rIdx) => {
                const rowMatches =
                  highlight &&
                  row.some((c) => c.toLowerCase().includes(highlight.toLowerCase()));
                return (
                  <tr
                    key={rIdx}
                    className={
                      rowMatches
                        ? "bg-[#0055FF]/5 text-[#111111]"
                        : "bg-white text-[#111111]"
                    }
                  >
                    {headers.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className="border-r border-[#E2E8F0] px-3 py-2 align-top leading-relaxed last:border-r-0"
                      >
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

    // Ordered list
    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-2.5 list-decimal space-y-1.5 pl-5 text-[13px] text-[#111111]">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ol>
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
        <ul key={`ul-${i}`} className="my-2.5 list-disc space-y-1.5 pl-5 text-[13px] text-[#111111]">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Headings
    if (line.startsWith("#### ")) {
      elements.push(
        <h4
          key={`h4-${i}`}
          className="mt-4 mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]"
        >
          {renderInline(line.slice(5))}
        </h4>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-sm font-semibold text-[#111111]">
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="mt-6 mb-2.5 border-b border-[#E2E8F0] pb-1.5 text-sm font-bold uppercase tracking-wide text-[#111111]"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="mt-1 mb-3 text-lg font-bold tracking-tight text-[#111111]">
          {renderInline(line.slice(2))}
        </h1>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-3 border-l-2 border-[#0055FF] bg-[#F8FAFC] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111111]"
        >
          {renderInline(line.slice(2))}
        </blockquote>
      );
    } else if (line.trim().length > 0) {
      elements.push(
        <p key={`p-${i}`} className="my-2 text-[13px] leading-relaxed text-[#111111]">
          {renderInline(line)}
        </p>
      );
    }
    i++;
  }

  return <div className="space-y-0.5">{elements}</div>;
};
