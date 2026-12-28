"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";

type Key = "freetaxusa" | "taxslayer" | "turbotax" | "hrblock";
const ORDER: Key[] = ["freetaxusa", "taxslayer", "turbotax", "hrblock"];

const QUESTIONS: { q: string; options: { label: string; note: string; scores: Partial<Record<Key, number>> }[] }[] = [
  {
    q: "What's your budget for filing?",
    options: [
      { label: "As close to free as possible", note: "You want the lowest cost", scores: { freetaxusa: 3, taxslayer: 1 } },
      { label: "Under $50 is fine", note: "You'll pay a little for value", scores: { taxslayer: 2, freetaxusa: 1 } },
      { label: "Whatever it takes", note: "Price is not the deciding factor", scores: { turbotax: 2, hrblock: 1 } },
    ],
  },
  {
    q: "How comfortable are you with tax forms?",
    options: [
      { label: "First-timer, a bit nervous", note: "You want hand-holding", scores: { turbotax: 3, hrblock: 1 } },
      { label: "Filed once or twice", note: "You want some structure", scores: { taxslayer: 2, freetaxusa: 1 } },
      { label: "Confident, just get it done", note: "You can follow plain instructions", scores: { freetaxusa: 3, taxslayer: 1 } },
    ],
  },
  {
    q: "Do you want access to live human help?",
    options: [
      { label: "Yes, I want a person to ask", note: "Human backup matters to you", scores: { hrblock: 3, turbotax: 2 } },
      { label: "No, I'm fine on my own", note: "You don't need live help", scores: { freetaxusa: 2, taxslayer: 1 } },
    ],
  },
  {
    q: "What kind of gig work do you do?",
    options: [
      { label: "Rideshare / delivery (lots of miles)", note: "Mileage is your biggest deduction", scores: { freetaxusa: 1, taxslayer: 1 } },
      { label: "Freelance / online services", note: "Expenses beyond mileage matter", scores: { taxslayer: 1, turbotax: 1 } },
      { label: "A mix of everything", note: "You need broad Schedule C support", scores: { freetaxusa: 1, hrblock: 1 } },
    ],
  },
];

const officialFor = (k: Key) =>
  k === "freetaxusa" ? "https://www.freetaxusa.com/" :
  k === "turbotax" ? "https://turbotax.intuit.com/" :
  k === "taxslayer" ? "https://www.taxslayer.com/" : "https://www.hrblock.com/";

export default function SoftwareFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === QUESTIONS.length;

  const result = useMemo(() => {
    if (!done) return null;
    const totals: Record<Key, number> = { freetaxusa: 0, taxslayer: 0, turbotax: 0, hrblock: 0 };
    const notes: string[] = [];
    answers.forEach((a, i) => {
      const opt = QUESTIONS[i].options[a];
      notes.push(opt.note);
      for (const k of ORDER) totals[k] += opt.scores[k] ?? 0;
    });
    const best = ORDER.reduce((a, b) => (totals[b] > totals[a] ? b : a), ORDER[0]);
    return { best, totals, notes };
  }, [answers, done]);

  const pick = (i: number) => setAnswers((a) => [...a.slice(0, step), i]);
  const back = () => { setAnswers((a) => a.slice(0, -1)); setStep((s) => Math.max(0, s - 1)); };
  const restart = () => { setAnswers([]); setStep(0); };

  const prod = result ? products.find((p) => p.name.toLowerCase().includes(result.best)) : undefined;
  const href = prod && prod.affiliateUrl && prod.affiliateUrl !== "#" ? prod.affiliateUrl : officialFor(result?.best ?? "freetaxusa");

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        {!done ? (
          <div key={step} className="animate-rise">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-teal-deep">Question {step + 1} of {QUESTIONS.length}</span>
              {answers.length > 0 ? <button type="button" onClick={back} className="text-sm font-semibold text-gray-500 hover:text-brand-purple hover:underline">&larr; Back</button> : null}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-warm">
              <div className="h-full bg-brand-purple transition-all duration-500" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-brand-ink">{QUESTIONS[step].q}</h2>
            <div className="mt-5 space-y-3">
              {QUESTIONS[step].options.map((o, i) => (
                <button key={o.label} type="button" onClick={() => { pick(i); setStep((s) => s + 1); }}
                  className="w-full rounded-xl border border-line bg-paper px-5 py-4 text-left font-semibold text-brand-ink transition-all hover:-translate-y-0.5 hover:border-brand-purple hover:shadow-md">
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-rise">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-money">Your match</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-ink">{prod?.name ?? "FreeTaxUSA"}</h2>
            <p className="mt-1 font-mono text-lg font-bold text-brand-purple">{prod?.price ?? "Free federal"}</p>
            <p className="mt-3 text-gray-600">{prod?.bestFor ?? "Budget filers"}</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {result?.notes.map((n) => <li key={n} className="flex gap-2"><span className="font-bold text-money">+</span>{n}</li>)}
            </ul>
            <div className="mt-6"><AffiliateButton href={href} label={`Check ${prod?.name ?? "FreeTaxUSA"} price`} /></div>
            <div className="mt-6 border-t border-line pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Also consider</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ORDER.filter((k) => k !== result?.best).map((k) => {
                  const p = products.find((x) => x.name.toLowerCase().includes(k));
                  return <span key={k} className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-brand-ink">{p?.name ?? k}</span>;
                })}
              </div>
              <button type="button" onClick={restart} className="mt-5 text-sm font-semibold text-gray-500 hover:text-brand-purple hover:underline">Start over</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}