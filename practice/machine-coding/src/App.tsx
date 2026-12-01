import { useEffect, useMemo, useState, type ComponentType } from "react";
import type { BuildMeta } from "./types";
import { Markdown } from "./lib/Markdown";
import { ErrorBoundary } from "./lib/ErrorBoundary";

type BuildModule = { default: ComponentType; meta: BuildMeta };

// Every folder in src/builds with an index.tsx shows up here automatically.
const modules = import.meta.glob<BuildModule>("./builds/*/index.tsx", { eager: true });
const readmes = import.meta.glob<string>("./builds/*/README.md", { eager: true, query: "?raw", import: "default" });

const builds = Object.entries(modules)
  .map(([path, mod]) => {
    const slug = path.split("/")[2];
    return { slug, ...mod.meta, Component: mod.default, readme: (readmes[`./builds/${slug}/README.md`] ?? "").replace(/^# .*\n+/, "") }; // title is already in the header
  })
  .sort((a, b) => (a.day || 99) - (b.day || 99) || a.slug.localeCompare(b.slug));

// Plain HTML/CSS/JS builds (Day 9 and the vanilla stopwatch) live in /vanilla and open as their own pages.
const VANILLA = [
  { slug: "stopwatch", title: "Stopwatch (vanilla)", day: 1 },
  { slug: "accordion", title: "Accordion", day: 9 },
  { slug: "tabs", title: "Tabs", day: 9 },
  { slug: "star-rating", title: "Star rating", day: 9 },
  { slug: "carousel", title: "Image carousel", day: 9 },
  { slug: "nested-comments", title: "Nested comments", day: 9 },
];

function useHashRoute() {
  const read = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => setRoute(read());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

export default function App() {
  const route = useHashRoute();
  const current = builds.find((b) => b.slug === route);
  const [showReqs, setShowReqs] = useState(true);

  const byDay = useMemo(() => {
    const groups = new Map<number, typeof builds>();
    builds.forEach((b) => groups.set(b.day, [...(groups.get(b.day) ?? []), b]));
    return [...groups.entries()];
  }, []);

  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Builds">
        <a href="#/" className="brand">Machine coding</a>
        {byDay.map(([day, items]) => (
          <div key={day} className="group">
            <div className="group-label">{day ? `Day ${day}` : "Backlog"}</div>
            {items.map((b) => (
              <a key={b.slug} href={`#/${b.slug}`} aria-current={b.slug === route ? "page" : undefined}>
                {b.title}
              </a>
            ))}
          </div>
        ))}
        <div className="group">
          <div className="group-label">Vanilla JS (opens a page)</div>
          {VANILLA.map((v) => (
            <a key={v.slug} href={`/vanilla/${v.slug}/index.html`}>
              {v.title} <span className="muted">· Day {v.day}</span>
            </a>
          ))}
        </div>
      </nav>

      <main className="stage">
        {!current ? (
          <section className="home">
            <h1>Pick a build</h1>
            <p>
              Each build lives in <code>src/builds/&lt;name&gt;/index.tsx</code>. Edit it in VS Code and this page
              reloads instantly. Requirements are in the README next to it, shown above the build.
            </p>
            <p>Run a build in 90 minutes with a timer, then 30 minutes on edge cases and 30 minutes on review.</p>
          </section>
        ) : (
          <>
            <header className="stage-head">
              <h1>{current.title}</h1>
              <span className="muted">
                Day {current.day}
                {current.source ? ` · ${current.source}` : ""} · <code>src/builds/{current.slug}/index.tsx</code>
              </span>
              <button className="link" onClick={() => setShowReqs((s) => !s)} aria-expanded={showReqs}>
                {showReqs ? "Hide requirements" : "Show requirements"}
              </button>
            </header>
            {showReqs && current.readme && (
              <details open className="reqs">
                <summary>Brief</summary>
                <Markdown source={current.readme} />
              </details>
            )}
            <section className="build" aria-label={`${current.title} build`}>
              <ErrorBoundary resetKey={current.slug}>
                <current.Component />
              </ErrorBoundary>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
