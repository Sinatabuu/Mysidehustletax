"use client";

import { useEffect, useMemo, useState } from "react";

type Kind = "Tool" | "Guide" | "Comparison" | "Review";

type Item = {
  id: string; title: string; kind: Kind; topic: string; minutes: number;
  href: string; blurb: string; learn: string[];
};

const ITEMS: Item[] = [
  { id: "estimator", title: "Side Hustle Tax Estimator", kind: "Tool", topic: "Planning", minutes: 3, href: "/tools/side-hustle-tax-estimator", blurb: "Live SE + federal + state tax and your quarterly set-aside.", learn: ["Total tax on your gig profit", "What to set aside each quarter", "How deductions change the result"] },
  { id: "mileage", title: "Mileage Deduction Calculator", kind: "Tool", topic: "Mileage", minutes: 2, href: "/#calculator", blurb: "Split your 2026 miles at the mid-year rate change.", learn: ["Your mileage deduction", "The 72.5c / 76c split", "Estimated tax saved"] },
  { id: "drivers", title: "Best Tax Software for Uber & DoorDash", kind: "Guide", topic: "Software", minutes: 8, href: "/best/uber-doordash", blurb: "The full 2027 breakdown for gig drivers, with honest trade-offs.", learn: ["Which software fits your budget", "The $400 filing rule", "The mid-year mileage twist"] },
  { id: "ftu-vs-tt", title: "FreeTaxUSA vs TurboTax", kind: "Comparison", topic: "Software", minutes: 6, href: "/compare/freetaxusa-vs-turbotax", blurb: "Is the premium worth it? Same refund, different guidance.", learn: ["Side-by-side features and price", "Why the refund is identical", "Who should pick which"] },
  { id: "tt-review", title: "TurboTax Self-Employed Review", kind: "Review", topic: "Software", minutes: 6, href: "/reviews/turbotax-self-employed", blurb: "What it does well, where it costs you, who should skip it.", learn: ["Strengths and weak points", "The honest cost math", "Cheaper alternatives"] },
  { id: "cheapest", title: "Cheapest Way to File 1099-NEC Income", kind: "Guide", topic: "Basics", minutes: 6, href: "/guides/cheapest-way-to-file-1099-nec", blurb: "File self-employment income for $0 federal, step by step.", learn: ["The free federal path", "Five filing steps", "When paying is worth it"] },
  { id: "400", title: "Do I Owe Taxes? The $400 Rule", kind: "Guide", topic: "Basics", minutes: 5, href: "/guides/400-rule-side-hustle-taxes", blurb: "The one number that decides if your side hustle must file.", learn: ["Net vs gross profit", "The two taxes you owe", "What to do next"] },
  { id: "deductions", title: "Gig Worker Deductions Checklist", kind: "Guide", topic: "Deductions", minutes: 7, href: "/guides/gig-worker-deductions-checklist", blurb: "Every deduction you can claim - and what you cannot.", learn: ["The full deduction list", "Non-deductible items", "Record-keeping that sticks"] },
  { id: "quarterly", title: "Quarterly Estimated Taxes", kind: "Guide", topic: "Planning", minutes: 6, href: "/guides/quarterly-estimated-taxes-side-hustle", blurb: "Who pays, the 2027 due dates, and the safe harbor rule.", learn: ["The four due dates", "How much to set aside", "The W-2 shortcut"] },
  { id: "mileage-log", title: "Mileage Log", kind: "Tool", topic: "Mileage", minutes: 2, href: "/tools/mileage-log", blurb: "Browser-saved trip log with live deduction and CSV export.", learn: ["Log and edit trips", "Live 2026 split-rate deduction", "Export CSV for tax time"] },
  { id: "pin-studio", title: "Pin Studio", kind: "Tool", topic: "Planning", minutes: 3, href: "/tools/pin-studio", blurb: "Generate Pinterest pins and SEO captions for every page.", learn: ["Design 2:3 pins on a live canvas", "Download PNG pins", "Copy SEO captions"] },
];

