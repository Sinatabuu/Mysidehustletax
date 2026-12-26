"use client";

import { useState } from "react";

const RATE_H1 = 0.725;
const RATE_H2 = 0.76;
const MAX_MILES = 40000;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const num = new Intl.NumberFormat("en-US");

const PRESETS = [
  { label: "Weekend hustler", h1: 3000, h2: 3000 },
  { label: "Part-time driver", h1: 6000, h2: 6000 },
  { label: "Full-time driver", h1: 12500, h2: 12500 },
];

export default function MileageCalculator() {
  const [h1, setH1] = useState(10000);
  const [h2, setH2] = useState(10000);
  const [bracket, setBracket] = useState(0.22);

  const deduction = h1 * RATE_H1 + h2 * RATE_H2;
  const savings = deduction * bracket;
  const meter = Math.min(100, (deduction / 30000) * 100);

  const reset = () => {
    setH1(10000);
    setH2(10000);
    setBracket(0.22);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setH1(p.h1);
                setH2(p.h2);
              }}
              className="rounded-full border border-brand-purple/30 bg-paper px-4 py-1.5 text-sm font-semibold text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={reset}
            className="ml-auto rounded-full px-4 py-1.5 text-sm font-semibold text-gray-500 underline-offset-2 transition-colors hover:text-danger hover:underline"
          >
            Reset
          </button>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="miles-h1" className="font-semibold text-brand-ink">
                Miles driven Jan 1 &ndash; Jun 30, 2026
              </label>
              <span className="font-mono text-lg font-bold text-brand-purple tabular-nums">
                {num.format(h1)}
              </span>
            </div>
            <input
              id="miles-h1"
              type="range"
              min={0}
              max={MAX_MILES}
              step={250}
              value={h1}
              onChange={(e) => setH1(Number(e.target.value))}
              className="range mt-3"
              aria-label="Business miles driven January through June 2026"
            />
            <p className="mt-1.5 text-xs text-gray-500">
              IRS rate: 72.5&cent; per mile
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="miles-h2" className="font-semibold text-brand-ink">
                Miles driven Jul 1 &ndash; Dec 31, 2026
              </label>
              <span className="font-mono text-lg font-bold text-brand-teal-deep tabular-nums">
                {num.format(h2)}
              </span>
            </div>
            <input
              id="miles-h2"
              type="range"
              min={0}
              max={MAX_MILES}
              step={250}
              value={h2}
              onChange={(e) => setH2(Number(e.target.value))}
              className="range mt-3"
              aria-label="Business miles driven July through December 2026"
            />
            <p className="mt-1.5 text-xs text-gray-500">
              IRS rate: 76&cent; per mile (mid-year increase)
            </p>
          </div>

          <div>
            <label htmlFor="bracket" className="font-semibold text-brand-ink">
              Your federal income tax bracket
            </label>
            <select
              id="bracket"
              value={bracket}
              onChange={(e) => setBracket(Number(e.target.value))}
              className="mt-3 w-full rounded-lg border border-line bg-paper px-4 py-2.5 font-semibold text-brand-ink outline-none transition-colors focus:border-brand-purple"
            >
              <option value={0.1}>10%</option>
              <option value={0.12}>12%</option>
              <option value={0.22}>22%</option>
              <option value={0.24}>24%</option>
              <option value={0.32}>32%</option>
            </select>
          </div>
        </div>
      </div>

      <div className="receipt relative rounded-2xl p-6 sm:p-8">
        <div className="grain rounded-2xl" />
        <p className="text-center font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
          Deduction estimate &mdash; 2026 tax year
        </p>

        <div className="mt-6 space-y-3 font-mono text-sm">
          <div className="flex justify-between border-b border-dashed border-line pb-2">
            <span className="text-gray-600">
              {num.format(h1)} mi &times; 72.5&cent;
            </span>
            <span className="font-semibold tabular-nums">{usd.format(h1 * RATE_H1)}</span>
          </div>
          <div className="flex justify-between border-b border-dashed border-line pb-2">
            <span className="text-gray-600">
              {num.format(h2)} mi &times; 76&cent;
            </span>
            <span className="font-semibold tabular-nums">{usd.format(h2 * RATE_H2)}</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Mileage deduction
          </p>
          <p className="mt-1 font-mono text-5xl font-extrabold text-brand-purple tabular-nums">
            {usd.format(deduction)}
          </p>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-paper-warm">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-teal transition-all duration-500 ease-out"
              style={{ width: `${meter}%` }}
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-money/10 p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-money">
            Est. federal income tax saved
          </p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-money tabular-nums">
            {usd.format(savings)}
          </p>
          <p className="mt-1 text-xs text-gray-600">
            at your {Math.round(bracket * 100)}% bracket &mdash; self-employment
            tax savings may add more
          </p>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-gray-500">
          Rough estimate: deduction &times; bracket. Keep a mileage log. Rates
          per the{" "}
          <a
            href="https://www.irs.gov/tax-professionals/standard-mileage-rates"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand-teal-deep underline"
          >
            IRS standard mileage page
          </a>
          . Educational, not tax advice.
        </p>
      </div>
    </div>
  );
}