"use client";

import { useMemo, useState } from "react";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US");
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

const DEFAULTS = {
  gross: 12000, milesH1: 6000, milesH2: 6000, otherExp: 800,
  bracket: 0.22, stateRate: 0.05, useActual: false, actualVehicle: 4000,
  deductHalfSe: true, applyQbi: true,
};
const BRACKETS = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];

function Slider(props: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (n: number) => void; format: (n: number) => string; disabled?: boolean;
}) {
  return (
    <div className={props.disabled ? "pointer-events-none opacity-40" : ""}>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-semibold text-brand-ink">{props.label}</span>
        <span className="font-mono text-sm font-bold text-brand-purple tabular-nums">{props.format(props.value)}</span>
      </div>
      <input
        type="range" aria-label={props.label} className="range mt-2"
        min={props.min} max={props.max} step={props.step} value={props.value}
        disabled={props.disabled}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
    </div>
  );
}

function Toggle(props: { label: string; hint?: string; on: boolean; onChange: (b: boolean) => void }) {
  return (
    <button
      type="button" aria-pressed={props.on} onClick={() => props.onChange(!props.on)}
      className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-left transition-colors hover:border-brand-purple/40"
    >
      <span>
        <span className="block text-sm font-semibold text-brand-ink">{props.label}</span>
        {props.hint ? <span className="block text-xs text-gray-500">{props.hint}</span> : null}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${props.on ? "bg-money" : "bg-gray-300"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${props.on ? "left-[22px]" : "left-0.5"}`} />
      </span>
    </button>
  );
}

export default function TaxEstimator() {
  const [gross, setGross] = useState(DEFAULTS.gross);
  const [milesH1, setMilesH1] = useState(DEFAULTS.milesH1);
  const [milesH2, setMilesH2] = useState(DEFAULTS.milesH2);
  const [otherExp, setOtherExp] = useState(DEFAULTS.otherExp);
  const [bracket, setBracket] = useState(DEFAULTS.bracket);
  const [stateRate, setStateRate] = useState(DEFAULTS.stateRate);
  const [useActual, setUseActual] = useState(DEFAULTS.useActual);
  const [actualVehicle, setActualVehicle] = useState(DEFAULTS.actualVehicle);
  const [deductHalfSe, setDeductHalfSe] = useState(DEFAULTS.deductHalfSe);
  const [applyQbi, setApplyQbi] = useState(DEFAULTS.applyQbi);
  const [copied, setCopied] = useState(false);

  const r = useMemo(() => {
    const mileage = milesH1 * 0.725 + milesH2 * 0.76;
    const vehicle = useActual ? actualVehicle : mileage;
    const deductions = vehicle + otherExp;
    const netProfit = Math.max(0, gross - deductions);
    const seTax = netProfit * 0.9235 * 0.153;
    const halfSe = deductHalfSe ? seTax * 0.5 : 0;
    const qbi = applyQbi ? Math.max(0, netProfit - halfSe) * 0.20 : 0;
    const taxable = Math.max(0, netProfit - halfSe - qbi);
    const fedTax = taxable * bracket;
    const stateTax = taxable * stateRate;
    const totalTax = seTax + fedTax + stateTax;
    return {
      mileage, vehicle, deductions, netProfit, seTax, fedTax, stateTax, totalTax,
      effective: gross > 0 ? totalTax / gross : 0,
      quarterly: totalTax / 4,
      takeHome: gross - totalTax,
    };
  }, [gross, milesH1, milesH2, otherExp, bracket, stateRate, useActual, actualVehicle, deductHalfSe, applyQbi]);

  const reset = () => {
    setGross(DEFAULTS.gross); setMilesH1(DEFAULTS.milesH1); setMilesH2(DEFAULTS.milesH2);
    setOtherExp(DEFAULTS.otherExp); setBracket(DEFAULTS.bracket); setStateRate(DEFAULTS.stateRate);
    setUseActual(DEFAULTS.useActual); setActualVehicle(DEFAULTS.actualVehicle);
    setDeductHalfSe(DEFAULTS.deductHalfSe); setApplyQbi(DEFAULTS.applyQbi); setCopied(false);
  };

  const copy = async () => {
    const summary =
      `Side-hustle tax estimate (GigTaxKit)\n` +
      `Gross gig income: ${usd.format(gross)}\n` +
      `Total deductions: ${usd.format(r.deductions)}\n` +
      `Net profit: ${usd.format(r.netProfit)}\n` +
      `Self-employment tax: ${usd.format(r.seTax)}\n` +
      `Federal income tax: ${usd.format(r.fedTax)}\n` +
      `State income tax: ${usd.format(r.stateTax)}\n` +
      `Total estimated tax: ${usd.format(r.totalTax)}\n` +
      `Set aside per quarter: ${usd.format(r.quarterly)}\n` +
      `Estimate only - not tax advice.`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const seg = (v: number) => (r.totalTax > 0 ? (v / r.totalTax) * 100 : 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-brand-ink">Your numbers</h3>
          <button type="button" onClick={reset} className="text-sm font-semibold text-gray-500 underline-offset-2 transition-colors hover:text-danger hover:underline">
            Reset
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <Slider label="Gross gig income" value={gross} min={0} max={100000} step={500} onChange={setGross} format={usd.format} />
          <Slider label="Miles Jan - Jun 2026 (72.5c)" value={milesH1} min={0} max={40000} step={250} onChange={setMilesH1} format={num.format} disabled={useActual} />
          <Slider label="Miles Jul - Dec 2026 (76c)" value={milesH2} min={0} max={40000} step={250} onChange={setMilesH2} format={num.format} disabled={useActual} />
          <Slider label="Other business expenses" value={otherExp} min={0} max={20000} step={100} onChange={setOtherExp} format={usd.format} />
          <Slider label="Actual vehicle costs" value={actualVehicle} min={0} max={30000} step={100} onChange={setActualVehicle} format={usd.format} disabled={!useActual} />

          <div>
            <span className="text-sm font-semibold text-brand-ink">Federal income tax bracket</span>
            <select
              aria-label="Federal income tax bracket" value={bracket}
              onChange={(e) => setBracket(Number(e.target.value))}
              className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-2.5 font-semibold text-brand-ink outline-none transition-colors focus:border-brand-purple"
            >
              {BRACKETS.map((b) => (<option key={b} value={b}>{Math.round(b * 100)}%</option>))}
            </select>
          </div>

          <Slider label="State income tax rate" value={stateRate} min={0} max={0.13} step={0.005} onChange={setStateRate} format={pct} />

          <div className="space-y-3">
            <Toggle label="Use actual vehicle costs" hint="Instead of the standard mileage rate" on={useActual} onChange={setUseActual} />
            <Toggle label="Deduct half of SE tax" hint="The above-the-line adjustment" on={deductHalfSe} onChange={setDeductHalfSe} />
            <Toggle label="Apply 20% QBI deduction" hint="Qualified business income, if eligible" on={applyQbi} onChange={setApplyQbi} />
          </div>
        </div>
      </div>

      <div className="receipt relative rounded-2xl p-6 sm:p-8">
        <p className="text-center font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
          Tax estimate - 2026 gig profit
        </p>

        <div className="mt-6 space-y-2 font-mono text-sm">
          <div className="flex justify-between"><span className="text-gray-600">Gross gig income</span><span className="font-semibold tabular-nums">{usd.format(gross)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Vehicle deduction</span><span className="font-semibold text-money tabular-nums">-{usd.format(r.vehicle)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Other expenses</span><span className="font-semibold text-money tabular-nums">-{usd.format(otherExp)}</span></div>
          <div className="flex justify-between border-t border-dashed border-line pt-2"><span className="font-bold text-brand-ink">Net profit</span><span className="font-bold text-brand-purple tabular-nums">{usd.format(r.netProfit)}</span></div>
        </div>

        <div className="mt-5 space-y-2 font-mono text-sm">
          <div className="flex justify-between"><span className="text-gray-600">Self-employment tax</span><span className="font-semibold tabular-nums" style={{ color: "#2b27ab" }}>{usd.format(r.seTax)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Federal income tax</span><span className="font-semibold tabular-nums" style={{ color: "#0e7490" }}>{usd.format(r.fedTax)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">State income tax</span><span className="font-semibold tabular-nums" style={{ color: "#b45309" }}>{usd.format(r.stateTax)}</span></div>
        </div>

        <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-paper-warm">
          <div className="h-full transition-all duration-500" style={{ width: `${seg(r.seTax)}%`, background: "#2b27ab" }} />
          <div className="h-full transition-all duration-500" style={{ width: `${seg(r.fedTax)}%`, background: "#52c4cf" }} />
          <div className="h-full transition-all duration-500" style={{ width: `${seg(r.stateTax)}%`, background: "#f59e0b" }} />
        </div>
        <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-gray-500">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: "#2b27ab" }} />SE</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: "#52c4cf" }} />Federal</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: "#f59e0b" }} />State</span>
        </div>

        <div className="mt-6 rounded-xl bg-danger/10 p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-danger">Total estimated tax</p>
          <p className="mt-1 font-mono text-4xl font-extrabold text-danger tabular-nums">{usd.format(r.totalTax)}</p>
          <p className="mt-1 text-xs text-gray-600">{pct(r.effective)} of gross gig income</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-money/10 p-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-money">Set aside / quarter</p>
            <p className="mt-1 font-mono text-xl font-extrabold text-money tabular-nums">{usd.format(r.quarterly)}</p>
          </div>
          <div className="rounded-xl bg-brand-teal/10 p-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">After-tax gig cash</p>
            <p className="mt-1 font-mono text-xl font-extrabold text-brand-teal-deep tabular-nums">{usd.format(r.takeHome)}</p>
          </div>
        </div>

        <button
          type="button" onClick={copy}
          className="mt-5 w-full rounded-lg bg-brand-purple px-5 py-3 font-bold text-white transition-all hover:bg-brand-purple-deep"
        >
          {copied ? "Copied to clipboard" : "Copy this estimate"}
        </button>

        <p className="mt-4 text-[11px] leading-relaxed text-gray-500">
          Rough estimate of tax on gig profit only. Ignores W-2 income, the
          standard deduction, and credits. Not tax advice - confirm with a CPA.
        </p>
      </div>
    </div>
  );
}