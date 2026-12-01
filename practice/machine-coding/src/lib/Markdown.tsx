import type { ReactNode } from "react";

/** Tiny markdown renderer for build READMEs: headings, lists, task lists, paragraphs, `code`, **bold**. */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export function Markdown({ source }: { source: string }) {
  const blocks: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => {
    if (list.length) blocks.push(<ul key={blocks.length}>{list}</ul>);
    list = [];
  };
  source.split("\n").forEach((line, i) => {
    const h = /^(#{1,3})\s+(.*)/.exec(line);
    const task = /^\s*- \[( |x)\]\s+(.*)/.exec(line);
    const item = /^\s*[-*]\s+(.*)/.exec(line);
    if (h) {
      flush();
      const level = h[1].length;
      const Tag = level === 1 ? "h2" : level === 2 ? "h3" : "h4";
      blocks.push(<Tag key={i}>{inline(h[2])}</Tag>);
    } else if (task) {
      list.push(
        <li key={i} className="task">
          <input type="checkbox" defaultChecked={task[1] === "x"} aria-label={task[2]} /> {inline(task[2])}
        </li>,
      );
    } else if (item) {
      list.push(<li key={i}>{inline(item[1])}</li>);
    } else if (line.trim() === "") {
      flush();
    } else {
      flush();
      blocks.push(<p key={i}>{inline(line)}</p>);
    }
  });
  flush();
  return <div className="markdown">{blocks}</div>;
}
