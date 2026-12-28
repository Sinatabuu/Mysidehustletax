"use client";

import { useEffect, useRef, useState } from "react";

const TOPICS = [
  { id: "estimator", label: "Tax Estimator", badge: "FREE TOOL", headline: "How much tax do you REALLY owe on your side hustle?", sub: "Live SE + federal + state estimate in 30 seconds", cta: "Try the free estimator", title: "Side Hustle Tax Estimator - see what you owe in 30 seconds", desc: "Free interactive estimator for Uber, DoorDash and freelance gig workers. Enter income and miles, see your self-employment, federal and state tax plus your quarterly set-aside.", tags: "#sidehustle #gigworker #taxes #uberdriver #doordash #freelancer #taxseason #moneytips" },
  { id: "mileage", label: "Mileage Log", badge: "FREE TOOL", headline: "Your miles are money. Stop leaving them unclaimed.", sub: "Log miles in your browser - export a CSV at tax time", cta: "Start your mileage log", title: "Free Mileage Log for gig drivers - 2026 split rates", desc: "Track every business mile, split at the 2026 mid-year rate change, see your deduction live and export a CSV. Saved in your browser.", tags: "#mileagededuction #uberdriver #doordash #gigworker #taxdeductions #sidehustle #taxtips" },
  { id: "400", label: "$400 Rule", badge: "2027 GUIDE", headline: "Do you owe taxes on your side hustle? The $400 rule.", sub: "The one number that decides if you must file", cta: "Read the 5-min guide", title: "The $400 rule explained - do you owe taxes on your side hustle?", desc: "Net profit of $400 or more means you file and pay self-employment tax. Plain-English guide for gig workers, with a worked example.", tags: "#sidehustletaxes #400rule #gigworker #taxes #freelancer #taxseason #money" },
  { id: "deductions", label: "Deductions", badge: "CHECKLIST", headline: "Every deduction gig workers forget to claim.", sub: "Miles, phone, gear, health insurance, retirement", cta: "Get the checklist", title: "Gig worker deductions checklist - every write-off you can claim", desc: "The complete list of deductions for Uber, DoorDash and freelance workers, plus what you cannot deduct. Keep receipts and a mileage log.", tags: "#taxdeductions #gigworker #sidehustle #uberdriver #doordash #taxtips #writeoffs" },
  { id: "quarterly", label: "Quarterly Taxes", badge: "2027 GUIDE", headline: "Quarterly taxes, without the panic.", sub: "Who pays, the 2027 due dates, and the safe harbor", cta: "Read the guide", title: "Quarterly estimated taxes for side hustlers - 2027 due dates", desc: "Who must pay, the four 2027 due dates, how much to set aside, the safe harbor rule and the W-2 shortcut most people miss.", tags: "#quarterlytaxes #estimatedtaxes #sidehustle #gigworker #taxseason #freelancer" },
  { id: "cheapest", label: "Cheapest Filing", badge: "$0 FEDERAL", headline: "File your 1099-NEC income for $0 federal.", sub: "The cheapest correct path, step by step", cta: "See the free path", title: "Cheapest way to file 1099-NEC income - $0 federal", desc: "File self-employment income for free federal with Schedule C. Five steps, plus when paying for software is actually worth it.", tags: "#1099nece #freetaxusa #sidehustle #gigworker #taxes #budgeting #taxseason" },
  { id: "compare", label: "FTU vs TurboTax", badge: "COMPARISON", headline: "Is TurboTax worth 5x the price? Same refund.", sub: "FreeTaxUSA vs TurboTax for side hustlers", cta: "See the head-to-head", title: "FreeTaxUSA vs TurboTax for side hustlers - is it worth it?", desc: "Same forms, same refund. The real difference is guidance. Honest head-to-head for gig workers on a budget.", tags: "#freetaxusa #turbotax #taxsoftware #sidehustle #gigworker #taxseason #moneytips" },
  { id: "drivers", label: "Driver Guide", badge: "2027 GUIDE", headline: "Best tax software for Uber & DoorDash drivers.", sub: "The full 2027 breakdown, honest trade-offs", cta: "Read the driver guide", title: "Best tax software for Uber & DoorDash drivers (2027)", desc: "A teacher's plain-English guide to filing gig taxes: which software fits your budget, the mid-year mileage change and the $400 rule.", tags: "#uberdriver #doordash #gigworker #taxsoftware #sidehustle #taxseason #rideshare" },
];