const KINDS: Array<Kind | "All"> = ["All", "Tool", "Guide", "Comparison", "Review"];
const TOPICS = ["All topics", "Basics", "Mileage", "Deductions", "Planning", "Software"];
const SORTS = ["Recommended", "A - Z", "Shortest read"];

const HUE: Record<Kind, { text: string; bg: string; border: string; dot: string }> = {
  Tool: { text: "text-brand-purple", bg: "bg-brand-purple/10", border: "border-brand-purple/40", dot: "#2b27ab" },
  Guide: { text: "text-brand-teal-deep", bg: "bg-brand-teal/15", border: "border-brand-teal/50", dot: "#0e7490" },
  Comparison: { text: "text-amber-warn", bg: "bg-amber-bright/15", border: "border-amber-bright/50", dot: "#b45309" },
  Review: { text: "text-money", bg: "bg-money/10", border: "border-money/40", dot: "#047857" },
};

const KEY = "gigtaxkit.saved";

export default function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | "All">("All");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sort, setSort] = useState(SORTS[0]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [compact, setCompact] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [open, setOpen] = useState<Item | null>(null);
  const [toast, setToast] = useState<{ msg: string; undo: string[] | null } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(saved)); } catch {}
  }, [saved]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = ITEMS.filter((i) => {
      if (kind !== "All" && i.kind !== kind) return false;
      if (topic !== TOPICS[0] && i.topic !== topic) return false;
      if (savedOnly && !saved.includes(i.id)) return false;
      if (!q) return true;
      return (i.title + " " + i.blurb + " " + i.topic + " " + i.kind).toLowerCase().includes(q);
    });
    if (sort === "A - Z") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "Shortest read") list = [...list].sort((a, b) => a.minutes - b.minutes);
    return list;
  }, [query, kind, topic, sort, savedOnly, saved]);

  const toggleSave = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const reset = () => {
    setQuery(""); setKind("All"); setTopic(TOPICS[0]); setSort(SORTS[0]); setSavedOnly(false);
  };

  const clearSaved = () => {
    const prev = saved;
    setSaved([]);
    setToast({ msg: "Reading list cleared", undo: prev });
  };

  const exportList = async () => {
    const source = savedOnly || saved.length === 0 ? results : ITEMS.filter((i) => saved.includes(i.id));
    const md = "# My GigTaxKit reading list\n\n" + source.map((i) => `- [${i.title}](https://mysidehustletax.com${i.href}) - ${i.kind}, ${i.minutes} min`).join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div>
      <div className="sticky top-16 z-40 border-y border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides, tools, comparisons..."
              aria-label="Search resources"
              className="min-w-[220px] flex-1 rounded-lg border border-line bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-brand-purple"
            />
            <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Filter by topic"
              className="rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold text-brand-ink outline-none focus:border-brand-purple">
              {TOPICS.map((t) => (<option key={t} value={t}>{t}</option>))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort resources"
              className="rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold text-brand-ink outline-none focus:border-brand-purple">
              {SORTS.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>
            <button type="button" onClick={() => setSavedOnly(!savedOnly)} aria-pressed={savedOnly}
              className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${savedOnly ? "bg-money text-white" : "border border-line bg-white text-brand-ink hover:border-money/50"}`}>
              Saved ({saved.length})
            </button>
            <button type="button" onClick={() => setCompact(!compact)} aria-pressed={compact}
              className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-purple/50">
              {compact ? "Comfortable" : "Compact"}
            </button>
            <button type="button" onClick={reset}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-500 underline-offset-2 hover:text-danger hover:underline">
              Reset
            </button>
            <button type="button" onClick={exportList}
              className="rounded-lg bg-brand-purple px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-purple-deep">
              {copied ? "Copied" : "Export list"}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {KINDS.map((k) => (
              <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${kind === k ? "bg-brand-ink text-white" : "border border-line bg-white text-gray-600 hover:border-brand-purple/50"}`}>
                {k}
              </button>
            ))}
            <span className="ml-auto text-xs font-semibold text-gray-500">
              {results.length} of {ITEMS.length} resources
            </span>
            {saved.length > 0 ? (
              <button type="button" onClick={clearSaved} className="text-xs font-semibold text-gray-500 underline-offset-2 hover:text-danger hover:underline">
                Clear saved
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        {results.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-bold text-brand-ink">Nothing matches those filters</p>
            <p className="mt-2 text-sm text-gray-600">Try a different search or clear the filters.</p>
            <button type="button" onClick={reset} className="mt-5 rounded-lg bg-brand-purple px-5 py-2.5 font-bold text-white hover:bg-brand-purple-deep">
              Reset filters
            </button>
          </div>
        ) : (
          <div className={`grid gap-5 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {results.map((i, idx) => {
              const h = HUE[i.kind];
              const isSaved = saved.includes(i.id);
              return (
                <article key={i.id}
                  className={`animate-rise group flex flex-col rounded-2xl border-2 ${h.border} bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${compact ? "p-4" : "p-6"}`}
                  style={{ animationDelay: `${Math.min(idx * 0.05, 0.4)}s` }}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full ${h.bg} px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${h.text}`}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: h.dot }} />{i.kind}
                    </span>
                    <button type="button" onClick={() => toggleSave(i.id)} aria-pressed={isSaved} aria-label={isSaved ? "Remove from reading list" : "Save to reading list"}
                      className={`rounded-full px-2 py-1 text-xs font-bold transition-colors ${isSaved ? "text-money" : "text-gray-400 hover:text-brand-purple"}`}>
                      {isSaved ? "Saved" : "Save"}
                    </button>
                  </div>
                  <h3 className={`mt-3 font-bold text-brand-ink group-hover:text-brand-purple ${compact ? "text-base" : "text-lg"}`}>{i.title}</h3>
                  {compact ? null : <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{i.blurb}</p>}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-gray-500">{i.minutes} min</span>
                    <button type="button" onClick={() => setOpen(i)} className="text-sm font-bold text-brand-purple underline-offset-4 hover:underline">
                      Details
                    </button>
                  </div>
                  <a href={i.href} className={`mt-3 rounded-lg bg-brand-ink text-center font-bold text-white transition-colors hover:bg-brand-purple ${compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm"}`}>
                    Open &rarr;
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button type="button" aria-label="Close details" onClick={() => setOpen(null)} className="absolute inset-0 bg-brand-ink/50 backdrop-blur-sm" />
          <aside className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-paper p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <span className={`inline-flex items-center gap-1.5 rounded-full ${HUE[open.kind].bg} px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${HUE[open.kind].text}`}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: HUE[open.kind].dot }} />{open.kind}
              </span>
              <button type="button" onClick={() => setOpen(null)} className="rounded-full px-3 py-1 text-sm font-bold text-gray-500 hover:text-danger">
                Close
              </button>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-brand-ink">{open.title}</h2>
            <p className="mt-1 font-mono text-xs text-gray-500">{open.topic} &middot; {open.minutes} min</p>
            <p className="mt-4 leading-relaxed text-gray-600">{open.blurb}</p>
            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-brand-teal-deep">What you will learn</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              {open.learn.map((l) => (<li key={l} className="flex gap-2"><span className="font-bold text-money">+</span>{l}</li>))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={open.href} className="rounded-lg bg-brand-purple px-5 py-3 text-center font-bold text-white transition-colors hover:bg-brand-purple-deep">
                Open this resource &rarr;
              </a>
              <button type="button" onClick={() => toggleSave(open.id)}
                className={`rounded-lg px-5 py-3 font-bold transition-colors ${saved.includes(open.id) ? "bg-money/10 text-money" : "border border-line bg-white text-brand-ink hover:border-money/50"}`}>
                {saved.includes(open.id) ? "Saved to reading list" : "Save to reading list"}
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <div className="flex items-center gap-4 rounded-xl border border-line bg-brand-ink px-5 py-3 text-sm text-white shadow-2xl">
            <span>{toast.msg}</span>
            {toast.undo ? (
              <button type="button" onClick={() => { setSaved(toast.undo as string[]); setToast(null); }} className="font-bold text-brand-teal underline-offset-2 hover:underline">
                Undo
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}