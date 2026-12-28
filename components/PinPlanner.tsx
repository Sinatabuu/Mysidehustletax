"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const T = [
  { id: "estimator", title: "Side Hustle Tax Estimator", board: "Side Hustle Taxes", desc: "Free interactive estimator: see your SE + federal + state tax and quarterly set-aside in 30 seconds.", tags: "#sidehustle #gigworker #taxes #uberdriver #doordash", url: "/tools/side-hustle-tax-estimator" },
  { id: "400", title: "Do I Owe Taxes? The $400 Rule", board: "Side Hustle Taxes", desc: "The one number that decides if your side hustle must file. Plain-English guide.", tags: "#sidehustletaxes #400rule #gigworker #taxseason", url: "/guides/400-rule-side-hustle-taxes" },
  { id: "mileage", title: "Mileage Deduction Calculator", board: "Gig Driver Money Tips", desc: "Split your 2026 miles at the mid-year rate change and see your deduction.", tags: "#mileagededuction #uberdriver #doordash #taxdeductions", url: "/tools/mileage-calculator" },
  { id: "deductions", title: "Gig Worker Deductions Checklist", board: "Tax Deductions & Save Money", desc: "Every deduction you can claim - and what you cannot.", tags: "#taxdeductions #gigworker #writeoffs #sidehustle", url: "/guides/gig-worker-deductions-checklist" },
  { id: "mileage-log", title: "Mileage Log", board: "Gig Driver Money Tips", desc: "Browser-saved trip log with live deduction and CSV export.", tags: "#mileagelog #uberdriver #doordash #taxtips", url: "/tools/mileage-log" },
  { id: "quarterly", title: "Quarterly Estimated Taxes", board: "Side Hustle Taxes", desc: "Who pays, the 2027 due dates, and the safe harbor rule.", tags: "#quarterlytaxes #estimatedtaxes #sidehustle", url: "/guides/quarterly-estimated-taxes-side-hustle" },
  { id: "cheapest", title: "Cheapest Way to File 1099-NEC", board: "Tax Deductions & Save Money", desc: "File self-employment income for $0 federal, step by step.", tags: "#1099nece #freetaxusa #budgeting #taxseason", url: "/guides/cheapest-way-to-file-1099-nec" },
  { id: "compare", title: "FreeTaxUSA vs TurboTax", board: "Tax Deductions & Save Money", desc: "Same refund, different guidance. Is the premium worth it?", tags: "#freetaxusa #turbotax #taxsoftware #sidehustle", url: "/compare/freetaxusa-vs-turbotax" },
];

const KEY = "gigtaxkit.posted";

export default function PinPlanner() {
  const [posted, setPosted] = useState<number[]>([]);
  const [filter, setFilter] = useState<"all" | "remaining">("all");
  const [copiedDay, setCopiedDay] = useState<number | null>(null);

  useEffect(() => { try { const r = window.localStorage.getItem(KEY); if (r) setPosted(JSON.parse(r)); } catch {} }, []);
  useEffect(() => { try { window.localStorage.setItem(KEY, JSON.stringify(posted)); } catch {} }, [posted]);

  const days = useMemo(() => Array.from({ length: 30 }, (_, i) => ({ day: i + 1, t: T[i % T.length] })), []);
  const visible = filter === "remaining" ? days.filter((d) => !posted.includes(d.day)) : days;

  const toggle = (d: number) => setPosted((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));
  const copy = async (d: number, t: typeof T[number]) => {
    try { await navigator.clipboard.writeText(`${t.title}\n\n${t.desc}\n\n${t.tags}\n\nhttps://mysidehustletax.com${t.url}`); setCopiedDay(d); setTimeout(() => setCopiedDay(null), 1500); } catch {}
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm">
        <p className="font-mono text-sm font-bold text-brand-ink">{posted.length} of 30 posted</p>
        <div className="h-2 min-w-[120px] flex-1 overflow-hidden rounded-full bg-paper-warm"><div className="h-full bg-money transition-all" style={{ width: `${(posted.length / 30) * 100}%` }} /></div>
        <button type="button" onClick={() => setFilter(filter === "all" ? "remaining" : "all")} className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-bold text-brand-ink">{filter === "all" ? "Show remaining" : "Show all"}</button>
        <button type="button" onClick={() => setPosted([])} className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-500 hover:text-danger hover:underline">Reset</button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ day, t }) => (
          <div key={day} className={`rounded-2xl border bg-white p-5 shadow-sm ${posted.includes(day) ? "border-money/50 opacity-70" : "border-line"}`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-teal-deep">Day {day}</span>
              <span className="rounded-full bg-brand-purple/10 px-2.5 py-1 text-[10px] font-bold text-brand-purple">{t.board}</span>
            </div>
            <h3 className="mt-2 font-bold text-brand-ink">{t.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/tools/pin-studio?topic=${t.id}`} className="rounded-lg bg-brand-purple px-3 py-2 text-xs font-bold text-white hover:bg-brand-purple-deep">Make pin</Link>
              <button type="button" onClick={() => copy(day, t)} className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-brand-ink">{copiedDay === day ? "Copied!" : "Copy caption"}</button> <a href={"https://www.pinterest.com/pin/create/button/?url=" + encodeURIComponent("https://mysidehustletax.com" + t.url) + "&description=" + encodeURIComponent(t.title) + "&image_url=" + encodeURIComponent("https://mysidehustletax.com/pins/" + t.id + ".png")} target="_blank" rel="noopener" className="rounded-lg bg-[#e60023] px-3 py-2 text-xs font-bold text-white hover:opacity-90">Post on Pinterest</a>
              <button type="button" onClick={() => toggle(day)} className={`rounded-lg px-3 py-2 text-xs font-bold ${posted.includes(day) ? "bg-money text-white" : "border border-line bg-white text-brand-ink"}`}>{posted.includes(day) ? "Posted" : "Mark posted"}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}