const URLS: Record<string, string> = {
  estimator: "https://mysidehustletax.com/tools/side-hustle-tax-estimator",
  mileage: "https://mysidehustletax.com/tools/mileage-calculator",
  "400": "https://mysidehustletax.com/guides/400-rule-side-hustle-taxes",
  deductions: "https://mysidehustletax.com/guides/gig-worker-deductions-checklist",
  quarterly: "https://mysidehustletax.com/guides/quarterly-estimated-taxes-side-hustle",
  cheapest: "https://mysidehustletax.com/guides/cheapest-way-to-file-1099-nec",
  compare: "https://mysidehustletax.com/compare/freetaxusa-vs-turbotax",
  drivers: "https://mysidehustletax.com/best/uber-doordash",
};
const PALETTES: Record<string, { bg1: string; bg2: string; accent: string; text: string }> = {
  "Purple / Teal": { bg1: "#14124a", bg2: "#2b27ab", accent: "#52c4cf", text: "#ffffff" },
  "Money Green": { bg1: "#032b1f", bg2: "#047857", accent: "#52c4cf", text: "#ffffff" },
  "Amber Warn": { bg1: "#3b1d05", bg2: "#b45309", accent: "#f59e0b", text: "#ffffff" },
  "Paper Light": { bg1: "#faf9f6", bg2: "#f3f1ea", accent: "#2b27ab", text: "#14124a" },
};

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > max && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export default function PinStudio() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [topic, setTopic] = useState(TOPICS[0].id);
  const [headline, setHeadline] = useState(TOPICS[0].headline);
  const [sub, setSub] = useState(TOPICS[0].sub);
  const [cta, setCta] = useState(TOPICS[0].cta);
  const [badge, setBadge] = useState(TOPICS[0].badge);
  const [palette, setPalette] = useState("Purple / Teal");
  const [template, setTemplate] = useState("Center");
  const [scale, setScale] = useState(1);
  const [grain, setGrain] = useState(true);
  const [copied, setCopied] = useState(false);

  const t = TOPICS.find((x) => x.id === topic) ?? TOPICS[0];
  const pick = (id: string) => {
    const n = TOPICS.find((x) => x.id === id) ?? TOPICS[0];
    setTopic(id); setHeadline(n.headline); setSub(n.sub); setCta(n.cta); setBadge(n.badge);
  };

  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const W = 1000, H = 1500;
    c.width = W; c.height = H;
    const pal = PALETTES[palette];
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.bg1); g.addColorStop(1, pal.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.22; ctx.fillStyle = pal.accent;
    ctx.beginPath(); ctx.arc(W * 0.88, H * 0.1, 280, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(W * 0.08, H * 0.92, 320, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    if (grain) { ctx.globalAlpha = 0.05; for (let i = 0; i < 5000; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : "#000000"; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); } ctx.globalAlpha = 1; }

    const left = template === "Band";
    const cx = left ? 90 : W / 2;
    ctx.textAlign = left ? "left" : "center";

    ctx.fillStyle = pal.accent;
    ctx.font = "bold 34px system-ui, sans-serif";
    const bw = ctx.measureText(badge).width + 70;
    const bx = left ? 90 : W / 2 - bw / 2;
    ctx.beginPath(); ctx.roundRect(bx, 120, bw, 70, 35); ctx.fill();
    ctx.fillStyle = pal.bg1; ctx.fillText(badge, left ? 125 : W / 2, 168);

    ctx.fillStyle = pal.text;
    ctx.font = `800 ${Math.round(84 * scale)}px system-ui, sans-serif`;
    const hlines = wrap(ctx, headline, W - 180);
    let y = template === "Receipt" ? 480 : 560;
    for (const ln of hlines) { ctx.fillText(ln, cx, y); y += Math.round(96 * scale); }

    ctx.font = `500 ${Math.round(42 * scale)}px system-ui, sans-serif`;
    ctx.globalAlpha = 0.85;
    const slines = wrap(ctx, sub, W - 200);
    y += 30;
    for (const ln of slines) { ctx.fillText(ln, cx, y); y += 56; }
    ctx.globalAlpha = 1;

    ctx.font = "bold 44px system-ui, sans-serif";
    const cw = ctx.measureText(cta).width + 110;
    const cxr = left ? 90 : W / 2 - cw / 2;
    ctx.fillStyle = pal.accent;
    ctx.beginPath(); ctx.roundRect(cxr, 1180, cw, 100, 50); ctx.fill();
    ctx.fillStyle = pal.bg1; ctx.fillText(cta, left ? 145 : W / 2, 1245);

    ctx.fillStyle = pal.text; ctx.globalAlpha = 0.7;
    ctx.font = "600 30px system-ui, sans-serif";
    ctx.fillText("mysidehustletax.com", cx, 1420);
    ctx.globalAlpha = 1;
  }, [headline, sub, cta, badge, palette, template, scale, grain]);

  const download = () => {
    const c = ref.current; if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `pin-${topic}.png`;
    a.click();
  };

  const copyCaption = async () => {
    try { await navigator.clipboard.writeText(`${t.title}\n\n${t.desc}\n\n${t.tags}\n\nhttps://mysidehustletax.com`); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  const input = "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-purple";
  const label = "text-xs font-semibold text-gray-500";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
        <div><span className={label}>Page / topic</span>
          <select value={topic} onChange={(e) => pick(e.target.value)} className={input}>
            {TOPICS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select></div>
        <div><span className={label}>Headline</span><textarea value={headline} onChange={(e) => setHeadline(e.target.value)} rows={2} className={input} /></div>
        <div><span className={label}>Subtitle</span><textarea value={sub} onChange={(e) => setSub(e.target.value)} rows={2} className={input} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><span className={label}>Badge</span><input value={badge} onChange={(e) => setBadge(e.target.value)} className={input} /></div>
          <div><span className={label}>CTA</span><input value={cta} onChange={(e) => setCta(e.target.value)} className={input} /></div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div><span className={label}>Palette</span>
            <select value={palette} onChange={(e) => setPalette(e.target.value)} className={input}>
              {Object.keys(PALETTES).map((k) => <option key={k}>{k}</option>)}
            </select></div>
          <div><span className={label}>Layout</span>
            <select value={template} onChange={(e) => setTemplate(e.target.value)} className={input}>
              <option>Center</option><option>Band</option><option>Receipt</option>
            </select></div>
        </div>
        <div><span className={label}>Headline size: {scale.toFixed(2)}x</span>
          <input type="range" min={0.7} max={1.3} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="range mt-2" /></div>
        <button type="button" onClick={() => setGrain(!grain)} aria-pressed={grain}
          className={`rounded-lg px-4 py-2.5 text-sm font-bold ${grain ? "bg-brand-purple text-white" : "border border-line bg-white text-brand-ink"}`}>
          Grain: {grain ? "On" : "Off"}
        </button>
        <div className="flex flex-wrap gap-3 border-t border-line pt-4">
          <button type="button" onClick={download} className="rounded-lg bg-brand-purple px-5 py-3 font-bold text-white hover:bg-brand-purple-deep">Download PNG</button>
          <button type="button" onClick={copyCaption} className="rounded-lg border border-line bg-white px-5 py-3 font-bold text-brand-ink hover:border-brand-purple/50">{copied ? "Copied!" : "Copy caption"}</button>
        </div>
        <p className="text-xs text-gray-500">Caption preview: <span className="font-semibold text-brand-ink">{t.title}</span> - {t.tags}</p>
      </div>
      <div className="lg:sticky lg:top-24 h-fit">
        <canvas ref={ref} className="w-full rounded-2xl border border-line shadow-lg" style={{ aspectRatio: "2/3" }} />
        <p className="mt-2 text-center text-xs text-gray-500">1000 x 1500 - Pinterest-ready</p>
      </div>
    </div>
  );
}